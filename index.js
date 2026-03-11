class Lfsr {
  constructor(bits, taps, seed) {
    this.bits = bits;
    if (bits <= 32) {
      this.mask = (1 << bits) - 1 >>> 0;
      this.tapMask = taps.reduce((m, t) => m | (1 << (t - 1)), 0) >>> 0;
      this.state = (seed & this.mask) >>> 0 || 1;
      this.next = this._next32;
    } else {
      this.mask = (1n << BigInt(bits)) - 1n;
      this.tapMask = taps.reduce((m, t) => m | (1n << BigInt(t - 1)), 0n);
      this.state = BigInt(seed) & this.mask || 1n;
      this.next = this._next64;
    }
  }

  _next32() {
    const bit = this.state & 1;
    this.state = ((this.state >>> 1) ^ (bit ? this.tapMask : 0)) >>> 0;
    return this.state;
  }

  _next64() {
    const bit = this.state & 1n;
    this.state = ((this.state >> 1n) ^ (bit ? this.tapMask : 0n)) & this.mask;
    return this.state;
  }

  random() {
    return Number(this.next()) / Number(this.mask);
  }
}

module.exports = { Lfsr };
