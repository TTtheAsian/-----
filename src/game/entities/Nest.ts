/**
 * 巢穴：位置、食物存量、幼蟲、階級比例
 * DEV_GUIDE Step 2；Phase 2.2 幼蟲與生產
 */

export type AntCaste = 'worker' | 'soldier';

export class Nest {
  /** 幼蟲數量 */
  larvaCount = 0;
  /** 幼蟲成長進度（每滿一次消耗食物並產出一隻螞蟻） */
  larvaProgress = 0;
  /** 新生產工蟻比例 0~1，其餘為兵蟻 */
  workerRatio = 0.8;

  constructor(
    public gx: number,
    public gy: number,
    public foodStock: number = 0
  ) {}

  addFood(amount: number): void {
    this.foodStock += amount;
  }

  /** 消耗食物成長幼蟲，若達標則回傳要產出的階級，否則 null */
  tryGrowLarva(): AntCaste | null {
    const GROWTH_COST = 3;
    if (this.larvaCount <= 0 || this.foodStock < 1) return null;
    this.foodStock -= 1;
    this.larvaProgress += 1;
    if (this.larvaProgress >= GROWTH_COST) {
      this.larvaProgress = 0;
      this.larvaCount -= 1;
      return Math.random() < this.workerRatio ? 'worker' : 'soldier';
    }
    return null;
  }
}
