// =============================================================================
// Memory Hex & Endianness Inspector (Zig / x86-64 Byte-Level Simulation)
// =============================================================================

class HexDumpInspector {
  constructor() {
    this.bytesPerRow = 8;
  }

  encodeUtf8(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    const out = [];
    for (let i = 0; i < str.length; i++) {
      out.push(str.charCodeAt(i) & 0xFF);
    }
    return out;
  }

  formatDump(str) {
    const bytes = this.encodeUtf8(str);
    const lines = [];

    for (let offset = 0; offset < bytes.length; offset += this.bytesPerRow) {
      const slice = bytes.slice(offset, offset + this.bytesPerRow);
      const addr = '0x' + offset.toString(16).toUpperCase().padStart(4, '0');
      const hexCols = slice
        .map(b => b.toString(16).toUpperCase().padStart(2, '0'))
        .join(' ')
        .padEnd(this.bytesPerRow * 3 - 1, ' ');
      const asciiCols = slice
        .map(b => (b >= 32 && b <= 126 ? String.fromCharCode(b) : '.'))
        .join('');
      lines.push(`${addr}  |  ${hexCols}  |  ${asciiCols}`);
    }

    return lines.length > 0 ? lines.join('\n') : '0x0000  |  (empty buffer)';
  }

  readEndian32(str) {
    const bytes = this.encodeUtf8(str);
    const b0 = bytes[0] || 0;
    const b1 = bytes[1] || 0;
    const b2 = bytes[2] || 0;
    const b3 = bytes[3] || 0;

    const little = ((b3 << 24) | (b2 << 16) | (b1 << 8) | b0) >>> 0;
    const big = ((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0;

    return {
      totalBytes: bytes.length,
      leHex: '0x' + little.toString(16).toUpperCase().padStart(8, '0'),
      beHex: '0x' + big.toString(16).toUpperCase().padStart(8, '0'),
      leDec: little,
      beDec: big
    };
  }
}

window.HexDumpInspector = HexDumpInspector;

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('hex-dump-input');
  const output = document.getElementById('hex-dump-output');
  const metaEl = document.getElementById('hex-endian-meta');
  if (!input || !output) return;

  const inspector = new HexDumpInspector();

  const update = () => {
    const val = input.value || '';
    output.textContent = inspector.formatDump(val);
    if (metaEl) {
      const info = inspector.readEndian32(val);
      metaEl.innerText = `Bytes: ${info.totalBytes}  |  LE32: ${info.leHex}  |  BE32: ${info.beHex}`;
    }
  };

  input.addEventListener('input', update);

  document.querySelectorAll('.hex-preset-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      input.value = btn.dataset.payload || '';
      if (window.nokiaAudio) window.nokiaAudio.keyClick();
      update();
    });
  });

  update();
});
