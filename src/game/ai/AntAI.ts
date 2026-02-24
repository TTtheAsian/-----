/**
 * 螞蟻行為：跟隨費洛蒙、留下費洛蒙、覓食與回巢
 * DEV_GUIDE Step 4, 5, 6
 */

import type { GameMap } from '../Map';
import type { PheromoneGrid } from '../Pheromone';
import type { Ant } from '../entities/Ant';
import type { Nest } from '../entities/Nest';
import type { Food } from '../entities/Food';

const DX = [0, 1, 0, -1];
const DY = [-1, 0, 1, 0];

function randomInt(max: number): number {
  return Math.floor(Math.random() * max);
}

export function decideNextCell(
  ant: Ant,
  map: GameMap,
  pheromone: PheromoneGrid,
  nest: Nest,
  foods: Food[]
): { nx: number; ny: number } {
  if (ant.caste !== 'worker') return { nx: ant.gx, ny: ant.gy };
  const type = ant.state === 'seeking_food' ? 'to_food' : 'to_nest';
  let best = -1;
  const candidates: { x: number; y: number; strength: number }[] = [];

  for (let i = 0; i < 4; i++) {
    const nx = ant.gx + DX[i];
    const ny = ant.gy + DY[i];
    if (!map.isWalkable(nx, ny)) continue;
    const strength = pheromone.getStrength(nx, ny, type);
    if (strength > 0) candidates.push({ x: nx, y: ny, strength });
    if (strength > best) best = strength;
  }

  if (candidates.length > 0) {
    const bestCandidates = candidates.filter((c) => c.strength >= best * 0.9);
    const chosen = bestCandidates[randomInt(bestCandidates.length)];
    return { nx: chosen.x, ny: chosen.y };
  }

  // 隨機移動
  const options: { x: number; y: number }[] = [];
  for (let i = 0; i < 4; i++) {
    const nx = ant.gx + DX[i];
    const ny = ant.gy + DY[i];
    if (map.isWalkable(nx, ny)) options.push({ x: nx, y: ny });
  }
  if (options.length === 0) return { nx: ant.gx, ny: ant.gy };
  return options[randomInt(options.length)];
}

export function tryPickFood(ant: Ant, foods: Food[]): void {
  if (ant.caste !== 'worker' || ant.state !== 'seeking_food' || ant.carryAmount > 0) return;
  const here = foods.find((f) => f.gx === ant.gx && f.gy === ant.gy && !f.isEmpty());
  if (!here) return;
  const taken = here.take(1);
  if (taken > 0) {
    ant.carryAmount = taken;
    ant.state = 'carrying_food';
  }
}

export function tryDropAtNest(ant: Ant, nest: Nest): void {
  if (ant.caste !== 'worker' || ant.state !== 'carrying_food' || ant.carryAmount <= 0) return;
  if (ant.gx !== nest.gx || ant.gy !== nest.gy) return;
  nest.addFood(ant.carryAmount);
  ant.carryAmount = 0;
  ant.state = 'seeking_food';
}

export function depositPheromone(ant: Ant, pheromone: PheromoneGrid): void {
  if (ant.caste !== 'worker') return;
  if (ant.state === 'seeking_food') {
    pheromone.add(ant.gx, ant.gy, 'to_nest');
  } else {
    pheromone.add(ant.gx, ant.gy, 'to_food');
  }
}
