import { useEffect, useRef } from "react";

type Particle = { x: number; y: number; vx: number; vy: number; size: number; phase: number };

export default function CosmicParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = { x: -1000, y: -1000, active: false };
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let elapsed = 0;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(92, Math.max(38, Math.round((width * height) / 13500)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        size: Math.random() * 1.15 + 0.35,
        phase: Math.random() * Math.PI * 2,
      }));
      paint(0, true);
    };

    const paint = (time: number, staticFrame = false) => {
      if (!context) return;
      context.clearRect(0, 0, width, height);
      if (!staticFrame && !reducedMotion.matches) elapsed = time * 0.00055;

      for (const p of particles) {
        if (!staticFrame && !reducedMotion.matches) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -4) p.x = width + 4;
          if (p.x > width + 4) p.x = -4;
          if (p.y < -4) p.y = height + 4;
          if (p.y > height + 4) p.y = -4;
        }
      }

      const linkDistance = 112;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pulse = reducedMotion.matches ? 1 : 0.62 + Math.sin(elapsed + p.phase) * 0.18;
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distanceToPointer = Math.hypot(dx, dy);
        if (pointer.active && distanceToPointer < 125) {
          const strength = (1 - distanceToPointer / 125) * 0.18;
          p.x += (dx / Math.max(distanceToPointer, 1)) * strength;
          p.y += (dy / Math.max(distanceToPointer, 1)) * strength;
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(pointer.x, pointer.y);
          context.strokeStyle = `rgba(56,189,248,${0.14 * (1 - distanceToPointer / 125)})`;
          context.lineWidth = 0.65;
          context.stroke();
        }
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const distance = Math.hypot(p.x - q.x, p.y - q.y);
          if (distance < linkDistance) {
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(q.x, q.y);
            context.strokeStyle = `rgba(113,177,219,${(1 - distance / linkDistance) * 0.09})`;
            context.lineWidth = 0.55;
            context.stroke();
          }
        }
        context.beginPath();
        context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(160,218,246,${pulse})`;
        context.shadowColor = "rgba(56,189,248,.48)";
        context.shadowBlur = p.size > 1.1 ? 8 : 3;
        context.fill();
        context.shadowBlur = 0;
      }

      if (!staticFrame && !reducedMotion.matches) frame = window.requestAnimationFrame(paint);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
      if (reducedMotion.matches) paint(0, true);
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = -1000;
      pointer.y = -1000;
    };
    const onMotionChange = () => {
      window.cancelAnimationFrame(frame);
      frame = 0;
      if (!reducedMotion.matches) frame = window.requestAnimationFrame(paint);
      else paint(0, true);
    };

    resize();
    if (!reducedMotion.matches) frame = window.requestAnimationFrame(paint);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      reducedMotion.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="cosmic-particles" aria-hidden="true" />;
}
