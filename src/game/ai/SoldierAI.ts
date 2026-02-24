/**
 * 兵蟻行為：朝最近紅蟻移動，否則隨機巡邏
 * Phase 2.1
 */

import type { GameMap } from '../Map';
import type { Ant } from '../entities/Ant';
import type { RedAnt } from '../entities/RedAnt';

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];
const DETECT_RANGE = 6;

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

function manhattan(ax: number, ay: number, bx: number, by: number): number {
  return Math.abs(ax - bx) + Math.abs(ay - by);
}

export function decideSoldierNextCell(
  ant: Ant,
  map: GameMap,
  redAnts: RedAnt[]
): { nx: number; ny: number } {
  let nearest: RedAnt | null = null;
  let bestDist = DETECT_RANGE + 1;
  for (const r of redAnts) {
    const d = manhattan(ant.gx, ant.gy, r.gx, r.gy);
    if (d < bestDist) {
      bestDist = d;
      nearest = r;
    }
  }
  if (nearest) {
    let best = -1;
    let bestNx = ant.gx;
    let bestNy = ant.gy;
    for (let i = 0; i < 4; i++) {
      const nx = ant.gx + DX[i];
      const ny = ant.gy + DY[i];
      if (!map.isWalkable(nx, ny)) continue;
      const d = manhattan(nx, ny, nearest.gx, nearest.gy);
      if (d < bestDist) {
        bestDist = d;
        best = i;
        bestNx = nx;
        bestNy = ny;
      }
    }
    if (best >= 0) return { nx: bestNx, ny: bestNy };
  }
  const options: { x: number; y: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const nx = ant.gx + DX[i];
    const ny = ant.gy + DY[i];
    if (map.isWalkable(nx, ny)) options.push({ x: nx, y: ny });
  }
  if (options.length === 0) return { nx: ant.gx, ny: ant.gy };
  return options[randomInt(options.length)];
}
