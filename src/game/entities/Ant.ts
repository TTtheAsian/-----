/**
 * 螞蟻：位置、狀態、搬運量、階級（工蟻/兵蟻）
 * DEV_GUIDE Step 4–6；Phase 2 兵蟻
 */

export type AntCaste = 'worker' | 'soldier';
export type AntState = 'seeking_food' | 'carrying_food' | 'patrol' | 'fighting';

export class Ant {
  constructor(
    public gx: number,
    public gy: number,
    public caste: AntCaste = 'worker',
    public state: AntState = 'seeking_food',
    public carryAmount: number = 0,
    /** 兵蟻血量；工蟻不參與戰鬥可視為 0 */
    public hp: number = 1
  ) {}

  isWorker(): boolean {
    return this.caste === 'worker';
  }

  isSoldier(): boolean {
    return this.caste === 'soldier';
  }
}
