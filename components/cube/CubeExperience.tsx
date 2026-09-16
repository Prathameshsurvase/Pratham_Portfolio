"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import {
  applyMove,
  AXIS_VEC,
  buildSolveModel,
  freshCubelets,
  getSolveFrame,
  type Cubelet,
  type SolveModel,
} from "@/lib/cube/engine";
import {
  buildRoundedBoxGeometry,
  clearGeometryCache,
  getAllCachedMaterials,
  getFaceMaterialForKey,
  homeHasFaceColor,
  makeCornerCapMaterial,
  materialsForCubelet,
  STICKER_COLORS,
  type FaceKey,
} from "@/lib/cube/geometry";
import {
  buildKeyframes,
  buildSolveCurve,
  getCubeTransform,
  getScrollProgress,
  getSolveProgress,
  type Keyframe,
  type SolvePoint,
} from "@/lib/cube/journey";
import { CHAPTER_LABELS } from "@/lib/content";

const LOADER_DURATION = 3.0; // seconds
const TICK_COUNT = 20;
const BOX_SIZE = 0.95;

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function CubeExperience() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loaderRef = useRef<HTMLDivElement>(null);
  const loaderFillRef = useRef<HTMLDivElement>(null);
  const loaderLabelRef = useRef<HTMLDivElement>(null);
  const moveLabelRef = useRef<HTMLDivElement>(null);
  const progressTrackRef = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const leaderLineRef = useRef<SVGLineElement>(null);
  const leaderDotRef = useRef<SVGCircleElement>(null);
  const storyElementsRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const hudSolvePct = document.getElementById("hud-solve-pct");
    const hudActiveNode = document.getElementById("hud-active-node");
    const customCursor = document.getElementById("custom-cursor");
    const cursorRing = document.getElementById("cursor-ring");
    let ringX = 0, ringY = 0;
    let isHoveringLink = false;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let cursorX = 0;
    let cursorY = 0;

    // ---------------- solve model + scene setup ----------------
    const model: SolveModel = buildSolveModel(24);
    const cubelets: Cubelet[] = freshCubelets();
    model.scrambleMoves.forEach((m) => applyMove(cubelets, m)); // visual cubelets start scrambled

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0.6, 6.4);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xffffff, 0.65));
    const key = new THREE.DirectionalLight(0xffffff, 0.80);
    key.position.set(5, 8, 6);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0xf1f5f9, 0.40);
    fill.position.set(-6, 1, -3);
    scene.add(fill);
    const rim = new THREE.DirectionalLight(0xffffff, 0.30);
    rim.position.set(-2, 5, -6);
    scene.add(rim);

    const rig = new THREE.Group();
    scene.add(rig);

    // ---------------- Volumetric Particle Field ----------------
    const particleCount = 180;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);
    
    const starlightColor = new THREE.Color("#94a3b8");
    const whiteColor = new THREE.Color("#cbd5e1");
    
    for (let i = 0; i < particleCount; i++) {
      const px = (Math.random() - 0.5) * 16;
      const py = (Math.random() - 0.5) * 12;
      const pz = (Math.random() - 0.5) * 12 - 2;
      
      particlePositions[i * 3] = px;
      particlePositions[i * 3 + 1] = py;
      particlePositions[i * 3 + 2] = pz;
      
      const mixColor = Math.random() > 0.4 ? whiteColor : starlightColor;
      particleColors[i * 3] = mixColor.r;
      particleColors[i * 3 + 1] = mixColor.g;
      particleColors[i * 3 + 2] = mixColor.b;
    }
    
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));
    
    const pCanvas = document.createElement("canvas");
    pCanvas.width = 16;
    pCanvas.height = 16;
    const pCtx = pCanvas.getContext("2d")!;
    const pGrad = pCtx.createRadialGradient(8, 8, 0, 8, 8, 8);
    pGrad.addColorStop(0, "rgba(255,255,255,1)");
    pGrad.addColorStop(1, "rgba(255,255,255,0)");
    pCtx.fillStyle = pGrad;
    pCtx.fillRect(0, 0, 16, 16);
    const pTex = new THREE.CanvasTexture(pCanvas);
    
    const particleMaterial = new THREE.PointsMaterial({
      size: 0.10,
      map: pTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.35,
      blending: THREE.NormalBlending,
      depthWrite: false,
    });
    
    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const cornerCapMat = makeCornerCapMaterial();
    const bodyGeom = buildRoundedBoxGeometry(BOX_SIZE, 0.1, 4);

    const meshes = cubelets.map((c) => {
      const mats = materialsForCubelet(c.home);
      mats.push(cornerCapMat);
      const mesh = new THREE.Mesh(bodyGeom, mats);
      rig.add(mesh);
      return mesh;
    });

    // soft fake contact shadow, follows the rig
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const shadowCtx = shadowCanvas.getContext("2d")!;
    const grad = shadowCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0, "rgba(30, 41, 59, 0.12)");
    grad.addColorStop(1, "rgba(30, 41, 59, 0)");
    shadowCtx.fillStyle = grad;
    shadowCtx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 3.2),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }),
    );
    shadowMesh.rotation.x = -Math.PI / 2;
    scene.add(shadowMesh);

type CubeMode = "normal" | "experience" | "project-focus";

    function applyCubeVisualState(progress: number, mode: CubeMode = "normal", focusColorKey?: FaceKey): number {
      const { moveIndex, t, base, move } = getSolveFrame(model, progress);
      const axisVec = AXIS_VEC[move.axis];
      const partialQuat = new THREE.Quaternion().setFromAxisAngle(axisVec, move.angle * t);
      for (let i = 0; i < cubelets.length; i++) {
        const b = base[i];
        const coord = move.axis === "x" ? b.pos.x : move.axis === "y" ? b.pos.y : b.pos.z;
        const isTurning = Math.round(coord) === move.layer;
        const mesh = meshes[i];
        if (isTurning) {
          mesh.position.copy(b.pos).applyQuaternion(partialQuat);
          mesh.quaternion.copy(b.quat).premultiply(partialQuat);
        } else {
          mesh.position.copy(b.pos);
          mesh.quaternion.copy(b.quat);
        }

        // Apply exploded offset
        if (explodeT > 0.001) {
          if (mode === "experience") {
            // Cinematic staggered progress for each block
            const stagger = (i % 6) * 0.08;
            const maxRange = 1.45;
            const t = Math.max(0, (explodeT - stagger) / (maxRange - stagger || 1));
            const easedT = Math.sin(t * Math.PI / 2); // explosive start, slow settle

            // Very random, wide-spread layout covering the entire page
            const rx = Math.sin(i * 1.7) * 5.2;
            const ry = Math.cos(i * 2.3) * 3.8;
            const rz = Math.sin(i * 3.1) * 2.8;
            
            mesh.position.x += rx * easedT;
            mesh.position.y += ry * easedT;
            mesh.position.z += rz * easedT;

            // Gentle cosmic drift wobble
            mesh.position.x += Math.sin(idleT * 0.45 + i) * 0.15 * easedT;
            mesh.position.y += Math.cos(idleT * 0.55 + i) * 0.15 * easedT;
            mesh.position.z += Math.sin(idleT * 0.35 + i) * 0.12 * easedT;

            // Premultiply a deterministic random tumbling rotation
            const rotQuat = new THREE.Quaternion().setFromEuler(
              new THREE.Euler(
                Math.sin(i * 1.1) * easedT * 1.2 + idleT * 0.08 * Math.cos(i),
                Math.cos(i * 1.5) * easedT * 1.2 + idleT * 0.08 * Math.sin(i),
                Math.sin(i * 1.9) * easedT * 1.2 + idleT * 0.08 * Math.cos(i * 2)
              )
            );
            mesh.quaternion.premultiply(rotQuat);

            // Variable cinematic scale (some blocks expand slightly, some shrink slightly)
            const scaleFactor = 1.0 - easedT * 0.25 + Math.sin(i * 2.5) * 0.10 * easedT;
            mesh.scale.setScalar(scaleFactor);
          } else {
            // Subtle interactive mouse puff in other sections
            const dir = mesh.position.clone().normalize();
            mesh.position.addScaledVector(dir, explodeT);
            if (mode === "project-focus" && focusColorKey && homeHasFaceColor(cubelets[i].home, focusColorKey)) {
              // Extra separation only for the stickers claiming this project's face
              mesh.position.addScaledVector(dir, explodeT * 0.4);
            }
            mesh.scale.setScalar(1.0);
          }
        } else {
          mesh.scale.setScalar(1.0);
        }
      }
      return moveIndex;
    }

    function resize() {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener("resize", resize);

    function handleMouseEnter() {
      const activeEl = storyElementsRef.current.find(el => {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;
      });
      const sectionId = activeEl?.parentElement?.id ?? "";
      if (sectionId.includes("experience") || sectionId.includes("projects")) return;

      if (canvas) canvas.classList.add("cube-recede");
    }
    function handleMouseLeave() {
      if (canvas) canvas.classList.remove("cube-recede");
    }

    let attachedElements: HTMLElement[] = [];
    let keyframes: Keyframe[] = [];
    let solveCurve: SolvePoint[] = [];
    function recomputeKeyframes() {
      keyframes = buildKeyframes();
      solveCurve = buildSolveCurve();

      // Pick 2 random sections to get heading-adjacent cube positioning (once per session)
      if (headingTrackSet.size === 0) {
        const all = ["sec-tools", "sec-experience", "sec-cta"];
        const shuffled = [...all].sort(() => Math.random() - 0.5);
        headingTrackSet = new Set(shuffled.slice(0, 2));
      }

      attachedElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });
      
      const elements = Array.from(document.querySelectorAll(".story-text")) as HTMLElement[];
      storyElementsRef.current = elements;
      attachedElements = elements;
      
      elements.forEach((el) => {
        el.addEventListener("mouseenter", handleMouseEnter);
        el.addEventListener("mouseleave", handleMouseLeave);
      });
    }
    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(recomputeKeyframes, 200);
    };
    window.addEventListener("resize", onResize);
    window.addEventListener("load", recomputeKeyframes);

    // ---------------- HUD tick marks ----------------
    const progressTrack = progressTrackRef.current!;
    progressTrack.innerHTML = "";
    for (let i = 0; i < TICK_COUNT; i++) {
      const tick = document.createElement("i");
      tick.addEventListener("click", () => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const targetP = i / (TICK_COUNT - 1);
        window.scrollTo({
          top: targetP * maxScroll,
          behavior: "smooth"
        });
      });
      progressTrack.appendChild(tick);
    }
    const ticks = progressTrack.querySelectorAll("i");

    // ---------------- loader state machine ----------------
    document.documentElement.classList.add("locked");
    window.scrollTo(0, 0);

    let phase: "loading" | "ready" = "loading";
    let loaderElapsed = 0;
    let lastTime = performance.now();
    let idleT = 0;
    let rafId = 0;
    let readyTransitionT = 0.0;
    let loaderEndRotY = 0.0;
    let lastScrollHeight = 0;

    // Smooth-tracked cube world position (persists across frames)
    let smoothPosX = 0, smoothPosY = 0, smoothPosZ = 0;
    let smoothPosInit = false;

    // Sections that get heading-adjacent positioning (random subset, stable per session)
    let headingTrackSet = new Set<string>();

    // Convert a screen pixel (sx, sy) to Three.js world position at given z plane
    function screenToWorld(sx: number, sy: number, targetZ: number): [number, number, number] {
      const ndcX =  (sx / window.innerWidth)  * 2 - 1;
      const ndcY = -(sy / window.innerHeight) * 2 + 1;
      const vec = new THREE.Vector3(ndcX, ndcY, 0.5).unproject(camera);
      const dir = vec.clone().sub(camera.position).normalize();
      const t   = (targetZ - camera.position.z) / dir.z;
      return [
        camera.position.x + dir.x * t,
        camera.position.y + dir.y * t,
        targetZ,
      ];
    }

    // Proximity / Hover / Audio / Navigation variables
    let explodeT = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let lastMoveIndex = -1;
    let audioCtx: AudioContext | null = null;
    let isMuted = true; // Audio is muted by default respecting user environment

    // Emissive face highlight for whichever project case study is expanded —
    // all 9 stickers of one face already share a single cached material, so
    // highlighting is just mutating that one instance.
    let activeFaceMat: THREE.MeshStandardMaterial | null = null;

    const MUTE_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>`;
    const UNMUTE_SVG = `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></svg>`;

    function initAudio() {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    }

    function playClickSound() {
      if (isMuted) return;
      initAudio();
      if (!audioCtx) return;
      const now = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(1400, now);
      osc.frequency.exponentialRampToValueAtTime(120, now + 0.035);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    const onPointerMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("pointermove", onPointerMove);

    const muteBtn = document.getElementById("hud-mute");
    const onMuteClick = () => {
      isMuted = !isMuted;
      if (muteBtn) {
        muteBtn.innerHTML = isMuted ? MUTE_SVG : UNMUTE_SVG;
        muteBtn.setAttribute("aria-label", isMuted ? "Sound: Off (Click to enable)" : "Sound: On (Click to mute)");
        muteBtn.setAttribute("title", isMuted ? "Sound: Off (Click to enable)" : "Sound: On (Click to mute)");
      }
      if (!isMuted) {
        initAudio();
      }
    };
    muteBtn?.addEventListener("click", onMuteClick);

    function endLoader() {
      phase = "ready";
      readyTransitionT = 0.0;
      loaderEndRotY = rig.rotation.y;
      document.documentElement.classList.remove("locked");
      loaderRef.current?.classList.add("hidden");
      document.getElementById("site-header")?.classList.add("show");
      document.getElementById("main-content")?.classList.add("show");
      hudRef.current?.classList.add("show");
      recomputeKeyframes();
    }

    const skipBtn = document.getElementById("skip-intro");
    const onSkipClick = () => endLoader();
    skipBtn?.addEventListener("click", onSkipClick);

    // Reduced-motion visitors get a much shorter intro instead of the full 3s scramble.
    const effectiveLoaderDuration = prefersReducedMotion ? 0.4 : LOADER_DURATION;

    const projected = new THREE.Vector3();
    function updateTextFadesAndDistortion() {
      const vh = window.innerHeight;
      projected.copy(rig.position).project(camera);
      const cubeScreenX = ((projected.x + 1) / 2) * window.innerWidth;
      const cubeScreenY = ((1 - projected.y) / 2) * vh;

      let best: HTMLElement | null = null;
      let bestOpacity = -1;
      storyElementsRef.current.forEach((el) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const center = vh / 2;

        let opacity = 0.0;
        if (rect.top <= center && rect.bottom >= center) {
          // Viewport center is inside the section card content: fully visible!
          opacity = 1.0;
        } else if (rect.bottom < center) {
          // Section card is above the center line: fade out as it moves up
          const dist = center - rect.bottom;
          const fadeRange = vh * 0.55;
          opacity = Math.max(0, 1.0 - dist / fadeRange);
        } else if (rect.top > center) {
          // Section card is below the center line: fade in as it moves up
          const dist = rect.top - center;
          const fadeRange = vh * 0.55;
          opacity = Math.max(0, 1.0 - dist / fadeRange);
        }

        const dx = cx - cubeScreenX;
        const dy = cy - cubeScreenY;
        const cubeDist = Math.sqrt(dx * dx + dy * dy);
        const threshold = 340;
        // only distort cards that AREN'T the one currently in sharp focus —
        // (1 - opacity) forces this to zero for the actively-read card
        const proximity = Math.max(0, 1 - cubeDist / threshold) * (1 - opacity);
        const pushX = proximity * 14 * Math.sign(dx || 1);
        const blur = proximity * 2.2;

        el.style.opacity = opacity.toFixed(2);
        el.style.pointerEvents = opacity > 0.15 ? "auto" : "none";
        el.style.transform = `translateY(${((1 - opacity) * 24).toFixed(1)}px) translateX(${pushX.toFixed(1)}px)`;
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";

        if (opacity > bestOpacity) {
          bestOpacity = opacity;
          best = el;
        }
      });
      return { el: best as HTMLElement | null, opacity: bestOpacity, screenX: cubeScreenX, screenY: cubeScreenY };
    }

    function updateLeaderLine(active: ReturnType<typeof updateTextFadesAndDistortion>) {
      const line = leaderLineRef.current;
      const dot = leaderDotRef.current;
      if (!line || !dot) return;
      if (!active.el || active.opacity < 0.4) {
        line.setAttribute("opacity", "0");
        dot.setAttribute("opacity", "0");
        return;
      }
      const rect = active.el.getBoundingClientRect();
      const side = active.el.dataset.side;
      const anchorX = side === "left" ? rect.right : side === "right" ? rect.left : rect.left + rect.width / 2;
      const anchorY = rect.top + rect.height / 2;
      const lineOpacity = Math.min(1, (active.opacity - 0.4) / 0.4) * 0.55;
      line.setAttribute("x1", String(anchorX));
      line.setAttribute("y1", String(anchorY));
      line.setAttribute("x2", String(active.screenX));
      line.setAttribute("y2", String(active.screenY));
      line.setAttribute("opacity", lineOpacity.toFixed(2));
      dot.setAttribute("cx", String(active.screenX));
      dot.setAttribute("cy", String(active.screenY));
      dot.setAttribute("opacity", lineOpacity.toFixed(2));
    }

    function render(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const isReceding = canvas ? canvas.classList.contains("cube-recede") : false;
      const speedMult = isReceding ? 0.35 : 1.0;
      idleT += dt * speedMult;

      // Animate particles
      particles.rotation.y = idleT * 0.04;
      particles.rotation.x = Math.sin(idleT * 0.02) * 0.03;
      
      const targetPX = (mouseX / (window.innerWidth || 1) - 0.5) * 0.45;
      const targetPY = -(mouseY / (window.innerHeight || 1) - 0.5) * 0.45;
      particles.position.x += (targetPX - particles.position.x) * 0.05;
      particles.position.y += (targetPY - particles.position.y) * 0.05;

      cursorX += (mouseX - cursorX) * 0.16;
      cursorY += (mouseY - cursorY) * 0.16;
      ringX += (mouseX - ringX) * 0.06;
      ringY += (mouseY - ringY) * 0.06;

      // Detect hover over interactive elements
      const hovered = document.elementFromPoint(mouseX, mouseY);
      const newHoveringLink = !!(hovered && (hovered.closest('a, button, [role="button"]')));
      if (newHoveringLink !== isHoveringLink) {
        isHoveringLink = newHoveringLink;
        if (cursorRing) cursorRing.classList.toggle('is-hovering', isHoveringLink);
        if (customCursor) customCursor.classList.toggle('is-hovering', isHoveringLink);
      }

      if (customCursor) {
        customCursor.style.transform = `translate3d(${cursorX - 4}px, ${cursorY - 4}px, 0)`;
      }
      if (cursorRing) {
        cursorRing.style.transform = `translate3d(${ringX - 20}px, ${ringY - 20}px, 0)`;
      }

      if (phase === "loading") {
        loaderElapsed += dt;
        const lt = Math.min(1, loaderElapsed / effectiveLoaderDuration);
        const eased = easeInOutQuad(lt);
        const loaderProgress = 1 - eased; // starts solved (1), ends scrambled (0)
        applyCubeVisualState(loaderProgress, "normal");

        rig.position.set(0.0, 0.0, 0.0);
        rig.scale.setScalar(0.42);
        rig.rotation.y = 0.5 + idleT * 0.3;
        if (canvas) canvas.style.opacity = "1";
        (shadowMesh.material as THREE.MeshBasicMaterial).opacity = 1.0;
        shadowMesh.position.set(0.0, -1.05 * 0.42, 0.0);
        shadowMesh.scale.setScalar(0.42);

        if (loaderFillRef.current) loaderFillRef.current.style.width = `${(eased * 100).toFixed(0)}%`;
        if (loaderLabelRef.current) {
          const activeMove = model.solveMoves[Math.min(model.totalMoves - 1, Math.floor((1 - loaderProgress) * model.totalMoves))];
          loaderLabelRef.current.textContent = lt < 1 ? `Scrambling — ${activeMove ?? ""}` : "Ready";
        }

        if (hudSolvePct) hudSolvePct.textContent = "0%";
        if (hudActiveNode) hudActiveNode.textContent = "Scrambling";

        if (lt >= 1) endLoader();
      } else {
        const currentScrollHeight = document.documentElement.scrollHeight;
        if (currentScrollHeight !== lastScrollHeight || keyframes.length === 0) {
          lastScrollHeight = currentScrollHeight;
          recomputeKeyframes();
        }
        const progress = getScrollProgress();
        const active = updateTextFadesAndDistortion();

        const sectionId = active.el?.parentElement?.id ?? "";
        const isExperienceSection = sectionId.includes("experience");
        const isProjectsSection = sectionId.includes("projects");
        const projectsSecEl = document.getElementById("sec-projects");
        const activeCard = isProjectsSection
          ? (document.querySelector(".project-feature-card.is-active, .project-feature-card, .project-entry.is-expanded") as HTMLElement | null)
          : null;
        const focusColorKey = (projectsSecEl?.dataset.activeFace as FaceKey | undefined)
          ?? (activeCard?.dataset.faceColor as FaceKey | undefined);

        // Cube's solve state is paced by section (Projects owns the bulk of
        // the 24-move solve), not smeared evenly across the whole page.
        const solveP = getSolveProgress(solveCurve, progress);

        // Update progress status — the visible "case file" HUD
        if (hudSolvePct) hudSolvePct.textContent = `${(solveP * 100).toFixed(0)}%`;
        if (hudActiveNode) {
          let label = CHAPTER_LABELS[sectionId] ?? (sectionId.includes("footer") ? "Complete" : "Intro");
          const activeTitle = projectsSecEl?.dataset.activeTitle ?? activeCard?.dataset.title;
          if (isProjectsSection && activeTitle) label = activeTitle;
          hudActiveNode.textContent = label;
        }

        // Force disable cube-recede in the experience and projects sections to prevent opacity drop / white wash-out
        if ((isExperienceSection || isProjectsSection) && canvas && canvas.classList.contains("cube-recede")) {
          canvas.classList.remove("cube-recede");
        }

        const dx = mouseX - active.screenX;
        const dy = mouseY - active.screenY;
        const mouseDist = Math.sqrt(dx * dx + dy * dy);
        const isHovered = mouseDist < 180;

        let targetExplode = 0.0;
        if (isExperienceSection) {
          targetExplode = 1.45; // Spread out widely in the experience section
        } else if (isHovered) {
          targetExplode = 0.32; // Subtle puff on mouse hover in other sections
        }
        if (prefersReducedMotion) targetExplode = Math.min(targetExplode, 0.25);

        const lerpSpeed = targetExplode > explodeT ? 0.08 : 0.024; // Quick blast-off, but very slow, smooth cinematic glide on assembly!
        explodeT += (targetExplode - explodeT) * lerpSpeed;

        const mode: CubeMode = isExperienceSection
          ? "experience"
          : isProjectsSection && focusColorKey
            ? "project-focus"
            : "normal";
        const moveIndex = applyCubeVisualState(solveP, mode, focusColorKey);

        // Emissive glow on the expanded project's claimed face (decays back
        // to 0 on every cached material when nothing is expanded).
        const nextFaceMat = focusColorKey ? getFaceMaterialForKey(focusColorKey) : null;
        if (nextFaceMat !== activeFaceMat) activeFaceMat = nextFaceMat;
        if (activeFaceMat && focusColorKey) {
          const targetColor = new THREE.Color(STICKER_COLORS[focusColorKey]);
          activeFaceMat.emissive.lerp(targetColor, 0.08);
          activeFaceMat.emissiveIntensity += (0.35 - activeFaceMat.emissiveIntensity) * 0.08;
        } else {
          getAllCachedMaterials().forEach((m) => {
            if (m.emissiveIntensity > 0.001) m.emissiveIntensity *= 0.9;
          });
        }

        const tr = getCubeTransform(keyframes, progress);

        // ── Heading-adjacent positioning ──────────────────────────────────
        // Default target = keyframe position
        let targetX = tr.pos[0];
        let targetY = tr.pos[1];
        let targetZ = tr.pos[2];

        const isMobileScreen = window.innerWidth < 768;

        // When a section is clearly active AND is in the random heading-track set,
        // snap cube to sit beside its heading (desktop) or in the upper-right clearance (mobile)
        if (readyTransitionT >= 1.0 && active.el && active.opacity > 0.6) {
          const parentSection = active.el.parentElement as HTMLElement | null;
          const sectionId = parentSection?.id ?? "";
          const heading = parentSection?.querySelector('h1, h2') as HTMLElement | null;
          if (heading && headingTrackSet.has(sectionId)) {
            const rect = heading.getBoundingClientRect();
            const onScreen = rect.top < window.innerHeight && rect.bottom > 0;
            if (onScreen) {
              if (isMobileScreen) {
                // On mobile, position in upper right corner with clearance from text
                const px = window.innerWidth * 0.82;
                const py = Math.min(window.innerHeight * 0.28, Math.max(120, rect.top));
                const [wx, wy] = screenToWorld(px, py, -0.15);
                targetX = wx;
                targetY = wy;
                targetZ = -0.15;
              } else {
                const isRight = parentSection?.classList.contains('right') ?? false;
                // Horizontal gutter: cube sits in the open opposite half
                const gutter = Math.max(72, Math.min(140, window.innerWidth * 0.11));
                const px = isRight
                  ? Math.min(rect.left - gutter, window.innerWidth * 0.24)
                  : Math.max(rect.right + gutter, window.innerWidth * 0.70);
                // Vertical: centered beside card for right-aligned sections, upper-third for left-aligned
                const py = isRight ? rect.top + rect.height * 0.50 : rect.top + rect.height * 0.35;
                const [wx, wy] = screenToWorld(px, py, 0.15);
                targetX = wx;
                targetY = wy;
                targetZ = 0.15;
              }
            }
          }
        }

        // Init smoothPos on very first ready frame
        if (!smoothPosInit) {
          smoothPosX = targetX; smoothPosY = targetY; smoothPosZ = targetZ;
          smoothPosInit = true;
        }

        const idleFloatX = prefersReducedMotion ? 0 : Math.sin(idleT * 0.38) * 0.025;
        const idleFloatY = prefersReducedMotion ? 0 : Math.sin(idleT * 0.60) * 0.04;
        const idleFloatZ = prefersReducedMotion ? 0 : Math.sin(idleT * 0.45) * 0.03;
        const idleRotX   = prefersReducedMotion ? 0 : Math.sin(idleT * 0.28) * 0.04;

        let activePos: number[];
        let activeScale = isMobileScreen ? tr.scale * 0.52 : tr.scale;
        let activeRotY  = tr.rotY;

        if (readyTransitionT < 1.0) {
          // Initial entry: sweep from center outward
          readyTransitionT += dt * 0.8;
          const t = easeInOutQuad(Math.min(1.0, readyTransitionT));
          const lerpFn = (a: number, b: number, r: number) => a + (b - a) * r;
          smoothPosX = lerpFn(0.0, targetX, t);
          smoothPosY = lerpFn(0.0, targetY, t);
          smoothPosZ = lerpFn(0.0, targetZ, t);
          activeScale = lerpFn(0.42, tr.scale, t);
          activeRotY  = lerpFn(loaderEndRotY, tr.rotY, t);
        } else if (prefersReducedMotion) {
          // Snap instead of gliding — no continuous lerp-chase motion
          smoothPosX = targetX; smoothPosY = targetY; smoothPosZ = targetZ;
        } else {
          // Continuously glide toward heading target
          const spd = 0.032;
          smoothPosX += (targetX - smoothPosX) * spd;
          smoothPosY += (targetY - smoothPosY) * spd;
          smoothPosZ += (targetZ - smoothPosZ) * spd;
        }

        // Compose final position: smooth-tracked base + organic idle float
        activePos = [
          smoothPosX + idleFloatX,
          smoothPosY + idleFloatY,
          smoothPosZ + idleFloatZ,
        ];

        rig.position.set(activePos[0], activePos[1], activePos[2]);
        rig.scale.setScalar(activeScale);
        rig.rotation.y = activeRotY;
        rig.rotation.x = idleRotX;

        // Camera softly tracks cube for parallax depth
        camera.lookAt(activePos[0] * 0.12, activePos[1] * 0.18, 0);

        if (canvas) canvas.style.opacity = "1";
        (shadowMesh.material as THREE.MeshBasicMaterial).opacity = tr.emphasis * 0.6;

        shadowMesh.position.set(rig.position.x, rig.position.y - 1.05 * activeScale, rig.position.z);
        shadowMesh.scale.setScalar(activeScale);


        if (moveLabelRef.current) {
          moveLabelRef.current.textContent = progress >= 1 ? "SOLVED" : model.solveMoves[moveIndex];
        }
        const onCount = Math.round(progress * TICK_COUNT);
        ticks.forEach((tick, i) => tick.classList.toggle("on", i < onCount));

        updateLeaderLine(active);

        // Sound trigger:
        if (moveIndex !== lastMoveIndex) {
          if (lastMoveIndex !== -1) {
            playClickSound();
          }
          lastMoveIndex = moveIndex;
        }
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(render);
    }
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", recomputeKeyframes);
      window.removeEventListener("pointermove", onPointerMove);
      muteBtn?.removeEventListener("click", onMuteClick);
      skipBtn?.removeEventListener("click", onSkipClick);
      clearTimeout(resizeTimer);
      document.documentElement.classList.remove("locked");
      attachedElements.forEach((el) => {
        el.removeEventListener("mouseenter", handleMouseEnter);
        el.removeEventListener("mouseleave", handleMouseLeave);
      });

      renderer.dispose();
      bodyGeom.dispose();
      cornerCapMat.dispose();
      clearGeometryCache();
      shadowTex.dispose();

      particleGeometry.dispose();
      particleMaterial.dispose();
      pTex.dispose();
    };
  }, []);

  return (
    <>
      <div id="custom-cursor" />
      <div id="cursor-ring" />

      <canvas ref={canvasRef} id="cube-canvas" />
      <svg id="leader-svg">
        <line ref={leaderLineRef} x1={0} y1={0} x2={0} y2={0} stroke="#00cc55" strokeWidth={1.5} strokeDasharray="4 4" opacity={0} />
        <circle ref={leaderDotRef} r={3.5} fill="#00cc55" opacity={0} />
      </svg>

      <div id="loader" ref={loaderRef}>
        <div className="loader-label" ref={loaderLabelRef}>Scrambling</div>
        <div className="loader-track">
          <div className="loader-fill" ref={loaderFillRef} />
        </div>
        <button id="skip-intro" className="skip-intro" type="button">Skip intro →</button>
      </div>

      {/* "Case file" widget — the cube's solve % and current chapter/project,
          restyled from the old hidden HUD into a visible zine-style card. */}
      <div className="hud" id="hud" ref={hudRef}>
        <div className="hud-case-tag">
          <span>Case File</span>
          <span id="hud-solve-pct">0%</span>
        </div>
        <div className="hud-row">
          <span className="hud-node" id="hud-active-node">Intro</span>
        </div>
        <div className="progress-track" ref={progressTrackRef} />
        <div className="hud-row hud-row-bottom">
          <div className="move" ref={moveLabelRef}>—</div>
          <button id="hud-mute" className="mute-btn" aria-label="Sound: Off (Click to enable)" title="Sound: Off (Click to enable)">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></svg>
          </button>
        </div>
      </div>
    </>
  );
}
