/* Omni4D galleries in the template's click-to-select layout: one result card (carousel arrows on the sides), the gallery
 * tools below it and a thumbnail strip, one thumbnail per case. Clicking a thumbnail (or the arrows, or the arrow keys)
 * loads that case into the card; only the selected case's video is loaded.
 * Each case is one strip (an MP4 or a WebP with every panel side by side, no text in the pixels); every tile is a
 * <canvas> drawn from that one strip, so all panels show the same frame. Names, roles and numbers are HTML.
 * Views: 'cmp' (reference column + large tiles, with a slow sliding wipe between two of them), 'grid', and 'streams'
 * (one tile, stream tabs that switch by a sliding wipe at the current frame). Videos play forward only. */
(() => {
  'use strict';
  const PLAY_FPS = 10;
  const MV = '?v=20261124m';   // media cache key: bump when clips are rebuilt under the same name
  const DATA = (window.OMNI4D && window.OMNI4D.sections) || {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const ROLE_TXT = {stream: 'dataset label', given: 'given', gen: 'generated', gt: 'ground truth', base: 'baseline', off: 'not generated'};
  // every chip states its role in words, before the name: "Ground truth · RGB", "Generated · Omni4D", "Baseline · RIFE"
  const ROLE_WORD = {given: 'Given', gen: 'Generated', gt: 'Ground truth', base: 'Baseline', off: 'Not generated', none: 'No stored frame'};
  const bareName = label => label.replace(/^(given|generated|ground truth|baseline)\b[\s,:·-]*/i, '');
  const setChip = (ch, label, role) => {
    // the chip names the method or stream; the role is the swatch colour (key at the top of the page)
    ch.querySelector('.rl').textContent = '';
    ch.querySelector('.nm').textContent = label.replace(/: \|prediction − truth\|$/, ' error');
    ch.dataset.role = role; ch.dataset.label = label; ch.title = `${label} (${ROLE_TXT[role] || role})`;
  };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  const btn = (cls, text, label) => { const b = el('button', cls, text); b.type = 'button'; if (label) b.setAttribute('aria-label', label); return b; };

  class Tile {
    constructor(player, idx, opts = {}) {
      this.p = player; this.idx = idx; this.b = opts.b ?? null; this.big = !!opts.big;
      this.node = el('figure', 'tile' + (this.b != null ? ' is-wipe' : '') + (this.big ? ' is-big' : ''));
      this.canvas = el('canvas'); this.node.append(this.canvas);
      const c = player.c;
      this.src = opts.src || null;
      const pw = this.src ? this.src.pw : c.pw, ph = this.src ? this.src.ph : c.ph;
      this.canvas.width = pw; this.canvas.height = ph;
      this.node.style.setProperty('--ar', `${pw} / ${ph}`);
      this.ctx = this.canvas.getContext('2d');
      this.small = !!opts.small;
      this.chipA = this.chip(this.panel(idx), 'left');
      if (this.b != null) {
        this.chipB = this.chip(this.panel(this.b), 'right');
        this.seam = el('span', 'seam'); this.node.append(this.seam);
        const r = el('input'); r.type = 'range'; r.min = 0; r.max = 1000; r.value = 500; r.className = 'wipe-range';
        r.setAttribute('aria-label', `Drag to compare ${this.panel(idx).label} (left) with ${this.panel(this.b).label} (right)`);
        r.addEventListener('input', () => { player.wipePos = r.value / 1000; player.autoWipe = false; player.draw(); });
        this.node.append(r); this.range = r;
      }
    }
    panel(i) { return (this.src ? this.src.panels : this.p.c.panels)[i]; }
    chip(pn, side) {
      const ch = el('figcaption', 'chip chip-' + side);
      ch.append(el('i', 'sw'), el('span', 'rl'), el('span', 'nm'));
      // numbers on every tile; an error map without its own number shows its method's PSNR
      let mt = pn.metric;
      if (!mt && / \|prediction − truth\|$/.test(pn.label)) {
        const m = pn.label.replace(/: \|prediction − truth\|$/, ''), ps = (this.src ? this.src.panels : this.p.c.panels);
        const q = ps.find(x => x.label === m) || ps.find(x => x.metric && x.label.startsWith(m));
        mt = q && (q.metric.match(/[\d.]+ dB/) || [])[0];
      }
      if (mt) ch.append(el('b', 'mt', mt));
      const lab = this.small && pn.short ? pn.short : pn.label;
      setChip(ch, this.p.c.colLabels && !this.src ? lab.replace(/^[^:]+: /, '') : lab, pn.role);   // column header already names the path
      this.node.append(ch); return ch;
    }
    rect(i) {
      const s = this.src, c = this.p.c;
      const cols = s ? s.cols : (c.cols || c.panels.length), pw = s ? s.pw : c.pw, ph = s ? s.ph : c.ph;
      return [(i % cols) * pw, Math.floor(i / cols) * ph, pw, ph];
    }
    draw(source, frame) {
      if (!source) return;
      const W = this.canvas.width, H = this.canvas.height;
      const [ax, ay, aw, ah] = this.rect(this.idx);
      if (this.b == null && this.p.trans && this.p.trans.tile === this) {       // stream switch: sliding wipe, same frame id
        const t = this.p.trans, f = ease(Math.min(1, (performance.now() - t.t0) / t.dur));
        const [bx, by] = this.rect(t.from), x = Math.round(W * f);
        this.ctx.drawImage(source, ax, ay, aw, ah, 0, 0, W, H);
        if (x < W) this.ctx.drawImage(source, bx + x * aw / W, by, aw - x * aw / W, ah, x, 0, W - x, H);
        this.ctx.fillStyle = '#fff'; if (f < 1) this.ctx.fillRect(x - 1.5, 0, 3, H);
        if (f >= 1) this.p.trans = null;
      } else this.ctx.drawImage(source, ax, ay, aw, ah, 0, 0, W, H);
      if (this.b != null) {
        const [bx, by, bw, bh] = this.rect(this.b), x = Math.round(W * this.p.wipePos);
        if (x < W) this.ctx.drawImage(source, bx + x * bw / W, by, bw - x * bw / W, bh, x, 0, W - x, H);
        this.seam.style.left = (this.p.wipePos * 100) + '%';
        if (this.range && document.activeElement !== this.range) this.range.value = Math.round(this.p.wipePos * 1000);
      }
      // no per-frame role switch on the chips (frame 0 flashed 'Given'); a frame a method has not predicted says so in the tile
      const fr = this.p.c.frameRoles, r = fr && frame != null && fr[this.idx] ? fr[this.idx][Math.min(frame, fr[this.idx].length - 1)] : null;
      if (r === 'given') {   // a given frame is framed in green; generated frames carry no frame
        const ctx = this.ctx, lw = Math.max(4, Math.round(W / 90)); ctx.strokeStyle = '#2FA84F'; ctx.lineWidth = lw;
        ctx.strokeRect(lw / 2, lw / 2, W - lw, H - lw);
      }
      if (r === 'off' || r === 'none') {
        const ctx = this.ctx; ctx.fillStyle = '#f3f4f6'; ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = '#8a8f98'; ctx.font = `${Math.round(H / 12)}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(r === 'off' ? 'observed frame: nothing predicted yet' : 'no frame stored', W / 2, H / 2);
      }
    }
  }

  class Player {
    constructor(root, cases) {
      this.root = root; this.cases = cases; this.i = 0; this.visible = false; this.paused = reduced.matches;
      this.wipePos = .5; this.autoWipe = !reduced.matches; this.wipeOn = true; this.mode = 0; this.stream = 0;
      root.classList.add('gallery', 'wide-gallery');
      // carousel with one result card (template markup)
      this.carousel = el('div', 'carousel'); this.carousel.tabIndex = 0;
      const prev = btn('carousel-button previous', '‹', 'Previous example'), next = btn('carousel-button next', '›', 'Next example');
      prev.addEventListener('click', () => this.step(-1)); next.addEventListener('click', () => this.step(1));
      const viewport = el('div', 'carousel-viewport'), track = el('div', 'carousel-track');
      this.slide = el('article', 'result-slide is-active');
      const box = el('div', 'card-box');
      const head = el('header', 'slide-heading');
      this.titleEl = el('h3'); this.subEl = el('p'); this.rolesEl = el('p', 'g-roles'); head.append(this.titleEl, this.subEl, this.rolesEl);
      const fig = el('figure', 'blend-visual');
      this.stage = el('div', 'web-stage omni-stage');
      this.body = el('div', 'g-body'); this.extras = el('div', 'g-extras');
      this.stage.append(this.body, this.extras);
      this.caption = el('figcaption');
      this.fallback = el('p', 'g-frames cloud-fallback', 'Interactive 3D needs WebGL, which this browser did not provide; the stored render is shown instead.');
      this.fallback.hidden = true;
      fig.append(this.stage, this.fallback, this.caption);
      const timeline = el('div', 'timeline');
      this.playBtn = btn('card-playback', '▶ Play', 'Play or pause');
      this.playBtn.addEventListener('click', () => { this.paused = !this.paused; this.sync(); });
      this.seek = el('input'); this.seek.type = 'range'; this.seek.min = 0; this.seek.max = 1000; this.seek.value = 0;
      this.seek.setAttribute('aria-label', 'Playback position');
      this.seek.addEventListener('input', () => {
        const v = this.video; if (!Number.isFinite(v.duration) || !v.duration) return;
        v.currentTime = Math.min(v.duration - .01, this.seek.value / 1000 * v.duration); this.draw();
      });
      this.clock = el('output', '', 'First-frame preview');
      const expand = btn('expand-video', '⤢', 'Expand'); expand.title = 'Expand';
      expand.hidden = !this.stage.requestFullscreen;
      expand.addEventListener('click', () => this.stage.requestFullscreen?.().catch(() => {}));
      // mark on the bar where the given frames end and the generated ones start
      const seekWrap = el('span', 'seek-wrap'); this.seekMark = el('span', 'seek-mark', 'generated from here'); this.seekMark.hidden = true;
      seekWrap.append(this.seek, this.seekMark);
      timeline.append(this.playBtn, seekWrap, this.clock, expand);
      box.append(head, fig, timeline); this.slide.append(box); track.append(this.slide); viewport.append(track);
      this.carousel.append(prev, viewport, next);
      // tools: display modes, wipe / side by side, counter; scene picker (phones)
      const tools = el('div', 'gallery-tools');
      this.controls = el('div', 'view-controls'); this.controls.setAttribute('role', 'group'); this.controls.setAttribute('aria-label', 'Display');
      this.count = el('span'); this.count.dataset.counter = '';
      const picker = el('label', 'example-picker'); picker.append(el('span', '', 'Choose a scene'));
      this.select = el('select'); this.select.setAttribute('aria-label', 'Choose an example');
      cases.forEach((c, i) => { const o = el('option', '', `${String(i + 1).padStart(2, '0')} · ${c.title} — ${c.sub || ''}`); o.value = i; this.select.append(o); });
      this.select.addEventListener('change', () => this.select_(Number(this.select.value), true));
      picker.append(this.select); tools.append(this.controls, picker);
      // thumbnail strip
      this.nav = el('div', 'thumbnail-nav'); this.nav.setAttribute('aria-label', 'Choose an example');
      cases.forEach((c, i) => {
        const b = btn('thumbnail-button'); b.setAttribute('aria-label', `Show ${c.title}, ${c.sub || ''}`);
        const img = el('img'); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; img.src = c.thumb + MV;
        b.append(img, el('span', '', `${c.title} · ${c.sub || ''}`));
        b.addEventListener('click', () => this.select_(i, true));
        this.nav.append(b);
      });
      root.append(this.carousel, tools, this.nav);
      this.carousel.addEventListener('keydown', e => {
        if (e.target.closest('input,select')) return;
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); this.step(e.key === 'ArrowRight' ? 1 : -1); }
      });
      this.nav.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); this.step(e.key === 'ArrowRight' ? 1 : -1); this.nav.children[this.i].focus(); }
      });
      this.video = el('video'); this.video.muted = true; this.video.loop = true; this.video.playsInline = true;
      this.video.preload = 'none'; this.video.setAttribute('aria-hidden', 'true');
      this.video.addEventListener('loadeddata', () => this.draw());
      // a seek while paused must show the new frame; some browsers decode it after 'seeked', so draw again once it is presented
      this.video.addEventListener('seeked', () => {
        this.draw();
        if (this.video.requestVideoFrameCallback) this.video.requestVideoFrameCallback(() => this.draw());
        setTimeout(() => this.draw(), 80); setTimeout(() => this.draw(), 250);
      });
      this.video.addEventListener('error', () => { if (this.video.getAttribute('src')) this.stage.classList.add('is-error'); });
      new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.sync(); }, {rootMargin: '120px 0px'}).observe(this.carousel);
      document.addEventListener('visibilitychange', () => this.sync());
      this.select_(0, false);
      this.loop = this.loop.bind(this); requestAnimationFrame(this.loop);
    }
    step(d) { this.select_((this.i + d + this.cases.length) % this.cases.length, true); }
    select_(i, user) {
      this.i = i; const c = this.c = this.cases[i];
      if (this.seekMark) { const h = c.holdAt, n = c.frames; this.seekMark.hidden = !(h > 1 && h < n);
        if (!this.seekMark.hidden) this.seekMark.style.left = `calc(${(h / n * 100).toFixed(2)}% + ${(8 - 16 * h / n).toFixed(1)}px)`; }
      [...this.nav.children].forEach((b, j) => { b.classList.toggle('is-active', i === j); b.setAttribute('aria-pressed', String(i === j)); });
      if (user) { const b = this.nav.children[i]; this.nav.scrollTo?.({left: b.offsetLeft - this.nav.clientWidth / 2 + b.clientWidth / 2, behavior: reduced.matches ? 'auto' : 'smooth'}); }
      this.titleEl.textContent = c.title; this.subEl.textContent = c.sub || '';
      this.rolesEl.textContent = c.roles || ''; this.rolesEl.hidden = !c.roles;     // what this case was given and what it generated, from its stored roles
      // examples that a figure of the paper shows carry its number, linked to the figure index
      if (false) (c.figs || []).forEach(f => {   // no paper-figure badges on the cases; the index at the end keeps the map
        const a = el('a', 'fig-badge', `${f.label.replace('Fig.', 'Paper Fig.').replace('Supp. Paper Fig.', 'Supp. Fig.')}${f.panel ? ' · ' + f.panel : ''}`); a.href = '#' + f.anchor; a.title = 'This example is shown in ' + f.label; this.titleEl.append(' ', a); });
      this.caption.textContent = c.note || '';
      this.select.value = String(i);
      this.count.textContent = `${i + 1} / ${this.cases.length}`;
      this.mode = 0; this.stream = 0; this.trans = null; this.autoWipe = !reduced.matches; this.wipePos = .5; this.t0 = performance.now();
      this.wipeOn = c.wipeDefault !== false; this.lastFrame = -1; this.passes = 0;
      this.stage.classList.remove('is-error');
      // only the selected case's media is loaded
      this.video.pause(); this.video.removeAttribute('src'); this.video.preload = 'none'; this.video.load();
      this.img = null;
      if (c.kind === 'still') { const im = new Image(); im.decoding = 'async'; im.onload = () => { if (this.c === c) { this.img = im; this.draw(); } }; im.src = c.src + MV; }
      this.exImg = null;
      if (c.extras) { const im = new Image(); im.onload = () => { if (this.c === c) { this.exImg = im; this.drawExtras(); } }; im.src = c.extras.src + MV; }
      this.build(); this.sync();
    }
    get m() { const c = this.c; return c.modes ? c.modes[this.mode] : {refs: c.refs || [], main: c.main || [], wipe: c.wipe}; }
    tools() {
      const c = this.c; this.controls.replaceChildren();
      if (c.modes && c.modes.length > 1) c.modes.forEach((m, k) => {
        if (m.cloud && this.noWebGL) return;
        const b = btn('', m.label); b.dataset.mode = k; b.setAttribute('aria-pressed', String(k === this.mode));
        b.addEventListener('click', () => { this.mode = k; if (m.wipe) this.wipeOn = m.wipeDefault !== false; this.build(); this.draw(); });
        this.controls.append(b);
      });
      if (c.view === 'cmp' && this.m.wipe) {
        if (this.controls.children.length) this.controls.append(el('span', 'vc-sep'));
        [['Wipe', true], ['Side by side', false]].forEach(([t, v]) => {
          const b = btn('', t); b.dataset.wipe = ''; b.setAttribute('aria-pressed', String(this.wipeOn === v));
          b.addEventListener('click', () => { this.wipeOn = v; this.build(); this.draw(); }); this.controls.append(b);
        });
      }
      this.controls.append(this.count);
      this.fallback.hidden = !(c.cloud && this.noWebGL);
    }
    build() {
      const c = this.c; this.tiles = []; this.body.replaceChildren(); this.extras.replaceChildren();
      if (this.cloudHost) { window.OMNI4DViewer.unmount(); this.cloudHost = null; }   // only the gallery that mounted it
      if (c.modes && c.modes[this.mode] && c.modes[this.mode].cloud && (this.noWebGL || !window.OMNI4DViewer)) this.mode = c.modes.findIndex(x => !x.cloud);
      this.body.style.maxWidth = ''; this.body.dataset.view = c.view; this.tools();
      if (c.view === 'streams') return this.buildStreams();
      if (c.view === 'grid') return this.buildGrid();
      const m = this.m, wipe = this.wipeOn && m.wipe;
      const side = el('div', 'g-side'), main = el('div', 'g-main');
      if (m.cloud) {            // the large tile is the interactive fused cloud; the given video and generated depth stay beside it
        m.refs.forEach(k => { const t = new Tile(this, k, {small: true}); this.tiles.push(t); side.append(t.node); });
        const host = el('div', 'tile is-big'); host.style.setProperty('--ar', '16 / 9'); main.append(host); main.dataset.n = 1;
        this.body.append(side, main); this.body.classList.add('has-side');
        this.body.style.maxWidth = Math.round((560 * 16 / 9) * 4 / 3 + 8) + 'px';
        this.cloudHost = host;
        window.OMNI4DViewer.mount(host, c.cloud, {frame: () => (this.paused ? null : this.frame()), onFail: () => { this.cloudHost = null; this.noWebGL = true; this.build(); this.draw(); }});
        this.exTiles = [];
        this.metricsLine(c.panels.map((_, k) => k).filter(k => c.panels[k].metric));
        return;
      }
      let sideIdx = [...m.refs], mainIdx = [...m.main];
      if (wipe) { sideIdx = sideIdx.filter(k => !m.wipe.includes(k)).concat(m.main.filter(k => !m.wipe.includes(k))); mainIdx = []; }
      sideIdx.forEach(k => { const t = new Tile(this, k, {small: true}); this.tiles.push(t); side.append(t.node); });
      if (wipe) { const t = new Tile(this, m.wipe[0], {b: m.wipe[1], big: true}); this.tiles.push(t); main.append(t.node); }
      else mainIdx.forEach(k => { const t = new Tile(this, k); this.tiles.push(t); main.append(t.node); });
      main.dataset.n = wipe ? 1 : mainIdx.length;
      if (sideIdx.length) { this.body.append(side, main); this.body.classList.add('has-side'); }
      else { this.body.append(main); this.body.classList.remove('has-side'); }
      // keep the large tiles at most ~480 px tall
      const n = wipe ? 1 : mainIdx.length, cols = n === 4 ? 2 : Math.min(n, 3), rows = Math.ceil(n / cols);
      const H = rows > 1 ? 320 : 480, mainMax = cols * H * c.pw / c.ph + (cols - 1) * 8;
      this.body.style.maxWidth = Math.round(sideIdx.length ? mainMax * 4 / 3 + 8 : mainMax) + 'px';
      this.buildExtras();
    }
    metricsLine(idx) {          // numbers of the small tiles (and, beside the 3D tile, of every panel), in words under the tiles
      if (!idx.length) return;
      const seen = new Set(), parts = [];
      idx.forEach(k => { const p = this.c.panels[k], t = `${ROLE_WORD[p.role] || ''} ${p.short || bareName(p.label)}: ${p.metric}`.trim(); if (!seen.has(p.metric)) { seen.add(p.metric); parts.push(t); } });
      this.body.append(el('p', 'g-frames g-metrics', parts.join(' · ')));
    }
    buildExtras() {
      const c = this.c; this.exTiles = [];
      if (!c.extras) return;
      const ex = c.extras, src = {pw: ex.pw, ph: ex.ph, cols: ex.cols, panels: ex.panels};
      if (ex.title) this.extras.append(el('p', 'g-extras-t', ex.title));
      if (ex.legend) {
        const lg = el('p', 'g-legend');
        ex.legend.forEach(([name, color]) => { const i = el('i'); i.style.background = color; const sp = el('span'); sp.append(i, name); lg.append(sp); });
        this.extras.append(lg);
      }
      this.exTiles = ex.panels.map((_, k) => { const t = new Tile(this, k, {src}); this.extras.append(t.node); return t; });
      this.extras.dataset.n = ex.panels.length;
      this.drawExtras();
    }
    buildGrid() {
      const c = this.c, g = el('div', 'g-grid'); g.style.setProperty('--cols', c.cols);
      if (c.colLabels) c.colLabels.forEach(t => g.append(el('span', 'g-colh', t)));
      for (let i = 0; i < c.panels.length && i < c.cols * c.rows; i++) { const t = new Tile(this, i); this.tiles.push(t); g.append(t.node); }
      this.body.classList.remove('has-side'); this.body.append(g); this.exTiles = [];
    }
    buildStreams() {   // all streams side by side in a 2x3 grid as in paper Fig. 2; a stream the source lacks is an empty slot
      const c = this.c, g = el('div', 'g-grid'); g.style.setProperty('--cols', 3);
      ['RGB', 'Depth', 'Ray map', 'Track video', 'DINOv3', 'Action video'].forEach(name => {
        const k = c.panels.findIndex(p => p.label === name);
        if (k >= 0) { const t = new Tile(this, k); this.tiles.push(t); g.append(t.node); return; }
        const e = el('figure', 'tile is-empty'); e.style.setProperty('--ar', `${c.pw} / ${c.ph}`);
        e.append(el('figcaption', '', `${name}: ${(c.missing || {})[name] || (name === 'Action video' ? 'robot model only' : 'not in this source')}`)); g.append(e);
      });
      this.body.classList.remove('has-side'); this.body.style.maxWidth = Math.round(3 * 230 * c.pw / c.ph + 16) + 'px';
      this.body.append(g); this.exTiles = []; this.big = this.tabs = this.rail = null;
      if (c.framesNote) this.body.append(el('p', 'g-frames', c.framesNote));
    }
    switchStream(k) {
      if (k === this.stream) return;
      const from = this.stream; this.stream = k; this.big.idx = k;
      setChip(this.big.chipA, this.c.panels[k].label, this.c.panels[k].role);
      this.trans = reduced.matches ? null : {tile: this.big, from, t0: performance.now(), dur: 900};
      [...this.tabs.children].forEach((b, j) => b.setAttribute('aria-selected', String(j === k)));
      this.draw();
    }
    drawExtras() { if (this.exImg && this.exTiles) this.exTiles.forEach(t => t.draw(this.exImg, null)); }
    source() { return this.c.kind === 'still' ? this.img : (this.video.readyState >= 2 ? this.video : null); }
    frame() { const c = this.c; return c.kind === 'still' ? 0 : Math.min(c.frames - 1, Math.max(0, Math.floor(this.video.currentTime * c.fps + 1e-3))); }
    draw() {
      const s = this.source(); if (!s) return;
      const f = this.frame(), c = this.c;
      this.tiles.forEach(t => t.draw(s, f));
      if (c.view === 'streams' && this.rail) [...this.rail.children].forEach((t, j) => t.classList.toggle('is-on', j === this.stream));
      if (c.kind === 'still') { this.clock.textContent = 'Stored stills'; this.seek.disabled = true; }
      else {
        this.clock.textContent = `${c.frameIds ? 'frame ' + c.frameIds[f] : 'frame ' + f} · ${f + 1} of ${c.frames}`;
        this.seek.disabled = false;
        if (document.activeElement !== this.seek && this.video.duration) this.seek.value = Math.round(this.video.currentTime / this.video.duration * 1000);
      }
      // hold on the last given frame, then play the prediction; 1124: hold on the last frame too (endHold ms)
      const end = c.endHold && f === c.frames - 1, cls = end ? 'is-holding-end' : 'is-holding';
      if (((c.holdAt != null && f === c.holdAt - 1) || end) && f !== this.lastFrame && !this.paused && !this.holding && this.video && !this.video.paused) {
        this.holding = true; this.video.pause(); this.root.classList.add(cls);
        // 1124: hold at the END of the last given frame, so the bar sits on the 'generated from here' mark while the label shows
        if (!end && c.fps) { this.video.currentTime = Math.max(this.video.currentTime, (c.holdAt - 0.03) / c.fps); }
        setTimeout(() => { this.holding = false; this.root.classList.remove(cls); if (!this.paused && this.c === c && this.visible) this.video.play().catch(() => {}); }, end ? c.endHold : 1600);
      }
      const wrapped = f < this.lastFrame; this.lastFrame = f;
      if (wrapped) this.onPass();
    }
    onPass() {   // stream view: advance the stream every pass (two passes for short flipbooks) until the visitor picks one
      this.passes++;
      const every = this.c.frames >= 9 ? 1 : 2;
      if (this.c.view === 'streams' && this.big && !this.userStream && !reduced.matches && this.passes % every === 0) this.switchStream((this.stream + 1) % this.c.panels.length);
    }
    loop(now) {
      if (this.visible && !document.hidden && this.c) {
        if (this.autoWipe && this.wipeOn && this.m.wipe && !this.paused) { this.wipePos = .5 + .32 * Math.sin((now - this.t0) / 9000 * 2 * Math.PI); this.draw(); }
        else if (this.c.kind === 'video' && !this.video.paused) this.draw();
        else if (this.trans) this.draw();
      }
      requestAnimationFrame(this.loop);
    }
    sync() {
      const c = this.c, on = this.visible && !document.hidden;
      this.playBtn.textContent = this.paused ? '▶ Play' : 'Ⅱ Pause';
      this.playBtn.hidden = c.kind === 'still'; this.seek.hidden = c.kind === 'still';
      if (c.kind !== 'video') return;
      if (on && !this.video.getAttribute('src')) { this.video.preload = 'auto'; this.video.src = c.src + MV;
        // ponytail: short windows are stored at their sampling rate (4.5-8 fps), which looks choppy; play them faster, never invent frames
        this.video.defaultPlaybackRate = this.video.playbackRate = c.fps >= 4 ? PLAY_FPS / c.fps : 1; }   // 16 fps looked too fast; play every clip at PLAY_FPS
      if (on && !this.paused && !this.holding) this.video.play().catch(() => {}); else this.video.pause();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-gallery]').forEach(root => {
      const cases = DATA[root.dataset.gallery];
      if (cases && cases.length) (window.__omni4dPlayers = window.__omni4dPlayers || {})[root.dataset.gallery] = new Player(root, cases);
    });
    // "Matched studies": a block is shown only when its gallery has cases, and the section (with its contents link) only when a block is
    document.querySelectorAll('[data-study]').forEach(b => { b.hidden = !(DATA[b.dataset.study] && DATA[b.dataset.study].length); });
    document.querySelectorAll('[data-studies]').forEach(sec => {
      const any = [...sec.querySelectorAll('[data-study]')].some(b => !b.hidden);
      sec.hidden = !any;
      document.querySelectorAll(`a[href="#${sec.id}"]`).forEach(a => { (a.closest('li') || a).hidden = !any; });
    });
    // "Find a paper figure": one row per figure with links that select the case; deep links (#fig-7a) do the same on load
    const players = window.__omni4dPlayers || {}, anchors = {};
    Object.entries(DATA).forEach(([g, cases]) => cases.forEach((c, i) => (c.figs || []).forEach(f => { anchors[f.anchor] = {g, i, f}; })));
    const goFig = (anchor, smooth) => {
      const hit = anchors[anchor], P = hit && players[hit.g]; if (!P) return false;
      P.select_(hit.i, false);
      const mode = hit.f.mode && (P.c.modes || []).findIndex(m => m.label === hit.f.mode);
      if (mode > 0) { P.mode = mode; P.build(); P.draw(); }
      const top = P.root.getBoundingClientRect().top + scrollY - 96;
      window.scrollTo({top, behavior: smooth && !reduced.matches ? 'smooth' : 'instant'});
      return true;
    };
    const index = document.querySelector('[data-fig-index]');
    if (index && window.OMNI4D.figures) window.OMNI4D.figures.forEach(fig => {
      const row = el('div', 'fig-row'), links = el('div', 'fig-links');
      row.append(el('div', 'fig-name', fig.label), el('div', 'fig-title', fig.title), links);
      Object.values(anchors).filter(a => a.f.fig === fig.key && players[a.g] && !players[a.g].root.closest('[hidden]'))   // 1124: no links into hidden galleries
        .sort((a, b) => a.f.anchor.localeCompare(b.f.anchor, undefined, {numeric: true}))
        .forEach(a => { const l = el('a', '', a.f.panel || 'example'); l.href = '#' + a.f.anchor; links.append(l); });
      if (fig.missing && fig.missing.length) links.append(el('span', 'fig-missing', (links.children.length ? 'not on the page yet: ' : 'not on the page yet: ') + fig.missing.join('; ')));
      if (links.querySelector('a')) index.append(row);   // 1124: a figure with no visible example is not listed
    });
    document.addEventListener('click', e => { const a = e.target.closest('a[href^="#fig-"]'); if (a && goFig(a.getAttribute('href').slice(1), true)) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); } });
    window.addEventListener('hashchange', () => goFig(location.hash.slice(1), true));
    if (location.hash.startsWith('#fig-')) setTimeout(() => goFig(location.hash.slice(1), false), 60);
    const demo = document.querySelector('[data-demo]');
    if (demo && window.OMNI4D && window.OMNI4D.demo) {
      const v = demo.querySelector('video');
      if (window.OMNI4D.demoPoster) v.poster = window.OMNI4D.demoPoster;
      v.src = window.OMNI4D.demo + MV; demo.hidden = false;
      document.querySelectorAll('[data-demo-link]').forEach(a => { a.hidden = false; });
    }
    document.querySelectorAll('[data-zoom]').forEach(a => a.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      let d = document.querySelector('.zoom-dialog');
      if (!d) { d = el('dialog', 'zoom-dialog'); d.append(el('img')); d.addEventListener('click', () => d.close()); document.body.append(d); }
      const im = d.querySelector('img'); im.src = a.getAttribute('href'); im.alt = a.dataset.zoomAlt || '';
      d.showModal();
    }));
    const copy = document.querySelector('[data-copy-bibtex]');
    copy?.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(document.getElementById('bibtex').innerText); copy.textContent = 'Copied'; }
      catch (_) { copy.textContent = 'Select and copy the text below'; }
      setTimeout(() => { copy.textContent = 'Copy'; }, 1500);
    });
    const links = [...document.querySelectorAll('.contents-sidebar a[href^="#"], .nav-links a[href^="#"]')];
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => { const on = a.hash === '#' + e.target.id; a.classList.toggle('current', on); if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
    }), {rootMargin: '-15% 0px -65% 0px'});
    document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
    const backTop = document.querySelector('.back-to-top'), header = document.querySelector('.paper-header');
    if (backTop && header) new IntersectionObserver(([e]) => { backTop.hidden = e.isIntersecting || e.boundingClientRect.top >= 0; }).observe(header);
  });
})();
