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

  formatByte(val) {
    const v = val & 0xFF;
    return {
      bin: v.toString(2).padStart(8, '0'),
      hex: '0x' + v.toString(16).toUpperCase().padStart(2, '0'),
      dec: String(v)
    };
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('alu-sandbox-root');
  if (!container) return;

  const alu = new BitwiseAluSimulator();

  const render = () => {
    const res = alu.evaluate();
    const fA = alu.formatByte(alu.regA);
    const fB = alu.formatByte(alu.regB);
    const fR = alu.formatByte(res);
    const flags = alu.getFlags(res);

    const renderBits = (val, regName) => {
      let html = '';
      for (let bit = 7; bit >= 0; bit--) {
        const isOn = ((val >> bit) & 1) === 1;
        html += `<button class="alu-bit-btn ${isOn ? 'is-one' : ''}" data-reg="${regName}" data-bit="${bit}">${isOn ? '1' : '0'}</button>`;
      }
      return html;
    };

    const elA = document.getElementById('alu-bits-a');
    const elB = document.getElementById('alu-bits-b');
    const elR = document.getElementById('alu-bits-res');
    const elMetaA = document.getElementById('alu-meta-a');
    const elMetaB = document.getElementById('alu-meta-b');
    const elMetaR = document.getElementById('alu-meta-res');
    const elFlags = document.getElementById('alu-flags-out');

    if (elA) elA.innerHTML = renderBits(alu.regA, 'A');
    if (elB) elB.innerHTML = renderBits(alu.regB, 'B');
    if (elR) elR.innerHTML = renderBits(res, 'R');
    if (elMetaA) elMetaA.innerText = `${fA.hex} (${fA.dec})`;
    if (elMetaB) elMetaB.innerText = `${fB.hex} (${fB.dec})`;
    if (elMetaR) elMetaR.innerText = `${fR.hex} (${fR.dec})`;
    if (elFlags) elFlags.innerText = `ZF:${flags.ZF}  PF:${flags.PF}  SF:${flags.SF}  POPCNT:${flags.POPCNT}`;

    container.querySelectorAll('.alu-bit-btn[data-reg="A"], .alu-bit-btn[data-reg="B"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const reg = btn.dataset.reg;
        const bit = parseInt(btn.dataset.bit, 10);
        if (reg === 'A') alu.setRegA(alu.regA ^ (1 << bit));
        if (reg === 'B') alu.setRegB(alu.regB ^ (1 << bit));
        if (window.nokiaAudio) window.nokiaAudio.beep();
        render();
      });
    });
  };

  container.querySelectorAll('.alu-op-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('.alu-op-btn').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      alu.setOp(btn.dataset.op);
      if (window.nokiaAudio) window.nokiaAudio.beep();
      render();
    });
  });

  render();
});
