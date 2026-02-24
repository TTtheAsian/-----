/**
 * 繪製地圖、費洛蒙、巢穴、食物、螞蟻、紅蟻、蜘蛛
 * DEV_GUIDE Step 1, 3, 7；Phase 2
 */

import { MAP_COLS, MAP_ROWS } from '../game/Map';
import type { GameMap } from '../game/Map';
import type { PheromoneGrid } from '../game/Pheromone';
import type { Nest } from '../game/entities/Nest';
import type { Food } from '../game/entities/Food';
import type { Ant } from '../game/entities/Ant';
import type { RedAnt } from '../game/entities/RedAnt';
import type { Spider } from '../game/entities/Spider';

const TILE = 8;

export function drawMap(ctx: CanvasRenderingContext2D, map: GameMap): void {
  ctx.fillStyle = '#2d4a2d';
  ctx.fillRect(0, 0, MAP_COLS * TILE, MAP_ROWS * TILE);
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      if (map.getTile(x, y) === 'obstacle') {
        ctx.fillStyle = '#3d3d3d';
        ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
    }
  }
}

export function drawPheromone(ctx: CanvasRenderingContext2D, pheromone: PheromoneGrid): void {
  const toFood = pheromone.getToFoodGrid();
  const toNest = pheromone.getToNestGrid();
  for (let y = 0; y < MAP_ROWS; y++) {
    for (let x = 0; x < MAP_COLS; x++) {
      const f = toFood[y][x];
      const n = toNest[y][x];
      if (f > 0.02) {
        ctx.fillStyle = `rgba(255, 80, 80, ${Math.min(0.6, f)})`;
        ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
      if (n > 0.02) {
        ctx.fillStyle = `rgba(80, 80, 255, ${Math.min(0.6, n)})`;
        ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
      }
    }
  }
}

export function drawNest(ctx: CanvasRenderingContext2D, nest: Nest): void {
  ctx.fillStyle = '#4a3728';
  ctx.beginPath();
  ctx.arc((nest.gx + 0.5) * TILE, (nest.gy + 0.5) * TILE, TILE * 0.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#2a1a10';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function drawFood(ctx: CanvasRenderingContext2D, food: Food): void {
  if (food.isEmpty()) return;
  const alpha = 0.5 + (food.amount / 50) * 0.5;
  ctx.fillStyle = `rgba(255, 220, 100, ${alpha})`;
  ctx.beginPath();
  ctx.arc((food.gx + 0.5) * TILE, (food.gy + 0.5) * TILE, TILE * 0.5, 0, Math.PI * 2);
  ctx.fill();
}

export function drawAnt(ctx: CanvasRenderingContext2D, ant: Ant): void {
  if (ant.caste === 'soldier') {
    ctx.fillStyle = '#6b2d2d';
  } else {
    ctx.fillStyle = ant.state === 'carrying_food' ? '#1a1a1a' : '#333';
  }
  ctx.beginPath();
  ctx.arc((ant.gx + 0.5) * TILE, (ant.gy + 0.5) * TILE, TILE * 0.35, 0, Math.PI * 2);
  ctx.fill();
}

export function drawRedAnt(ctx: CanvasRenderingContext2D, red: RedAnt): void {
  ctx.fillStyle = '#c03030';
  ctx.beginPath();
  ctx.arc((red.gx + 0.5) * TILE, (red.gy + 0.5) * TILE, TILE * 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8b2020';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function drawSpider(ctx: CanvasRenderingContext2D, spider: Spider): void {
  ctx.fillStyle = '#2d1a2d';
  ctx.beginPath();
  ctx.arc((spider.gx + 0.5) * TILE, (spider.gy + 0.5) * TILE, TILE * 0.55, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4a3040';
  ctx.lineWidth = 1;
  ctx.stroke();
}

export function drawAll(
  ctx: CanvasRenderingContext2D,
  map: GameMap,
  pheromone: PheromoneGrid,
  nest: Nest,
  foods: Food[],
  ants: Ant[],
  redAnts: RedAnt[],
  spiders: Spider[]
): void {
  drawMap(ctx, map);
  drawPheromone(ctx, pheromone);
  foods.forEach((f) => drawFood(ctx, f));
  drawNest(ctx, nest);
  redAnts.forEach((r) => drawRedAnt(ctx, r));
  spiders.forEach((s) => drawSpider(ctx, s));
  ants.forEach((a) => drawAnt(ctx, a));
}
