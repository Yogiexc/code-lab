// =============================================================================
// Animated ASCII Art Engine (Inspired by ascii.rest)
// Dependency-free procedural & frame-based ASCII animations in pure monochrome
// =============================================================================

class AsciiArtEngine {
  constructor(targetEl, options = {}) {
    this.el = typeof targetEl === 'string' ? document.getElementById(targetEl) : targetEl;
    if (!this.el) return;

    this.preset = options.preset || 'torus';
    this.fps = options.fps || 18;
    this.paused = false;
    this.tick = 0;
    this.timer = null;

    this.presets = {
      torus: () => this.renderTorus(this.tick * 0.08),
      cube: () => this.renderCube(this.tick * 0.07),
      wave: () => this.renderWave(this.tick * 0.15),
      matrix: () => this.renderMatrix(this.tick),
      pulse: () => this.renderPulse(this.tick)
    };

    this.start();
  }

  setPreset(name) {
    if (this.presets[name]) {
      this.preset = name;
      this.tick = 0;
      this.renderFrame();
    }
  }

  setFps(fps) {
    this.fps = Math.max(4, Math.min(60, fps));
    if (!this.paused) {
      this.stop();
      this.start();
    }
  }

  togglePause() {
    this.paused = !this.paused;
    if (this.paused) {
      this.stop();
    } else {
      this.start();
    }
    return this.paused;
  }

  start() {
    if (this.timer) clearInterval(this.timer);
    this.renderFrame();
    this.timer = setInterval(() => {
      if (!this.paused) {
        this.tick++;
        this.renderFrame();
      }
    }, Math.round(1000 / this.fps));
  }

  stop() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  renderFrame() {
    if (!this.el) return;
    const fn = this.presets[this.preset] || this.presets.torus;
    this.el.textContent = fn();
  }

  // 1. 3D Spinning Donut / Torus
  renderTorus(t) {
    const w = 52;
    const h = 20;
    const b = new Array(w * h).fill(' ');
    const z = new Array(w * h).fill(0);
    const chars = '.,-~:;=!*#$@';
    const A = t;
    const B = t * 0.5;

    for (let j = 0; j < 6.28; j += 0.12) {
      for (let i = 0; i < 6.28; i += 0.06) {
        const c = Math.sin(i);
        const d = Math.cos(j);
        const e = Math.sin(A);
        const f = Math.sin(j);
        const g = Math.cos(A);
        const hVal = d + 2;
        const D = 1 / (c * hVal * e + f * g + 5);
        const l = Math.cos(i);
        const m = Math.cos(B);
        const n = Math.sin(B);
        const tVal = c * hVal * g - f * e;

        const x = Math.floor(w / 2 + 22 * D * (l * hVal * m - tVal * n));
        const y = Math.floor(h / 2 + 10 * D * (l * hVal * n + tVal * m));
        const o = x + w * y;
        const N = Math.floor(8 * ((f * e - c * d * g) * m - c * d * e - f * g - l * d * n));

        if (y >= 0 && y < h && x >= 0 && x < w && D > z[o]) {
          z[o] = D;
          b[o] = chars[N > 0 ? Math.min(N, chars.length - 1) : 0];
        }
      }
    }

    let out = '';
    for (let r = 0; r < h; r++) {
      out += b.slice(r * w, (r + 1) * w).join('') + '\n';
    }
    return out.trimEnd();
  }

  // 2. 3D Wireframe / Shaded Cube
  renderCube(t) {
    const w = 52;
    const h = 20;
    const grid = Array.from({ length: h }, () => new Array(w).fill(' '));
    const zBuf = Array.from({ length: h }, () => new Array(w).fill(-999));

    const project = (x, y, z, ch) => {
      // Rotate X & Y
      const cosA = Math.cos(t), sinA = Math.sin(t);
      const cosB = Math.cos(t * 0.7), sinB = Math.sin(t * 0.7);
      const y1 = y * cosA - z * sinA;
      const z1 = y * sinA + z * cosA;
      const x2 = x * cosB + z1 * sinB;
      const z2 = -x * sinB + z1 * cosB + 4.2;

      const ooz = 1 / z2;
      const px = Math.floor(w / 2 + ooz * x2 * 28);
      const py = Math.floor(h / 2 + ooz * y1 * 13);

      if (px >= 0 && px < w && py >= 0 && py < h && ooz > zBuf[py][px]) {
        zBuf[py][px] = ooz;
        grid[py][px] = ch;
      }
    };

    const step = 0.22;
    for (let u = -1; u <= 1; u += step) {
      for (let v = -1; v <= 1; v += step) {
        project(u, v, -1, '#');
        project(u, v, 1, '@');
        project(-1, u, v, '+');
        project(1, u, v, '*');
        project(u, -1, v, ':');
        project(u, 1, v, '.');
      }
    }

    return grid.map(row => row.join('')).join('\n');
  }

  // 3. Harmonic Sine Wave
  renderWave(t) {
    const w = 52;
    const h = 18;
    const grid = Array.from({ length: h }, () => new Array(w).fill(' '));
    const chars = ['.', ':', '-', '=', '+', '*', '#', '@'];

    for (let x = 0; x < w; x++) {
      const y1 = Math.floor((h / 2) + Math.sin(x * 0.2 + t) * 5.5);
      const y2 = Math.floor((h / 2) + Math.cos(x * 0.15 - t * 0.8) * 4.5);
      if (y1 >= 0 && y1 < h) grid[y1][x] = chars[(x + Math.floor(t * 4)) % chars.length];
      if (y2 >= 0 && y2 < h) grid[y2][x] = '~';
    }
    return grid.map(row => row.join('')).join('\n');
  }

  // 4. Digital Matrix Stream
  renderMatrix(tick) {
    const w = 52;
    const h = 18;
    const glyphs = '0123456789ABCDEF$#@*+';
    let out = '';
    for (let y = 0; y < h; y++) {
      let row = '';
      for (let x = 0; x < w; x++) {
        const seed = (x * 17 + y * 31 + tick * 3) % 29;
        if (seed < 4) {
          row += glyphs[(x + y + tick) % glyphs.length];
        } else if (seed === 5) {
          row += '.';
        } else {
          row += ' ';
        }
      }
      out += row + '\n';
    }
    return out.trimEnd();
  }

  // 5. System Heartbeat / EKG Pulse
  renderPulse(tick) {
    const w = 52;
    const h = 16;
    const grid = Array.from({ length: h }, () => new Array(w).fill(' '));
    const mid = Math.floor(h / 2);

    for (let x = 0; x < w; x++) {
      const phase = (x - tick) % 26;
      const p = phase < 0 ? phase + 26 : phase;
      let y = mid;
      let ch = '-';
      if (p === 4) { y = mid - 1; ch = '/'; }
      else if (p === 5) { y = mid - 4; ch = '^'; }
      else if (p === 6) { y = mid + 3; ch = 'v'; }
      else if (p === 7) { y = mid - 2; ch = '/'; }
      else if (p === 8) { y = mid; ch = '-'; }
      if (y >= 0 && y < h) grid[y][x] = ch;
    }

    return grid.map(row => row.join('')).join('\n');
  }
}

window.AsciiArtEngine = AsciiArtEngine;

// Declarative <ascii-art> Web Component (ascii.rest pattern)
if (typeof HTMLElement !== 'undefined' && typeof customElements !== 'undefined') {
  class AsciiArtElement extends HTMLElement {
    connectedCallback() {
      const preset = this.getAttribute('preset') || 'torus';
      const fps = parseInt(this.getAttribute('fps') || '18', 10);

      this.style.display = 'block';
      this.style.fontFamily = 'var(--font-mono, monospace)';
      this.style.whiteSpace = 'pre';
      this.style.lineHeight = '1.15';
      this.style.letterSpacing = '0.05em';

      this.engine = new AsciiArtEngine(this, { preset, fps });
    }

    disconnectedCallback() {
      if (this.engine) this.engine.stop();
    }
  }

  if (!customElements.get('ascii-art')) {
    customElements.define('ascii-art', AsciiArtElement);
  }
}
