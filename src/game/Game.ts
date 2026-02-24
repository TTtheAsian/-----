/**
 * 遊戲狀態與更新、繪圖協調
 * DEV_GUIDE Step 1~7；Phase 2 兵蟻、幼蟲、天敵
 */

import { GameMap, MAP_COLS, MAP_ROWS } from './Map';
import { PheromoneGrid } from './Pheromone';
import { Nest, Food, Ant, RedAnt, Spider } from './entities/index';
import { decideNextCell, tryPickFood, tryDropAtNest, depositPheromone } from './ai/AntAI';
import { decideSoldierNextCell } from './ai/SoldierAI';
import { decideRedAntNextCell } from './ai/RedAntAI';

const ANT_MOVE_INTERVAL = 0.15;
const INITIAL_WORKERS = 10;
const INITIAL_SOLDIERS = 2;
const FOOD_PER_PILE = 50;
const SOLDIER_HP = 2;
const RED_ANT_HP = 2;
const RED_ANT_SPAWN_INTERVAL = 120; // ticks 後再生成一隻（可選）

export class Game {
  readonly map: GameMap;
  readonly pheromone: PheromoneGrid;
  readonly nest: Nest;
  readonly foods: Food[] = [];
  readonly ants: Ant[] = [];
  readonly redAnts: RedAnt[] = [];
  readonly spiders: Spider[] = [];
  private moveAcc = 0;
  private redSpawnAcc = 0;
  private tickCount = 0;

  constructor() {
    this.map = new GameMap();
    for (let x = 20; x <= 24; x++) this.map.setTile(x, 25, 'obstacle');
    for (let y = 30; y <= 34; y++) this.map.setTile(50, y, 'obstacle');
    this.pheromone = new PheromoneGrid();
    this.nest = new Nest(Math.floor(MAP_COLS / 2), Math.floor(MAP_ROWS / 2), 0);
    this.nest.larvaCount = 5;
    this.nest.workerRatio = 0.8;

    this.foods.push(new Food(10, 10, FOOD_PER_PILE));
    this.foods.push(new Food(MAP_COLS - 11, 10, FOOD_PER_PILE));
    this.foods.push(new Food(10, MAP_ROWS - 11, FOOD_PER_PILE));
    this.foods.push(new Food(MAP_COLS - 11, MAP_ROWS - 11, FOOD_PER_PILE));
    this.foods.push(new Food(MAP_COLS / 2, 8, FOOD_PER_PILE));

    const cx = this.nest.gx;
    const cy = this.nest.gy;
    for (let i = 0; i < INITIAL_WORKERS; i++) {
      const dx = (i % 3) - 1;
      const dy = Math.floor(i / 3) - 1;
      this.ants.push(new Ant(cx + dx, cy + dy, 'worker', 'seeking_food', 0, 1));
    }
    for (let i = 0; i < INITIAL_SOLDIERS; i++) {
      this.ants.push(new Ant(cx + 2, cy + (i % 2), 'soldier', 'patrol', 0, SOLDIER_HP));
    }

    this.redAnts.push(new RedAnt(8, 8, RED_ANT_HP));
    this.redAnts.push(new RedAnt(10, 8, RED_ANT_HP));
    this.redAnts.push(new RedAnt(12, 8, RED_ANT_HP));

    this.spiders.push(new Spider(18, 12, false));
    this.spiders.push(new Spider(MAP_COLS - 20, MAP_ROWS - 18, true));
  }

  update(dt: number): void {
    this.pheromone.evaporate();
    this.moveAcc += dt;
    this.redSpawnAcc += 1;
    while (this.moveAcc >= ANT_MOVE_INTERVAL) {
      this.moveAcc -= ANT_MOVE_INTERVAL;
      this.tickCount += 1;
      if (this.tickCount % 60 === 0) this.nest.larvaCount += 1;
      this.resolveCombat();
      this.resolveSpiderKills();
      for (const ant of this.ants) {
        if (ant.caste === 'worker') {
          tryDropAtNest(ant, this.nest);
          tryPickFood(ant, this.foods);
          const { nx, ny } = decideNextCell(ant, this.map, this.pheromone, this.nest, this.foods);
          ant.gx = nx;
          ant.gy = ny;
          depositPheromone(ant, this.pheromone);
        } else {
          const { nx, ny } = decideSoldierNextCell(ant, this.map, this.redAnts);
          ant.gx = nx;
          ant.gy = ny;
        }
      }
      for (const red of this.redAnts) {
        const { nx, ny } = decideRedAntNextCell(red, this.map, this.nest);
        red.gx = nx;
        red.gy = ny;
      }
      this.moveSpiders();
      this.growLarva();
      for (let i = this.foods.length - 1; i >= 0; i--) {
        if (this.foods[i].isEmpty()) this.foods.splice(i, 1);
      }
    }
  }

  private resolveCombat(): void {
    const toRemoveAnts: Ant[] = [];
    const toRemoveReds: RedAnt[] = [];
    for (const red of this.redAnts) {
      const soldierHere = this.ants.find(
        (a) => a.caste === 'soldier' && a.gx === red.gx && a.gy === red.gy
      );
      const workerHere = this.ants.find(
        (a) => a.caste === 'worker' && a.gx === red.gx && a.gy === red.gy
      );
      if (soldierHere) {
        soldierHere.hp -= 1;
        red.hp -= 1;
        if (soldierHere.hp <= 0) toRemoveAnts.push(soldierHere);
        if (red.hp <= 0) toRemoveReds.push(red);
      } else if (workerHere) {
        toRemoveAnts.push(workerHere);
      }
    }
    toRemoveAnts.forEach((a) => {
      const i = this.ants.indexOf(a);
      if (i >= 0) this.ants.splice(i, 1);
    });
    toRemoveReds.forEach((r) => {
      const i = this.redAnts.indexOf(r);
      if (i >= 0) this.redAnts.splice(i, 1);
    });
  }

  private resolveSpiderKills(): void {
    const toRemove: Ant[] = [];
    for (const spider of this.spiders) {
      for (const ant of this.ants) {
        if (ant.gx === spider.gx && ant.gy === spider.gy) toRemove.push(ant);
      }
    }
    toRemove.forEach((a) => {
      const i = this.ants.indexOf(a);
      if (i >= 0) this.ants.splice(i, 1);
    });
  }

  private moveSpiders(): void {
    const DX = [0, 1, 0, -1];
    const DY = [-1, 0, 1, 0];
    for (const spider of this.spiders) {
      if (!spider.patrol) continue;
      if (Math.random() > 0.3) continue;
      const i = Math.floor(Math.random() * 4);
      const nx = spider.gx + DX[i];
      const ny = spider.gy + DY[i];
      if (this.map.isWalkable(nx, ny)) {
        spider.gx = nx;
        spider.gy = ny;
      }
    }
  }

  private growLarva(): void {
    const caste = this.nest.tryGrowLarva();
    if (!caste) return;
    const hp = caste === 'soldier' ? SOLDIER_HP : 1;
    const state = caste === 'worker' ? 'seeking_food' : 'patrol';
    const dx = (this.ants.length % 3) - 1;
    const dy = Math.floor(this.ants.length / 3) % 2;
    this.ants.push(
      new Ant(this.nest.gx + dx, this.nest.gy + dy, caste, state, 0, hp)
    );
  }

  getStats(): { food: number; ants: number; workers: number; soldiers: number; larva: number } {
    const workers = this.ants.filter((a) => a.caste === 'worker').length;
    const soldiers = this.ants.filter((a) => a.caste === 'soldier').length;
    return {
      food: this.nest.foodStock,
      ants: this.ants.length,
      workers,
      soldiers,
      larva: this.nest.larvaCount,
    };
  }

  getNest(): Nest {
    return this.nest;
  }

  getFoods(): Food[] {
    return this.foods;
  }

  getAnts(): Ant[] {
    return this.ants;
  }

  getRedAnts(): RedAnt[] {
    return this.redAnts;
  }

  getSpiders(): Spider[] {
    return this.spiders;
  }

  getPheromone(): PheromoneGrid {
    return this.pheromone;
  }

  getMap(): GameMap {
    return this.map;
  }
}
