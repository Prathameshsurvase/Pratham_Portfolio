export interface SectionSpec {
  id: string;
  pos: [number, number, number];
  scale: number;
  rot: [number, number]; // [holdStartRotY, holdEndRotY] — different values = slow showcase spin during hold
  emphasis: number;
}

/**
 * Each section now has a UNIQUE 3D position:
 *   x — left / center / right screen placement
 *   y — vertical lift (positive = higher on screen, beside the heading)
 *   z — depth (positive = closer to camera, negative = pushed back)
 *
 * The cube arcs through all 3 axes between sections, creating a dramatic
 * cinematic journey instead of a flat left↔right ping-pong.
 *
 * rot[0] ≠ rot[1] = slow showcase rotation WHILE the user reads that section.
 */
export const SECTION_SPECS: SectionSpec[] = [
  // Hero: upper-right — content is LEFT, cube floats in the right half
  { id: "sec-hero",          pos: [ 1.45,  0.45,  0.20], scale: 0.65, rot: [0.4,  1.2],  emphasis: 1.00 },
  // Tools: lower-left — content is RIGHT, cube sits in the left half
  { id: "sec-tools",         pos: [-1.55, -0.25, -0.20], scale: 0.55, rot: [1.8,  1.8],  emphasis: 0.95 },
  // Experience: center-upper — cube explodes out anyway
  { id: "sec-experience",    pos: [ 0.10,  0.40,  0.10], scale: 0.62, rot: [2.6,  3.8],  emphasis: 0.95 },
  // Projects: left-center — content is RIGHT, cube stays clearly left
  { id: "sec-projects",      pos: [-1.50, -0.15, -0.10], scale: 0.55, rot: [4.2,  4.2],  emphasis: 0.95 },
  // CTA: right-upper — content is LEFT, cube in right half
  { id: "sec-cta",           pos: [ 1.40,  0.40,  0.20], scale: 0.65, rot: [4.8,  6.0],  emphasis: 1.00 },
  // Footer spacer: drops to lower-center, still clearly visible
  { id: "sec-footer-spacer", pos: [ 0.00, -0.50, -0.40], scale: 0.55, rot: [6.2,  6.2],  emphasis: 0.85 },
];

export interface Keyframe {
  p: number;
  pos: [number, number, number];
  scale: number;
  rotY: number;
  emphasis: number;
}

export interface CubeTransform {
  pos: [number, number, number];
  scale: number;
  rotY: number;
  emphasis: number;
}

const DEFAULT_TRANSFORM: CubeTransform = { pos: [0, 0.1, 0], scale: 1, rotY: 0, emphasis: 1 };

/**
 * Builds keyframes from real section DOM positions.
 * Inserts an ARC WAYPOINT between every adjacent pair of sections so the
 * cube swings through a dramatic mid-point rather than traveling in a
 * straight line.  The arc lifts/drops the Y and pulls/pushes Z halfway
 * between the two hold positions.
 */
export function buildKeyframes(specs: SectionSpec[] = SECTION_SPECS): Keyframe[] {
  if (typeof window === "undefined") return [];
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable <= 0) return [];

  const margin = 0.016;
  const holdFrames: (Keyframe & { specIdx: number })[] = [];

  specs.forEach((spec, specIdx) => {
    const el = document.getElementById(spec.id);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const top    = rect.top + window.scrollY;
    const bottom = top + rect.height;
    const startFrac = Math.max(0, top    / scrollable);
    const endFrac   = Math.min(1, bottom / scrollable);
    const holdStart = Math.min(startFrac + margin, endFrac);
    const holdEnd   = Math.max(endFrac   - margin, holdStart);
    holdFrames.push({ p: holdStart, pos: spec.pos, scale: spec.scale, rotY: spec.rot[0], emphasis: spec.emphasis, specIdx });
    holdFrames.push({ p: holdEnd,   pos: spec.pos, scale: spec.scale, rotY: spec.rot[1], emphasis: spec.emphasis, specIdx });
  });

  holdFrames.sort((a, b) => a.p - b.p);

  // Insert arc waypoints between consecutive hold-end and hold-start frames
  const frames: Keyframe[] = [];
  for (let i = 0; i < holdFrames.length; i++) {
    const curr = holdFrames[i];
    frames.push({ p: curr.p, pos: curr.pos, scale: curr.scale, rotY: curr.rotY, emphasis: curr.emphasis });

    // If next frame belongs to a DIFFERENT section, inject a mid arc
    if (i < holdFrames.length - 1) {
      const next = holdFrames[i + 1];
      if (curr.specIdx !== next.specIdx) {
        const midP = (curr.p + next.p) / 2;
        // Arc: average X, swing Y to opposite direction, average Z with extra push
        const arcX = (curr.pos[0] + next.pos[0]) / 2;
        const arcY = -(curr.pos[1] + next.pos[1]) / 2 * 0.6; // swing opposite Y
        const arcZ = (curr.pos[2] + next.pos[2]) / 2 - 0.5;  // pull back during travel
        const arcScale = Math.min(curr.scale, next.scale) * 0.85; // shrink mid-travel
        const arcRotY  = (curr.rotY + next.rotY) / 2;
        const arcEmphasis = Math.min(curr.emphasis, next.emphasis) * 0.8;
        frames.push({
          p: midP,
          pos: [arcX, arcY, arcZ],
          scale: arcScale,
          rotY: arcRotY,
          emphasis: arcEmphasis,
        });
      }
    }
  }

  frames.sort((a, b) => a.p - b.p);
  return frames;
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}
function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function getCubeTransform(keyframes: Keyframe[], p: number): CubeTransform {
  if (!keyframes.length) return DEFAULT_TRANSFORM;
  if (p <= keyframes[0].p) return keyframes[0];
  const last = keyframes[keyframes.length - 1];
  if (p >= last.p) return last;

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (p >= a.p && p <= b.p) {
      const span = b.p - a.p;
      const t = span > 0 ? smoothstep((p - a.p) / span) : 0;
      return {
        pos: [lerp(a.pos[0], b.pos[0], t), lerp(a.pos[1], b.pos[1], t), lerp(a.pos[2], b.pos[2], t)],
        scale: lerp(a.scale, b.scale, t),
        rotY: lerp(a.rotY, b.rotY, t),
        emphasis: lerp(a.emphasis, b.emphasis, t),
      };
    }
  }
  return last;
}

export function getScrollProgress(): number {
  if (typeof window === "undefined") return 0;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
}
