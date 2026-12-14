// =============================================================================
// Bitwise ALU & Register Sandbox (x86-64 / Zig POPCOUNT Simulation)
// =============================================================================

class BitwiseAluSimulator {
  constructor() {
    this.regA = 0b10101100; // 172
    this.regB = 0b00110101; // 53
    this.op = 'XOR';
  }

  setRegA(val) {
    this.regA = val & 0xFF;
  }

  setRegB(val) {
    this.regB = val & 0xFF;
  }

  setOp(op) {
    this.op = op.toUpperCase();
  }

  evaluate() {
    const a = this.regA & 0xFF;
    const b = this.regB & 0xFF;
    let res = 0;

    switch (this.op) {
      case 'AND': res = a & b; break;
      case 'OR':  res = a | b; break;
      case 'XOR': res = a ^ b; break;
      case 'SHL': res = (a << 1) & 0xFF; break;
      case 'SHR': res = (a >>> 1) & 0xFF; break;
      case 'NOT': res = (~a) & 0xFF; break;
      default:    res = a ^ b;
    }

    return res & 0xFF;
  }

  popcount(val) {
    let n = val & 0xFF;
    let count = 0;
    while (n > 0) {
      count += n & 1;
      n >>>= 1;
    }
    return count;
  }

  getFlags(val) {
    const v = val & 0xFF;
    const ones = this.popcount(v);
    return {
      ZF: v === 0 ? 1 : 0,
      PF: ones % 2 === 0 ? 1 : 0,
      SF: (v & 0x80) !== 0 ? 1 : 0,
      POPCNT: ones
    };
  }
}

window.BitwiseAluSimulator = BitwiseAluSimulator;
