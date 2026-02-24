/**
 * 紅蟻行為：朝巢穴方向移動（進攻）
 * Phase 2.1
 */

import type { GameMap } from '../Map';
import type { RedAnt } from '../entities/RedAnt';
import type { Nest } from '../entities/Nest';

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

export function decideRedAntNextCell(
  red: RedAnt,
  map: GameMap,
  nest: Nest
): { nx: number; ny: number } {
  let bestDist = 1e9;
  let bestNx = red.gx;
  let bestNy = red.gy;
  for (let i = 0; i < 4; i++) {
    const nx = red.gx + DX[i];
    const ny = red.gy + DY[i];
    if (!map.isWalkable(nx, ny)) continue;
    const d = (nx - nest.gx) ** 2 + (ny - nest.gy) ** 2;
    if (d < bestDist) {
      bestDist = d;
      bestNx = nx;
      bestNy = ny;
    }
  }
  return { nx: bestNx, ny: bestNy };
}
