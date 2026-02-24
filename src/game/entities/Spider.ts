/**
 * 天敵蜘蛛：接觸即殺死螞蟻（固定或巡邏）
 * Phase 2.3
 */

export class Spider {
  constructor(
    public gx: number,
    public gy: number,
    /** 若為 true 會簡單隨機移動 */
    public patrol: boolean = false
  ) {}
}
