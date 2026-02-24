/**
 * 地圖：格點、障礙、邊界
 * DEV_GUIDE Step 1
 */

export const MAP_COLS = 80;
export const MAP_ROWS = 60;

export type TileType = 'empty' | 'obstacle';

export class GameMap {
  private tiles: TileType[][] = [];

  constructor() {
    for (let y = 0; y < MAP_ROWS; y++) {
      this.tiles[y] = [];
      for (let x = 0; x < MAP_COLS; x++) {
        this.tiles[y][x] = 'empty';
      }
    }
  }

  getTile(gx: number, gy: number): TileType {
    if (gx < 0 || gx >= MAP_COLS || gy < 0 || gy >= MAP_ROWS) return 'obstacle';
    return this.tiles[gy][gx];
  }

  setTile(gx: number, gy: number, type: TileType): void {
    if (gx < 0 || gx >= MAP_COLS || gy < 0 || gy >= MAP_ROWS) return;
    this.tiles[gy][gx] = type;
  }

  isWalkable(gx: number, gy: number): boolean {
    return this.getTile(gx, gy) === 'empty';
  }
}
