/* EDUNILIA — homepage video. The video id comes from data-yt on #vbox (index.html).
   Click-to-play: nothing loads from YouTube until the visitor presses play; then the
   privacy-enhanced player (youtube-nocookie.com) opens. No id = a "coming soon" poster. */
(() => {
  const box = document.getElementById('vbox'); if (!box) return;
  const id = (box.dataset.yt || '').trim();
  if (!/^[\w-]{11}$/.test(id)) {
    box.innerHTML = '<div class="vsoon"><img src="logos/edunilia-mark.webp" alt="" width="120" height="85"><b data-i18n="vid_soon"></b></div>';
    return;
  }
  box.innerHTML = `<button class="vplay" type="button" data-i18n-label="vid_play">
    <img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" decoding="async" width="480" height="360">
    <span class="pb" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l15 8-15 8z"/></svg></span>
    <span class="vl" data-i18n="vid_play"></span></button>`;
  box.querySelector('.vplay').addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1`;
    f.title = document.getElementById('vidT')?.textContent || 'EDUNILIA video';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true; f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(f); f.focus();
  });
})();
