// =============================================================================
// Global Command Palette (Ctrl+K / Cmd+K)
// Quick navigation & action launcher for GitBadge Hub / Code-Lab
// =============================================================================

class CommandPalette {
  constructor() {
    this.isOpen = false;
    this.selectedIdx = 0;
    this.actions = [
      { label: 'Jump to: Nokia 8-in-1 Retro Arcade', run: () => document.querySelector('.nokia-suite-section')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to: Animated ASCII Art Studio', run: () => document.querySelector('.ascii-studio-section')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to: Bitwise ALU & Register Sandbox', run: () => document.querySelector('.alu-sandbox-section')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to: Memory Hex & Endianness Inspector', run: () => document.querySelector('.hex-inspector-section')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Jump to: Live GitHub Profile Inspector', run: () => document.querySelector('.inspector-section')?.scrollIntoView({ behavior: 'smooth' }) },
      { label: 'Action: Open UNIX Terminal Console', run: () => document.getElementById('btn-nav-terminal')?.click() },
      { label: 'Action: Cycle CRT Display Theme', run: () => document.getElementById('btn-nav-theme')?.click() },
      { label: 'Action: Play Nokia 3310 Gran Vals Tune', run: () => window.nokiaAudio?.playNokiaTune() },
      { label: 'Action: Toggle Retro SFX Audio', run: () => document.getElementById('btn-toggle-sfx')?.click() }
    ];

    this.initDOM();
    this.bindEvents();
  }

  initDOM() {
    const modal = document.createElement('div');
    modal.id = 'cmd-palette-modal';
    modal.className = 'cmd-palette-hidden';
    modal.innerHTML = `
      <div class="cmd-palette-box">
        <input type="text" id="cmd-palette-input" class="cmd-palette-input" placeholder="Type a command or jump to section... (ESC to close)" autocomplete="off" spellcheck="false">
        <div id="cmd-palette-list" class="cmd-palette-list"></div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  getFiltered() {
    const q = (document.getElementById('cmd-palette-input')?.value || '').toLowerCase().trim();
    if (!q) return this.actions;
    return this.actions.filter(a => a.label.toLowerCase().includes(q));
  }

  renderList() {
    const listEl = document.getElementById('cmd-palette-list');
    if (!listEl) return;
    const items = this.getFiltered();
    if (this.selectedIdx >= items.length) this.selectedIdx = Math.max(0, items.length - 1);

    listEl.innerHTML = items.map((item, i) => `
      <div class="cmd-palette-item ${i === this.selectedIdx ? 'is-active' : ''}" data-idx="${i}">
        ${item.label}
      </div>
    `).join('');

    listEl.querySelectorAll('.cmd-palette-item').forEach(el => {
      el.addEventListener('click', () => {
        const idx = parseInt(el.dataset.idx, 10);
        if (items[idx]) {
          items[idx].run();
          this.toggle(false);
        }
      });
    });
  }

  toggle(force) {
    this.isOpen = typeof force === 'boolean' ? force : !this.isOpen;
    const modal = document.getElementById('cmd-palette-modal');
    const input = document.getElementById('cmd-palette-input');
    if (!modal) return;

    modal.classList.toggle('cmd-palette-hidden', !this.isOpen);
    if (this.isOpen && input) {
      input.value = '';
      this.selectedIdx = 0;
      this.renderList();
      setTimeout(() => input.focus(), 20);
    }
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.toggle();
      } else if (e.key === 'Escape' && this.isOpen) {
        this.toggle(false);
      }
    });

    const input = document.getElementById('cmd-palette-input');
    const modal = document.getElementById('cmd-palette-modal');

    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.toggle(false);
      });
    }

    if (input) {
      input.addEventListener('input', () => {
        this.selectedIdx = 0;
        this.renderList();
      });

      input.addEventListener('keydown', (e) => {
        const items = this.getFiltered();
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          this.selectedIdx = (this.selectedIdx + 1) % Math.max(1, items.length);
          this.renderList();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          this.selectedIdx = (this.selectedIdx - 1 + Math.max(1, items.length)) % Math.max(1, items.length);
          this.renderList();
        } else if (e.key === 'Enter' && items[this.selectedIdx]) {
          e.preventDefault();
          items[this.selectedIdx].run();
          this.toggle(false);
        }
      });
    }
  }
}

window.CommandPalette = CommandPalette;

document.addEventListener('DOMContentLoaded', () => {
  window.commandPalette = new CommandPalette();
});
