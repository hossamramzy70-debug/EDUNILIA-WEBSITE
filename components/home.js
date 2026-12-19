/* EDUNILIA — home page content (sectors strip, product hub, download teaser, values) and hero parallax. */
{
const E = window.EDU, P = window.EDU_PRODUCTS, C = window.EDU_CATALOG, $ = id => document.getElementById(id);
const { esc, ico, safeUrl, t } = E;
const VALUES = [['people', 'v1'], ['bulb', 'v2'], ['leaf', 'v3'], ['nodes', 'v4'], ['layers', 'v5']];
const STATUS = { live: ['t-live', 'live'], dev: ['t-dev', 'dev'], soon: ['t-soon', 'soon'] };
const kedu = P.find(p => p.status === 'live');

E.onRender(() => {
  $('sectors').innerHTML = C.sectors.map(s => `<a class="sc" href="sector.html#${s.id}">${ico(s.icon)}<b>${esc(t(s.key))}</b><p>${esc(t(s.key + 'd'))}</p></a>`).join('');
  $('values').innerHTML = VALUES.map(([i, k]) => `<div class="vl">${ico(i)}<div><b>${esc(t(k))}</b><span>${esc(t(k + 'd'))}</span></div></div>`).join('');
  if (kedu) {
    const url = safeUrl(kedu.open), [cls, lab] = STATUS[kedu.status];
    $('kedu').innerHTML = `<div class="art"><div class="screen" aria-hidden="true"><div class="bar"><i></i><i></i><i></i></div>
      <div class="kp"><div><b>V50</b>KEDU</div><div><b>AR</b>RTL</div><div><b>PWA</b>Web</div></div><div class="ln"></div></div></div>
      <div class="txt"><span class="tag ${cls}">${esc(t(lab))}</span><h3>${esc(kedu.name)}</h3><p>${esc(t(kedu.desc))}</p>
      <div class="meta"><span>${esc(kedu.version)}</span><span>${esc(kedu.updated)}</span>${kedu.platforms.map(p => `<span>${esc(p)}</span>`).join('')}</div>
      <div class="acts">${url ? `<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${esc(t('open_app'))}${ico('arrow', 'ico arrow')}</a>` : ''}
      <a class="btn line" href="downloads.html">${esc(t('install'))}</a>
      <a class="btn line" href="plans.html">${esc(t('subscribe'))}</a>
      <button class="btn line" type="button" data-demo data-p="${esc(kedu.name)}">${esc(t('watch_demo'))}</button></div></div>`;
  }
  $('cards').innerHTML = P.filter(p => p !== kedu).map(p => { const [cls, lab] = STATUS[p.status] || STATUS.soon;
    return `<div class="pc reveal"><img src="logos/edunilia-mark.webp" alt="" width="540" height="382"><b>${esc(p.name)}</b><p>${esc(t(p.desc))}</p><span class="tag ${cls}">${esc(t(lab))}</span></div>`; }).join('');
  const L = E.lang;
  $('plat').innerHTML = C.downloads.map(d => { const url = d.status === 'live' && safeUrl(d.url), x = d[L] || d.en;
    return `<div class="pl reveal">${ico(d.icon)}<b>${esc(t('pf_' + d.platform))}</b><p>${esc(url ? (d.platform === 'pwa' ? x.guide : d.product + ' ' + d.version + (d.file ? ' • APK' : '')) : t('dl_build'))}</p>${url && d.platform === 'web' ? `<a class="btn gold" href="${esc(url)}" target="_blank" rel="noopener">${esc(t('open_app'))}</a>` : ''}${url && d.file ? `<a class="btn gold" href="${esc(url)}" download>${esc(t('dl_apk'))}</a>` : ''}${!url ? `<span class="tag t-soon">${esc(t('soon'))}</span>` : ''}</div>`; }).join('')
    + `<a class="pl reveal" href="downloads.html" style="text-decoration:none">${ico('arrow')}<b>${esc(t('pg_downloads'))}</b><p>${esc(t('dl_guide'))} • ${esc(t('dl_log'))}</p></a>`;
});

/* light parallax on the hero picture */
const vis = $('vis'), hand = $('hand');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && matchMedia('(pointer:fine)').matches) {
  let raf = 0;
  document.querySelector('.hero').addEventListener('pointermove', e => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
    const r = vis.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    vis.style.transform = `translate(${x * -8}px,${y * -6}px)`; hand.style.transform = `translate(${x * 10}px,${y * 8}px)`; }); });
}
}
