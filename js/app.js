(() => {
'use strict';
const NUL = new Proxy(function(){}, {get: (o, k) => k === Symbol.toPrimitive ? () => '' : k === Symbol.iterator ? [][Symbol.iterator].bind([]) : k === 'length' ? 0 : NUL, set: () => true, apply: () => NUL, construct: () => NUL});
const has = el => el instanceof Element;
const $ = (s, r = document) => (has(r) || r === document ? r.querySelector(s) : null) || NUL, $$ = (s, r = document) => has(r) || r === document ? [...r.querySelectorAll(s)] : [];
[window.IntersectionObserver, window.MutationObserver, window.ResizeObserver].forEach(C => { if (!C) return; const o = C.prototype.observe; C.prototype.observe = function(el, ...a){ if (el instanceof Node) return o.call(this, el, ...a); }; });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
let lang = root.lang === 'ar' ? 'ar' : 'en';
const t = k => (I18N[lang] && I18N[lang][k]) ?? I18N.en[k] ?? k;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const SECT = {ftth:'f.ftth', dc:'f.dc', hosp:'f.hosp', corp:'f.corp'};
const COL = {ftth:'#2ED3FF', dc:'#9B8CFF', hosp:'#FFB547', corp:'#3EE08F'};
const fmt = n => n.toLocaleString('en-US');
const renders = [];
const onLang = fn => { renders.push(fn); fn(); };

/* ---------- i18n ---------- */
function applyLang(){
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  $$('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
  $$('[data-tp]').forEach(el => { el.placeholder = t(el.dataset.tp); });
  $$('[data-ta]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.ta)); });
  renders.forEach(fn => fn());
}
$('#lang').addEventListener('click', () => { lang = lang === 'en' ? 'ar' : 'en'; try{ localStorage.setItem('3t-lang', lang); }catch(e){} applyLang(); });

/* ---------- boot ---------- */
const boot = $('#boot');
setTimeout(() => { boot.classList.add('done'); try{ sessionStorage.setItem('3t-boot','1'); }catch(e){} startHero(); }, root.classList.contains('seen') || RM ? 0 : 1150);

/* ---------- clock ---------- */
const clk = $('#clk');
const tick = () => { try{ clk.textContent = new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Africa/Cairo'}).format(new Date()) + ' ' + (lang==='ar'?'القاهرة':'Cairo'); }catch(e){} };
tick(); setInterval(tick, 20000); renders.push(tick);

/* ---------- nav ---------- */
const top = $('#top'), burger = $('#burger');
const setMenu = o => { top.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
burger.addEventListener('click', () => setMenu(!top.classList.contains('open')));
$$('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape'){ setMenu(false); closeDrawer(); closeCard(); } });
const prog = $('#prog');
addEventListener('scroll', () => { const h = document.documentElement; prog.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + '%'; }, {passive:true});
const navA = $$('#nav a[href^="#"]:not(.m-q)');
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ navA.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); } }), {rootMargin:'-45% 0px -50% 0px'});
$$('main > section').forEach(s => spy.observe(s));

/* ---------- counters ---------- */
function count(el){
  const to = +el.dataset.to, sfx = el.dataset.sfx ?? '';
  if (RM){ el.textContent = fmt(to) + sfx; return; }
  const t0 = performance.now(), d = 1400;
  const step = now => { const p = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(Math.round(to * e)) + sfx; if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const cio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ count(e.target); cio.unobserve(e.target); } }), {threshold:.6});
$$('[data-to]').forEach(el => cio.observe(el));

/* ---------- feed ---------- */
onLang(() => { const items = [1,2,3,4,5,6].map(i => `<span>${esc(t('feed.'+i))}</span>`).join(''); $('#feed').innerHTML = items + items; });

/* ---------- MAP (whole of Egypt) ---------- */
const svg = $('#map'), NS = 'http://www.w3.org/2000/svg';
let mapF = 'all', heroStarted = false;
const PLMAP = {fostat:'cairo'};
// Greater Cairo zoom inset: source window in map units -> box on the map
const INS = {vx:370, vy:118, vw:116, vh:70, x:44, y:488, w:300, h:181};
const ik = INS.w / INS.vw;
const toIns = ([x, y]) => [+(INS.x + (x - INS.vx) * ik).toFixed(1), +(INS.y + (y - INS.vy) * ik).toFixed(1)];
const CAIRO_K = ['zayed','sadat','cairo','nac'];
const counts = () => { const m = {}; PROJ.forEach(p => { if (!p.pl) return; const pl = PLMAP[p.pl] || p.pl; if (mapF !== 'all' && p.c !== mapF) return; (m[pl] = m[pl] || []).push(p); }); return m; };
const arc = (a, b, lift = .22) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; let nx = -dy / L, ny = dx / L; if (ny > 0){ nx = -nx; ny = -ny; } const cx = (a[0] + b[0]) / 2 + nx * L * lift, cy = (a[1] + b[1]) / 2 + ny * L * lift; return `M${a[0]} ${a[1]} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b[0]} ${b[1]}`; };
function buildMap(){
  if (!has(svg) || !window.GOV) return;
  const G = GEO, V = window.GOV, hq = CLUSTERS.hq.xy;
  let h = `<defs><linearGradient id="egF" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#13295A"/><stop offset="1" stop-color="#0A1838"/></linearGradient>
    <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="rgba(110,160,240,.16)"/></pattern>
    <clipPath id="egC"><path d="${G.egypt}"/></clipPath><clipPath id="insC"><rect x="${INS.x}" y="${INS.y}" width="${INS.w}" height="${INS.h}" rx="10"/></clipPath>
    <radialGradient id="hqG"><stop offset="0" stop-color="#2ED3FF" stop-opacity=".55"/><stop offset="1" stop-color="#2ED3FF" stop-opacity="0"/></radialGradient></defs>`;
  h += G.neigh.map(d => `<path class="ng" d="${d}"/>`).join('');
  h += `<g id="mapBase"><path class="eg" d="${G.egypt}" fill="url(#egF)" stroke="#3F74D6" stroke-width="1.4" vector-effect="non-scaling-stroke"/><rect width="${G.W}" height="${G.H}" fill="url(#dots)" clip-path="url(#egC)"/>
    <g class="govs">${V.gov.map((g, i) => `<path class="gov" d="${g.d}" data-g="${i}" fill="transparent" stroke="#6EA0F0" stroke-opacity=".32" vector-effect="non-scaling-stroke"><title></title></path>`).join('')}</g><path class="nile" d="${G.nile}" fill="none" stroke="#2ED3FF" stroke-opacity=".4" stroke-width="2.4" vector-effect="non-scaling-stroke"/></g><path class="eg-draw" d="${G.egypt}"/>`;
  h += `<text class="sea" x="250" y="34">MEDITERRANEAN SEA</text><text class="sea" x="668" y="420" transform="rotate(62 668 420)">RED SEA</text>`;
  h += `<g class="govl">${V.gov.map((g, i) => (g.c[0] > 320 && g.c[0] < 520 && g.c[1] < 215) || ['Luxor','Aswan','Qena','Sohag','Assiut','Minya','Beni Suef','Faiyum','Suez','Port Said','Ismailia'].includes(g.en) ? '' : `<text class="gl" data-g="${i}" x="${g.c[0]}" y="${g.c[1]}"></text>`).join('')}</g>`;
  h += `<circle cx="${hq[0]}" cy="${hq[1]}" r="60" fill="url(#hqG)" class="hq-glow"/>`;
  h += `<g id="vecs"></g><g id="cities"></g>`;
  // inset
  h += `<g class="ins"><rect class="ins-src" x="${INS.vx}" y="${INS.vy}" width="${INS.vw}" height="${INS.vh}" rx="4"/>
    <path class="ins-lead" d="M${INS.vx} ${INS.vy + INS.vh} L${INS.x + INS.w} ${INS.y} M${INS.vx} ${INS.vy} L${INS.x} ${INS.y}"/>
    <rect class="ins-bg" x="${INS.x}" y="${INS.y}" width="${INS.w}" height="${INS.h}" rx="10"/>
    <g clip-path="url(#insC)"><g transform="translate(${INS.x} ${INS.y}) scale(${ik.toFixed(4)}) translate(${-INS.vx} ${-INS.vy})"><use href="#mapBase"/></g></g>
    <rect class="ins-fr" x="${INS.x}" y="${INS.y}" width="${INS.w}" height="${INS.h}" rx="10"/>
    <text class="ins-t" x="${INS.x + 12}" y="${INS.y + 22}" data-mk="pl.gcairo"></text></g>`;
  h += `<g id="routes"></g><g id="pins"></g>`;
  svg.setAttribute('viewBox', '0 0 800 740');
  svg.classList.add('full');
  svg.innerHTML = h;
}
function drawVecs(){
  const V = window.GOV; if (!V || !has(svg)) return; const hq = CLUSTERS.hq.xy, ar = lang === 'ar';
  let v = '', c = '';
  V.cities.forEach((ct, i) => {
    const d = arc(hq, ct.xy);
    v += `<path class="vec" d="${d}" style="animation-delay:${(i * .07).toFixed(2)}s"/>`;
    if (!RM && i % 2 === 0) v += `<circle class="vpk" r="2.6"><animateMotion dur="${(2.6 + (i % 5) * .45).toFixed(2)}s" begin="${(i * .23).toFixed(2)}s" repeatCount="indefinite" path="${d}"/></circle>`;
    const right = ct.xy[0] > 560 || ct.k === 'port';
    c += `<g class="city${ct.l ? ' lab' : ''}"><circle cx="${ct.xy[0]}" cy="${ct.xy[1]}" r="3.4"/>${ct.l ? `<text x="${ct.xy[0] + (right ? 8 : -8)}" y="${ct.xy[1] + 4}" text-anchor="${right ? 'start' : 'end'}">${esc(ar ? ct.ar : ct.en)}</text>` : ''}<title>${esc(ar ? ct.ar : ct.en)}</title></g>`;
  });
  $('#vecs', svg).innerHTML = v; $('#cities', svg).innerHTML = c;
  $$('.gl', svg).forEach(el => { const g = V.gov[+el.dataset.g]; el.textContent = ar ? g.ar : g.en; });
  $$('.gov title', svg).forEach((el, i) => { el.textContent = ar ? V.gov[i].ar : V.gov[i].en; });
}
function drawPins(){
  if (!has(svg) || !window.GOV) return;
  const m = counts(), hqR = CLUSTERS.hq.xy, hqI = toIns(hqR);
  const rg = $('#routes', svg), pg = $('#pins', svg);
  let r = '', p = '';
  const POS = {sharm: CLUSTERS.sharm.xy}; CAIRO_K.forEach(k => { POS[k] = toIns((CLUSTERS[k] || CLUSTERS.cairo).xy); });
  if (POS.zayed && POS.cairo && Math.abs(POS.zayed[0] - POS.cairo[0]) < 34) POS.zayed = [POS.zayed[0] - 18, POS.zayed[1] + 6];
  const LO = {zayed:[0,-17,'middle'], sadat:[0,-17,'middle'], cairo:[0,-17,'middle'], nac:[0,-17,'middle'], sharm:[16,5,'start']};
  ['zayed','sadat','cairo','nac','sharm'].forEach((k, i) => {
    const c = CLUSTERS[k] || {name:'pl.' + k}, list = m[k];
    const [x, y] = POS[k], on = !!(list && list.length), live = list && list.some(q => q.live);
    const col = live ? '#FFB547' : on ? COL[list[0].c] : '#3D5687';
    const from = k === 'sharm' ? hqR : hqI;
    if (on){ const d = arc(from, [x, y], .18); r += `<path class="route" d="${d}" stroke="${col}"/>`;
      if (!RM) r += `<circle class="pkt" r="3.4" fill="${col}" style="color:${col}"><animateMotion dur="${2.2 + i * .35}s" repeatCount="indefinite" path="${d}"/></circle>`; }
    const n = list ? list.length : 0, [lx, ly, la] = LO[k];
    p += `<g class="pin${on ? '' : ' off'}" tabindex="${on ? 0 : -1}" role="button" data-k="${k}" aria-label="${esc(t(c.name))}: ${n} ${esc(t('map.proj'))}">
      <circle class="ring" cx="${x}" cy="${y}" r="10" stroke="${col}" style="animation-delay:${i * .3}s"/>
      <circle class="core" cx="${x}" cy="${y}" r="11.5" fill="${col}"/>
      <text class="cnt" x="${x}" y="${y + 4.4}">${n}</text>
      <text class="pl" x="${x + lx}" y="${y + ly}" text-anchor="${la}">${esc(t(c.name))}</text></g>`;
  });
  const hqPin = ([x, y], big) => `<g class="pin hq" data-k="hq" tabindex="0" role="button" aria-label="${esc(t('pl.hq'))}"><circle class="ring" cx="${x}" cy="${y}" r="${big ? 9 : 7}" stroke="#fff"/><circle class="core" cx="${x}" cy="${y}" r="${big ? 7.5 : 6}"/><text class="pl" x="${x}" y="${y + 22}" text-anchor="middle">HQ</text></g>`;
  p += hqPin(hqR, true) + hqPin(hqI, false);
  rg.innerHTML = r; pg.innerHTML = p;
  $$('text[data-mk]', svg).forEach(el => el.textContent = t(el.dataset.mk));
  const nSites = Object.keys(m).length, nP = Object.values(m).reduce((a, l) => a + l.length, 0);
  $('#mapCount').textContent = `${nSites} ${t('map.sites')} · ${nP} ${t('map.proj')}`;
  $$('.pin', pg).forEach(g => { g.addEventListener('click', () => openCard(g.dataset.k)); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openCard(g.dataset.k); } }); });
  drawVecs();
}
const card = $('#mapCard'); let cardK = null;
function openCard(k){
  if (!has(svg)) return; cardK = k;
  $$('.pin', svg).forEach(g => g.classList.toggle('sel', g.dataset.k === k));
  if (k === 'hq'){
    card.innerHTML = `<div class="mc-h"><div><b>${esc(t('pl.hq'))}</b><small class="ltr">29.9733° N · 31.4887° E</small></div><button class="mc-x" type="button" aria-label="${esc(t('map.close'))}">×</button></div><p style="margin-top:10px;color:var(--tx2);font-size:14px">${esc(t('gm.a'))}</p><a class="btn btn-p btn-sm" style="margin-top:12px" href="contact.html">${esc(t('nav.con'))}</a>`;
  } else {
    const list = counts()[k] || [], c = CLUSTERS[k];
    card.innerHTML = `<div class="mc-h"><div><b>${esc(t(c.name))}</b><small>${list.length} ${esc(t('map.proj'))}</small></div><button class="mc-x" type="button" aria-label="${esc(t('map.close'))}">×</button></div>
      <ul class="mc-l">${list.map(p => `<li><img src="img/${p.img}.jpg" alt="" loading="lazy"><div><b>${esc(p.n)}</b><span>${esc(t(p.d))}</span><em>${esc(t(p.cl))}${p.pts ? ' · ' + p.pts + ' ' + esc(t('pts')) : ''}${p.live ? ' · ' + esc(t('st.live')) : ''}</em></div></li>`).join('')}</ul>
      <a class="btn btn-g btn-sm" style="margin-top:12px" href="projects.html">${esc(t('nav.pro'))}</a>`;
  }
  card.classList.add('on');
  $('.mc-x', card).addEventListener('click', closeCard);
}
function closeCard(){ if (!has(svg)) return; card.classList.remove('on'); cardK = null; $$('.pin', svg).forEach(g => g.classList.remove('sel')); }
if (has(svg)){
  $('#mapBox').addEventListener('click', e => { if (e.target === svg || e.target.closest('.ng,.eg,.gov')) closeCard(); });
  $$('#mapF .chip').forEach(b => b.addEventListener('click', () => { mapF = b.dataset.f; $$('#mapF .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); closeCard(); drawPins(); }));
  buildMap();
  renders.push(() => { drawPins(); if (cardK) openCard(cardK); });
  drawPins();
  const loc = new URLSearchParams(location.search).get('loc'); if (loc && CLUSTERS[loc]) setTimeout(() => openCard(loc), 900);
}
function startHero(){ if (heroStarted) return; heroStarted = true; drawPins(); }

/* ---------- OPERATIONS ---------- */
const IC = {
  dc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h8M8 15h8"/>',
  fiber:'<path d="M3 17c4 0 4-10 8-10s4 10 8 10"/><circle cx="3" cy="17" r="1.5"/><circle cx="19" cy="17" r="1.5"/>',
  home:'<path d="M3 11l9-7 9 7v9H3z"/><path d="M10 20v-5h4v5"/>',
  wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19" r="1"/>',
  cam:'<rect x="3" y="7" width="13" height="8" rx="2"/><path d="M16 10l5-3v8l-5-3M7 15v4h4"/>',
  key:'<circle cx="8" cy="14" r="4"/><path d="M11 11l9-9M16 6l3 3M14 8l2 2"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>', plug:'<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  lab:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>', cart:'<path d="M4 5h16l-2 9H7L5 3H2"/><circle cx="8" cy="19" r="1"/><circle cx="17" cy="19" r="1"/>',
  router:'<rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 17h.01M11 17h.01M8 9a6 6 0 0 1 8 0M5 6a10 10 0 0 1 14 0"/>',
  shield:'<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', bldg:'<path d="M4 21V5l8-3 8 3v16M9 21v-4h6v4M8 8h.01M12 8h.01M16 8h.01M8 12h.01M12 12h.01M16 12h.01"/>',
  test:'<path d="M3 12h4l3-8 4 16 3-8h4"/>', tool:'<path d="M14 7a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3l9-9a4 4 0 0 0-2-2z"/>', road:'<path d="M5 21L9 3M19 21L15 3M12 6v2M12 11v2M12 16v2"/>', plan:'<path d="M4 4h16v16H4zM4 9h16M9 9v11"/>', move:'<path d="M5 12h14M13 6l6 6-6 6"/>'
};
const ico = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const OPS = [
  {k:'s1', ic:'dc', v:'dc', code:'DC', ref:() => t('s1.r')},
  {k:'s2', ic:'fiber', v:'fiber', code:'FO', ref:() => t('s2.r0') + ' Futureline · HFCL · Qubix · Nexconec · R&M'},
  {k:'s3', ic:'home', v:'ftth', code:'FTTH', ref:() => t('s3.r')},
  {k:'s4', ic:'wifi', v:'wifi', code:'WLAN', ref:() => t('s4.r')},
  {k:'s5', ic:'cam', v:'low', code:'ELV', ref:() => t('s5.r')},
  {k:'s6', ic:'key', v:null, code:'LIC', ref:() => t('s6.r0') + ' ' + t('s6.r')}
];
let opsI = 0;
function renderRail(){
  $('#opsRail').innerHTML = OPS.map((o, i) => `<button role="tab" aria-selected="${i === opsI}" data-i="${i}"><span class="ic">${ico(o.ic)}</span><span><b>${esc(t(o.k === 's1' ? 's1.t' : o.k + '.t'))}</b><small class="ltr">${o.code}</small></span></button>`).join('');
  $$('#opsRail button').forEach(b => b.addEventListener('click', () => showOps(+b.dataset.i)));
}
function showOps(i){
  opsI = i; const o = OPS[i];
  $$('#opsRail button').forEach((b, j) => b.setAttribute('aria-selected', j === i));
  $('#opsTitle').textContent = t(o.k === 's1' ? 's1.t' : o.k + '.t');
  $('#opsCode').textContent = 'OPS-' + o.code;
  $('#opsHud').textContent = o.code + ' · 3TECH';
  const mon = $('#opsMon'); $$('video,img', mon).forEach(n => n.remove());
  if (o.v){ const v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline',''); v.preload = 'none'; v.poster = `video/${o.v}.jpg`; v.src = `video/${o.v}.mp4`; mon.prepend(v); if (!RM) v.play().catch(() => {}); }
  else { const im = document.createElement('img'); im.src = 'img/laptop-desk.jpg'; im.alt = ''; mon.prepend(im); }
  $('#opsInfo').innerHTML = `<h3>${esc(t(o.k + '.h'))}</h3><p class="d">${esc(t(o.k + '.d'))}</p>
    <ul class="scope">${['a','b','c','e'].map(x => `<li>${esc(t(o.k + '.' + x))}</li>`).join('')}</ul>
    <div class="kv"><div><small>${esc(t('ops.edge'))}</small><p>${esc(t(o.k + '.edge'))}</p></div><div class="val"><small>${esc(t('ops.val'))}</small><p>${esc(t(o.k + '.val'))}</p></div><div class="ref"><small>${esc(t('ops.ref'))}</small><p>${esc(o.ref())}</p></div></div>`;
  $('#dcStages').hidden = i !== 0;
}
let stg = 0;
function renderStages(){
  $('#stgRow').innerHTML = Array.from({length:9}, (_, i) => `<button type="button" aria-pressed="${i === stg}" data-i="${i}" title="${esc(t('d'+(i+1)+'.t'))}">${String(i+1).padStart(2,'0')}</button>`).join('');
  $$('#stgRow button').forEach(b => b.addEventListener('click', () => { stg = +b.dataset.i; renderStages(); }));
  const k = 'd' + (stg + 1);
  $('#stgOut').innerHTML = `<b>${String(stg+1).padStart(2,'0')} · ${esc(t(k + '.t'))}</b><p>${esc(t(k + '.d'))}</p><em>${esc(t(k + '.v'))}</em>`;
}
onLang(() => { renderRail(); showOps(opsI); renderStages(); });
// auto-advance DC stages when visible
let stgTimer = null;
new IntersectionObserver(([e]) => { clearInterval(stgTimer); if (e.isIntersecting && !RM) stgTimer = setInterval(() => { stg = (stg + 1) % 9; renderStages(); }, 4500); }, {threshold:.5}).observe($('#dcStages'));

onLang(() => { $('#pipe').innerHTML = [1,2,3,4,5,6].map(i => `<div class="ps"><i>${String(i).padStart(2,'0')}</i><b>${esc(t('j'+i+'.t'))}</b><p>${esc(t('j'+i+'.d'))}</p><em>${esc(t('j'+i+'.g'))}</em></div>`).join(''); });

/* ---------- LIVE: gantt ---------- */
const GANTT = [['cs.g1',1,7,'mob'],['cs.g2',8,18,'fib'],['cs.g3',11,18,'cu'],['cs.g4',15,22,'cu'],['cs.g5',17,24,'cu'],['cs.g6',18,24,'ho']];
onLang(() => {
  const g = $('#gantt');
  g.innerHTML = `<h4>${esc(t('live.plan'))}</h4>` + GANTT.map(([k,a,b,c]) => `<div class="gr"><span>${esc(t(k))}</span><div class="gt"><i class="gb ${c}" style="--s:${((a-1)/24*100).toFixed(2)}%;--w:${((b-a+1)/24*100).toFixed(2)}%"></i></div></div>`).join('') + `<div class="gwk"><span></span><div><span>W1</span><span>W8</span><span>W16</span><span>W24</span></div></div>`;
});
new IntersectionObserver(([e], o) => { if (e.isIntersecting){ $('#gantt').classList.add('go'); o.disconnect(); } }, {threshold:.3}).observe($('#gantt'));

/* ---------- 3TRACK ---------- */
(() => {
  const tabs = $$('#trkTabs button'), imgs = $$('.scr img'), phone = $('#phone'); let i = 0, tm = null, vis = false;
  const show = n => { i = n; const s = tabs[n].dataset.s; tabs.forEach((b, j) => { b.setAttribute('aria-selected', j === n); const bar = $('.bar', b); bar.style.animation = 'none'; bar.offsetWidth; bar.style.animation = ''; });
    if (s !== 'field') imgs.forEach(im => im.classList.toggle('on', im.dataset.s === s)); phone.classList.toggle('hl', s === 'field');
    clearTimeout(tm); if (vis && !RM) tm = setTimeout(() => show((i + 1) % tabs.length), 6000); };
  tabs.forEach((b, n) => b.addEventListener('click', () => show(n)));
  new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) show(i); else clearTimeout(tm); }, {threshold:.3}).observe($('#trkTabs'));
})();

/* ---------- PROJECT LOG ---------- */
let logF = 'all', logQ = '', openRow = -1;
function renderLog(){
  const q = logQ.trim().toLowerCase();
  const rows = PROJ.map((p, i) => ({p, i})).filter(({p}) => (logF === 'all' || (logF === 'live' ? p.live : p.c === logF)) && (!q || (p.n + ' ' + t(p.cl) + ' ' + t(p.d)).toLowerCase().includes(q)));
  $('#logB').innerHTML = rows.map(({p, i}) => `<tr class="row${openRow === i ? ' open' : ''}" data-i="${i}" tabindex="0" aria-expanded="${openRow === i}">
    <td class="c-p pnm">${esc(p.n)}</td><td class="c-c">${esc(t(p.cl))}</td>
    <td class="c-s"><span class="sct"><i style="background:${COL[p.c]}"></i>${esc(t(SECT[p.c]))}</span></td>
    <td class="c-sc" style="color:var(--tx2);font-size:13.5px">${esc(t(p.d))}</td>
    <td class="c-n num">${p.pts ? p.pts + ' <small style="color:var(--mut)">' + esc(t('pts')) + '</small>' : '<span style="color:var(--mut)">—</span>'}</td>
    <td class="c-st"><span class="st ${p.live ? 'live' : 'done'}">${esc(t(p.live ? 'st.live' : 'st.done'))}</span></td></tr>` +
    (openRow === i ? `<tr class="det"><td colspan="6"><div class="det-in"><img src="img/${p.img}.jpg" alt="" loading="lazy"><div><b style="font-size:17px">${esc(p.n)}</b><p style="margin-top:6px">${esc(t(p.d))}</p><p style="margin-top:6px"><b style="color:var(--tx)">${esc(t('col.c'))}:</b> ${esc(t(p.cl))}</p>${p.pl ? `<button class="btn btn-g btn-sm" type="button" data-loc="${p.pl}">${esc(t('pr.loc'))}</button>` : ''}</div></div></td></tr>` : '')).join('');
  $('#logN').textContent = `${rows.length} / ${PROJ.length} ${t('pr.count')}`;
  $$('#logB tr.row').forEach(r => { const go = () => { const i = +r.dataset.i; openRow = openRow === i ? -1 : i; renderLog(); }; r.addEventListener('click', go); r.addEventListener('keydown', e => { if (e.key === 'Enter'){ e.preventDefault(); go(); } }); });
  $$('#logB [data-loc]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); if (!has($('#overview'))){ location.href = 'index.html?loc=' + encodeURIComponent(b.dataset.loc); return; } mapF = 'all'; $$('#mapF .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.f === 'all')); drawPins(); (window.T3 && T3.go ? T3.go('#overview') : $('#overview').scrollIntoView({behavior: RM ? 'auto' : 'smooth'})); setTimeout(() => openCard(b.dataset.loc), 500); }));
}
$$('#logF .chip').forEach(b => b.addEventListener('click', () => { logF = b.dataset.f; openRow = -1; $$('#logF .chip').forEach(x => x.setAttribute('aria-pressed', x === b)); renderLog(); }));
$('#logQ').addEventListener('input', e => { logQ = e.target.value; openRow = -1; renderLog(); });
renders.push(renderLog); renderLog();

/* ---------- RFQ basket ---------- */
let basket = [];
try{ basket = JSON.parse(localStorage.getItem('3t-rfq') || '[]'); }catch(e){}
const saveB = () => { try{ localStorage.setItem('3t-rfq', JSON.stringify(basket)); }catch(e){} };
const fab = $('#fab'), drawer = $('#drawer');
const toast = msg => { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.tm); toast.tm = setTimeout(() => el.classList.remove('on'), 1800); };
const rfqText = () => t('rfq.msg') + '\n' + basket.map((b, i) => `${i+1}. ${b.n} × ${b.q}`).join('\n');
function updateFab(){ const n = basket.reduce((a, b) => a + 1, 0); $('#fabN').textContent = n; fab.classList.toggle('show', n > 0); }
function addB(name, q = 1){ const f = basket.find(b => b.n === name); if (f) f.q += q; else basket.push({n:name, q}); saveB(); updateFab(); fab.classList.remove('bump'); void fab.offsetWidth; fab.classList.add('bump'); toast(t('rfq.added')); renderInv(); }
function renderDrawer(){
  $('#drL').innerHTML = basket.map((b, i) => `<li><span>${esc(b.n)}</span><input type="number" min="1" value="${b.q}" data-i="${i}" aria-label="${esc(t('cf.q'))}"><button class="rm" type="button" data-i="${i}" aria-label="${esc(t('rfq.rm'))}">×</button></li>`).join('');
  $('#drE').hidden = basket.length > 0;
  const txt = encodeURIComponent(rfqText());
  $('#drWa').href = 'https://wa.me/201229738212?text=' + txt;
  $('#drMail').href = 'mailto:info@3tech-eg.com?subject=' + encodeURIComponent('Quote request') + '&body=' + txt;
  $$('#drL input').forEach(inp => inp.addEventListener('change', () => { basket[+inp.dataset.i].q = Math.max(1, +inp.value || 1); saveB(); renderDrawer(); }));
  $$('#drL .rm').forEach(b => b.addEventListener('click', () => { basket.splice(+b.dataset.i, 1); saveB(); updateFab(); renderDrawer(); renderInv(); }));
}
let lastFocus = null;
function openDrawer(){ lastFocus = document.activeElement; renderDrawer(); drawer.classList.add('on'); document.body.style.overflow = 'hidden'; setTimeout(() => $('.sheet .mc-x').focus(), 50); }
function closeDrawer(){ if (!drawer.classList.contains('on')) return; drawer.classList.remove('on'); document.body.style.overflow = ''; lastFocus && lastFocus.focus(); }
fab.addEventListener('click', openDrawer);
$$('[data-x]', drawer).forEach(x => x.addEventListener('click', closeDrawer));
$('#drClr').addEventListener('click', () => { basket = []; saveB(); updateFab(); renderDrawer(); renderInv(); });
const copy = async (txt, btn) => { try{ await navigator.clipboard.writeText(txt); toast(t('rfq.copied')); }catch(e){ toast('info@3tech-eg.com'); } };
$('#drCopy').addEventListener('click', () => copy(rfqText()));
updateFab(); renders.push(() => { if (drawer.classList.contains('on')) renderDrawer(); });

/* ---------- INVENTORY ---------- */
const BRANDS = [
  {k:'hfcl', logo:'img/logos/futureline.svg', sub:'Futureline · HFCL', st:'pa.sole'},
  {k:'qubix', logo:'img/logos/ccs-logo.png', sub:'Qubix · CCS', st:'pa.sole'},
  {k:'nexconec', logo:'img/logos/nexconec-dark.png', sub:'Nexconec', st:'pa.sole'},
  {k:'rm', logo:null, txt:'R&M', sub:'R&M', st:'pa.plat'}
];
let invB = 'hfcl', invQ = '';
{ const u = new URLSearchParams(location.search); if (u.get('b') && CATALOG[u.get('b')]) invB = u.get('b'); if (u.get('q')){ invQ = u.get('q'); $('#invQ').value = invQ; } }
const visIO = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('vis', e.isIntersecting)), {rootMargin:'100px'});
function renderBrands(){
  $('#brands').innerHTML = BRANDS.map(b => `<button type="button" aria-pressed="${b.k === invB}" data-k="${b.k}"><span class="lg">${b.logo ? `<img src="${b.logo}" alt="${esc(b.sub)}">` : `<b>${b.txt}</b>`}</span><small><em>${esc(t(b.st))}</em><br>${esc(b.sub)}</small></button>`).join('');
  $$('#brands button').forEach(b => b.addEventListener('click', () => { invB = b.dataset.k; renderBrands(); renderInv(); }));
}
function renderInv(){
  const B = CATALOG[invB], q = invQ.trim().toLowerCase(); if (!B) return;
  let total = 0, html = `<div class="inv-intro"><p>${esc(t(B.introKey))}</p><ul>${(B.facts || []).map(f => `<li>${esc(t(f))}</li>`).join('')}</ul></div>`;
  const inB = n => basket.some(b => b.n === n);
  B.groups.forEach((g, gi) => {
    const cats = g.cats.map(c => ({c, items: c.items.filter(it => !q || it.toLowerCase().includes(q) || t(c.k).toLowerCase().includes(q))})).filter(x => x.items.length);
    const n = cats.reduce((a, x) => a + x.items.length, 0); total += n; if (!n) return;
    html += `<details class="grp"${gi === 0 || q ? ' open' : ''}><summary>${esc(t(g.k))} <small class="ltr">${n}</small></summary><div class="cats">` +
      cats.map(({c, items}) => `<div class="cat"><div class="cat-h"><span class="ill">${ILL[illDominant(c.items)] || ''}</span><b>${esc(t(c.k))}</b></div><ul class="items">${items.map(it => { const nm = B.name + ': ' + it; return `<li><span>${esc(it)}</span><button class="add${inB(nm) ? ' in' : ''}" type="button" data-n="${esc(nm)}" aria-label="${esc(t('sh.add'))}: ${esc(it)}">${inB(nm) ? '✓' : '+ ' + esc(t('sh.add'))}</button></li>`; }).join('')}</ul></div>`).join('') + `</div></details>`;
  });
  if (!total) html += `<p class="inv-none">${esc(t('sh.none'))}</p>`;
  $('#invBody').innerHTML = html;
  $('#invTitle').textContent = B.name;
  $('#invN').textContent = `${total} ${t('inv.items')}`;
  $$('#invBody .add').forEach(b => b.addEventListener('click', () => addB(b.dataset.n)));
  $$('#invBody .cat').forEach(c => visIO.observe(c));
}
$('#invQ').addEventListener('input', e => { invQ = e.target.value; renderInv(); });
onLang(() => { renderBrands(); renderInv(); });

/* ---------- LAB ---------- */
const MK = [['mk1','cord'],['mk2','connector'],['mk3','fcable'],['mk4','cassette'],['mk5','splitter'],['mk6','fiber']];
onLang(() => {
  $('#mk').innerHTML = MK.map(([k, il]) => `<div><div class="ill">${ILL[il]}</div><b>${esc(t(k+'.t'))}</b><p>${esc(t(k+'.d'))}</p></div>`).join('');
  $('#procs').innerHTML = [1,2,3,4,5,6].map(i => `<div data-i="${i}"><i>${String(i).padStart(2,'0')}</i><b>${esc(t('p'+i+'.t'))}</b><p>${esc(t('p'+i+'.d'))}</p></div>`).join('');
});
let pI = 0; setInterval(() => { if (RM) return; pI = (pI % 6) + 1; $$('#procs div').forEach(d => d.classList.toggle('hot', +d.dataset.i === pI)); }, 1600);
const cfg = $('#cfg');
const FIBC = {'G.652.D':'#FFD23F','G.657.A2':'#FFD23F','OM3':'#3FD0C9','OM4':'#B46BE0','OM5':'#A8E05F'};
function cordSpec(){ const f = has(cfg) ? Object.fromEntries(new FormData(cfg)) : {a:'',p:'',b:'',d:'',f:'',j:'',o:'',l:0}; return {f, s:`${f.a}/${f.p}–${f.b}/${f.p} ${f.d} ${f.f} ${f.j} ${f.o} · ${(+f.l).toFixed(1)} m`}; }
function drawCord(){
  if (!has(cfg)) return;
  const {f, s} = cordSpec(); $('#lenV').textContent = (+f.l).toFixed(1) + ' m'; $('#specS').textContent = s;
  const cc = f.p === 'APC' ? '#3EE08F' : (f.f.startsWith('G') ? '#4C86F0' : '#C8B89A'), jc = f.j === 'Armoured' ? '#7F92B6' : FIBC[f.f];
  const dup = f.d === 'Duplex', ys = dup ? [48, 62] : [55];
  const conn = (x, flip, lab) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}">${ys.map(y => `<rect x="0" y="${y-6}" width="36" height="12" rx="2" fill="${cc}" stroke="#050B16"/><rect x="36" y="${y-4}" width="22" height="8" rx="2" fill="#5B6F96"/><rect x="-8" y="${y-2}" width="8" height="4" fill="#DCE6FA"/>`).join('')}</g><text x="${flip ? x - 30 : x + 30}" y="${dup ? 88 : 80}" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="12" fill="#B4C3E0">${lab}</text>`;
  $('#cordSvg').innerHTML = ys.map(y => `<path d="M80 ${y} C220 ${y-30} 420 ${y+30} 560 ${y}" fill="none" stroke="${jc}" stroke-width="${f.o === '2.0 mm' ? 4 : 6}" stroke-linecap="round"/>`).join('') +
    (RM ? '' : ys.map(y => `<path d="M80 ${y} C220 ${y-30} 420 ${y+30} 560 ${y}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 70" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="76" to="0" dur="1.2s" repeatCount="indefinite"/></path>`).join('')) +
    conn(22, false, `${f.a}/${f.p}`) + conn(618, true, `${f.b}/${f.p}`) +
    `<text x="320" y="20" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="13" fill="#2ED3FF">${(+f.l).toFixed(1)} m · ${f.f}</text>`;
}
cfg.addEventListener('input', drawCord); drawCord();
$('#cfgAdd').addEventListener('click', () => { const {f, s} = cordSpec(); addB('Patch cord ' + s, Math.max(1, +f.q || 1)); });

/* ---------- SERVICES ---------- */
const SVI = ['router','sun','lab','cart','router','shield','bldg','test','tool','road','plan','move'];
const SVK = ['sv1','sv2','sv3','sv4','sv5','sv6','sv7','sv8','sv9','sv10','sv11','sv12'];
const IND = [['in.tel','in.teld','Orange Egypt · OBS'],['in.res','in.resd','Owest · The Address West'],['in.hos','in.hosd','Hyatt Regency · Marriott · Playa'],['in.gov','in.govd','Justice City'],['in.dc','in.dcd','OBS New Capital DC · Travco DC'],['in.bank','in.bankd','Bank of Cairo'],['in.ind','in.indd','Coca-Cola Egypt'],['in.evt','in.evtd','Cairo ICT · Rise-Up']];
onLang(() => {
  $('#svcs').innerHTML = SVK.map((k, i) => `<div class="svc"><span class="ic">${ico(SVI[i])}</span><h3>${esc(t(k+'.t'))}</h3><p>${esc(t(k+'.d'))}</p><em>${esc(t(k+'.v').replace(/^(Value|القيمة)\s*[:：]\s*/,''))}</em></div>`).join('');
  $('#inds').innerHTML = IND.map(([a, b, r]) => `<div class="ind"><b>${esc(t(a))}</b><p>${esc(t(b))}</p><small>${esc(t('in.ref'))} ${esc(r)}</small></div>`).join('');
});

/* ---------- CREDENTIALS ---------- */
const CERTS = [['9001','ISO 9001:2015','ce.q','QAIS-Q-EG-TN-10.23.045','#4C86F0'],['14001','ISO 14001:2015','ce.e','QAIS-E-EG-TN-10.23.016','#3EE08F'],['45001','ISO 45001:2018','ce.h','QAIS-OH-EG-TN-10.23.012','#FFB547']];
const PRT = [['img/logos/futureline.svg','pa.sole','pa.fl'],['img/logos/hfcl-group.svg','pa.sole','pa.hf'],['img/logos/ccs-logo.png','pa.sole','pa.qb'],['img/logos/nexconec-dark.png','pa.sole','pa.nx']];
const CLI = ['Orange Egypt','Orange Business Services','Talaat Moustafa Group','Coca-Cola Egypt','Travco','Bank of Cairo','Hyatt Regency','Marriott','Owest','Domina Coral Bay','The Address West','Charmillion'];
onLang(() => {
  $('#certs').innerHTML = CERTS.map(([n, s, k, no, c]) => `<div class="pn cert"><div class="seal"><svg viewBox="0 0 100 100" aria-hidden="true"><g class="rot"><circle cx="50" cy="50" r="46" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="3 5"/></g><circle cx="50" cy="50" r="36" fill="${c}" fill-opacity=".1" stroke="${c}" stroke-width="1.5"/></svg><b>ISO<strong>${n}</strong></b></div><div><h3 class="ltr">${s}</h3><p>${esc(t(k))}</p><code>${esc(t('tr.cert'))} ${no}</code></div></div>`).join('');
  $('#prt').innerHTML = PRT.map(([l, s, d]) => `<div><span class="lg"><img src="${l}" alt="" loading="lazy"></span><small>${esc(t(s))}</small><p>${esc(t(d))}</p></div>`).join('') + `<div class="plat"><span class="lg"><b>R&amp;M</b></span><div><small>${esc(t('pa.plat'))}</small><p>${esc(t('pa.rm'))}</p><p style="margin-top:6px"><b style="color:var(--tx)">${esc(t('pa.also'))}:</b> Dell · Hikvision · SVARN · Marksphinx · ${esc(t('pa.more'))}</p></div></div>`;
  $('#cmp').innerHTML = [1,2,3,4,5].map(i => `<tr><td>${esc(t('cp.r'+i))}</td><td>${esc(t('cp.a'+i))}</td><td>${esc(t('cp.b'+i))}</td></tr>`).join('');
  const cl = CLI.map(c => `<span>${esc(c)}</span>`).join(''); $('#cli').innerHTML = cl + cl;
});

/* ---------- NEWS + FAQ ---------- */
const NEWS = [['n1','img/cairo.jpg','Nov 2026','https://maps.app.goo.gl/tM8WV9CEze9pNtPp7'],['n2','img/nac-capital.jpg','Oct 2026','#live'],['n3','img/3track/dashboard.jpg','Nov 2026','#track'],['n4','img/pc-om4-rows.jpg','Sep 2026','#inventory']];
onLang(() => {
  $('#newsL').innerHTML = NEWS.map(([k, im, d, h]) => `<article class="nw"><div class="nw-m"><img src="${im}" alt="" loading="lazy"></div><div class="nw-b"><time class="ltr">${d}</time><b>${esc(t(k+'.t'))}</b><p>${esc(t(k+'.d'))}</p><a href="${h}"${h.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(t(k+'.c'))}</a></div></article>`).join('');
  $('#faq').innerHTML = [1,2,3,4,5].map(i => `<details${i === 1 ? ' open' : ''}><summary>${esc(t('q'+i))}</summary><p>${esc(t('a'+i))}</p></details>`).join('');
});

/* ---------- CONTACT ---------- */
const form = $('#form');
onLang(() => { const v = $('#fS').value; $('#fS').innerHTML = ['s1.t','s2.t','s3.t','s4.t','s5.t','s6.t','f.prod'].map(k => `<option value="${esc(t(k))}">${esc(t(k))}</option>`).join(''); if (v) $('#fS').selectedIndex = Math.max(0, [...$('#fS').options].findIndex(o => o.value === v)); });
const formText = () => { if (!has(form)) return ''; const f = Object.fromEntries(new FormData(form)); return `${t('rfq.msg')}\n${t('f.n')}: ${f.n}\n${t('f.c')}: ${f.c || '-'}\n${t('f.p')}: ${f.p}\n${t('f.s')}: ${f.s}\n${t('f.m')}: ${f.m || '-'}` + (basket.length ? '\n\n' + basket.map((b, i) => `${i+1}. ${b.n} × ${b.q}`).join('\n') : ''); };
form.addEventListener('submit', e => {
  e.preventDefault(); const f = Object.fromEntries(new FormData(form));
  if (!f.n.trim() || !f.p.trim()){ $('#fErr').textContent = t('f.err'); return; }
  $('#fErr').textContent = '';
  const via = e.submitter && e.submitter.dataset.w, txt = encodeURIComponent(formText());
  const url = via === 'mail' ? 'mailto:info@3tech-eg.com?subject=' + encodeURIComponent('Quote request') + '&body=' + txt : 'https://wa.me/201229738212?text=' + txt;
  const a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
});
$('#fCopy').addEventListener('click', () => copy(formText()));
// live Google map on the real domain only
if (/(^|\.)3tech-eg\.com$/.test(location.hostname)){
  const hm = $('#hqmap'); new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const f = document.createElement('iframe'); f.title = '3TECHNOLOGY HQ'; f.loading = 'lazy'; f.src = 'https://www.google.com/maps?q=29.9733,31.4887&z=16&output=embed&hl=' + lang; hm.prepend(f); hm.querySelector('svg').remove(); }, {rootMargin:'300px'}).observe(hm);
}

/* ---------- reveal ---------- */
const rio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('in'); rio.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
$$('.sec .sh, .sec .pn, .sec .svcs, .sec .flow, .sec .tk-ph, .sec .procs, .sec .inds').forEach(el => { el.classList.add('rv'); rio.observe(el); });

applyLang();
window.T3 = {t, esc, onLang, addB, toast, lang: () => lang, RM};
})();
