/**
 * Ant Colony Sim - 進入點與主迴圈
 * 對應 DEV_GUIDE Step 0 ~ 7
 */

import { Game } from './game/Game';
import { drawAll } from './render/Renderer';
import { MAP_COLS, MAP_ROWS } from './game/Map';

const TILE = 8;
const CANVAS_WIDTH = MAP_COLS * TILE;
const CANVAS_HEIGHT = MAP_ROWS * TILE;

let game: Game;
let gameSpeed: 0 | 1 | 2 = 1;
let lastTime = 0;
let acc = 0;

function initCanvas(): HTMLCanvasElement {
  const container = document.getElementById('game-container')!;
  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_WIDTH;
  canvas.height = CANVAS_HEIGHT;
  container.appendChild(canvas);
  return canvas;
}

function gameUpdate(dt: number): void {
  game.update(dt);
}

function gameDraw(ctx: CanvasRenderingContext2D): void {
  drawAll(
    ctx,
    game.getMap(),
    game.getPheromone(),
    game.getNest(),
    game.getFoods(),
    game.getAnts(),
    game.getRedAnts(),
    game.getSpiders()
  );
  const stats = game.getStats();
  const foodEl = document.getElementById('food-count');
  const antEl = document.getElementById('ant-count');
  const workerEl = document.getElementById('worker-count');
  const soldierEl = document.getElementById('soldier-count');
  const larvaEl = document.getElementById('larva-count');
  if (foodEl) foodEl.textContent = String(stats.food);
  if (antEl) antEl.textContent = String(stats.ants);
  if (workerEl) workerEl.textContent = String(stats.workers);
  if (soldierEl) soldierEl.textContent = String(stats.soldiers);
  if (larvaEl) larvaEl.textContent = String(stats.larva);
}

function loop(time: number): void {
  const dt = Math.min((time - lastTime) / 1000, 0.1);
  lastTime = time;

  const canvas = document.querySelector('canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (gameSpeed === 0) {
    gameDraw(ctx);
    requestAnimationFrame(loop);
    return;
  }

  acc += dt * gameSpeed;
  const step = 1 / 60;
  while (acc >= step) {
    gameUpdate(step);
    acc -= step;
  }

  gameDraw(ctx);
  requestAnimationFrame(loop);
}

function bindSpeedButtons(): void {
  document.getElementById('btn-pause')?.addEventListener('click', () => {
    gameSpeed = 0;
    toggleActive('btn-pause');
  });
  document.getElementById('btn-1x')?.addEventListener('click', () => {
    gameSpeed = 1;
    toggleActive('btn-1x');
  });
  document.getElementById('btn-2x')?.addEventListener('click', () => {
    gameSpeed = 2;
    toggleActive('btn-2x');
  });
  document.getElementById('btn-more-worker')?.addEventListener('click', () => {
    const nest = game.getNest();
    nest.workerRatio = Math.min(1, nest.workerRatio + 0.15);
  });
  document.getElementById('btn-more-soldier')?.addEventListener('click', () => {
    const nest = game.getNest();
    nest.workerRatio = Math.max(0, nest.workerRatio - 0.15);
  });
}

function toggleActive(id: string): void {
  document.querySelector('#hud button.active')?.classList.remove('active');
  document.getElementById(id)?.classList.add('active');
}

function main(): void {
  game = new Game();
  initCanvas();
  bindSpeedButtons();
  requestAnimationFrame(loop);
}

main();
