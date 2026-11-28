/* Offline interactive 3D tile for the perception cases: the fused point cloud (generated depth unprojected with the cameras
 * decoded from the generated ray map) and the generated cameras as frusta. three.js, OrbitControls and each cloud file are
 * plain scripts loaded on demand, so the page also works from disk; a cloud is loaded only when its case is opened and on
 * screen. One WebGL context is shared by all cases (the canvas moves into the open tile).
 * Interaction: drag to orbit, scroll to zoom, right-drag (or two fingers) to pan; the cloud builds up frame by frame on load (as in the CUT3R and VGGT demos);
 * Play and a frame slider (the picked generated camera is highlighted and carries its given frame; clouds with a frame
 * id per point build up over time: all frames / frames so far / this frame); point size; Reset view.
 * Without WebGL the gallery falls back to the stored render (onFail). */
(() => {
  'use strict';
  const loaded = {};
  const script = src => loaded[src] || (loaded[src] = new Promise((ok, bad) => {
    const s = document.createElement('script'); s.src = src + '?v=20261124m'; s.onload = ok; s.onerror = () => { delete loaded[src]; bad(new Error('failed to load ' + src)); };
    document.head.append(s);
  }));
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const bytes = b64 => Uint8Array.from(atob(b64), c => c.charCodeAt(0));
  // float16 -> float32 (the cloud files store half floats, as the exporter this layout follows)
  const half = u8 => {
    const h = new Uint16Array(u8.buffer, u8.byteOffset, u8.byteLength >> 1), out = new Float32Array(h.length);
    for (let i = 0; i < h.length; i++) {
      const x = h[i], s = x & 0x8000 ? -1 : 1, e = (x >> 10) & 31, f = x & 1023;
      out[i] = s * (e === 0 ? f * 5.960464477539063e-8 : e === 31 ? (f ? NaN : Infinity) : (1 + f / 1024) * Math.pow(2, e - 15));
    }
    return out;
  };
  const decode = d => {
    const pos = half(bytes(d.pos)), col = bytes(d.col), fr = half(bytes(d.frusta));
    if (pos.length !== d.n * 3 || col.length !== d.n * 3 || fr.length !== d.T * 15) throw new Error('cloud file does not match its header');
    return {pos, col, fr};
  };
  const ORANGE = 0xd9822b, PICK = 0xa85f17, CASE = 0xffffff, EVERY = 3;

  let gl = null;                 // {T, renderer, scene, camera, controls}
  let cur = null;                // the mounted tile
  const webgl = () => {
    if (gl) return gl;
    const T = window.THREE;
    const probe = document.createElement('canvas');
    if (!(probe.getContext('webgl2') || probe.getContext('webgl'))) throw new Error('WebGL is not available');
    const renderer = new T.WebGLRenderer({antialias: true});
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1)); renderer.setClearColor(0xffffff, 1);
    const scene = new T.Scene(), camera = new T.PerspectiveCamera(50, 16 / 9, 0.001, 1000);
    const controls = new T.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.dampingFactor = 0.08;
    return (gl = {T, renderer, scene, camera, controls});
  };
  const dispose = g => { if (!g || !gl) return; gl.scene.remove(g); g.traverse(o => { o.geometry && o.geometry.dispose(); o.material && o.material.dispose(); }); };

  // one frustum edge as a thin tube with a white casing (an inverted, slightly thicker hull), so it reads on any background
  const tubes = (T, segs, r, color) => {
    const g = new T.Group(), up = new T.Vector3(0, 1, 0);
    const core = new T.MeshBasicMaterial({color}), hull = new T.MeshBasicMaterial({color: CASE, side: T.BackSide});
    segs.forEach(([a, b]) => {
      const d = new T.Vector3().subVectors(b, a), len = d.length(); if (!(len > 0)) return;
      const q = new T.Quaternion().setFromUnitVectors(up, d.clone().normalize()), mid = new T.Vector3().addVectors(a, b).multiplyScalar(.5);
      [[r, core], [r * 1.6, hull]].forEach(([rad, mat]) => {
        const m = new T.Mesh(new T.CylinderGeometry(rad, rad, len + (mat === hull ? rad : 0), 6, 1, false), mat);
        m.quaternion.copy(q); m.position.copy(mid); g.add(m);
      });
    });
    return g;
  };
  const frustumSegs = (T, fr, t) => {
    const P = i => new T.Vector3(fr[t * 15 + 3 * i], fr[t * 15 + 3 * i + 1], fr[t * 15 + 3 * i + 2]);
    const s = []; for (let c = 1; c <= 4; c++) s.push([P(0), P(c)], [P(c), P(c % 4 + 1)]);
    return s;
  };

  const unmount = () => {
    if (!cur) return;
    cur.io && cur.io.disconnect(); cur.ro && cur.ro.disconnect();
    if (cur.raf) cancelAnimationFrame(cur.raf);
    if (gl) { cur.stopSpin && gl.controls.removeEventListener('start', cur.stopSpin); gl.controls.autoRotate = false; dispose(cur.group); dispose(cur.pick); gl.renderer.domElement.remove(); }
    cur.dead = true; cur = null;
  };

  // points as round discs whose size is set in scene units and shrinks with distance (as in the tracks viewer this layout
  // follows); a per-point frame id lets the cloud play over time: all frames, the frames so far, or one frame
  const VS = `attribute vec3 pcolor; attribute float fid; attribute float psz; uniform float uSize, uScale, uT, uMode; varying vec3 vColor;
    void main() { vColor = pcolor; vec4 mv = modelViewMatrix * vec4(position, 1.0);
      bool show = uMode < 0.5 || (uMode < 1.5 ? fid <= uT + 0.5 : abs(fid - uT) < 0.5);
      gl_Position = show ? projectionMatrix * mv : vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = clamp(uSize * psz * uScale / max(-mv.z, 1e-4), 1.0, 40.0); }`;
  const FS = `varying vec3 vColor; void main() { vec2 c = gl_PointCoord - 0.5; if (dot(c, c) > 0.25) discard; gl_FragColor = vec4(vColor, 1.0); }`;
  const FPS = 6;

  const mount = (host, info, opts = {}) => {
    unmount();
    const me = cur = {host, info, visible: false, raf: 0, started: false};
    host.classList.add('cloud-tile');
    const status = el('span', 'cloud-status', 'The 3D view loads when it comes into view.');
    host.replaceChildren(status);
    const fail = err => { if (me.dead) return; unmount(); host.replaceChildren(); opts.onFail && opts.onFail(err); };
    const start = async () => {
      if (me.started) return; me.started = true;
      status.textContent = 'Loading the 3D view…';
      await script('static/vendor/three.min.js'); await script('static/vendor/OrbitControls.js');
      if (me.dead) return;
      const {T, renderer, scene, camera, controls} = webgl();
      status.textContent = 'Loading the point cloud…';
      await script(info.src);
      if (me.dead) return;
      const d = window.OMNI4D_CLOUDS[info.key], {pos, col, fr} = decode(d);
      const perFrame = !!d.fid, fid = new Float32Array(d.n);
      if (perFrame) { const f8 = bytes(d.fid); for (let i = 0; i < d.n; i++) fid[i] = f8[i]; }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.BufferAttribute(pos, 3));
      g.setAttribute('pcolor', new T.BufferAttribute(col, 3, true));
      g.setAttribute('fid', new T.BufferAttribute(fid, 1));
      // per-point world size (1123 clouds: the pixel footprint of each point in its own frame), else one size for all
      g.setAttribute('psz', new T.BufferAttribute(d.psz ? half(bytes(d.psz)) : new Float32Array(d.n).fill(1), 1));
      const base = d.wsize || d.depth * 0.006, SIZE0 = d.psz ? 1 : 1.6;
      const pm = new T.ShaderMaterial({vertexShader: VS, fragmentShader: FS, uniforms: {uSize: {value: base * SIZE0}, uScale: {value: 400}, uT: {value: 0}, uMode: {value: 0}}});
      const group = new T.Group();
      const pts = new T.Points(g, pm); pts.frustumCulled = false; group.add(pts);
      const r = d.depth * (d.psz ? 0.0012 : 0.0022);
      // one group per frame (its frustum every EVERY frames, and the path segment into it), shown with the points of that frame
      const camAt = [];
      for (let t = 0; t < d.T; t++) {
        const segs = t % EVERY === 0 ? frustumSegs(T, fr, t) : [];
        if (t) segs.push([new T.Vector3(fr[(t - 1) * 15], fr[(t - 1) * 15 + 1], fr[(t - 1) * 15 + 2]), new T.Vector3(fr[t * 15], fr[t * 15 + 1], fr[t * 15 + 2])]);
        const cg = tubes(T, segs, r, ORANGE); camAt.push(cg); group.add(cg);
      }
      const showCams = () => camAt.forEach((cg, t) => { cg.visible = !me.mode || (me.mode === 1 ? t <= (me.t || 0) : t === (me.t || 0)); });
      scene.add(group); me.group = group;
      // the picked camera carries its given frame on the image plane (a small atlas of the given frames in the cloud file)
      let tex = null;
      if (d.atlas) { const im = new Image(); im.onload = () => { if (me.dead) return; tex = new T.Texture(im); tex.needsUpdate = true; pick(me.t || 0); }; im.src = d.atlas.src; }
      const eye = new T.Vector3(...d.eye), fwd = new T.Vector3(...d.fwd).normalize(), up = new T.Vector3(...d.up).normalize();
      let kick = () => {};
      const reset = () => {
        // the generated frame-0 camera, pulled back and raised a little (the builder picks the pull-back from the cloud)
        camera.fov = d.fov; camera.up.copy(up);
        if (d.view) { controls.target.set(...d.view.target); camera.position.set(...d.view.pos); }
        else { controls.target.copy(eye.clone().addScaledVector(fwd, 0.9 * d.depth)); camera.position.copy(eye.clone().addScaledVector(fwd, -0.4 * d.depth).addScaledVector(up, 0.06 * d.depth)); }
        camera.near = d.depth / 500; camera.far = d.depth * 400; camera.updateProjectionMatrix(); controls.update();
      };
      const frameOut = el('output', '', 'frame 0');
      const pick = t => {
        dispose(me.pick); me.pick = tubes(T, frustumSegs(T, fr, t), r * 1.6, PICK);
        if (tex) {
          const P = i => [fr[t * 15 + 3 * i], fr[t * 15 + 3 * i + 1], fr[t * 15 + 3 * i + 2]];
          const cgrid = d.atlas.cols, rgrid = d.atlas.rows, u0 = (t % cgrid) / cgrid, u1 = u0 + 1 / cgrid, v1 = 1 - Math.floor(t / cgrid) / rgrid, v0 = v1 - 1 / rgrid;
          const pg = new T.BufferGeometry();
          pg.setAttribute('position', new T.Float32BufferAttribute([...P(1), ...P(2), ...P(3), ...P(4)], 3));   // image corners: TL, TR, BR, BL
          pg.setAttribute('uv', new T.Float32BufferAttribute([u0, v1, u1, v1, u1, v0, u0, v0], 2));
          pg.setIndex([0, 1, 2, 0, 2, 3]);
          const plane = new T.Mesh(pg, new T.MeshBasicMaterial({map: tex, side: T.DoubleSide}));
          plane.material.map = tex; me.pick.add(plane);
          plane.userData.keepMap = true;
        }
        scene.add(me.pick);
        pm.uniforms.uT.value = d.keys ? d.keys.filter(k => k <= t).pop() : t;   // points exist only at the latent-step frames frameOut.textContent = `frame ${t}`; frame.value = t; me.t = t; showCams(); kick();
      };
      // controls of the tile: play, frame, which frames, point size, reset
      const bar = el('div', 'cloud-bar');
      const playBtn = el('button', 'cloud-btn', '▶ Play'); playBtn.type = 'button';
      const frame = el('input'); frame.type = 'range'; frame.min = 0; frame.max = d.T - 1; frame.step = 1; frame.value = 0; frame.setAttribute('aria-label', 'Frame: the generated camera to highlight');
      frame.addEventListener('input', () => { setPlaying(false); pick(Number(frame.value)); });
      const frameLab = el('label', 'cloud-ctl'); frameLab.append(frame, frameOut);
      const modes = el('span', 'cloud-modes');
      const setMode = k => { pm.uniforms.uMode.value = k; [...modes.children].forEach((b, j) => b.setAttribute('aria-pressed', String(j === k))); me.mode = k; showCams(); kick(); };
      if (perFrame) ['All frames', 'Frames so far', 'This frame'].forEach((name, k) => { const b = el('button', 'cloud-btn', name); b.type = 'button'; b.addEventListener('click', () => setMode(k)); modes.append(b); });
      let last = 0;
      const setPlaying = on => { me.playing = on; playBtn.textContent = on ? 'Ⅱ Pause' : '▶ Play'; playBtn.setAttribute('aria-pressed', String(on)); if (on) { last = performance.now(); if (perFrame && !me.mode) setMode(1); } kick(); };
      playBtn.addEventListener('click', () => setPlaying(!me.playing));
      const size = el('input'); size.type = 'range'; size.min = 0.4; size.max = 3; size.step = 0.05; size.value = SIZE0; size.setAttribute('aria-label', 'Point size');
      size.addEventListener('input', () => { pm.uniforms.uSize.value = base * Number(size.value); kick(); });
      const sizeLab = el('label', 'cloud-ctl cloud-size'); sizeLab.append(el('span', '', 'Point size'), size);
      const resetBtn = el('button', 'cloud-btn', 'Reset view'); resetBtn.type = 'button';
      resetBtn.addEventListener('click', () => { controls.autoRotate = false; reset(); size.value = SIZE0; pm.uniforms.uSize.value = base * SIZE0; kick(); });
      bar.append(playBtn, frameLab, modes, sizeLab, resetBtn);
      const chip = el('span', 'cloud-chip'); chip.append(el('i', 'sw'), el('span', 'rl', 'Generated'), el('span', 'nm', '· fused cloud and cameras'));
      const tag0 = el('span', 'cloud-tag', 'frame 0');
      const hint = el('span', 'cloud-hint', 'Drag to orbit · scroll to zoom · right-drag to pan');
      host.replaceChildren(renderer.domElement, tag0, chip, hint, bar);
      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
        pm.uniforms.uScale.value = renderer.domElement.height / (2 * Math.tan(camera.fov * Math.PI / 360)); kick();
      };
      const p0 = new T.Vector3(fr[0], fr[1], fr[2]);
      // slow turn around the scene until the visitor touches the view (or prefers reduced motion)
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches; controls.autoRotate = false; controls.autoRotateSpeed = 0.7;
      me.stopSpin = () => { controls.autoRotate = false; };
      controls.addEventListener('start', me.stopSpin);
      const tick = now => {
        me.raf = 0; if (me.dead || !me.visible) return;
        const vf = me.playing && opts.frame ? opts.frame() : null;         // the gallery's video: the cloud shows the frames so far of its frame
        if (vf != null && vf < d.T) { if (vf !== me.t) pick(vf); }
        else if (me.playing && now - last >= ((me.t || 0) === d.T - 1 ? 1800 : 1000 / FPS)) { last = now; pick(((me.t || 0) + 1) % d.T); }
        controls.update(); renderer.render(scene, camera);
        const q = p0.clone().project(camera), on = q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1;
        tag0.hidden = !on;
        if (on) { tag0.style.left = ((q.x + 1) / 2 * host.clientWidth) + 'px'; tag0.style.top = ((1 - q.y) / 2 * host.clientHeight) + 'px'; }
        me.raf = requestAnimationFrame(tick);
      };
      kick = () => { if (!me.raf && me.visible && !me.dead) me.raf = requestAnimationFrame(tick); };
      me.kick = kick;
      me.ro = new ResizeObserver(resize); me.ro.observe(host);
      reset(); resize(); if (perFrame) setMode(still ? 0 : 1); pick(0); if (perFrame && !still) setPlaying(true);
      host.dataset.ready = '1'; host.dataset.points = String(d.n); host.dataset.cameras = String(d.T); host.dataset.perFrame = String(perFrame);
      me.api = {pick, setMode, setPlaying, stopSpin: me.stopSpin};
    };
    me.io = new IntersectionObserver(([e]) => {
      me.visible = e.isIntersecting;
      if (me.visible && !me.started) start().catch(fail); else if (me.visible && me.kick) me.kick();
    }, {rootMargin: '200px 0px'});
    me.io.observe(host);
  };

  // decode check without WebGL (used by the page QA): header against the arrays, bounds, camera count
  const inspect = async info => {
    await script(info.src);
    const d = window.OMNI4D_CLOUDS[info.key], {pos, fr} = decode(d);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity]; let bad = 0;
    for (let i = 0; i < pos.length; i++) { const v = pos[i], a = i % 3; if (!Number.isFinite(v)) bad++; if (v < lo[a]) lo[a] = v; if (v > hi[a]) hi[a] = v; }
    return {key: info.key, points: d.n, cameras: fr.length / 15, frames: d.T, lo, hi, headerLo: d.lo, headerHi: d.hi, nonFinite: bad};
  };
  window.OMNI4DViewer = {mount, unmount, inspect, api: () => cur && cur.api};
})();
