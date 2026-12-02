import { AdditiveBlending, SRGBColorSpace } from "three/src/constants.js";
import { BufferAttribute } from "three/src/core/BufferAttribute.js";
import { BufferGeometry } from "three/src/core/BufferGeometry.js";
import { PerspectiveCamera } from "three/src/cameras/PerspectiveCamera.js";
import { IcosahedronGeometry } from "three/src/geometries/IcosahedronGeometry.js";
import { SphereGeometry } from "three/src/geometries/SphereGeometry.js";
import { TorusGeometry } from "three/src/geometries/TorusGeometry.js";
import { MeshBasicMaterial } from "three/src/materials/MeshBasicMaterial.js";
import { ShaderMaterial } from "three/src/materials/ShaderMaterial.js";
import { Color } from "three/src/math/Color.js";
import { Vector2 } from "three/src/math/Vector2.js";
import { Mesh } from "three/src/objects/Mesh.js";
import { Points } from "three/src/objects/Points.js";
import { Scene } from "three/src/scenes/Scene.js";
import { WebGLRenderer } from "three/src/renderers/WebGLRenderer.js";
import type { Material } from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Mounts the lazy-loaded, shader-driven data-pipeline particle scene. */
export function createHeroIngestionVortex(
  host: HTMLDivElement,
  canvas: HTMLCanvasElement
): () => void {
  if (typeof WebGLRenderingContext === "undefined") {
    host.classList.add("vortex-unavailable");
    return () => {};
  }

  gsap.registerPlugin(ScrollTrigger);
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: "low-power",
    });
  } catch {
    // The CSS orbit remains a graceful fallback when a WebGL context is unavailable.
    host.classList.add("vortex-unavailable");
    return () => {};
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scene = new Scene();
  const camera = new PerspectiveCamera(44, 1, 0.1, 40);
  camera.position.set(0, 0, 6.8);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;

  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new Vector2(0, 0) },
    uMorph: { value: 0 },
  };
  const targetPointer = new Vector2(0, 0);
  const count = window.innerWidth < 680 ? 500 : 900;
  const angles = new Float32Array(count);
  const radii = new Float32Array(count);
  const depths = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);
  const scattered = new Float32Array(count * 3);
  const modelNodes = new Float32Array(count * 3);
  const serveNodes = new Float32Array(count * 3);
  const modelLayers = Math.ceil(count / 81);
  const palette = [
    new Color("#55c9ff"),
    new Color("#9ceeff"),
    new Color("#d1f8ff"),
    new Color("#858eff"),
  ];

  for (let i = 0; i < count; i++) {
    const scatterAngle = Math.random() * Math.PI * 2;
    const scatterRadius = 0.45 + Math.sqrt(Math.random()) * 2.05;
    scattered[i * 3] = Math.cos(scatterAngle) * scatterRadius;
    scattered[i * 3 + 1] = Math.sin(scatterAngle) * scatterRadius * 0.74;
    scattered[i * 3 + 2] = (Math.random() - 0.5) * 1.5;

    modelNodes[i * 3] = ((i % 9) - 4) * 0.18;
    modelNodes[i * 3 + 1] = ((Math.floor(i / 9) % 9) - 4) * 0.18;
    modelNodes[i * 3 + 2] = (Math.floor(i / 81) - (modelLayers - 1) / 2) * 0.14;

    // SERVE sends the modeled points outward along six calm receiver spokes.
    const receiver = i % 6;
    const receiverProgress =
      Math.floor(i / 6) / Math.max(1, Math.ceil(count / 6) - 1);
    const receiverAngle =
      (receiver * Math.PI) / 3 + (Math.random() - 0.5) * 0.16;
    const receiverRadius = 0.24 + Math.sqrt(receiverProgress) * 1.95;
    serveNodes[i * 3] = Math.cos(receiverAngle) * receiverRadius;
    serveNodes[i * 3 + 1] = Math.sin(receiverAngle) * receiverRadius * 0.72;
    serveNodes[i * 3 + 2] =
      (Math.random() - 0.5) * 0.62 + Math.cos(receiverAngle * 2) * 0.08;

    const arm = i % 5;
    angles[i] = (arm * Math.PI * 2) / 5 + (Math.random() - 0.5) * 0.38;
    radii[i] = 2.15 + Math.random() * 0.16;
    depths[i] = (Math.random() - 0.5) * 1.35;
    phases[i] = Math.random();
    speeds[i] = Math.random();
    sizes[i] = 0.018 + Math.random() * 0.035;

    const roll = Math.random();
    const color =
      palette[roll > 0.9 ? 3 : roll > 0.65 ? 2 : roll > 0.39 ? 1 : 0];
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const particleGeometry = new BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new BufferAttribute(new Float32Array(count * 3), 3)
  );
  particleGeometry.setAttribute("aAngle", new BufferAttribute(angles, 1));
  particleGeometry.setAttribute("aRadius", new BufferAttribute(radii, 1));
  particleGeometry.setAttribute("aDepth", new BufferAttribute(depths, 1));
  particleGeometry.setAttribute("aPhase", new BufferAttribute(phases, 1));
  particleGeometry.setAttribute("aSpeed", new BufferAttribute(speeds, 1));
  particleGeometry.setAttribute("aSize", new BufferAttribute(sizes, 1));
  particleGeometry.setAttribute("aColor", new BufferAttribute(colors, 3));
  particleGeometry.setAttribute("aScatter", new BufferAttribute(scattered, 3));
  particleGeometry.setAttribute("aModel", new BufferAttribute(modelNodes, 3));
  particleGeometry.setAttribute("aServe", new BufferAttribute(serveNodes, 3));

  const particleMaterial = new ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: AdditiveBlending,
    vertexShader: `
      attribute float aAngle;
      attribute float aRadius;
      attribute float aDepth;
      attribute float aPhase;
      attribute float aSpeed;
      attribute float aSize;
      attribute vec3 aColor;
      attribute vec3 aScatter;
      attribute vec3 aModel;
      attribute vec3 aServe;
      uniform float uTime;
      uniform vec2 uPointer;
      uniform float uMorph;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float flow = fract(aPhase + uTime * (0.025 + aSpeed * 0.025));
        float angle = aAngle + flow * 9.4 + uTime * (0.08 + aSpeed * 0.09);
        float radius = aRadius * (1.0 - flow * 0.82);
        float ripple = sin(angle * 0.52 + aAngle) * 0.11;
        vec3 streamPoint = vec3(
          cos(angle) * radius,
          sin(angle) * radius * 0.69 + ripple,
          aDepth + flow * 0.24 - 0.12
        );
        vec3 scatterPoint = aScatter + vec3(
          sin(uTime * 0.22 + aAngle) * 0.018,
          cos(uTime * 0.18 + aAngle) * 0.018,
          0.0
        );

        // Each scroll band resolves into the next truthful pipeline state.
        vec3 point = mix(
          scatterPoint,
          streamPoint,
          smoothstep(0.25, 0.5, uMorph)
        );
        point = mix(point, aModel, smoothstep(0.5, 0.75, uMorph));
        point = mix(point, aServe, smoothstep(0.75, 1.0, uMorph));
        point.xy += uPointer * vec2(0.075, 0.055);
        vec4 viewPosition = modelViewMatrix * vec4(point, 1.0);
        gl_Position = projectionMatrix * viewPosition;
        gl_PointSize = max(1.0, aSize * (270.0 / -viewPosition.z));
        vColor = aColor;
        vAlpha = 0.48 + (1.0 - flow) * 0.48;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
        if (distanceFromCenter > 0.5) discard;
        float core = exp(-distanceFromCenter * 13.0);
        float edge = 1.0 - smoothstep(0.05, 0.5, distanceFromCenter);
        gl_FragColor = vec4(vColor * (0.82 + core * 1.8), edge * vAlpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });
  const particles = new Points(particleGeometry, particleMaterial);
  scene.add(particles);

  const core = new Mesh(
    new IcosahedronGeometry(0.135, 1),
    new MeshBasicMaterial({
      color: 0x72ddff,
      wireframe: true,
      transparent: true,
      opacity: 0.57,
      depthWrite: false,
    })
  );
  scene.add(core);
  const coreRing = new Mesh(
    new TorusGeometry(0.22, 0.0035, 4, 72),
    new MeshBasicMaterial({
      color: 0x68d8ff,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
    })
  );
  coreRing.rotation.set(0.92, 0.38, -0.22);
  scene.add(coreRing);
  const coreLight = new Mesh(
    new SphereGeometry(0.042, 12, 12),
    new MeshBasicMaterial({ color: 0xb6f5ff })
  );
  scene.add(coreLight);

  let frame = 0;
  let inView = false;
  const drawStatic = () => {
    if (reducedMotion.matches) {
      uniforms.uTime.value = 0;
      uniforms.uPointer.value.set(0, 0);
      core.rotation.set(0, 0, 0);
      coreRing.rotation.set(0.92, 0.38, -0.22);
    }
    renderer.render(scene, camera);
  };
  const resize = () => {
    const width = Math.max(1, host.clientWidth);
    const height = Math.max(1, host.clientHeight);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    drawStatic();
  };
  const animate = (time: number) => {
    frame = 0;
    if (
      reducedMotion.matches ||
      document.visibilityState === "hidden" ||
      !inView
    )
      return;
    uniforms.uTime.value = time * 0.001;
    uniforms.uPointer.value.lerp(targetPointer, 0.055);
    core.rotation.x = time * 0.00009;
    core.rotation.y = time * 0.00014;
    coreRing.rotation.z = -0.22 + time * 0.00011;
    renderer.render(scene, camera);
    frame = window.requestAnimationFrame(animate);
  };
  const resume = () => {
    if (
      reducedMotion.matches ||
      document.visibilityState === "hidden" ||
      !inView ||
      frame
    )
      return;
    frame = window.requestAnimationFrame(animate);
  };
  const pause = () => {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
  };
  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType === "touch") return;
    const bounds = host.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      return;
    targetPointer.set(
      ((event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5) * 2,
      -((event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5) * 2
    );
  };
  const onPointerLeave = () => targetPointer.set(0, 0);
  const heroSection = document.getElementById("home");
  const serveSection = document.getElementById("contact");
  let revertScroll = () => {};
  const setupScrollMorph = () => {
    revertScroll();
    if (!heroSection || !serveSection) return;
    const context = gsap.context(() => {
      const morphTo = reducedMotion.matches
        ? null
        : gsap.quickTo(uniforms.uMorph, "value", {
            duration: 0.32,
            ease: "power2.out",
          });
      if (reducedMotion.matches) uniforms.uMorph.value = 0.5;
      ScrollTrigger.create({
        trigger: heroSection,
        start: "top top",
        endTrigger: serveSection,
        end: "top center",
        invalidateOnRefresh: true,
        onUpdate: self => {
          morphTo?.(self.progress);
        },
        onRefresh: self => {
          morphTo?.(self.progress);
        },
      });
    }, host);
    revertScroll = () => context.revert();
  };
  const onMotionChange = () => {
    pause();
    setupScrollMorph();
    if (reducedMotion.matches) drawStatic();
    else resume();
  };
  const onVisibilityChange = () => {
    if (document.visibilityState === "hidden") pause();
    else resume();
  };

  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting;
      if (inView) resume();
      else pause();
    },
    { threshold: 0.05 }
  );
  visibilityObserver.observe(host);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("pointerleave", onPointerLeave, { passive: true });
  document.addEventListener("visibilitychange", onVisibilityChange);
  reducedMotion.addEventListener("change", onMotionChange);
  setupScrollMorph();
  resize();

  return () => {
    pause();
    revertScroll();
    visibilityObserver.disconnect();
    resizeObserver.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerleave", onPointerLeave);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    reducedMotion.removeEventListener("change", onMotionChange);
    particleGeometry.dispose();
    particleMaterial.dispose();
    core.geometry.dispose();
    (core.material as Material).dispose();
    coreRing.geometry.dispose();
    (coreRing.material as Material).dispose();
    coreLight.geometry.dispose();
    (coreLight.material as Material).dispose();
    renderer.dispose();
  };
}
