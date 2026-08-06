export class SeededRNG {
  private seed: number;

  constructor(seed: number | string) {
    if (typeof seed === 'string') {
      let h = 0;
      for (let i = 0; i < seed.length; i++) {
        h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
      }
      this.seed = h;
    } else {
      this.seed = seed;
    }
  }

  // Linear Congruential Generator
  public next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  public nextRange(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  public nextInt(min: number, max: number): number {
    return Math.floor(this.nextRange(min, max + 1));
  }
}
