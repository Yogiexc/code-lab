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
}

window.HexDumpInspector = HexDumpInspector;
