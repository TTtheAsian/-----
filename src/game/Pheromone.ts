/**
 * 費洛蒙層：覓食 / 回巢，蒸發與強化
 * DEV_GUIDE Step 3
 */

import { MAP_COLS, MAP_ROWS } from './Map';

export type PheromoneType = 'to_food' | 'to_nest';

const MAX_STRENGTH = 1;
const EVAPORATION = 0.995;
const DEPOSIT = 0.15;

export class PheromoneGrid {
  private toFood: number[][] = [];
  private toNest: number[][] = [];

  constructor() {
    for (let y = 0; y < MAP_ROWS; y++) {
      this.toFood[y] = new Array(MAP_COLS).fill(0);
      this.toNest[y] = new Array(MAP_COLS).fill(0);
    }
  }

  evaporate(): void {
    for (let y = 0; y < MAP_ROWS; y++) {
      for (let x = 0; x < MAP_COLS; x++) {
        this.toFood[y][x] *= EVAPORATION;
        this.toNest[y][x] *= EVAPORATION;
      }
    }
  }

  add(x: number, y: number, type: PheromoneType, amount: number = DEPOSIT): void {
    if (x < 0 || x >= MAP_COLS || y < 0 || y >= MAP_ROWS) return;
    if (type === 'to_food') {
      this.toFood[y][x] = Math.min(MAX_STRENGTH, this.toFood[y][x] + amount);
    } else {
      this.toNest[y][x] = Math.min(MAX_STRENGTH, this.toNest[y][x] + amount);
    }
  }

  getStrength(x: number, y: number, type: PheromoneType): number {
    if (x < 0 || x >= MAP_COLS || y < 0 || y >= MAP_ROWS) return 0;
    return type === 'to_food' ? this.toFood[y][x] : this.toNest[y][x];
  }

  getToFoodGrid(): number[][] {
    return this.toFood;
  }

  getToNestGrid(): number[][] {
    return this.toNest;
  }
}
