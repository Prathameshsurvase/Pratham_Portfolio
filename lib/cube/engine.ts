import * as THREE from "three";

export type MoveName = "U" | "U'" | "D" | "D'" | "L" | "L'" | "R" | "R'" | "F" | "F'" | "B" | "B'";
type Axis = "x" | "y" | "z";

interface MoveDef {
  axis: Axis;
  layer: -1 | 1;
  angle: number;
}

const HALF_PI = Math.PI / 2;

export const MOVES: Record<MoveName, MoveDef> = {
  "U": { axis: "y", layer: 1, angle: -HALF_PI },
  "U'": { axis: "y", layer: 1, angle: HALF_PI },
  "D": { axis: "y", layer: -1, angle: HALF_PI },
  "D'": { axis: "y", layer: -1, angle: -HALF_PI },
  "L": { axis: "x", layer: -1, angle: HALF_PI },
  "L'": { axis: "x", layer: -1, angle: -HALF_PI },
  "R": { axis: "x", layer: 1, angle: -HALF_PI },
  "R'": { axis: "x", layer: 1, angle: HALF_PI },
  "F": { axis: "z", layer: 1, angle: -HALF_PI },
  "F'": { axis: "z", layer: 1, angle: HALF_PI },
  "B": { axis: "z", layer: -1, angle: HALF_PI },
  "B'": { axis: "z", layer: -1, angle: -HALF_PI },
};

export const MOVE_NAMES = Object.keys(MOVES) as MoveName[];

export function inverseMove(move: MoveName): MoveName {
  return (move.endsWith("'") ? move.slice(0, -1) : move + "'") as MoveName;
}

export const AXIS_VEC: Record<Axis, THREE.Vector3> = {
  x: new THREE.Vector3(1, 0, 0),
  y: new THREE.Vector3(0, 1, 0),
  z: new THREE.Vector3(0, 0, 1),
};

export interface HomePosition {
  x: -1 | 0 | 1;
  y: -1 | 0 | 1;
  z: -1 | 0 | 1;
}

export interface Cubelet {
  home: HomePosition;
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
}

export interface CubeletState {
  pos: THREE.Vector3;
  quat: THREE.Quaternion;
}

export function freshCubelets(): Cubelet[] {
  const cubelets: Cubelet[] = [];
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        cubelets.push({
          home: { x: x as -1 | 0 | 1, y: y as -1 | 0 | 1, z: z as -1 | 0 | 1 },
          pos: new THREE.Vector3(x, y, z),
          quat: new THREE.Quaternion(),
        });
      }
    }
  }
  return cubelets;
}

export function applyMove(cubelets: Cubelet[], moveName: MoveName): void {
  const m = MOVES[moveName];
  const axisVec = AXIS_VEC[m.axis];
  const q = new THREE.Quaternion().setFromAxisAngle(axisVec, m.angle);
  cubelets.forEach((c) => {
    const coord = m.axis === "x" ? c.pos.x : m.axis === "y" ? c.pos.y : c.pos.z;
    if (Math.round(coord) === m.layer) {
      c.pos.applyAxisAngle(axisVec, m.angle);
      c.pos.x = Math.round(c.pos.x);
      c.pos.y = Math.round(c.pos.y);
      c.pos.z = Math.round(c.pos.z);
      c.quat.premultiply(q);
    }
  });
}

function cloneState(cubelets: Cubelet[]): CubeletState[] {
  return cubelets.map((c) => ({ pos: c.pos.clone(), quat: c.quat.clone() }));
}

export interface SolveModel {
  scrambleMoves: MoveName[];
  solveMoves: MoveName[];
  states: CubeletState[][]; // states[0] = scrambled, states[N] = solved
  totalMoves: number;
}

/**
 * Builds a fresh random scramble + its exact solve (the true inverse of the
 * scramble, applied in reverse order — a legitimate real solve, not a
 * decorative transition). Precomputes every intermediate state so the UI
 * can scrub to any progress value (0 = scrambled, 1 = solved) without
 * re-simulating moves each frame.
 */
export function buildSolveModel(scrambleLength = 24): SolveModel {
  const scrambleMoves: MoveName[] = [];
  let lastAxis: Axis | null = null;
  for (let i = 0; i < scrambleLength; i++) {
    const candidates = MOVE_NAMES.filter((n) => MOVES[n].axis !== lastAxis);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    scrambleMoves.push(pick);
    lastAxis = MOVES[pick].axis;
  }
  const solveMoves = scrambleMoves.slice().reverse().map(inverseMove);

  const cubelets = freshCubelets();
  scrambleMoves.forEach((m) => applyMove(cubelets, m));

  const states: CubeletState[][] = [cloneState(cubelets)];
  solveMoves.forEach((m) => {
    applyMove(cubelets, m);
    states.push(cloneState(cubelets));
  });

  return { scrambleMoves, solveMoves, states, totalMoves: solveMoves.length };
}

export interface SolveFrame {
  moveIndex: number;
  t: number;
  base: CubeletState[];
  move: MoveDef;
}

/** Given progress in [0,1], returns which move is active and how far through it (t in [0,1]). */
export function getSolveFrame(model: SolveModel, progress: number): SolveFrame {
  const clamped = Math.min(1, Math.max(0, progress));
  const exact = clamped * model.totalMoves;
  const moveIndex = Math.min(model.totalMoves - 1, Math.floor(exact));
  const t = clamped >= 1 ? 1 : exact - moveIndex;
  return { moveIndex, t, base: model.states[moveIndex], move: MOVES[model.solveMoves[moveIndex]] };
}
