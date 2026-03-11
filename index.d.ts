export class Lfsr {
  constructor(bits: number, taps: number[], seed: number | bigint);
  next(): number | bigint;
  random(): number;
}
