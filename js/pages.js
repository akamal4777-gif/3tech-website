/* Page-specific renderers for the multi-page site */
(() => {
'use strict';
const T = window.T3; if (!T) return;
const {t, esc, onLang} = T;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const COL = {ftth:'#2ED3FF', dc:'#9B8CFF', hosp:'#FFB547', corp:'#3EE08F'};
const SECT = {ftth:'f.ftth', dc:'f.dc', hosp:'f.hosp', corp:'f.corp'};

/* nav "More" menu */
$$('.more').forEach(m => { const b = $('.more-b', m); b.addEventListener('click', e => { e.stopPropagation(); const o = !m.classList.contains('open'); m.classList.toggle('open', o); b.setAttribute('aria-expanded', o); }); });
document.addEventListener('click', () => $$('.more.open').forEach(m => { m.classList.remove('open'); $('.more-b', m).setAttribute('aria-expanded', 'false'); }));
addEventListener('keydown', e => { if (e.key === 'Escape') $$('.more.open').forEach(m => m.classList.remove('open')); });

/* banner facts: "value|label" */
onLang(() => $$('[data-fact]').forEach(el => { const [v, l] = t(el.dataset.fact).split('|'); el.innerHTML = `<b class="ltr">${esc(v || '')}</b><span>${esc(l || '')}</span>`; }));

/* ---------- home briefs: entrance motion ---------- */
if (window.gsap && window.ScrollTrigger && !T.RM) $$('.br').forEach(b => {
  const m = $('.br-m', b), body = $('.br-b', b), rtl = document.documentElement.dir === 'rtl', dir = (b.classList.contains('rev') ? 1 : -1) * (rtl ? -1 : 1);
  gsap.from(m, {x: 60 * dir, opacity:0, duration:.9, ease:'power3.out', scrollTrigger:{trigger:b, start:'top 80%'}});
  gsap.from(body.children, {y:26, opacity:0, duration:.6, stagger:.08, ease:'power3.out', scrollTrigger:{trigger:b, start:'top 78%'}});
});

/* ---------- project reference cards ---------- */
const refs = $('#refsG');
if (refs && window.PROJ){
  let f = 'all', q = '';
  const num = s => parseInt(String(s || '').replace(/[^\d]/g, '')) || 0;
  const render = () => {
    const qq = q.trim().toLowerCase();
    const list = PROJ.filter(p => (f === 'all' || (f === 'live' ? p.live : p.c === f)) && (!qq || (p.n + ' ' + t(p.cl) + ' ' + t(p.d)).toLowerCase().includes(qq)));
    refs.innerHTML = list.map(p => {
      const loc = p.pl ? (window.CLUSTERS[p.pl === 'fostat' ? 'cairo' : p.pl] || {}).name : null;
      return `<article class="ref" style="--c:${COL[p.c]}">
        <div class="ref-m"><img src="img/${p.img}.jpg" alt="" loading="lazy"><span class="ref-tg">${esc(t('ref.photo'))}</span>
          <span class="ref-sc"><i></i>${esc(t(SECT[p.c]))}</span>${p.live ? `<span class="ref-live">${esc(t('st.live'))}</span>` : ''}</div>
        <div class="ref-b"><h3>${esc(p.n)}</h3><p>${esc(t(p.d))}</p>
          <dl><div><dt>${esc(t('ref.cl'))}</dt><dd>${esc(t(p.cl))}</dd></div>
          ${p.pts ? `<div><dt>${esc(t('ref.sz'))}</dt><dd class="ltr">${esc(p.pts)} ${esc(t('pts'))}</dd></div>` : ''}
          ${loc ? `<div><dt>${esc(t('ref.loc'))}</dt><dd>${esc(t(loc))}</dd></div>` : ''}
          <div><dt>${esc(t('ref.st'))}</dt><dd>${esc(t(p.live ? 'st.live' : 'st.done'))}</dd></div></dl>
          ${p.pl ? `<a class="ref-map" href="index.html?loc=${p.pl === 'fostat' ? 'cairo' : p.pl}">${esc(t('ref.map'))}</a>` : ''}</div></article>`;
    }).join('');
    $('#refsN').textContent = `${list.length} / ${PROJ.length}`;
    if (window.VanillaTilt && matchMedia('(hover:hover) and (pointer:fine)').matches && !T.RM) VanillaTilt.init($$('.ref', refs), {max:4, speed:600, glare:true, 'max-glare':.1});
    if (window.gsap && !T.RM) gsap.from($$('.ref', refs), {y:30, opacity:0, duration:.5, stagger:.04, ease:'power3.out', clearProps:'transform,opacity'});
  };
  onLang(() => {
    $('#refsF').innerHTML = [['all','f.all'],['ftth','f.ftth'],['dc','f.dc'],['hosp','f.hosp'],['corp','f.corp'],['live','f.live']].map(([k, key]) => `<button class="chip" type="button" aria-pressed="${k === f}" data-f="${k}">${k === 'all' ? '' : `<i style="background:${k === 'live' ? 'var(--am)' : COL[k]}"></i>`}${esc(t(key))}</button>`).join('');
    $$('#refsF .chip').forEach(b => b.addEventListener('click', () => { f = b.dataset.f; $$('#refsF .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); render(); }));
    const ftth = PROJ.filter(p => p.c === 'ftth').reduce((a, p) => a + num(p.pts), 0);
    const st = [[PROJ.length, 'ref.s1'], [ftth.toLocaleString('en-US'), 'ref.s2'], [PROJ.filter(p => p.c === 'dc').length, 'ref.s3'], [PROJ.filter(p => p.live).length, 'ref.s4']];
    $('#refsS').innerHTML = st.map(([v, k]) => `<div><b class="ltr">${v}</b><span>${esc(t(k))}</span></div>`).join('');
    render();
  });
  $('#refsQ').addEventListener('input', e => { q = e.target.value; render(); });
}

/* ---------- operations: discipline detail blocks ---------- */
const od = $('#opsAll');
if (od){
  const D = [['s1','img/hero-dc.jpg','DC'],['s2','img/fiber-rack.jpg','FO'],['s3','img/apartments.jpg','FTTH'],['s4','img/office-open.jpg','WLAN'],['s5','img/cctv.jpg','ELV'],['s6','img/laptop-desk.jpg','LIC']];
  onLang(() => {
    od.innerHTML = D.map(([k, im, code], i) => `<article class="odb${i % 2 ? ' rev' : ''}" id="d-${k}">
      <figure class="odb-m"><img src="${im}" alt="" loading="lazy"><figcaption class="ltr">OPS-${code}</figcaption></figure>
      <div class="odb-b"><span class="tag">${esc(t(k + '.t'))}</span><h3>${esc(t(k + '.h'))}</h3><p>${esc(t(k + '.d'))}</p>
        <h4>${esc(t('od.scope'))}</h4><ul>${['a','b','c','e'].map(x => `<li>${esc(t(k + '.' + x))}</li>`).join('')}</ul>
        <div class="odb-kv"><div><small>${esc(t('ops.edge'))}</small><p>${esc(t(k + '.edge'))}</p></div><div><small>${esc(t('ops.val'))}</small><p>${esc(t(k + '.val'))}</p></div></div></div></article>`).join('');
    if (window.gsap && window.ScrollTrigger && !T.RM) $$('.odb', od).forEach(b => gsap.from(b.children, {y:40, opacity:0, duration:.8, stagger:.12, ease:'power3.out', scrollTrigger:{trigger:b, start:'top 80%'}}));
  });
}
})();
