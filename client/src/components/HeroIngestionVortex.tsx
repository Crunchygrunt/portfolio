import { useEffect, useRef } from "react";

/** A lightweight, shader-driven particle stream that follows the portfolio pipeline. */
export default function HeroIngestionVortex() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const persistentVisual = host?.closest<HTMLElement>(
      ".pipeline-persistent-visual"
    );
    const parallaxLayer = host?.closest<HTMLElement>(
      ".pipeline-parallax-layer"
    );
    const readout = persistentVisual?.querySelector<HTMLElement>(
      ".vortex-hud-stages"
    );
    const heroSection = document.getElementById("home");
    const serveSection = document.getElementById("contact");
    if (!readout || !heroSection || !serveSection) return;

    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let stageFrame = 0;
    let sceneFrame = 0;
    let targetOpacity = 1;
    let currentOpacity = 1;
    let targetY = 0;
    let currentY = 0;
    let targetScale = 1;
    let currentScale = 1;

    const animateScene = () => {
      sceneFrame = 0;
      const easing = motionPreference.matches ? 1 : 0.16;
      currentOpacity += (targetOpacity - currentOpacity) * easing;
      currentY += (targetY - currentY) * easing;
      currentScale += (targetScale - currentScale) * easing;

      if (parallaxLayer) {
        parallaxLayer.style.opacity = String(currentOpacity);
        parallaxLayer.style.transform = `translate3d(0, ${currentY.toFixed(2)}px, 0) scale(${currentScale.toFixed(4)})`;
      }

      const unsettled =
        Math.abs(targetOpacity - currentOpacity) > 0.002 ||
        Math.abs(targetY - currentY) > 0.03 ||
        Math.abs(targetScale - currentScale) > 0.0001;
      if (!motionPreference.matches && unsettled) {
        sceneFrame = window.requestAnimationFrame(animateScene);
      }
    };

    const scheduleSceneUpdate = () => {
      if (parallaxLayer && !sceneFrame) {
        sceneFrame = window.requestAnimationFrame(animateScene);
      }
    };

    const updateStage = () => {
      stageFrame = 0;
      const start = heroSection.getBoundingClientRect().top + window.scrollY;
      const end =
        serveSection.getBoundingClientRect().top +
        window.scrollY -
        window.innerHeight * 0.5;
      const progress =
        end > start
          ? Math.min(1, Math.max(0, (window.scrollY - start) / (end - start)))
          : 0;

      targetOpacity = 1 - Math.min(0.62, progress * 2.4);
      targetY = motionPreference.matches ? 0 : -18 * progress;
      targetScale = motionPreference.matches ? 1 : 1 - 0.012 * progress;
      scheduleSceneUpdate();

      const stage =
        progress < 0.25
          ? "ingest"
          : progress < 0.5
            ? "transform"
            : progress < 0.75
              ? "model"
              : "serve";
      if (readout.dataset.active !== stage) readout.dataset.active = stage;
    };

    const scheduleStageUpdate = () => {
      if (!stageFrame) stageFrame = window.requestAnimationFrame(updateStage);
    };

    scheduleStageUpdate();
    window.addEventListener("scroll", scheduleStageUpdate, { passive: true });
    window.addEventListener("resize", scheduleStageUpdate, { passive: true });
    motionPreference.addEventListener("change", scheduleStageUpdate);
    const resizeObserver = new ResizeObserver(scheduleStageUpdate);
    resizeObserver.observe(heroSection);
    resizeObserver.observe(serveSection);

    return () => {
      window.removeEventListener("scroll", scheduleStageUpdate);
      window.removeEventListener("resize", scheduleStageUpdate);
      motionPreference.removeEventListener("change", scheduleStageUpdate);
      resizeObserver.disconnect();
      if (stageFrame) window.cancelAnimationFrame(stageFrame);
      if (sceneFrame) window.cancelAnimationFrame(sceneFrame);
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = host?.querySelector("canvas");
    if (!host || !canvas) return;
    if (typeof WebGLRenderingContext === "undefined") {
      host.classList.add("vortex-unavailable");
      return;
    }

    let cancelled = false;
    let disposeScene = () => {};
    void import("./createHeroIngestionVortex")
      .then(({ createHeroIngestionVortex }) => {
        if (cancelled) return;
        disposeScene = createHeroIngestionVortex(host, canvas);
      })
      .catch(() => {
        host.classList.add("vortex-unavailable");
      });

    return () => {
      cancelled = true;
      disposeScene();
    };
  }, []);

  return (
    <div className="hero-vortex" ref={hostRef} aria-hidden="true">
      <canvas />
    </div>
  );
}

export function VortexHud() {
  return (
    <div className="vortex-hud" aria-hidden="true">
      <div className="vortex-hud-meta">
        <span>
          <i /> PIPELINE TRACE
        </span>
        <span>SCROLL-LINKED</span>
      </div>
      <div className="vortex-hud-stages" data-active="ingest">
        <b data-stage-label="ingest">01 INGEST</b>
        <span>→</span>
        <b data-stage-label="transform">02 TRANSFORM</b>
        <span>→</span>
        <b data-stage-label="model">03 MODEL</b>
        <span>→</span>
        <b data-stage-label="serve">04 SERVE</b>
      </div>
    </div>
  );
}
