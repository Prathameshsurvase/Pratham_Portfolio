import * as THREE from "three";
import type { HomePosition } from "./engine";

export const STICKER_COLORS = {
  px: "#ef4444", // Crisp Modern Red
  nx: "#f97316", // Vibrant Sunset Orange
  py: "#ffffff", // Pure Crisp White
  ny: "#facc15", // Radiant Canary Yellow
  pz: "#10b981", // Vibrant Emerald Green
  nz: "#2563eb", // Brilliant Royal Blue
} as const;

export type FaceKey = keyof typeof STICKER_COLORS;

/** One rounded-corner colored square per sticker, baked into a texture on a
 * solid black plastic background — this IS the visible gap/border between cubies,
 * so there's no separate overlapping geometry to misalign or z-fight. */
const faceTextureCache = new Map<string, THREE.CanvasTexture>();
function getFaceTexture(hex: string | null): THREE.CanvasTexture {
  const cacheKey = hex ?? "__black__";
  const cached = faceTextureCache.get(cacheKey);
  if (cached) return cached;

  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  
  // Solid pure black chassis background (clean pitch black edges)
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, size, size);

  if (hex) {
    const pad = 24;
    const r = 22;
    const x = pad;
    const y = pad;
    const w = size - pad * 2;
    const h = size - pad * 2;
    
    // Rounded sticker facet
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fillStyle = hex;
    ctx.fill();

    // Subtle glossy top sheen for physical sticker feel
    const grad = ctx.createLinearGradient(0, y, 0, y + h * 0.55);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.32)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = grad;
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  faceTextureCache.set(cacheKey, tex);
  return tex;
}

const materialCache = new Map<string, THREE.MeshStandardMaterial>();
function getFaceMaterial(hex: string | null): THREE.MeshStandardMaterial {
  const cacheKey = hex ?? "__black__";
  const cached = materialCache.get(cacheKey);
  if (cached) return cached;
  const mat = new THREE.MeshStandardMaterial({
    map: getFaceTexture(hex),
    roughness: hex ? 0.38 : 0.85,
    metalness: 0,
  });
  materialCache.set(cacheKey, mat);
  return mat;
}

export function getAllCachedMaterials(): THREE.MeshStandardMaterial[] {
  return Array.from(materialCache.values());
}

/** The px/nx/py/ny/pz/nz ↔ home-coordinate mapping, extracted so callers
 * (e.g. the project-focus cube highlight) don't re-derive it. */
export function homeHasFaceColor(home: HomePosition, key: FaceKey): boolean {
  switch (key) {
    case "px": return home.x === 1;
    case "nx": return home.x === -1;
    case "py": return home.y === 1;
    case "ny": return home.y === -1;
    case "pz": return home.z === 1;
    case "nz": return home.z === -1;
    default: return false;
  }
}

export function getFaceMaterialForKey(key: FaceKey): THREE.MeshStandardMaterial {
  return getFaceMaterial(STICKER_COLORS[key]);
}

export function materialsForCubelet(home: HomePosition): THREE.MeshStandardMaterial[] {
  return [
    getFaceMaterial(home.x === 1 ? STICKER_COLORS.px : null),
    getFaceMaterial(home.x === -1 ? STICKER_COLORS.nx : null),
    getFaceMaterial(home.y === 1 ? STICKER_COLORS.py : null),
    getFaceMaterial(home.y === -1 ? STICKER_COLORS.ny : null),
    getFaceMaterial(home.z === 1 ? STICKER_COLORS.pz : null),
    getFaceMaterial(home.z === -1 ? STICKER_COLORS.nz : null),
  ];
}

export function makeCornerCapMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0x000000, // Pure pitch black edges and corner bevels (zero grey)
    roughness: 0.95,
    metalness: 0,
    transparent: true,
    opacity: 1,
  });
}

// ---- vector helpers (plain arrays — keeps this file framework-light and unit-testable) ----
type Vec3 = [number, number, number];
const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot = (a: Vec3, b: Vec3): number => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const scale = (a: Vec3, k: number): Vec3 => [a[0] * k, a[1] * k, a[2] * k];

/**
 * A properly tessellated rounded box: 6 flat main faces (material groups
 * 0-5, matching a plain BoxGeometry's px/nx/py/ny/pz/nz order, so the
 * sticker textures above map on unchanged) + 12 quarter-cylinder edge
 * strips + 8 spherical-octant corners, all sharing one black material
 * group (index 6).
 *
 * Critically, all rounding is carved INWARD from the box's own half-size —
 * nothing protrudes past a cubie's own bounding box, so neighboring cubies
 * can never overlap regardless of how thin the gap between them is.
 *
 * Validated headlessly before use: vertex/group count integrity, zero NaN
 * vertices, zero degenerate (zero-area) triangles, and every triangle's
 * winding order agrees with its assigned normal (so nothing renders
 * inside-out). See project notes for the validation script if this ever
 * needs to be modified.
 */
export function buildRoundedBoxGeometry(size: number, radius: number, segments: number): THREE.BufferGeometry {
  const s = size / 2;
  const r = Math.min(radius, size / 2 - 0.005);
  const inner = s - r;
  const seg = Math.max(1, segments);

  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const groups: { start: number; count: number; materialIndex: number }[] = [];
  let vertCount = 0;

  function pushTriAuto(
    P0: Vec3, N0: Vec3, UV0: [number, number],
    P1: Vec3, N1: Vec3, UV1: [number, number],
    P2: Vec3, N2: Vec3, UV2: [number, number],
  ) {
    const faceN = cross(sub(P1, P0), sub(P2, P0));
    const refN = add(add(N0, N1), N2);
    if (dot(faceN, refN) < 0) {
      [P1, P2] = [P2, P1];
      [N1, N2] = [N2, N1];
      [UV1, UV2] = [UV2, UV1];
    }
    for (const [p, n, uv] of [[P0, N0, UV0], [P1, N1, UV1], [P2, N2, UV2]] as const) {
      positions.push(p[0], p[1], p[2]);
      normals.push(n[0], n[1], n[2]);
      uvs.push(uv[0], uv[1]);
      vertCount++;
    }
  }

  const FACES: { key: FaceKey; normal: Vec3; u: Vec3; v: Vec3 }[] = [
    { key: "px", normal: [1, 0, 0], u: [0, 1, 0], v: [0, 0, 1] },
    { key: "nx", normal: [-1, 0, 0], u: [0, 0, 1], v: [0, 1, 0] },
    { key: "py", normal: [0, 1, 0], u: [0, 0, 1], v: [1, 0, 0] },
    { key: "ny", normal: [0, -1, 0], u: [1, 0, 0], v: [0, 0, 1] },
    { key: "pz", normal: [0, 0, 1], u: [1, 0, 0], v: [0, 1, 0] },
    { key: "nz", normal: [0, 0, -1], u: [0, 1, 0], v: [1, 0, 0] },
  ];

  // 6 flat main faces — bounded by 'inner', not the full half-size, since
  // beyond that the surface curves away into the rounded edges
  FACES.forEach((f, faceIndex) => {
    const groupStart = vertCount;
    const center = scale(f.normal, s);
    const corners: [number, number][] = [[-inner, -inner], [inner, -inner], [inner, inner], [-inner, inner]];
    const world = corners.map(([u, v]) => add(add(center, scale(f.u, u)), scale(f.v, v)));
    const uvLocal: [number, number][] = corners.map(([u, v]) => [
      (u + inner) / (2 * inner) || 0,
      (v + inner) / (2 * inner) || 0,
    ]);
    pushTriAuto(world[0], f.normal, uvLocal[0], world[1], f.normal, uvLocal[1], world[2], f.normal, uvLocal[2]);
    pushTriAuto(world[0], f.normal, uvLocal[0], world[2], f.normal, uvLocal[2], world[3], f.normal, uvLocal[3]);
    groups.push({ start: groupStart, count: vertCount - groupStart, materialIndex: faceIndex });
  });

  const blackStart = vertCount;
  const AXES: Record<"x" | "y" | "z", Vec3> = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
  const AXIS_KEYS: ("x" | "y" | "z")[] = ["x", "y", "z"];

  // 12 rounded edges — quarter-cylinder strips connecting adjacent faces
  AXIS_KEYS.forEach((A) => {
    const [B, C] = AXIS_KEYS.filter((k) => k !== A);
    [-1, 1].forEach((sB) => [-1, 1].forEach((sC) => {
      const centerBC = add(scale(AXES[B], sB * inner), scale(AXES[C], sC * inner));
      for (let i = 0; i < seg; i++) {
        const t0 = (i / seg) * (Math.PI / 2);
        const t1 = ((i + 1) / seg) * (Math.PI / 2);
        const rimPoint = (t: number, aVal: number): [Vec3, Vec3] => {
          const dir = add(scale(AXES[B], sB * Math.cos(t)), scale(AXES[C], sC * Math.sin(t)));
          const p = add(add(centerBC, scale(dir, r)), scale(AXES[A], aVal));
          return [p, dir];
        };
        const [p00, n00] = rimPoint(t0, -inner);
        const [p01, n01] = rimPoint(t0, inner);
        const [p10, n10] = rimPoint(t1, -inner);
        const [p11, n11] = rimPoint(t1, inner);
        pushTriAuto(p00, n00, [0, 0], p10, n10, [0, 0], p11, n11, [0, 0]);
        pushTriAuto(p00, n00, [0, 0], p11, n11, [0, 0], p01, n01, [0, 0]);
      }
    }));
  });

  // 8 rounded corners — spherical octants blending the 3 adjacent edges together
  [-1, 1].forEach((sx) => [-1, 1].forEach((sy) => [-1, 1].forEach((sz) => {
    const center: Vec3 = [sx * inner, sy * inner, sz * inner];
    const dirAt = (theta: number, phi: number): Vec3 => {
      const x = Math.cos(theta) * Math.sin(phi);
      const y = Math.sin(theta) * Math.sin(phi);
      const z = Math.cos(phi);
      return [sx * x, sy * y, sz * z];
    };
    for (let i = 0; i < seg; i++) {
      for (let j = 0; j < seg; j++) {
        const t0 = (i / seg) * (Math.PI / 2);
        const t1 = ((i + 1) / seg) * (Math.PI / 2);
        const p0 = (j / seg) * (Math.PI / 2);
        const p1 = ((j + 1) / seg) * (Math.PI / 2);
        const d00 = dirAt(t0, p0);
        const d01 = dirAt(t0, p1);
        const d10 = dirAt(t1, p0);
        const d11 = dirAt(t1, p1);
        const P = (d: Vec3): Vec3 => add(center, scale(d, r));
        // phi=0 (j===0) collapses all theta to the same pole point, so the
        // first triangle of that quad would be degenerate — skip it
        if (j !== 0) pushTriAuto(P(d00), d00, [0, 0], P(d10), d10, [0, 0], P(d11), d11, [0, 0]);
        pushTriAuto(P(d00), d00, [0, 0], P(d11), d11, [0, 0], P(d01), d01, [0, 0]);
      }
    }
  })));
  groups.push({ start: blackStart, count: vertCount - blackStart, materialIndex: 6 });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  groups.forEach((g) => geo.addGroup(g.start, g.count, g.materialIndex));
  return geo;
}

export function clearGeometryCache() {
  materialCache.forEach((m) => {
    m.map?.dispose();
    m.dispose();
  });
  materialCache.clear();
  faceTextureCache.forEach((t) => t.dispose());
  faceTextureCache.clear();
}

