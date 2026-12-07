/* Site search (command palette), page titles, count-up figures */
(() => {
'use strict';
const T = window.T3; if (!T) return;
const {t, esc, onLang} = T;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const root = document.documentElement;

/* ---------- localized page titles ---------- */
const PG = {ops:'operations', pro:'projects', jc:'justice-city', trk:'3track', inv:'inventory', lab:'lab', svc:'services', gal:'gallery', cert:'certifications', tl:'tools', news:'news', con:'contact'};
const page = ($('main') || {}).dataset ? $('main').dataset.page : 'home';
onLang(() => { if (page === 'vendor') { const v = (window.VENDORS || {})[document.querySelector('main').dataset.vendor]; if (v) document.title = v.name + ' · 3TECHNOLOGY'; return; } document.title = page && page !== 'home' ? `${t('pg.' + page + '.k')} · 3TECHNOLOGY` : `3TECHNOLOGY · ${t('ov.h1')} ${t('ov.h2')}`.trim(); });

/* ---------- count-up figures ---------- */
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const el = e.target, m = el.textContent.match(/^([\d,]+)(\+?)$/); if (!m || T.RM) return;
  const end = parseInt(m[1].replace(/,/g, '')), sfx = m[2], t0 = performance.now(), d = 1200;
  const step = now => { const p = Math.min(1, (now - t0) / d), v = Math.round(end * (1 - Math.pow(1 - p, 3))); el.textContent = v.toLocaleString('en-US') + sfx; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}), {threshold:.6});
onLang(() => setTimeout(() => $$('[data-fact] b, .refs-s b').forEach(b => cio.observe(b)), 50));

/* ---------- search palette ---------- */
const box = $('#sx'); if (!box) return;
const inp = $('#sxQ'), list = $('#sxL');
let idx = [], sel = 0, res = [], last = null;
function build(){
  idx = [];
  Object.entries(PG).forEach(([k, f]) => idx.push({type:'pg', title:t('pg.' + k + '.k'), sub:t('pg.' + k + '.t'), href:f + '.html', extra:t('pg.' + k + '.l')}));
  idx.push({type:'pg', title:t('nav.home'), sub:t('hb.h'), href:'index.html'});
  Object.entries(window.VENDORS || {}).forEach(([k, v]) => { const L = o => o[T.lang()] || o.en;
    idx.push({type:'vd', title:v.name, sub:L(v.tag), href:`vendor-${k}.html`, extra:L(v.lead) + ' ' + L(v.origin)});
    v.products.forEach(p => idx.push({type:'vd', title:`${v.name} · ${L(p.t)}`, sub:p.i.join(' · '), href:`vendor-${k}.html#vproducts`})); });
  (window.PROJ || []).forEach(p => idx.push({type:'pr', title:p.n, sub:t(p.cl) + ' · ' + t(p.d), href:'projects.html?q=' + encodeURIComponent(p.n)}));
  for (let i = 1; i <= 12; i++) idx.push({type:'sv', title:t('sv' + i + '.t'), sub:t('sv' + i + '.d'), href:'services.html'});
  for (let i = 1; i <= 8; i++) idx.push({type:'it', title:t('sr.' + i + '.t'), sub:t('sr.' + i + '.d'), href:'inventory.html'});
  Object.entries(window.CATALOG || {}).forEach(([b, B]) => B.groups.forEach(g => g.cats.forEach(c => c.items.forEach(it => idx.push({type:'it', title:it, sub:B.name + ' · ' + t(c.k), href:`inventory.html?b=${b}&q=${encodeURIComponent(it.split(' — ')[0].slice(0, 40))}`})))));
  idx.forEach(o => { o.hay = (o.title + ' ' + o.sub + ' ' + (o.extra || '')).toLowerCase(); });
}
function search(){
  const q = inp.value.trim().toLowerCase(), words = q.split(/\s+/).filter(Boolean);
  if (!words.length){ res = idx.filter(o => o.type === 'pg').slice(0, 13); }
  else {
    res = idx.map(o => { let sc = 0; for (const w of words){ const i = o.hay.indexOf(w); if (i < 0) return null; sc += (o.title.toLowerCase().includes(w) ? 3 : 1) + (i === 0 ? 1 : 0); } return [sc + (o.type === 'pg' ? 2 : 0), o]; })
      .filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]);
  }
  sel = 0; draw();
}
const hl = (s) => { const q = inp.value.trim(); if (!q) return esc(s); let h = esc(s); q.split(/\s+/).filter(w => w.length > 1).forEach(w => { h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return h; };
function draw(){
  list.innerHTML = res.length ? res.map((o, i) => `<li role="option" id="sx${i}" aria-selected="${i === sel}"><a href="${o.href}"><span class="sx-t sx-${o.type}">${esc(t('sx.' + o.type))}</span><span class="sx-b"><b>${hl(o.title)}</b><small>${hl(o.sub.slice(0, 120))}</small></span></a></li>`).join('')
    : `<li class="sx-none">${esc(t('sx.none'))}</li>`;
  inp.setAttribute('aria-activedescendant', res.length ? 'sx' + sel : '');
  const a = $('#sx' + sel); if (a) a.scrollIntoView({block:'nearest'});
}
function open(){ last = document.activeElement; build(); box.hidden = false; requestAnimationFrame(() => box.classList.add('on')); document.body.style.overflow = 'hidden'; inp.value = ''; search(); inp.focus(); }
function close(){ if (box.hidden) return; box.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => { box.hidden = true; }, 200); if (last) last.focus(); }
$$('.sx-open').forEach(b => b.addEventListener('click', open));
$('#sxX').addEventListener('click', close);
box.addEventListener('click', e => { if (e.target === box) close(); });
inp.addEventListener('input', search);
addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k'){ e.preventDefault(); box.hidden ? open() : close(); return; }
  if (e.key === '/' && box.hidden && !/input|textarea|select/i.test(document.activeElement.tagName)){ e.preventDefault(); open(); return; }
  if (box.hidden) return;
  if (e.key === 'Escape'){ e.preventDefault(); close(); }
  else if (e.key === 'ArrowDown'){ e.preventDefault(); sel = Math.min(res.length - 1, sel + 1); draw(); }
  else if (e.key === 'ArrowUp'){ e.preventDefault(); sel = Math.max(0, sel - 1); draw(); }
  else if (e.key === 'Enter' && res[sel]){ e.preventDefault(); location.href = res[sel].href; }
});
onLang(() => { if (!box.hidden){ build(); search(); } });

/* projects page: ?q= prefill */
const rq = new URLSearchParams(location.search).get('q'), rQ = $('#refsQ');
if (rq && rQ){ rQ.value = rq; setTimeout(() => { rQ.dispatchEvent(new Event('input')); $('#refs') && T.go && T.go('#refs'); }, 300); }
})();
