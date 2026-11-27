/* Fresh clones and the public GitHub page use the audited compact HF media.
 * Explicit localhost ?local_media=1 uses development/portable media copies.
 */
const track4dLocalPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
// A clean clone has no Civo mounts. Use hosted media unless explicitly reviewing
// local caches; the opt-in is never honored on the public website.
const track4dUseLocalMedia = track4dLocalPreview && new URLSearchParams(location.search).get('local_media') === '1';
// Pinned revision of the public HF media repo.
const track4dPublicMedia = 'https://huggingface.co/yslan/track4d-media/resolve/0a47adc976b10d796d876e4a592771c09ad8edd6/project_page/media_20261024_50step_v1/';
window.TRACK4D_MEDIA_CONFIG = Object.freeze(window.TRACK4D_MEDIA_CONFIG || {
  videoBase: track4dUseLocalMedia ? 'static/videos/web/' : track4dPublicMedia,
  // Demo film: localhost previews through static/videos/demo/ (symlinks, not committed).
  // Public demo: film v14 (silent) in its own HF folder (commit 6a54dcc). Earlier pins: v12 83a41db, v10 72aba66, v4 f1b7cb0c.
  demoBase: track4dLocalPreview ? 'static/videos/demo/' : 'https://huggingface.co/yslan/track4d-media/resolve/6a54dccc876c78dcc9f225a1c1eae9657059be35/project_page/media_20261127_demo_v14_silent/demo/',
  // Tiny first-frame covers ship with the page: no HF redirect before a preview.
  posterBase: 'static/posters/web/'
});

function track4dMediaBase(value) {
  const base = new URL(value, document.baseURI);
  const local = host => ['localhost', '127.0.0.1', '[::1]'].includes(host);
  const localPreview = local(base.hostname) && local(location.hostname);
  if (!['http:', 'https:'].includes(base.protocol) ||
      (base.protocol !== 'https:' && base.origin !== location.origin && !localPreview) ||
      base.username || base.password || base.search || base.hash) {
    throw new Error('Track4D media roots must be relative or approved HTTPS directories without credentials/query tokens.');
  }
  if (!base.pathname.endsWith('/')) base.pathname += '/';
  return base;
}

const track4dVideoBase = track4dMediaBase(window.TRACK4D_MEDIA_CONFIG.videoBase);
const track4dPosterBase = track4dMediaBase(window.TRACK4D_MEDIA_CONFIG.posterBase);
function track4dMediaURL(entry, filename, poster=false) {
  if (track4dUseLocalMedia && entry.postgen_preview) {
    return new URL(entry.path + '/' + filename, track4dMediaBase(entry.preview_media_base)).href;
  }
  return new URL(entry.path + '/' + filename, poster ? track4dPosterBase : track4dVideoBase).href;
}
