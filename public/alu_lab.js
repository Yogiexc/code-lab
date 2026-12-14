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
}

window.BitwiseAluSimulator = BitwiseAluSimulator;
