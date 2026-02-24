/**
 * 食物點：位置、剩餘量
 * DEV_GUIDE Step 2
 */

export class Food {
  constructor(
    public gx: number,
    public gy: number,
    public amount: number
  ) {}

  take(quantity: number): number {
    const taken = Math.min(quantity, this.amount);
    this.amount -= taken;
    return taken;
  }

  isEmpty(): boolean {
    return this.amount <= 0;
  }
}
