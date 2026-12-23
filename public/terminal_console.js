// =============================================================================
// Interactive Quake / UNIX Terminal Modal Console
// Triggered via Backquote (`) key or terminal action button
// =============================================================================

class UnixTerminalOverlay {
  constructor() {
    this.isOpen = false;
    this.history = [];
    this.historyIndex = 0;
    this.commands = {
      help: () => `
Available system commands:
  help        - List all terminal commands
  neofetch    - System & repository architecture overview
  arch        - Display polyglot hardware & runtime layers
  games       - List all 6 Nokia retro arcade engines
  badges      - Query audit criteria for all 7 GitHub achievements
  tune        - Trigger 8-bit Nokia 3310 synthesizer tune
  whoami      - Display repository maintainer signature
  fortune     - Classic programmer fortune quote
  cowsay      - GitBadge cowsay easter egg
  matrix      - Digital rain stream simulation
  uptime      - Session uptime and load status
  ls          - Directory structure inspection
  clear       - Clear terminal output stream
  stats       - View high score records of Nokia arcade games\n  theme       - Switch CRT display tint (green, amber, reset)\n  sponsor     - View GitHub Sponsors maintainer link & tiers\n  ascii       - Render live ASCII art frame (torus, cube, wave, matrix, pulse)\n  alu         - Evaluate 8-bit bitwise ALU math (e.g. alu xor 172 53)\n  clear-scores- Reset all Nokia arcade high scores\n  hex         - Dump UTF-8 string bytes in hex matrix (e.g. hex Yogiexc)\n  synth       - Play 8-bit chiptune preset (nokia, tetris, coin, levelup)\n  exit        - Close this terminal overlay`,
      arch: () => `
[ARCHITECTURAL MATRIX]
  L0: x86-64 Machine Assembly (NASM ALU Registers)
  L1: Zig 0.13 (Manual Memory Allocation & Buffers)
  L2: Vlang 0.4 (High-Speed Native CLI Binary)
  L3: Nim 2.0 (Transpiled JavaScript Web Core)
  L4: Elixir 1.14 (Erlang OTP Concurrency Orchestrator)`,

      games: () => `
[NOKIA RETRO SUITE 8-IN-1 ENGINES]
  1. Snake II (Snake Xenzia)
  2. Space Impact (Alien Shooter)
  3. Bounce Classic (Red Ball Adventure)
  4. Pocket Carrom (Board Physics)
  5. Cricket (Timing Stroke Window)
  6. Retro Pong (AI Paddle Engine)
  7. Flappy Pixel (CPU Machine Model)
  8. Metal Slug 2D (Pixel Commando Run & Gun)`,

      badges: () => `
[ACHIEVEMENT REPOSITORY INDEX]
  - Quickdraw         : < 5 min issue/PR close
  - Pull Shark        : Tier 1 (2 PR), Tier 2 (16 PR), Tier 3 (128 PR)
  - Galaxy Brain      : 2 accepted answers in Q&A Discussions
  - Pair Extraordinaire: Valid Co-authored-by commit trailers
  - YOLO              : Merge PR without waiting for review approval
  - Public Sponsor    : Active $1 GitHub Sponsors subscription
  - Starstruck        : Accumulate 16+ repository stars`,

      tune: () => {
        if (window.nokiaAudio) {
          window.nokiaAudio.playNokiaTune();
          return `Playing Nokia 3310 8-bit Gran Vals synthesizer...`;
        }
        return `Audio engine offline.`;
      },

      whoami: () => `
USER      : Bryan Yogie Saputra (@Yogiexc)
ROLE      : Lead Systems & Web Architect
PLATFORM  : code-lab / GitBadge Hub
STATUS    : Operational (Vercel Live CDN)`,

      neofetch: () => [
        "        .dOOOOOOOOk.      yogiexc@codelab",
        "       dOOOOOOOOOOOOb     ---------------",
        "      dOOOOOOOOOOOOOOb    OS      : GitBadge Hub v2.4 (Vercel CDN)",
        "     dOOOOOOOOOOOOOOOk    Host    : code-lab (Yogiexc/code-lab)",
        "     OOOOOOOOOOOOOOOOk    Kernel  : x86-64 ASM + Zig + Nim + Elixir",
        "     OOOOOOOOOOOOOOOOk    Shell   : UNIX Console (sh) v2.4.0",
        "     OOOOOOOOOOOOOOOOk    Games   : Nokia Suite 6-in-1 (Monochrome)",
        "     'OOOOOOOOOOOOOOk'    Audio   : Web Audio API (Square Wave OSC)",
        "      'OOOOOOOOOOOO'       Langs   : x86-64 ASM / Zig / Nim / Elixir / V",
        "        'OOOOOOOO'         Memory  : Manual (Zig allocator)",
        "          'OOOO'           Display : 1-bit Monochrome LCD Matrix",
        "                           Medali  : Quickdraw | Pull Shark x2 | YOLO | Galaxy Brain"
      ].join('\n'),

      cowsay: () => [
        " __________________________________",
        "< GitBadge Hub: Push to main! Moo! >",
        " ----------------------------------",
        "        \   ^__^",
        "         \  (oo)\_______",
        "            (__)\\       )\\/\\",
        "                ||----w |",
        "                ||     ||"
      ].join('\n'),

      fortune: () => {
        const q = [
          '"Talk is cheap. Show me the code." — Linus Torvalds',
          '"Make it work, make it right, make it fast." — Kent Beck',
          '"Code is like humor. When you have to explain it, its bad." — Cory House',
          '"First, solve the problem. Then, write the code." — John Johnson',
          '"Debugging is twice as hard as writing the code." — Brian Kernighan'
        ];
        return q[Math.floor(Math.random() * q.length)];
      },

      matrix: () => {
        const hex = "0123456789ABCDEF";
        let out = "[MATRIX DIGITAL RAIN STREAM]\n";
        for (let i = 0; i < 6; i++) {
          let line = "";
          for (let j = 0; j < 24; j++) line += hex[Math.floor(Math.random() * 16)] + " ";
          out += line.trimEnd() + "\n";
        }
        return out.trimEnd();
      },

      uptime: () => {
        const now = new Date();
        const boot = window._termBootTime || (window._termBootTime = now);
        const s = Math.floor((now - boot) / 1000);
        const m = Math.floor(s / 60);
        return now.toLocaleTimeString() + "  up " + (m > 0 ? m + "m " : "") + (s % 60) + "s, 1 user, load avg: 0.12";
      },

      ls: () => [
        "drwxr-xr-x  asm_core/     (x86-64 Machine Assembly)",
        "drwxr-xr-x  zig_engine/   (Zig Memory Allocator)",
        "drwxr-xr-x  elixir_core/  (Elixir OTP Orchestrator)",
        "drwxr-xr-x  cli_tool/     (Vlang Fast CLI)",
        "drwxr-xr-x  src/          (Nim JS Core)",
        "drwxr-xr-x  public/       (Vercel Web Frontend)",
        "-rw-r--r--  README.md     (Documentation)",
        "-rw-r--r--  vercel.json   (Deployment Spec)"
      ].join('\n'),

      clear: () => {
        const out = document.getElementById('term-output');
        if (out) out.innerHTML = '';
        return null;
      },

      stats: () => {
        const games = [
          ['Snake II', 'snake'],
          ['Space Impact', 'space'],
          ['Bounce Classic', 'bounce'],
          ['Pocket Carrom', 'carrom'],
          ['Cricket', 'cricket'],
          ['Retro Pong', 'pong'],
          ['Flappy Pixel', 'flappy'],
          ['Metal Slug', 'slug']
        ];
        let out = '[NOKIA RETRO HIGH SCORE ARCHIVE]\n';
        games.forEach(([name, id]) => {
          const hi = localStorage.getItem('nokia_hiscore_' + id) || '0';
          out += '  - ' + name.padEnd(16) + ': ' + hi + ' pts\n';
        });
        return out.trimEnd();
      },

      theme: (color) => {
        const c = (color || '').toLowerCase().trim();
        const body = document.body;
        if (c === 'green' || c === 'matrix') {
          body.style.filter = 'sepia(1) hue-rotate(85deg) saturate(3)';
          return 'Theme switched to [PHOSPHOR GREEN MATRIX]. Run "theme reset" to restore.';
        } else if (c === 'amber' || c === 'crt') {
          body.style.filter = 'sepia(1) hue-rotate(5deg) saturate(4)';
          return 'Theme switched to [AMBER CRT RETRO]. Run "theme reset" to restore.';
        } else if (c === 'reset' || c === 'default') {
          body.style.filter = 'none';
          return 'Theme restored to [DEFAULT PURE MONOCHROME].';
        } else {
          return 'Usage: theme <green|amber|reset>\n  Example: theme green\n  Example: theme reset';
        }
      },

      sponsor: () => {
        return [
          '[GITHUB SPONSORS REPOSITORY PORTAL]',
          'Maintainer : Bryan Yogie Saputra (@Yogiexc)',
          'Profile URL: https://github.com/sponsors/Yogiexc',
          'Status     : Verified Public Sponsorship Active ($1 / $5 / $10)',
          'Benefit    : Public Sponsor Badge on GitHub Profile'
        ].join('\n');
      },
      alu: (args) => {
        const parts = (args || '').trim().split(/\s+/);
        if (parts.length < 2 || !window.BitwiseAluSimulator) {
          return 'Usage: alu <and|or|xor|shl|shr|not> <regA> [regB]\n  Example: alu xor 172 53';
        }
        const op = parts[0].toUpperCase();
        const a = parseInt(parts[1], 10) || 0;
        const b = parseInt(parts[2] || '0', 10) || 0;
        const sim = new window.BitwiseAluSimulator();
        sim.setRegA(a);
        sim.setRegB(b);
        sim.setOp(op);
        const res = sim.evaluate();
        const fmt = sim.formatByte(res);
        const fl = sim.getFlags(res);
        return `[ALU ${op}] A=${a} B=${b}\n  OUT: ${fmt.dec} (${fmt.hex} / 0b${fmt.bin})\n  FLAGS: ZF=${fl.ZF} PF=${fl.PF} SF=${fl.SF} POPCNT=${fl.POPCNT}`;
      },

      ascii: (preset) => {
        const p = (preset || 'torus').toLowerCase().trim();
        if (!window.AsciiArtEngine) return 'ASCII Engine offline.';
        const temp = new window.AsciiArtEngine(document.createElement('div'), { preset: 'torus', fps: 1 });
        temp.stop();
        if (!temp.presets[p]) {
          return 'Usage: ascii <torus|cube|wave|matrix|pulse>';
        }
        temp.setPreset(p);
        return temp.presets[p]();
      },

      synth: (preset) => {
        const p = (preset || 'tetris').toLowerCase().trim();
        if (!window.nokiaAudio) return 'Audio engine offline.';
        if (p === 'nokia') { window.nokiaAudio.playNokiaTune(); return 'Playing Nokia 3310 Gran Vals...'; }
        if (p === 'tetris') { window.nokiaAudio.playTetrisTheme(); return 'Playing Tetris 8-bit Theme...'; }
        if (p === 'coin') { window.nokiaAudio.playCoin(); return 'Playing Retro Coin SFX...'; }
        if (p === 'levelup') { window.nokiaAudio.playLevelUp(); return 'Playing Level Up Chiptune...'; }
        return 'Usage: synth <nokia|tetris|coin|levelup>';
      },

      hex: (text) => {
        const str = (text || 'CODE-LAB').trim();
        if (!window.HexDumpInspector) return 'HexDumpInspector offline.';
        const insp = new window.HexDumpInspector();
        const info = insp.readEndian32(str);
        return insp.formatDump(str) + `\n[LE32: ${info.leHex} | BE32: ${info.beHex}]`;
      },

      'clear-scores': () => {
        const ids = ['snake', 'space', 'bounce', 'carrom', 'cricket', 'pong', 'flappy', 'slug'];
        ids.forEach(id => localStorage.removeItem('nokia_hiscore_' + id));
        const hiEl = document.getElementById('nokia-hiscore');
        if (hiEl) hiEl.innerText = '0';
        return 'All Nokia 8-in-1 arcade high scores have been reset to 0.';
      },

      exit: () => {
        this.toggle(false);
        return 'Terminal closed.';
      }
    };

    this.initDOM();
    this.bindEvents();
  }

  initDOM() {
    const term = document.createElement('div');
    term.id = 'unix-terminal-modal';
    term.className = 'unix-terminal-hidden';
    term.innerHTML = `
      <div class="term-window">
        <div class="term-header">
          <div class="term-title">
            <svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>
            code-lab unix console (sh) — press [ \` ] or ESC to close
          </div>
          <button id="btn-close-term" class="term-close-btn">&times;</button>
        </div>
        <div id="term-output" class="term-body">
          <div class="term-line">GitBadge Hub Polyglot Kernel v2.4.1 [RELOADED] (x86_64-nasm-nim-elixir)</div>
          <div class="term-line">Type <span class="term-hl">'help'</span> for a list of internal runtime commands.</div>
        </div>
        <div class="term-input-row">
          <span class="term-prompt">yogiexc@codelab:~$</span>
          <input type="text" id="term-input" class="term-input" autocomplete="off" spellcheck="false">
        </div>
      </div>
    `;
    document.body.appendChild(term);
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      // Backquote (`) or Escape
      if (e.code === 'Backquote') {
        e.preventDefault();
        this.toggle();
      } else if (e.code === 'Escape' && this.isOpen) {
        this.toggle(false);
      }
    });

    const closeBtn = document.getElementById('btn-close-term');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.toggle(false));
    }

    const input = document.getElementById('term-input');
    if (input) {
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const val = input.value.trim().toLowerCase();
          if (val) {
            this.exec(val);
            this.history.push(val);
            this.historyIndex = this.history.length;
            input.value = '';
          }
        } else if (e.key === 'ArrowUp') {
          if (this.historyIndex > 0) {
            this.historyIndex--;
            input.value = this.history[this.historyIndex];
          }
        } else if (e.key === 'ArrowDown') {
          if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            input.value = this.history[this.historyIndex];
          } else {
            this.historyIndex = this.history.length;
            input.value = '';
          }
        }
      });
    }

    // Trigger button on navbar
    const navTermBtn = document.getElementById('btn-nav-terminal');
    if (navTermBtn) {
      navTermBtn.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggle(true);
      });
    }
  }

  toggle(forceState) {
    this.isOpen = forceState !== undefined ? forceState : !this.isOpen;
    const modal = document.getElementById('unix-terminal-modal');
    const input = document.getElementById('term-input');

    if (modal) {
      if (this.isOpen) {
        modal.classList.remove('unix-terminal-hidden');
        if (input) setTimeout(() => input.focus(), 50);
      } else {
        modal.classList.add('unix-terminal-hidden');
      }
    }
  }

  exec(cmd) {
    const out = document.getElementById('term-output');
    if (!out) return;

    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = `<span class="term-prompt">yogiexc@codelab:~$</span> ${cmd}`;
    out.appendChild(line);

    if (this.commands[cmd]) {
      const res = this.commands[cmd]();
      if (res !== null) {
        const resLine = document.createElement('div');
        resLine.className = 'term-line term-response';
        resLine.innerText = res;
        out.appendChild(resLine);
      }
    } else {
      const errLine = document.createElement('div');
      errLine.className = 'term-line term-error';
      errLine.innerText = `sh: command not found: ${cmd}. Type 'help' for available commands.`;
      out.appendChild(errLine);
    }

    out.scrollTop = out.scrollHeight;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  window.unixConsole = new UnixTerminalOverlay();
});
