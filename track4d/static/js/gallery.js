/* Poster-first, viewport-scoped galleries; no MP4 src at startup. */
const connection = navigator.connection;
let mediaPolicy = connection?.saveData || /(^slow-)?2g$/.test(connection?.effectiveType || '') ? 'click' : 'viewport';
const desktopQuery = matchMedia('(min-width: 761px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const galleries = [];
const posterLoads = new Map();
function decodedPoster(url) {
  if (!posterLoads.has(url)) {
    const pending = new Promise((resolve, reject) => {
      const preview = new Image();
      preview.onload = () => preview.decode ? preview.decode().then(resolve, reject) : resolve();
      preview.onerror = () => reject(new Error('Preview unavailable'));
      preview.src = url;
    });
    posterLoads.set(url, pending);
    pending.catch(() => posterLoads.delete(url));
  }
  return posterLoads.get(url);
}
function posterPaint() {
  return new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}
function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text) n.textContent = text;
  return n;
}
function playbackTime(seconds) {
  const value = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, '0')}`;
}
function sceneKey(entry) {
  if (entry.scene_id) return entry.scene_id;
  // Compatibility with previously exported manifests; display names are not IDs.
  const source = entry.id.match(/(?:figure|tesla)_\d+__window\d+__start\d+|(?:[A-Za-z]+Lab|TRI|RAD)__.*?__static_[12]__\d+/)?.[0];
  return source ? 'robot/'+source : entry.id.includes('/long/') ? entry.id : entry.scene;
}
function sameScenePairs(entries) {
  const scenes = new Map();
  entries.forEach(entry => {
    if (entry.review_pending || (entry.id.includes('/davis_cow/') && !entry.review_approved)) return;
    const key = sceneKey(entry);
    if (!scenes.has(key)) scenes.set(key, []);
    if (!scenes.get(key).some(e => e.camera === entry.camera)) scenes.get(key).push(entry);
  });
  const pairs = [];
  scenes.forEach(group => {
    // Singletons stay in the evidence/media archive, not a misleading paired row.
    for (let i=0; i<group.length-1; i+=2) pairs.push(group.slice(i,i+2));
    if (group.length>2 && group.length%2) pairs.push(group.slice(-2));
  });
  return pairs.flat();
}
function displayScene(entry) {
  if (/^Figure humanoid/.test(entry.scene)) return 'Figure humanoid';
  if (/^Tesla humanoid/.test(entry.scene)) return 'Tesla humanoid';
  return entry.scene;
}
function displayTrackLabel(entry) {
  return entry.track_label || 'Tracks';
}
function video(entry, key) {
  const v = el('video', 'blend-layer blend-' + key);
  v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
  v.dataset.src = track4dMediaURL(entry, key + '.mp4');
  const posterFile = key === 'interleaved' && entry.flat_video ? 'source-poster.jpg' : key === 'baseline' || key === 'source' ? key+'-poster.jpg' : 'poster.jpg';
  v.dataset.poster = track4dMediaURL(entry, posterFile, true);
  v.setAttribute('aria-label', `${displayScene(entry)}: ${key === 'baseline' ? entry.labels?.[1] : key === 'source' ? 'source video' : entry.labels?.[0] || 'Track4D '+key}`);
  return v;
}
class Card {
  constructor(entry) {
    this.entry = entry; this.active = false; this.loop = 0; this.last = 0; this.localPaused = false;
    this.loadVersion = 0; this.posterLoad = null;
    this.autoPlays = 0; this.autoLast = 0;
    this.node = el('article', 'result-slide');
    this.box = el('div', 'card-box'); this.node.append(this.box);
    const header = el('header', 'slide-heading');
    header.append(el('h3', '', displayScene(entry)), el('p', '', entry.subtitle || entry.camera));
    this.node.dataset.sceneId = sceneKey(entry);
    this.node.dataset.trajectory = entry.camera;
    this.stage = el('div', 'blend-stage web-stage');
    this.stage.style.setProperty('--slide-aspect', entry.aspect);
    this.videos = [video(entry, entry.interleaved ? 'interleaved' : 'clean')];
    if (entry.has_overlay && !entry.interleaved) this.videos.push(video(entry, 'overlay'));
    if (entry.kind === 'comparison') {
      this.stage.classList.add('comparison-stage');
      this.videos.push(video(entry, 'baseline'));
      // videos[0] (ours) stays the timeline anchor; panels show Source | baseline | ours.
      const panels = [[this.videos[1], entry.labels[1]], [this.videos[0], entry.labels[0]]];
      if (entry.has_source) { this.videos.push(video(entry, 'source')); panels.unshift([this.videos[2], entry.source_label || 'Source video']); }
      this.stage.dataset.panels = String(panels.length);
      panels.forEach(([v, name]) => {
        const panel = el('div', 'comparison-panel');
        panel.append(el('span', name === entry.labels[0] ? 'method-label is-ours' : 'method-label', name), v);
        this.stage.append(panel);
      });
    } else this.stage.append(...this.videos);
    if (entry.panel_labels) {
      // Composites with no text in the MP4 (C2 3x2, dense-3D pairs 2x1): one external name at the top-left of each cell.
      const cols = entry.panel_cols || 3, rows = Math.ceil(entry.panel_labels.length / cols);
      entry.panel_labels.forEach((name, i) => {
        const tag = el('span', name.startsWith('Track4D') ? 'panel-label is-ours' : 'panel-label', name);
        tag.style.left = `${(i % cols) * 100 / cols + 0.6}%`; tag.style.top = `${Math.floor(i / cols) * 100 / rows + 1.5}%`;
        this.stage.append(tag);
      });
    }
    if (entry.kind === 'blend' && !entry.flat_video) {
      // Readable Vista4D-style panel names, placed over the small labels baked into the MP4.
      this.stage.dataset.layout = entry.portrait_horizontal ? 'portrait' : 'landscape';
      const spots = entry.portrait_horizontal
        ? [['0.6%','0.4%'], ['33.9%','0.4%'], ['67.1%','0.4%']]
        : [['2.9%','3%'], ['51.6%','3%'], ['2.9%','35.2%']];
      ['Source video', '3D track condition', 'Holo4D (ours)'].forEach((name, i) => {
        const tag = el('span', i === 2 ? 'panel-label is-ours' : 'panel-label', name);
        tag.style.left = spots[i][0]; tag.style.top = spots[i][1];
        this.stage.append(tag);
      });
      // Phones show only the Holo4D panel (CSS crop); this toggle reveals the full source | condition | result composite.
      this.panelToggle = el('button', 'panel-toggle', 'Show source & condition');
      this.panelToggle.type = 'button';
      this.panelToggle.addEventListener('click', () => {
        const full = this.stage.classList.toggle('full-view');
        this.panelToggle.textContent = full ? 'Show result only' : 'Show source & condition';
        this.onLayout?.();
      });
    }
    if (entry.kind === 'long' && entry.aspect > 2) this.stackOnPhones();
    this.state = el('span', 'web-state', entry.kind === 'long' ? 'Source / generated' : 'Clean');
    if (entry.kind !== 'comparison' && entry.kind !== 'single') this.stage.append(this.state);
    this.error = el('span', 'media-error', 'Video unavailable — check the media host.');
    this.error.hidden = true; this.stage.append(this.error);
    this.error.setAttribute('role', 'alert');
    this.loading = el('span', 'media-loading', 'Loading video…');
    this.loading.hidden = true; this.loading.setAttribute('role', 'status');
    this.stage.append(this.loading);
    this.retry = el('button', 'media-retry', 'Retry video');
    this.retry.type = 'button'; this.retry.hidden = true;
    this.retry.addEventListener('click', () => {
      if (!this.active || !this.allowLoad) return;
      this.resetMedia(); this.onWaiting?.(); this.load();
    });
    this.stage.append(this.retry);
    this.stage.setAttribute('aria-busy', 'false');
    const figure = el('figure', 'blend-visual');
    figure.append(this.stage);
    // Blend cards are labelled on the panels themselves.
    if (entry.kind !== 'blend') figure.append(el('figcaption', '', entry.caption || 'Source · Generated continuation · labelled chunk boundaries'));
    this.box.append(header, figure);
    if (this.panelToggle) figure.append(this.panelToggle);
    const details = el('details', 'sample-details');
    details.append(el('summary', '', 'Sample details'), el('p', 'asset-note', entry.note));
    const timeline = el('div', 'timeline');
    this.seek = el('input'); this.seek.type = 'range';
    this.seek.min = '0'; this.seek.max = '1000'; this.seek.value = '0';
    this.seek.disabled = true;
    this.seek.setAttribute('aria-label', `Playback time: ${displayScene(entry)}, ${entry.camera}`);
    this.clock = el('output', '', 'First-frame preview');
    this.playback = el('button', 'card-playback', 'Play');
    this.playback.type = 'button';
    this.playback.setAttribute('aria-label', `Play or pause: ${displayScene(entry)}, ${entry.camera}`);
    this.playback.addEventListener('click', () => {
      if (!this.active) return;
      if (!this.allowLoad || this.paused) {
        this.localPaused = false;
        this.onPlayRequest?.();
      } else {
        this.localPaused = !this.localPaused;
        if (this.localPaused) this.videos.forEach(v => v.pause());
        else this.play();
      }
      this.updateTimeline();
    });
    timeline.append(this.playback, this.seek, this.clock); this.box.append(timeline);
    this.seek.addEventListener('input', () => {
      const anchor = this.videos[0];
      if (!Number.isFinite(anchor.duration) || anchor.duration <= 0) return;
      const requested = Number(this.seek.value) / 1000 * anchor.duration;
      this.videos.forEach(v => {
        if (v.readyState >= 1 && Number.isFinite(v.duration)) {
          v.currentTime = Math.min(requested, Math.max(0, v.duration - .01));
        }
      });
      this.updateTimeline(); this.sync();
    });
    const expand = el('button', 'expand-video', '⤢');
    expand.type = 'button'; expand.dataset.expand = '';
    expand.title = 'Expand video'; expand.setAttribute('aria-label', 'Expand video');
    expand.hidden = !this.stage.requestFullscreen;
    expand.addEventListener('click', () => this.stage.requestFullscreen?.().catch(() => {}));
    timeline.append(expand);
    if (entry.metrics) {
      const m = entry.metrics;
      details.append(el('p','metric-note',`Pi3 RotErr ↓: ${m.ours_pi3_rotation_error_deg.toFixed(3)}° / ${m.vista4d_pi3_rotation_error_deg.toFixed(3)}° · VGGT RPE-R ↓: ${m.ours_rot_err.toFixed(3)}° / ${m.vista4d_rot_err.toFixed(3)}° (Holo4D / Vista4D)`));
    }
    if (entry.kind === 'long') details.append(el('p','asset-note',
      entry.overlay_basis === 'post_generation_cow_2d'
        ? 'Full-length video with post-generation CoW tracks; original RGB unchanged.'
        : 'Clean full-length export; continuous track overlay not yet available.'));
    this.box.append(details);
    details.addEventListener('toggle', () => this.onLayout?.());
    this.videos.forEach(v => {
      v.addEventListener('error', () => {
        if (!v.hasAttribute('src')) return;
        this.failed = true; this.error.hidden = false; this.retry.hidden = false;
        this.setBusy(false); this.videos.forEach(other => other.pause());
        this.onReady?.();
      });
      v.addEventListener('canplay', () => {
        if (this.videos.every(other => other.hasAttribute('src') && other.readyState >= 2)) this.setBusy(false);
        this.updateTimeline();
        this.play();
        this.onReady?.();
      });
      ['canplaythrough','progress'].forEach(event => v.addEventListener(event, () => this.onReady?.()));
      v.addEventListener('waiting', () => {
        if (!this.active || this.failed || !v.hasAttribute('src')) return;
        this.setBusy(true); this.videos.forEach(other => other.pause());
        this.onWaiting?.();
      });
    });
    this.videos[0].addEventListener('timeupdate', () => { this.sync(); this.updateTimeline(); });
  }
  stackOnPhones() {
    // Wide source|generated strips: redraw the two halves stacked (source above generated) from the same single video.
    const v = this.videos[0], canvas = el('canvas', 'stack-canvas'), ctx = canvas.getContext('2d');
    this.stage.dataset.stack = '';
    this.stage.style.setProperty('--stack-aspect', this.entry.aspect / 4);
    this.stage.append(canvas);
    const draw = source => {
      const w = source.videoWidth || source.naturalWidth, h = source.videoHeight || source.naturalHeight;
      if (!w) return;
      if (canvas.width !== w / 2) { canvas.width = w / 2; canvas.height = h * 2; }
      ctx.drawImage(source, 0, 0, w / 2, h, 0, 0, w / 2, h);
      ctx.drawImage(source, w / 2, 0, w / 2, h, 0, h, w / 2, h);
    };
    const poster = new Image();
    poster.onload = () => { if (v.readyState < 2) draw(poster); };
    poster.src = v.dataset.poster;
    const frame = () => { draw(v); v.requestVideoFrameCallback(frame); };
    if (v.requestVideoFrameCallback) v.requestVideoFrameCallback(frame);
    else v.addEventListener('timeupdate', () => draw(v));
    v.addEventListener('loadeddata', () => draw(v));
  }
  updateTimeline() {
    const anchor = this.videos[0];
    const ready = anchor.hasAttribute('src') && anchor.readyState >= 1 && Number.isFinite(anchor.duration) && anchor.duration > 0;
    this.seek.disabled = !ready;
    this.seek.value = ready ? String(Math.round(anchor.currentTime / anchor.duration * 1000)) : '0';
    this.clock.textContent = ready ? `${playbackTime(anchor.currentTime)} / ${playbackTime(anchor.duration)}` : 'First-frame preview';
    this.seek.setAttribute('aria-valuetext', this.clock.textContent);
    const paused = this.localPaused || this.paused || !this.allowLoad;
    this.playback.textContent = paused ? '▶ Play' : 'Ⅱ Pause';
    this.playback.setAttribute('aria-pressed', String(!paused));
  }
  load() {
    if (this.failed || this.posterLoad) return;
    if (this.videos.every(v => v.hasAttribute('src'))) { this.updateTimeline(); return; }
    const version = this.loadVersion;
    this.videos.forEach(v => {
      if (!v.poster) v.poster = v.dataset.poster;
    });
    this.setBusy(true);
    const pending = Promise.all(this.videos.map(v => decodedPoster(v.poster)))
      .then(() => posterPaint())
      .then(() => {
        if (!this.active || !this.allowLoad || version !== this.loadVersion) return;
        this.videos.forEach(v => {
          if (!v.hasAttribute('src')) { v.preload = 'auto'; v.src = v.dataset.src; v.load(); }
        });
        this.updateTimeline();
      })
      .catch(() => {
        if (!this.active || version !== this.loadVersion) return;
        this.failed = true; this.error.textContent = 'Preview unavailable — retry to load this video.';
        this.error.hidden = false; this.retry.hidden = false; this.setBusy(false);
        this.onReady?.();
      })
      .finally(() => { if (this.posterLoad === pending) this.posterLoad = null; });
    this.posterLoad = pending;
    this.updateTimeline();
  }
  activate(active, paused, mode, allowLoad) {
    this.active = active; this.paused = paused; this.mode = mode; this.allowLoad = allowLoad;
    if (this.entry.interleaved) {
      const key = mode === 'auto' ? 'interleaved' : mode === 'tracks' ? 'overlay' : 'clean';
      const src = track4dMediaURL(this.entry, this.entry.playback_files?.[mode] || key+'.mp4');
      if (this.videos[0].dataset.src !== src) { this.resetMedia(); this.videos[0].dataset.src = src; }
      if (this.entry.flat_video) {
        const poster = track4dMediaURL(this.entry, mode === 'tracks' ? 'poster.jpg' : 'source-poster.jpg', true);
        this.videos[0].dataset.poster = poster;
        if (this.videos[0].poster) this.videos[0].poster = poster;
      }
    }
    this.node.classList.toggle('is-active', active);
    if (active && allowLoad) this.load();
    if (!active || paused || this.localPaused || document.hidden) this.videos.forEach(v => v.pause());
    else this.play();
    this.sync();
    this.updateTimeline();
  }
  play() {
    if (!this.active || !this.allowLoad || this.paused || this.localPaused || this.failed || this.groupBlocked || document.hidden || !this.ready()) return;
    this.videos.forEach(v => v.play().catch(() => {}));
  }
  ready() {
    return this.videos.every(v => {
      if (!v.hasAttribute('src') || v.readyState < 3) return false;
      const needed = Math.min(.75, Math.max(0,v.duration-v.currentTime));
      for (let i=0; i<v.buffered.length; i++) {
        if (v.buffered.start(i)<=v.currentTime+.05 && v.buffered.end(i)>=v.currentTime+needed-.05) return true;
      }
      return v.readyState>=4;
    });
  }
  sync() {
    const a = this.videos[0];
    if (this.entry.interleaved) {
      const frame = a.currentTime*this.entry.fps;
      this.state.textContent = !a.hasAttribute('src') ? 'First-frame poster' : this.mode === 'clean' ? 'Clean' : this.mode === 'tracks' ? displayTrackLabel(this.entry) : this.entry.flat_video ? (frame < this.entry.frames ? 'Clean input' : displayTrackLabel(this.entry)) : frame < this.entry.frames/2 || frame > this.entry.frames*1.5 ? 'Clean ↔ tracks' : displayTrackLabel(this.entry)+' ↔ clean';
      return;
    }
    if (a.currentTime + 0.5 < this.last) this.loop++;
    this.last = a.currentTime;
    const tracks = this.entry.has_overlay && (this.mode === 'tracks' || (this.mode === 'auto' && this.loop%2 === 1));
    this.stage.classList.toggle('show-tracks', tracks);
    if (this.entry.has_overlay) this.state.textContent = !a.hasAttribute('src') ? 'First-frame poster' : tracks ? displayTrackLabel(this.entry) : 'Clean';
    if (this.active && a.readyState >= 2) this.videos.slice(1).forEach(v => {
      if (v.readyState >= 2 && Math.abs(v.currentTime-a.currentTime) > .08) v.currentTime = a.currentTime;
    });
  }
  setBusy(busy) {
    this.loading.hidden = !busy;
    this.stage.setAttribute('aria-busy', String(busy));
  }
  resetMedia() {
    this.loadVersion++; this.posterLoad = null;
    this.loop = 0; this.last = 0; this.failed = false;
    this.error.textContent = 'Video unavailable — check the media host.';
    this.error.hidden = true; this.retry.hidden = true; this.setBusy(false);
    this.videos.forEach(v => {
      v.pause();
      if (v.hasAttribute('src')) { v.preload = 'none'; v.removeAttribute('src'); v.load(); }
    });
    this.updateTimeline();
  }
  unload() {
    this.active = false; this.resetMedia();
  }
}
class Gallery {
  constructor(root, entries, hero=false) {
    this.root=root; this.hero=hero; this.index=0; this.visible=false;
    this.paired = root.hasAttribute('data-same-scene');
    if (this.paired) entries = sameScenePairs(entries);
    this.requested=false;
    this.paused=reducedMotion.matches || mediaPolicy==='click'; this.mode=reducedMotion.matches ? 'clean' : 'auto';
    this.cards=entries.map(e => new Card(e));
    // Side-by-side composites are already two videos wide: one per row keeps them the size of the other galleries.
    this.wide=entries.every(e => e.kind==='comparison' || e.kind==='single');
    this.cards.forEach(c => {
      c.onReady = () => this.releasePlayback();
      c.onWaiting = () => this.holdPlayback();
      c.onLayout = () => this.resizeViewport();
    });
    this.cards.forEach(c => { c.onPlayRequest = () => { this.requested = true; this.paused = false; this.update(); }; });
    root.innerHTML='<div class="carousel" tabindex="0"><button class="carousel-button previous" aria-label="Previous examples">‹</button><div class="carousel-viewport"><div class="carousel-track"></div></div><button class="carousel-button next" aria-label="Next examples">›</button></div><div class="gallery-tools"><div class="view-controls" role="group" aria-label="Display mode"><button data-mode="auto">Auto</button><button data-mode="clean">Clean</button><button data-mode="tracks">Tracks (visualization)</button><button data-playback>Pause</button><span data-counter></span></div></div><div class="thumbnail-nav" aria-label="Choose an example"></div>';
    if (entries.every(e => e.overlay_basis === 'post_generation_cow_2d')) root.querySelector('[data-mode="tracks"]').textContent='Post-generation tracks';
    if (hero) root.classList.add('hero-gallery');
    if (this.wide) root.classList.add('wide-gallery');
    if (!hero) {
      const picker = el('label', 'example-picker');
      picker.append(el('span', '', 'Choose a scene'));
      this.select = el('select');
      this.select.setAttribute('aria-label', `Choose ${root.dataset.orientation || ''} ${root.dataset.gallery} example`.trim());
      entries.forEach((entry, i) => {
        const option = el('option', '', `${String(i + 1).padStart(2, '0')} · ${displayScene(entry)}${entry.subtitle ? '' : ' — '+entry.camera}`);
        option.value = String(i); this.select.append(option);
      });
      this.select.addEventListener('change', () => this.move(Number(this.select.value)));
      picker.append(this.select); root.querySelector('.gallery-tools').append(picker);
    }
    this.track=root.querySelector('.carousel-track'); this.nav=root.querySelector('.thumbnail-nav');
    this.viewport=root.querySelector('.carousel-viewport');
    // Paired galleries: one thumbnail (and one step) per same-source pair.
    this.span=this.paired ? 2 : 1;
    this.cards.forEach((c,i) => {
      this.track.append(c.node);
      if (i%this.span) return;
      const group=this.cards.slice(i,i+this.span);
      const b=el('button','thumbnail-button'); b.type='button'; b.dataset.index=String(i);
      const label=c.entry.subtitle ? displayScene(c.entry) : displayScene(c.entry)+' · '+group.map(g => g.entry.camera).join(' / ');
      b.setAttribute('aria-label',`Show ${label}`);
      const img=el('img'); img.alt=''; img.loading='lazy'; img.decoding='async';
      img.dataset.src=track4dMediaURL(c.entry,'poster.jpg',true);
      b.append(img,el('span','',label));
      b.addEventListener('click',() => this.move(i)); this.nav.append(b);
    });
    const thumbs=new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.src=e.target.dataset.src; thumbs.unobserve(e.target); } });
    },{root:null,rootMargin:'160px 0px'});
    this.nav.querySelectorAll('img').forEach(img => thumbs.observe(img));
    root.querySelectorAll('[data-mode]').forEach(b => {
      b.type='button'; b.disabled=!this.cards.some(c => c.entry.has_overlay);
      b.addEventListener('click',() => { this.mode=b.dataset.mode; this.update(); });
    });
    const playback = root.querySelector('[data-playback]');
    playback.type = 'button';
    playback.addEventListener('click',() => { this.requested=true; this.paused=!this.paused; this.cards.forEach(c => { c.localPaused = false; }); this.update(); });
    root.querySelector('.previous').addEventListener('click',() => this.move(this.index-this.perView()));
    root.querySelector('.next').addEventListener('click',() => this.move(this.index+this.perView()));
    root.querySelector('.carousel').addEventListener('keydown',e => {
      if (e.target.closest('input,select,button')) return;
      if (['ArrowLeft','ArrowRight'].includes(e.key)) { e.preventDefault(); this.move(this.index+(e.key==='ArrowRight'?1:-1)*this.perView()); }
    });
    let pointer=null;
    this.track.addEventListener('pointerdown',e => { pointer=e.target.closest('input,select,button') ? null : e.clientX; });
    this.track.addEventListener('pointerup',e => {
      if (pointer!==null && Math.abs(e.clientX-pointer)>45) this.move(this.index+(e.clientX<pointer?1:-1)*this.perView());
      pointer=null;
    });
    this.track.addEventListener('pointercancel',() => { pointer=null; });
    // Auto-advance like Vista4D's carousel, until the visitor touches this gallery.
    this.autoAdvance=!reducedMotion.matches;
    ['pointerdown','keydown'].forEach(t => root.addEventListener(t,() => { this.autoAdvance=false; },true));
    this.cards.forEach(c => c.videos[0].addEventListener('timeupdate',() => this.countPlay(c)));
    const observer=new IntersectionObserver(([e]) => { this.visible=e.isIntersecting; this.update(); },{threshold:.05});
    observer.observe(root.querySelector('.carousel'));
    let lastWidth=0;
    const resize=new ResizeObserver(([entry]) => {
      if (Math.abs(entry.contentRect.width-lastWidth)>1) { lastWidth=entry.contentRect.width; this.update(); }
    });
    resize.observe(root);
    galleries.push(this); this.update();
  }
  perView() { return this.hero || this.wide ? 1 : (desktopQuery.matches ? 2 : 1); }
  resizeViewport() {
    const height = Math.max(...this.cards.slice(this.index,this.index+this.perView()).map(c => c.node.getBoundingClientRect().height));
    if (height > 0) this.viewport.style.height = `${Math.ceil(height)+2}px`;
  }
  visibleCards() { return this.cards.filter(c => c.active && !c.localPaused && !c.failed); }
  holdPlayback() {
    this.visibleCards().forEach(c => {
      c.groupBlocked = true;
      if (!c.paused && c.allowLoad) c.setBusy(true);
      c.videos.forEach(v => v.pause());
    });
  }
  releasePlayback() {
    const cards = this.visibleCards();
    if (!cards.length || !cards.every(c => c.ready())) {
      cards.forEach(c => { if (!c.paused && c.allowLoad) c.setBusy(true); });
      return;
    }
    // Do not overwrite individual seek positions when a seek fires waiting.
    // New media starts at zero naturally; buffering only gates play/pause.
    cards.forEach(c => { c.groupBlocked = false; c.setBusy(false); c.play(); });
  }
  countPlay(card) {
    const v=card.videos[0];
    if (card!==this.cards[this.index] || !card.active) return;
    if (v.currentTime+.5 < card.autoLast) card.autoPlays++;
    card.autoLast=v.currentTime;
    // Short clips play twice, long continuations once.
    if (this.autoAdvance && !this.paused && card.autoPlays >= (v.duration>=8 ? 1 : 2)) this.move(this.index+this.perView());
  }
  move(index) {
    this.cards.forEach(c => { c.autoPlays=0; c.autoLast=0; });
    const count=this.cards.length;
    const requested=index<0 ? count-1 : index>=count ? 0 : index;
    // Overlap the final pair when the count is odd; never leave an empty slot.
    this.index=Math.min(Math.floor(requested/this.perView())*this.perView(), Math.max(0,count-this.perView()));
    this.selection = requested;
    if (mediaPolicy==='click' || reducedMotion.matches) { this.requested=false; this.paused=true; }
    this.update();
    const thumb=this.nav.children[Math.floor(this.index/this.span)];
    if (thumb) this.nav.scrollTo({left:Math.max(0,thumb.offsetLeft-this.nav.offsetLeft-this.nav.clientWidth/2+56),behavior:'smooth'});
  }
  update() {
    const fullscreen=document.fullscreenElement;
    const visible=fullscreen ? this.root.contains(fullscreen) : this.visible;
    this.track.style.transform=`translate3d(-${this.index*100/this.perView()}%,0,0)`;
    this.resizeViewport();
    this.holdPlayback();
    this.cards.forEach((c,i) => {
      const selected=i>=this.index && i<this.index+this.perView();
      c.node.setAttribute('aria-hidden',String(!selected));
      c.node.inert=!selected;
      // Posters load only for selected visible cards; MP4s also need policy consent.
      if (selected && visible) c.videos.forEach(v => { if (!v.poster) v.poster=v.dataset.poster; });
      const allowLoad=this.requested || (mediaPolicy==='viewport' && !reducedMotion.matches);
      const active=selected && visible && !document.hidden && (!fullscreen || fullscreen===c.stage);
      if (active) c.groupBlocked = true;
      c.activate(active,this.paused,this.mode,allowLoad);
      if (!active) c.unload();
    });
    this.releasePlayback();
    const play=this.root.querySelector('[data-playback]');
    const needsClick=!this.requested && (mediaPolicy==='click' || reducedMotion.matches);
    play.textContent=needsClick?'Load & play':this.paused?'Play':'Pause'; play.setAttribute('aria-pressed',String(this.paused));
    this.root.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.mode===this.mode)));
    [...this.nav.children].forEach(b => {
      const i=Number(b.dataset.index), on=i<this.index+this.perView() && i+this.span>this.index;
      b.setAttribute('aria-pressed',String(on)); b.classList.toggle('is-active',on);
    });
    const pages=Math.ceil(this.cards.length/this.span), page=Math.floor(this.index/this.span)+1;
    this.root.querySelector('[data-counter]').textContent=this.span>1 ? `${page} / ${pages}` : this.perView()===1 ? `${this.index+1} / ${this.cards.length}` : `${this.index+1}–${Math.min(this.index+this.perView(),this.cards.length)} / ${this.cards.length}`;
    if (this.select) this.select.value = String(this.selection ?? this.index);
  }
}
document.addEventListener('DOMContentLoaded',() => {
  const page=window.TRACK4D_PAGE;
  if (!page) return;
  if (track4dUseLocalMedia && window.TRACK4D_POSTGEN_PREVIEW?.length) {
    const replacements=new Map(window.TRACK4D_POSTGEN_PREVIEW.map(e=>[e.id,e]));
    for (const key of ['robots','long']) page.sections[key]=page.sections[key]?.map(e=>replacements.get(e.id) || e);
    const intro=document.querySelector('#robots .section-intro');
    if (intro) intro.textContent='One source scene, two camera paths. Reveal post-generation CoW tracks without changing the original generated video.';
  }
  const refreshNote=document.getElementById('media-refresh-note');
  if (refreshNote) refreshNote.hidden=!!page.sections.results?.every(e=>e.interleaved);
  const hero=Object.values(page.sections).flat().find(e => e.id===page.hero);
  const heroRoot=document.querySelector('[data-hero]');
  if (heroRoot && hero) new Gallery(heroRoot,[hero],true);
  document.querySelectorAll('[data-gallery]').forEach(root => {
    let entries=root.dataset.gallery === 'reshooting' ? [...(page.sections.davis || []), ...(page.sections.results || [])]
      : root.dataset.gallery === 'tracks2d' ? [...(page.sections.benchmarks || []), ...(page.sections.wild2d || [])]   // benchmarks with GT, then DAVIS
      : page.sections[root.dataset.gallery];
    if (entries && window.TRACK4D_SHOWCASE) entries = track4dSelectShowcase(entries, root.dataset.gallery);
    if (root.dataset.orientation) entries=entries?.filter(entry => {
      const portrait=entry.portrait_horizontal || /^(Figure humanoid|Tesla humanoid)/.test(entry.scene);
      return root.dataset.orientation === (portrait ? 'portrait' : 'landscape');
    });
    if (entries?.length) new Gallery(root,entries);
  });
  const policy=document.querySelector('[data-media-policy]');   // optional: lived in the removed "In the wild" section
  if (policy) policy.value=mediaPolicy;
  policy?.addEventListener('change',()=>{
    mediaPolicy=policy.value;
    galleries.forEach(g=>{
      g.requested=false; g.paused=mediaPolicy==='click'||reducedMotion.matches;
      g.cards.forEach(c=>c.unload()); g.update();
    });
  });
  reducedMotion.addEventListener('change',()=>{
    galleries.forEach(g=>{
      if (reducedMotion.matches) { g.paused=true;g.requested=false;g.mode='clean';g.cards.forEach(c=>c.unload()); }
      g.update();
    });
  });
  document.addEventListener('visibilitychange',() => galleries.forEach(g => g.update()));
  document.addEventListener('fullscreenchange',() => galleries.forEach(g => g.update()));
  desktopQuery.addEventListener('change',() => galleries.forEach(g => g.move(g.index)));
  setInterval(() => galleries.filter(g => g.visible && !g.paused && !document.hidden).forEach(g => g.cards.filter(c => c.active).forEach(c => c.sync())),200);
  const observer=new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) document.querySelectorAll('.contents-sidebar a[href^="#"], .nav-links a[href^="#"]').forEach(a => {
      const current = a.hash === '#' + e.target.id;
      a.classList.toggle('current', current);
      if (current) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    }); });
  },{rootMargin:'-15% 0px -65% 0px'});
  document.querySelectorAll('section[id]').forEach(s => observer.observe(s));
  const backTop = document.querySelector('.back-to-top');
  const header = document.querySelector('.paper-header');
  if (backTop && header) new IntersectionObserver(([entry]) => {
    backTop.hidden = entry.isIntersecting || entry.boundingClientRect.top >= 0;
  }).observe(header);
  // Teaser mosaic: Track4D outputs that play only while on screen.
  const teaserRoot=document.querySelector('[data-teaser]');
  if (teaserRoot && page.sections.teaser?.length) {
    const startTeaser = async (v, automatic=true) => {
      if (v.dataset.loading === '1') return;
      if (v.hasAttribute('src')) { v.play().catch(() => {}); return; }
      const version = Number(v.dataset.loadVersion || 0);
      v.dataset.loading = '1';
      try {
        await decodedPoster(v.poster); await posterPaint();
        if (version !== Number(v.dataset.loadVersion || 0) || v.dataset.onScreen !== '1' || document.hidden ||
            (automatic && (mediaPolicy !== 'viewport' || reducedMotion.matches))) return;
        v.src = v.dataset.src;
        await v.play().catch(() => {});
      } catch (_) {
        // The real first-frame poster remains the click-to-retry target.
      } finally {
        if (version === Number(v.dataset.loadVersion || 0)) delete v.dataset.loading;
      }
    };
    const onScreen=new IntersectionObserver(entries => entries.forEach(({target:v,isIntersecting}) => {
      v.dataset.onScreen = isIntersecting ? '1' : '0';
      if (!isIntersecting || mediaPolicy!=='viewport' || reducedMotion.matches) {
        v.pause();
        v.dataset.loadVersion = String(Number(v.dataset.loadVersion || 0)+1);
        delete v.dataset.loading;
        if (!isIntersecting && v.hasAttribute('src')) { v.removeAttribute('src'); v.load(); }
        return;
      }
      startTeaser(v);
    }),{threshold:.25});
    page.sections.teaser.forEach((entry,i) => {
      const tile=el('figure','teaser-tile'+(entry.aspect<1 ? ' is-portrait' : ''));
      tile.style.gridArea='t'+(i+1);
      const v=el('video'); v.muted=true; v.loop=true; v.playsInline=true; v.preload='none';
      v.dataset.src=track4dMediaURL(entry,entry.teaser_file || 'clean.mp4'); v.poster=track4dMediaURL(entry,entry.flat_video ? 'source-poster.jpg' : 'poster.jpg',true);
      v.setAttribute('aria-label',`Track4D output: ${entry.scene}`);
      v.addEventListener('click',() => {
        if (!v.hasAttribute('src')) { v.dataset.onScreen='1'; startTeaser(v,false); }
        else v.paused ? v.play().catch(() => {}) : v.pause();
      });
      if (!entry.inset) { tile.append(v, el('figcaption','',entry.scene)); teaserRoot.append(tile); onScreen.observe(v); return; }
      // Picture-in-picture source clip (the DAVIS input of the same comparison), stretched to the length of the render.
      // `inset` names a DAVIS comparison ('davis/<scene>') or a representation triple ('representations/<scene>').
      const davis=page.sections.comparisons.find(s => s.id===entry.inset+'/comparison'), src=el('video');
      const rep=page.sections.representations.find(s => s.id===entry.inset);
      src.muted=true; src.loop=true; src.playsInline=true; src.preload='none';
      src.dataset.src=davis ? track4dMediaURL(davis,'source.mp4') : rep.input; src.poster=davis ? track4dMediaURL(davis,'source-poster.jpg',true) : rep.poster;
      src.defaultPlaybackRate=(davis ? davis.duration : 49 / 12)/entry.duration;
      src.setAttribute('aria-label',`Source video: ${entry.scene}`);
      const inset=el('div','teaser-source'); inset.append(src,el('span','teaser-chip','Source'));
      // As on the Holo4D page: preload the inset on play(), start it only once the result is playing, and hold it
      // while the result buffers, so the source never runs ahead.
      const want=() => v.currentTime/(v.duration || 1)*(src.duration || 0);
      v.addEventListener('play',() => { if (!src.src) { src.src=src.dataset.src; src.load(); } });
      v.addEventListener('playing',() => { src.currentTime=want(); src.play().catch(() => {}); });
      v.addEventListener('waiting',() => src.pause());
      v.addEventListener('pause',() => src.pause());
      v.addEventListener('timeupdate',() => {
        if (src.readyState<2) return;
        if (Math.abs(src.currentTime-want())>.1) src.currentTime=want();
        if (src.paused && !v.paused && v.readyState>=3) src.play().catch(() => {});
      });
      const cap=el('figcaption','',entry.scene);
      tile.append(v,inset,cap);
      teaserRoot.append(tile); onScreen.observe(v);
    });
  }
  // Demo film autoplays muted at the top (like Vista4D / PersistBench) and pauses off screen; it streams progressively.
  // Reduced motion or data saver: no autoplay, the native controls start it.
  const demo=document.querySelector('[data-demo-video]');
  if (demo && demo.dataset.file) {
    const file=demo.dataset.file;
    demo.src=new URL(file, track4dMediaBase(window.TRACK4D_MEDIA_CONFIG.demoBase)).href;
    let userPaused=false;
    demo.addEventListener('pause',() => { if (demo.dataset.auto!=='1') userPaused=true; demo.dataset.auto=''; });
    demo.addEventListener('play',() => { userPaused=false; });
    if (!(reducedMotion.matches || mediaPolicy==='click')) new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused) demo.play().catch(() => {});
      else if (!e.isIntersecting && !demo.paused) { demo.dataset.auto='1'; demo.pause(); }
    },{threshold:.3}).observe(demo);
  }
  // Method animation (native controls for scrubbing): loops while on screen, pauses off screen, and stays paused
  // once the visitor pauses it. Reduced motion: no autoplay.
  const methodVideo=document.querySelector('[data-method-video]');
  if (methodVideo) {
    let userPaused=false, onScreen=false;
    methodVideo.addEventListener('pause',() => { if (methodVideo.dataset.auto!=='1') userPaused=true; methodVideo.dataset.auto=''; });
    methodVideo.addEventListener('play',() => { userPaused=false; methodVideo.dataset.auto=''; });
    const autoplay=() => { if (onScreen && !userPaused && !reducedMotion.matches) methodVideo.play().catch(() => {}); };
    new IntersectionObserver(([e]) => {
      onScreen=e.isIntersecting;
      if (onScreen) autoplay();
      else if (!methodVideo.paused) { methodVideo.dataset.auto='1'; methodVideo.pause(); }
    },{threshold:.4}).observe(methodVideo);
    // Readout switcher: shown only if at least one per-readout clip exists; tabs without a clip are hidden.
    const tabs=[...document.querySelectorAll('[data-method-tab]')], caption=document.querySelector('[data-method-caption]');
    const full=caption?.querySelector('[data-zoom]');
    const clip=b => `static/videos/track4d-method-${b.dataset.methodTab}.mp4`;
    Promise.all(tabs.map(b => fetch(clip(b),{method:'HEAD'}).then(r => r.ok,() => false))).then(found => {
      if (!found.some(Boolean)) return;
      tabs.forEach((b,i) => { b.hidden=!found[i]; });
      let current=-1;
      const pick=i => {
        current=i;
        document.dispatchEvent(new CustomEvent('track4d-method-tab',{detail:tabs[i].dataset.methodTab}));
        tabs.forEach((b,j) => b.setAttribute('aria-pressed',String(i===j)));
        if (!methodVideo.paused) methodVideo.dataset.auto='1';
        methodVideo.src=clip(tabs[i]); methodVideo.poster=clip(tabs[i]).replace('.mp4','.jpg'); userPaused=false;
        caption.replaceChildren(el('strong','',tabs[i].textContent+' readout. '), tabs[i].dataset.caption, ...(full ? [' ',full] : []));
        autoplay();
      };
      tabs.forEach((b,i) => b.addEventListener('click',() => pick(i)));
      tabs[0].parentElement.hidden=false; pick(found.indexOf(true));
      // Behind the scenes drives this video: seek(tab, t) switches readout if needed and jumps to t seconds.
      window.track4dMethod={
        tab:() => tabs[current]?.dataset.methodTab,
        video:methodVideo,
        seek:(tab,t) => {
          const i=tabs.findIndex(b => b.dataset.methodTab===tab && !b.hidden);
          if (i<0) return;
          const go=() => { methodVideo.currentTime=t; userPaused=false; methodVideo.play().catch(() => {}); };
          if (i!==current) { pick(i); methodVideo.addEventListener('loadedmetadata',go,{once:true}); } else go();
        }
      };
      document.dispatchEvent(new Event('track4d-method-ready'));
    });
  }
  // "Full-resolution figure": enlarge it in place; a modified click still opens the image in a new tab.
  const zoom=document.querySelector('[data-zoom]');
  zoom?.addEventListener('click',e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    let dlg=document.querySelector('.zoom-dialog');
    if (!dlg) {
      dlg=document.createElement('dialog'); dlg.className='zoom-dialog';
      const img=document.createElement('img'); img.alt=zoom.dataset.zoomAlt||''; dlg.append(img);
      dlg.addEventListener('click',() => dlg.close());
      document.body.append(dlg);
    }
    dlg.querySelector('img').src=zoom.href;
    dlg.showModal();
  });
  const copy=document.querySelector('[data-copy-bibtex]');
  copy?.addEventListener('click',async () => {
    try { await navigator.clipboard.writeText(document.getElementById('bibtex').innerText); copy.textContent='Copied'; }
    catch (_) { copy.textContent='Select and copy the citation below'; }
    setTimeout(() => { copy.textContent='Copy'; },1500);
  });
});

// Input / output explorers (laid out like mundo-world-model.github.io's input/output figure): a row of clips above one
// dotted card. Videos load once the card is on screen (or on click under data saver / reduced motion) and pause off screen.
function rxExplorer(root, cases, show) {
  const strip=root.querySelector('.rx-cases'), stage=root.querySelector('.rx-stage'), videos=[...root.querySelectorAll('video')];
  let current=cases[0], loaded=false, onScreen=false;
  const play=() => videos.forEach(v => v.play().catch(() => {}));
  const select=c => {
    current=c;
    strip.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id===c.id)));
    show(c, loaded);
    if (loaded && onScreen && !reducedMotion.matches) play();
  };
  cases.forEach(c => {
    const b=el('button','rx-case'), img=el('img');
    b.type='button'; b.dataset.id=c.id; img.alt=''; img.loading='lazy'; img.src=c.thumb;
    b.append(img, el('span','',c.name));
    b.addEventListener('click',() => select(c)); strip.append(b);
  });
  new IntersectionObserver(([e]) => {
    onScreen=e.isIntersecting;
    if (!onScreen) videos.forEach(v => v.pause());
    else if (!loaded && mediaPolicy==='viewport' && !reducedMotion.matches) { loaded=true; select(current); }
    else if (loaded && !reducedMotion.matches) play();
  },{threshold:.2}).observe(stage);
  stage.addEventListener('click',() => {
    if (!loaded) { loaded=true; show(current, true); }
    if (videos[0].paused) play();
  });
  select(current);
  return select;
}

// Clips shown, picked by eye (2026-10-26): RTV visibly moves with the object and its 3D track heads reach it. The
// others are real outputs left off the page: RTV nearly uniform grey (blackswan, boat, drift-*, kite-surf, surf,
// motocross-jump) or heads lagging the object (horsejump-high, soapbox, stunt) or a large NCMV background plane (parkour).
const REP_SHOW=['bear','basketball_13','paragliding-launch','horsejump-high','cows','dance-twirl','rhino','stunt','soapbox','car-shadow'];   // author 2026-11-10: at least 8, car-shadow not first
const DENSE_SHOW=['paragliding-launch','cows','dance-twirl','blackswan','horsejump-high','soapbox','kite-surf','car-shadow'];   // author 2026-11-10: at least 8 clips, car-shadow not first, rhino dropped

// Representations: drag the split between RTV (left) and NCMV (right). RTV is the clock; the input and NCMV follow it.
(() => {
  const root=document.querySelector('[data-rep-explorer]');
  if (!root) return;
  // Full-frame triples: input, RTV and NCMV share one size, so all three fill the same box.
  const cases=window.TRACK4D_PAGE.sections.representations.map(e => ({...e, id:e.id.split('/')[1], name:e.scene, thumb:e.poster}))
    .filter(c => REP_SHOW.includes(c.id)).sort((a, b) => REP_SHOW.indexOf(a.id)-REP_SHOW.indexOf(b.id));
  const [src,rtv,ncmv]=root.querySelectorAll('video');
  const split=root.querySelector('.rep-split'), note=root.querySelector('.rx-note');
  rxExplorer(root, cases, (c, load) => {
    split.style.aspectRatio=src.style.aspectRatio=c.aspect;
    src.poster=c.poster;
    if (load) { src.src=c.input; rtv.src=c.rtv; ncmv.src=c.ncmv; }
    note.textContent=`${c.name} (${c.camera}). Track4D-RTV from the joint Track4D model; Track4D-NCMV from a separately trained 512×512 NCMV model `+
      `(the whole frame resized to 512×512, then resized back). The paper's tables report the joint model.`;
  });
  root.querySelector('input').addEventListener('input',e => split.style.setProperty('--split',e.target.value+'%'));
  rtv.addEventListener('timeupdate',() => [src,ncmv].forEach(v => { if (Math.abs(v.currentTime-rtv.currentTime)>.08) v.currentTime=rtv.currentTime; }));
})();

// Robot videos: input and Track4D-NCMV only. RTV is left out: it moves only the pixels visible at frame 0, and the arms
// mostly enter the view later, so their RTV is near-uniform grey (real outputs kept on HF next to these files).
(() => {
  const root=document.querySelector('[data-robot-explorer]');
  if (!root) return;
  const cases=(window.TRACK4D_PAGE.sections.robot_ncmv || []).map(e => ({...e, name:e.scene, thumb:e.poster}));
  if (!cases.length) { root.hidden=true; return; }
  const [src,ncmv]=root.querySelectorAll('video'), note=root.querySelector('.rx-note');
  rxExplorer(root, cases, (c, load) => {
    src.style.aspectRatio=ncmv.style.aspectRatio=c.aspect;
    src.poster=c.poster;
    if (load) { src.src=c.input; ncmv.src=c.ncmv; }
    note.textContent=`${c.name} (${c.camera}). Track4D-NCMV from the separately trained 512×512 NCMV model, the whole frame resized to `+
      `512×512 and the output resized back; 49 frames, 50 sampling steps. Each foreground point keeps one colour as it moves; black is background.`;
  });
  ncmv.addEventListener('timeupdate',() => { if (Math.abs(src.currentTime-ncmv.currentTime)>.08) src.currentTime=ncmv.currentTime; });
})();

// Dense 3D tracks: Track4D-RTV | TrackCraft3R or Track4D-Reg | TrackCraft3R render (1920x720), or the three Track4D readouts
// side by side (1280x720 each); 49 frames held over 6 s, with the same DAVIS clip as input. The shown render is the clock;
// the 49-frame input plays at the matching slower rate.
(() => {
  const root=document.querySelector('[data-dense-explorer]');
  if (!root) return;
  const sections=window.TRACK4D_PAGE.sections, scene=e => e.id.split('/')[1];
  const cases=DENSE_SHOW.map(id => {
    const davis=sections.comparisons.find(s => s.id==='davis/'+id+'/comparison' && s.has_source);
    const readout=k => sections.dense3d_readouts?.find(e => e.id===`dense3d_readouts/${id}/${k}`);
    return {id, davis, rtv:sections.dense3d_rtv_tc3r?.find(e => scene(e)===id), reg:sections.dense3d?.find(e => scene(e)===id),
      trio:['rtv','ncmv','reg'].map(readout)};
  }).filter(c => c.rtv && c.reg && c.trio.every(Boolean))
    .map(c => ({...c, name:c.rtv.scene, thumb:c.davis ? track4dMediaURL(c.davis,'source-poster.jpg',true) : track4dMediaURL(c.rtv,'poster.jpg',true)}));
  if (!cases.length) return;
  const [src,pair,...trio]=root.querySelectorAll('video'), note=root.querySelector('.rx-note'), input=root.querySelector('.rx-in');
  const pairBox=root.querySelector('.rx-pair'), trioBox=root.querySelector('.rx-trio'), ours=pairBox.querySelector('.rx-tag');
  const modes=[...root.querySelectorAll('[data-dense-mode]')];
  let mode='trio', current=cases[0];                     // Track4D readouts first; baselines behind the switch
  const clock=() => mode==='trio' ? trio[0] : pair;
  pairBox.style.aspectRatio=cases[0].rtv.aspect;
  const select=rxExplorer(root, cases, (c, load) => {
    current=c;
    const shown=mode==='trio' ? trio : [pair], media=mode==='trio' ? c.trio : [c[mode]];
    pairBox.hidden=mode==='trio'; trioBox.hidden=mode!=='trio';
    ours.textContent=mode==='reg' ? 'Track4D-Reg (ours)' : 'Track4D-RTV (ours)';
    (mode==='trio' ? [pair] : trio).forEach(v => { if (v.hasAttribute('src')) { v.removeAttribute('src'); v.load(); } });
    input.hidden=!c.davis;
    if (c.davis) { src.style.aspectRatio=c.davis.aspect; src.poster=c.thumb; }
    shown.forEach((v,i) => { v.poster=track4dMediaURL(media[i],'poster.jpg',true); });
    if (load) {
      shown.forEach((v,i) => { v.src=track4dMediaURL(media[i],'clean.mp4'); });
      if (c.davis) { src.src=track4dMediaURL(c.davis,'source.mp4'); src.defaultPlaybackRate=src.playbackRate=c.davis.duration/media[0].duration; }
    }
    note.textContent=`${c.name} (DAVIS). Input: the ${c.davis?.frames || 49}-frame clip, slowed to the length of the render. `+(mode==='trio'
      ? 'Track4D-RTV from the joint Track4D model, Track4D-Reg from the regression readout, and Track4D-NCMV from a separately trained 512×512 NCMV model, read with CoTracker3 (the paper\'s tables report the joint model).'
      : `${ours.textContent.replace(' (ours)','')} (left) and TrackCraft3R (right) with the same point maps, queries, colours and 0°→20° orbit.`)+
      ' Every trajectory from frame 0 to the current frame.';
  });
  modes.forEach(b => b.addEventListener('click',() => {
    mode=b.dataset.denseMode;
    modes.forEach(m => m.setAttribute('aria-pressed',String(m===b)));
    select(current);
  }));
  [pair,trio[0]].forEach(a => a.addEventListener('timeupdate',() => {
    if (a!==clock()) return;
    const want=a.currentTime/(a.duration || 1)*(src.duration || 0);
    if (src.readyState>=2 && Math.abs(src.currentTime-want)>.1) src.currentTime=want;
    if (a===trio[0]) trio.slice(1).forEach(v => { if (v.readyState>=2 && Math.abs(v.currentTime-a.currentTime)>.08) v.currentTime=a.currentTime; });
  }));
})();

// Behind the scenes (as on the Holo4D page): pipeline stages cropped from the paper's method figure. The strip and the
// method animation above are linked. While a readout clip builds the figure, the strip selects the stage being built.
// Once the figure is complete (HOLD), each stage is outlined on it in turn (TOUR), then the figure builds again.
// Selecting a stage outlines it at once (switching readout if the stage is not in the current clip) and continues
// the tour from there. Stage start times and outline boxes were read off each clip (1280 px wide).
(() => {
  const root=document.querySelector('[data-bts]');
  if (!root) return;
  const buttons=[...root.querySelectorAll('[data-bts-step]')], texts=[...root.querySelectorAll('[data-bts-text]')];
  const [W,H]=root.dataset.btsSize.split(',').map(Number);
  const strip=root.querySelector('.bts-strip'), live=root.querySelector('[aria-live]');
  const fig=document.querySelector('.method-video'), focus=fig?.querySelector('[data-method-focus]');
  const SIZE={rtv:[1280,458],ncmv:[1280,406],reg:[1280,438]}, HOLD={rtv:14.0,ncmv:14.0,reg:12.5};
  const BUILD={rtv:[[0,0],[3.0,1],[4.0,2],[5.5,3],[8.5,4],[11.0,5]],ncmv:[[0,0],[3.0,1],[4.0,2],[5.5,3],[8.5,4],[11.0,5]],
               reg:[[0,0],[1.5,2],[4.5,6],[9.0,5]]};
  const BOX={rtv:{0:[35,160,110,135],1:[175,160,255,148],2:[435,155,215,255],3:[648,155,130,255],4:[790,155,165,255],5:[975,80,290,345]},
             ncmv:{0:[35,100,110,140],1:[175,100,255,145],2:[435,95,215,255],3:[648,95,130,255],4:[790,95,165,280],5:[955,180,315,190]},
             reg:{0:[25,100,105,120],1:[20,230,155,135],2:[140,100,340,235],3:[478,100,265,95],5:[1010,220,260,150],6:[478,100,520,230]}};
  const TOUR={rtv:[0,1,2,3,4,5],ncmv:[0,1,2,3,4,5],reg:[0,1,2,6,5]}, DWELL=2600;
  let shown=-1, focused=-1, timer=0;
  const pick=(i,user=false) => {
    live?.setAttribute('aria-live',user ? 'polite' : 'off');
    if (i===shown) return; shown=i;
    buttons.forEach((b,j) => { b.setAttribute('aria-selected',String(i===j)); b.classList.toggle('is-on',i===j); });
    texts.forEach((t,j) => { t.hidden=i!==j; });
    const b=buttons[i];
    if (!user && b && strip.scrollWidth>strip.clientWidth)
      strip.scrollTo({left:strip.scrollLeft+b.getBoundingClientRect().left-strip.getBoundingClientRect().left,behavior:'smooth'});
  };
  buttons.forEach(b => {
    const [x,y,w,h]=b.dataset.crop.split(',').map(Number), img=b.querySelector('.bts-img');
    img.style.aspectRatio=`${w} / ${h}`;
    b.style.setProperty('--grow',(w/h).toFixed(3));
    img.style.backgroundImage=`url("${root.dataset.btsImage}")`;
    img.style.backgroundSize=`${W/w*100}% ${H/h*100}%`;
    img.style.backgroundPosition=`${x/(W-w)*100}% ${y/(H-h)*100}%`;
  });
  const clear=() => { clearTimeout(timer); focused=-1; if (focus) focus.hidden=true; fig?.classList.remove('is-focus'); if (window.track4dMethod) window.track4dMethod.video.loop=true; };
  // Outline stage i on the complete figure of the current clip (switching clip if needed), then tour on from it.
  const outline=(i,scroll=false) => {
    const m=window.track4dMethod; if (!m || !focus) return;
    let tab=m.tab();
    if (!BOX[tab][i]) tab=i===6 ? 'reg' : 'rtv';
    if (tab!==m.tab() || m.video.currentTime<HOLD[tab]-.05) m.seek(tab,HOLD[tab]);
    clearTimeout(timer); focused=i; pick(i,scroll);
    const [x,y,w,h]=BOX[tab][i], [VW,VH]=SIZE[tab];
    if (focus.hidden) { focus.style.transition='none'; focus.hidden=false; }
    Object.assign(focus.style,{left:`${x/VW*100}%`,top:`${y/VH*100}%`,width:`${w/VW*100}%`,height:`${h/VH*100}%`});
    focus.offsetWidth; focus.style.transition='';
    fig.classList.add('is-focus'); m.video.loop=false;
    if (scroll) { const r=fig.getBoundingClientRect(); if (r.top<0 || r.bottom>innerHeight) fig.scrollIntoView({block:'center',behavior:reducedMotion.matches ? 'auto' : 'smooth'}); }
    if (reducedMotion.matches) return;
    timer=setTimeout(function next() {
      if (m.video.paused && !document.hidden) { timer=setTimeout(next,DWELL); return; }   // waits while paused
      const order=TOUR[m.tab()], k=order.indexOf(focused);
      if (k<0 || k===order.length-1) { clear(); m.video.loop=true; m.seek(m.tab(),0); return; }   // build again
      outline(order[k+1]);
    },DWELL);
  };
  buttons.forEach(b => b.addEventListener('click',() => outline(Number(b.dataset.btsStep),true)));
  const follow=() => {
    const m=window.track4dMethod; if (!m) return;
    const v=m.video;
    v.addEventListener('ended',() => { if (focused>=0) { v.currentTime=HOLD[m.tab()]; v.play().catch(() => {}); } });
    v.addEventListener('timeupdate',() => {
      if (focused>=0) return;
      const tab=m.tab(), t=v.currentTime;
      if (t>=HOLD[tab] && !reducedMotion.matches) return outline(TOUR[tab][0]);
      let k=BUILD[tab][0][1];
      for (const [t0,stage] of BUILD[tab]) if (t>=t0-.05) k=stage;
      pick(k);
    });
  };
  document.addEventListener('track4d-method-tab',() => clear());
  if (window.track4dMethod) follow(); else document.addEventListener('track4d-method-ready',follow,{once:true});
  pick(0);
})();
