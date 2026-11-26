/* 3TECH NOC · motion + plugin layer (GSAP, ScrollTrigger, Lenis, Swiper, Vanilla-Tilt, confetti, three.js globe) */
(() => {
'use strict';
const T = window.T3; if (!T) return;
const $ = (s, r = document) => r ? r.querySelector(s) : null, $$ = (s, r = document) => r ? [...r.querySelectorAll(s)] : [];
const PAGE = {overview:'index.html', ops:'operations.html', live:'justice-city.html', track:'3track.html', projects:'projects.html', refs:'projects.html', gallery:'gallery.html', global:'inventory.html', inventory:'inventory.html', lab:'lab.html', services:'services.html', trust:'certifications.html', tools:'tools.html', news:'news.html', contact:'contact.html'};
const {t, esc, onLang} = T;
const RM = T.RM;
const FINE = matchMedia('(hover:hover) and (pointer:fine)').matches;
const root = document.documentElement;
const hh = () => parseFloat(getComputedStyle(root).getPropertyValue('--hh')) || 68;
const hasG = !!(window.gsap && window.ScrollTrigger);
if (hasG) gsap.registerPlugin(ScrollTrigger);

/* ---------- smooth scroll (Lenis) ---------- */
let lenis = null;
if (window.Lenis && !RM && FINE){
  lenis = new Lenis({lerp:.1, wheelMultiplier:1, allowNestedScroll:true,
    prevent: n => !!(n.closest && n.closest('#drawer,#nav,#lb,#wa,.det,.mc,[data-lenis-prevent]'))});
  root.classList.add('lenis-on');
  if (hasG){ lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(x => lenis.raf(x * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const r = x => { lenis.raf(x); requestAnimationFrame(r); }; requestAnimationFrame(r); }
  // pause while overlays are open
  const sync = () => { const lock = $('#top').classList.contains('open') || $('#drawer').classList.contains('on') || !$('#lb').hidden; lock ? lenis.stop() : lenis.start(); };
  const mo = new MutationObserver(sync);
  [$('#top'), $('#drawer'), $('#lb')].forEach(el => el && mo.observe(el, {attributes:true, attributeFilter:['class','hidden']}));
}
const go = (sel) => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return;
  if (lenis) lenis.scrollTo(el, {duration: 1.2, onComplete: () => { const d = el.getBoundingClientRect().top - (hh() + 14); if (Math.abs(d) > 4) lenis.scrollTo(el, {duration: .5}); }});
  else el.scrollIntoView({behavior: RM ? 'auto' : 'smooth'}); };
T.go = go;
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]'); if (!a) return; const h = a.getAttribute('href'); if (h.length < 2) return;
  const el = document.getElementById(h.slice(1));
  if (!el){ const pg = PAGE[h.slice(1)]; if (pg){ e.preventDefault(); location.href = pg; } return; }
  if (!lenis) return; e.preventDefault(); go(el); history.replaceState(null, '', h);
});

/* ---------- tickers ---------- */
const LOGOS = [['img/logos/futureline.svg','Futureline'],['img/logos/hfcl-group.svg','HFCL'],['img/logos/ccs-logo.png','Qubix · CCS'],['img/logos/nexconec-dark.png','Nexconec'],[null,'R&M'],[null,'Dell'],[null,'Hikvision']];
if ($('#mqB')) onLang(() => {
  const b = LOGOS.map(([l, n]) => `<span class="mq-i lg">${l ? `<img src="${l}" alt="${esc(n)}" loading="lazy">` : `<b>${esc(n)}</b>`}</span>`).join('');
  $('#mqB').innerHTML = b + b + b;
  const keys = ['s1.t','mp.1','s2.t','mp.2','s3.t','mp.3','s4.t','mp.4','s5.t','mp.5','s6.t','mp.6','sv3.t','mp.7','sv8.t','mp.8','sv9.t','sv11.t'];
  const s = keys.map((k, i) => `<span class="mq-i tx${i % 2 ? ' p' : ''}"><i></i>${esc(t(k))}</span>`).join('');
  $('#mqS').innerHTML = s + s;
});

/* ---------- services: add a photo to every card ---------- */
const SVP = ['laptop-desk','solar','solder','warehouse','router','cctv','smartlock','engineer','rack-red','hdd','blueprint','warehouse2'];
onLang(() => { $$('#svcs .svc').forEach((c, i) => { if (!$('.svc-ph', c)) c.insertAdjacentHTML('afterbegin', `<span class="svc-ph" aria-hidden="true" style="background-image:url(img/${SVP[i]}.jpg)"></span>`); }); });

/* ---------- big logo tilt ---------- */
(() => { const hero = $('.hero'), sv = $('.hl-svg'); if (!hero || !sv || RM || !FINE) return;
  hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; sv.style.setProperty('--ry', (x * 22).toFixed(2) + 'deg'); sv.style.setProperty('--rx', (-y * 18).toFixed(2) + 'deg'); });
  hero.addEventListener('pointerleave', () => { sv.style.setProperty('--ry', '0deg'); sv.style.setProperty('--rx', '0deg'); });
})();

/* ---------- hero light-fiber canvas ---------- */
(() => {
  const cv = $('#heroFx'); if (!cv || RM) return; const cx = cv.getContext('2d'); let W = 0, H = 0, on = true, raf = 0;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  let lines = [];
  const size = () => { W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lines = Array.from({length: W < 700 ? 5 : 9}, (_, i) => { const y0 = H * (.1 + .8 * Math.random()), y1 = H * (.1 + .8 * Math.random());
      return {a:[-40, y0], c:[W * (.3 + .4 * Math.random()), H * Math.random()], b:[W + 40, y1], p:[Math.random(), Math.random()], v:.0012 + Math.random() * .0022, col: i % 3 === 0 ? '255,181,71' : '46,211,255'}; }); };
  const pt = (L, u) => { const m = 1 - u; return [m*m*L.a[0] + 2*m*u*L.c[0] + u*u*L.b[0], m*m*L.a[1] + 2*m*u*L.c[1] + u*u*L.b[1]]; };
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    lines.forEach(L => {
      cx.beginPath(); cx.moveTo(L.a[0], L.a[1]); cx.quadraticCurveTo(L.c[0], L.c[1], L.b[0], L.b[1]); cx.strokeStyle = 'rgba(46,211,255,.07)'; cx.lineWidth = 1; cx.stroke();
      L.p = L.p.map(u => (u + L.v) % 1);
      L.p.forEach(u => { for (let k = 0; k < 14; k++){ const uu = u - k * .006; if (uu < 0) break; const [x, y] = pt(L, uu); cx.beginPath(); cx.arc(x, y, Math.max(.4, 2.2 - k * .14), 0, 7); cx.fillStyle = `rgba(${L.col},${(1 - k / 14) * .75})`; cx.fill(); } });
    });
    raf = on ? requestAnimationFrame(draw) : 0;
  };
  size(); addEventListener('resize', () => { size(); }, {passive:true});
  new IntersectionObserver(([e]) => { on = e.isIntersecting && !document.hidden; if (on && !raf) raf = requestAnimationFrame(draw); }).observe(cv);
  document.addEventListener('visibilitychange', () => { on = !document.hidden; if (on && !raf) raf = requestAnimationFrame(draw); });
})();

/* ---------- heading decode effect ---------- */
const GL = '01<>/#=+*{}[]ABCDEF';
function decode(el){
  if (RM || T.lang() === 'ar' || el.dataset.dec) return; el.dataset.dec = '1';
  const fin = el.textContent; if (!fin.trim()) return; const n = fin.length, t0 = performance.now(), d = Math.min(1100, 300 + n * 18);
  const step = now => { const p = Math.min(1, (now - t0) / d), k = Math.floor(n * p);
    el.textContent = fin.slice(0, k) + [...fin.slice(k)].map(ch => ch === ' ' ? ' ' : GL[(Math.random() * GL.length) | 0]).join('');
    if (p < 1) requestAnimationFrame(step); else el.textContent = el.dataset.t ? t(el.dataset.t) : fin; };
  requestAnimationFrame(step);
}
const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ decode(e.target); dio.unobserve(e.target); } }), {threshold:.6});
$$('.sec .h2').forEach(h => dio.observe(h));

/* ---------- GSAP choreography ---------- */
if (hasG && !RM){
  // hero entrance
  const tl = gsap.timeline({delay: root.classList.contains('seen') ? .1 : 1.2, defaults:{ease:'power3.out'}});
  tl.from('.hero .h1 > span', {yPercent:110, opacity:0, duration:.9, stagger:.12})
    .from('.hero-sub, .hero-cta', {y:24, opacity:0, duration:.7, stagger:.1}, '-=.5')
    .from('#mapPanel', {x: root.dir === 'rtl' ? -60 : 60, opacity:0, duration:1}, '<-.4')
    .from('.kpi', {y:30, opacity:0, duration:.6, stagger:.06}, '-=.6')
    .from('.feed, .tick', {opacity:0, duration:.6}, '-=.3');
  // photo parallax
  $$('#live .live-img img').forEach(img => {
    gsap.fromTo(img, {yPercent:-6, scale:1.08}, {yPercent:6, scale:1.08, ease:'none', scrollTrigger:{trigger: img.parentElement, start:'top bottom', end:'bottom top', scrub:true}});
  });
  // section headers: tag line draws in
  $$('.sec .sh .tag').forEach(tg => gsap.from(tg, {x: root.dir === 'rtl' ? 24 : -24, opacity:0, duration:.6, scrollTrigger:{trigger:tg, start:'top 88%'}}));
  // staggered grids (re-collected after language re-render)
  const grids = ['#svcs', '#inds', '#certs', '#newsL', '#pipe', '#procs', '.tl-g', '.gl-list'];
  grids.forEach(g => { const el = $(g); if (!el) return;
    ScrollTrigger.create({trigger:el, start:'top 85%', once:true, onEnter: () => gsap.from(el.children, {y:36, opacity:0, duration:.7, stagger:.06, ease:'power3.out', clearProps:'transform,opacity'})}); });
  // giant section index rail (progress per section)
  $$('main > section.sec').forEach(sec => { const bar = document.createElement('i'); bar.className = 'sec-bar'; bar.setAttribute('aria-hidden', 'true'); sec.prepend(bar);
    gsap.fromTo(bar, {scaleY:0}, {scaleY:1, ease:'none', scrollTrigger:{trigger:sec, start:'top 70%', end:'bottom 70%', scrub:true}}); });
  // image reveal
  $$('.nw-m, .svc-ph').forEach(m => gsap.from(m, {clipPath:'inset(0 0 100% 0)', duration:1, ease:'power3.inOut', scrollTrigger:{trigger:m, start:'top 90%'}}));
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* ---------- tilt cards ---------- */
const tiltSel = '.svc, .cert, .ind, .nw, .tool, #prt > div';
function tilt(){ if (!window.VanillaTilt || RM || !FINE) return; const els = $$(tiltSel).filter(e => !e.vanillaTilt); if (els.length) VanillaTilt.init(els, {max:5, speed:600, glare:true, 'max-glare':.12, scale:1.01}); }
onLang(() => setTimeout(tilt, 0));

/* ---------- spotlight on panels + cursor ring ---------- */
if (FINE && !RM){
  document.addEventListener('pointermove', e => { const p = e.target.closest && e.target.closest('.pn, .svc, .kpi'); if (!p) return; const r = p.getBoundingClientRect(); p.style.setProperty('--mx', (e.clientX - r.left) + 'px'); p.style.setProperty('--my', (e.clientY - r.top) + 'px'); }, {passive:true});
  const cur = $('#cur'); let x = -100, y = -100, cx = x, cy = y;
  document.addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; cur.classList.toggle('hot', !!e.target.closest('a,button,select,input,label,.swiper-slide,.pin,summary')); }, {passive:true});
  document.addEventListener('pointerleave', () => { x = y = -100; });
  const loop = () => { cx += (x - cx) * .2; cy += (y - cy) * .2; cur.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); }; loop();
  root.classList.add('has-cur');
  // magnetic primary buttons
  $$('.btn-p').forEach(b => { b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px,${(e.clientY - r.top - r.height / 2) * .25}px)`; }); b.addEventListener('pointerleave', () => { b.style.transform = ''; }); });
}

/* ---------- confetti ---------- */
const burst = (el, ev) => { if (RM || !window.confetti || !el) return; const r = el.getBoundingClientRect();
  const X = ev && ev.clientX ? ev.clientX : r.left + r.width / 2, Y = ev && ev.clientY ? ev.clientY : r.top + r.height / 2;
  confetti({particleCount:70, spread:70, startVelocity:32, scalar:.8, ticks:120, origin:{x:X / innerWidth, y:Y / innerHeight}, colors:['#2ED3FF','#3366CC','#FFB547','#3EE08F','#ffffff'], disableForReducedMotion:true}); };
const cfgAdd = $('#cfgAdd'); if (cfgAdd) cfgAdd.addEventListener('click', e => burst(cfgAdd, e));
document.addEventListener('click', e => { const b = e.target.closest('#invBody button.add:not(.in), [data-add]'); if (b) burst(b, e); }, true);
const form = $('#form'); if (form) form.addEventListener('submit', () => { const f = new FormData(form); if (String(f.get('n') || '').trim() && String(f.get('p') || '').trim()) burst(form.querySelector('[type=submit],button')); });

/* ---------- GALLERY (Swiper + lightbox) ---------- */
if ($('#gaSw')) (() => {
const GA = [['hero-dc','dc'],['dc-corridor','dc'],['dc-purple','dc'],['rack-red','dc'],['fiber-rack','fib'],['patch-panel','fib'],['pc-lc-closeup','fib'],['pc-hd-panel','fib'],['pc-om4-rows','fib'],['fiber-cords','fib'],['nac-capital','site'],['resort','site'],['hotel-night','site'],['skyscraper','site'],['apartments','site'],['site-team','team'],['engineer','team'],['warehouse','team'],['expo','team'],['solder','team']].map(([f, c], i) => ({src:`img/${f}.jpg`, c, k:'ga.c' + (i + 1)}));
const GAC = {dc:'#9B8CFF', fib:'#2ED3FF', site:'#FFB547', team:'#3EE08F'};
let gaF = 'all', sw = null, list = GA;
function buildGallery(){
  list = gaF === 'all' ? GA : GA.filter(g => g.c === gaF);
  $('#gaF').innerHTML = ['all','dc','fib','site','team'].map(f => `<button class="chip" type="button" aria-pressed="${f === gaF}" data-f="${f}">${f === 'all' ? '' : `<i style="background:${GAC[f]}"></i>`}${esc(t('ga.' + f))}</button>`).join('');
  $$('#gaF .chip').forEach(b => b.addEventListener('click', () => { gaF = b.dataset.f; buildGallery(); }));
  $('#gaW').innerHTML = list.map((g, i) => `<figure class="swiper-slide ga-s" data-i="${i}"><img src="${g.src}" alt="${esc(t(g.k))}" loading="lazy"><figcaption><i style="background:${GAC[g.c]}"></i><span>${esc(t(g.k))}</span><em class="ltr">${String(i + 1).padStart(2, '0')}/${String(list.length).padStart(2, '0')}</em></figcaption><button type="button" class="ga-o" aria-label="${esc(t('ga.open'))}: ${esc(t(g.k))}"></button></figure>`).join('');
  $('#gaSw').setAttribute('dir', root.dir);
  if (sw){ sw.destroy(true, true); sw = null; }
  if (window.Swiper){
    sw = new Swiper('#gaSw', {slidesPerView:'auto', centeredSlides:true, spaceBetween:18, rewind: true, initialSlide: list.length > 2 ? 1 : 0, grabCursor:true, keyboard:{enabled:true, onlyInViewport:true},
      speed:700,
      autoplay: RM ? false : {delay:3200, disableOnInteraction:false, pauseOnMouseEnter:true},
      navigation:{prevEl:'#gaPrev', nextEl:'#gaNext'}, pagination:{el:'#gaPg', type:'progressbar'}, a11y:{enabled:true}});
  }
}
onLang(buildGallery);
$('#gaSw').addEventListener('click', e => { const b = e.target.closest('.ga-o'); if (b) openLb(+b.closest('.ga-s').dataset.i); });
// pause autoplay off-screen
new IntersectionObserver(([e]) => { if (!sw || !sw.autoplay || RM) return; e.isIntersecting ? sw.autoplay.start() : sw.autoplay.stop(); }).observe($('#gaSw'));

const lb = $('#lb'), lbI = $('#lbI'), lbC = $('#lbC'); let lbN = 0, lbLast = null;
function showLb(){ const g = list[lbN]; lbI.src = g.src; lbI.alt = t(g.k); lbC.innerHTML = `<b>${esc(t(g.k))}</b><span class="ltr">${lbN + 1} / ${list.length}</span>`; }
function openLb(i){ lbLast = document.activeElement; lbN = i; showLb(); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('on')); document.body.style.overflow = 'hidden'; $('#lbX').focus(); if (sw && sw.autoplay) sw.autoplay.stop(); }
function closeLb(){ if (lb.hidden) return; lb.classList.remove('on'); document.body.style.overflow = ''; setTimeout(() => { lb.hidden = true; }, 250); if (lbLast) lbLast.focus(); if (sw && sw.autoplay && !RM) sw.autoplay.start(); }
const step = d => { lbN = (lbN + d + list.length) % list.length; showLb(); };
$('#lbX').addEventListener('click', closeLb);
$('#lbP').addEventListener('click', () => step(root.dir === 'rtl' ? 1 : -1));
$('#lbN').addEventListener('click', () => step(root.dir === 'rtl' ? -1 : 1));
lb.addEventListener('click', e => { if (e.target === lb) closeLb(); });
addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') closeLb(); if (e.key === 'ArrowRight') step(root.dir === 'rtl' ? -1 : 1); if (e.key === 'ArrowLeft') step(root.dir === 'rtl' ? 1 : -1); });
let tx0 = null; lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, {passive:true});
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) step((dx < 0 ? 1 : -1) * (root.dir === 'rtl' ? -1 : 1)); tx0 = null; });

})();

/* ---------- 3D GLOBE (lazy three.js) ---------- */
(() => {
  const el = $('#globe'); if (!el) return; let done = false;
  new IntersectionObserver(([e], io) => { if (!e.isIntersecting || done) return; done = true; io.disconnect();
    const s = document.createElement('script'); s.src = 'lib/globe.min.js'; s.onload = () => { try {
      window._globe = window.mountGlobe(el, {dot:'#4C86F0', core:'#071232', hub:'#FFB547', home:'#2ED3FF', arc:'#2ED3FF', pulse:'#FFB547',
        hubs:[{lat:45.41, lon:11.88},{lat:47.32, lon:8.80},{lat:28.61, lon:77.21},{lat:22.32, lon:114.17}]});
      el.classList.add('ready'); } catch(err){ el.classList.add('fail'); } };
    s.onerror = () => el.classList.add('fail'); document.body.appendChild(s);
  }, {rootMargin:'300px'}).observe(el);
})();

/* ---------- TOOL 1: loss budget ---------- */
(() => {
  const f = $('#lbF'); if (!f) return; const arc = $('#lbArc'), L = arc.getTotalLength ? arc.getTotalLength() : 252;
  arc.style.strokeDasharray = L; let last = null;
  const calc = () => { const v = Object.fromEntries(new FormData(f)); const n = k => Math.max(0, parseFloat(v[k]) || 0);
    const parts = [n('len') * n('wl'), n('con') * .3, n('spl') * .1, n('sp')]; const tot = parts.reduce((a, b) => a + b, 0), bud = n('bud') || 28, mar = bud - tot;
    $('#lbV').textContent = tot.toFixed(1); const p = Math.min(1, tot / bud); arc.style.strokeDashoffset = L * (1 - p);
    arc.style.stroke = mar < 0 ? 'var(--rd)' : mar < 3 ? 'var(--am)' : 'var(--gn)';
    const st = $('#lbSt'); st.className = 'tool-st ' + (mar < 0 ? 'bad' : 'ok'); st.textContent = `${t(mar < 0 ? 'lbg.fail' : 'lbg.pass')} · ${t('lbg.mar')} ${mar.toFixed(1)} dB`;
    $('#lbBd').innerHTML = parts.map((x, i) => `<li><span>${esc(t('lbg.b' + (i + 1)))}</span><i style="--w:${tot ? (x / tot * 100).toFixed(1) : 0}%"></i><b class="ltr">${x.toFixed(2)}</b></li>`).join('');
    const wl = f.wl.options[f.wl.selectedIndex].text, sp = f.sp.value === '0' ? '' : `, ${f.sp.options[f.sp.selectedIndex].text}`;
    last = `${t('lbg.t')}: ${n('len')} km @ ${wl}, ${n('con')} × conn, ${n('spl')} × splice${sp} → ${tot.toFixed(1)} dB / ${bud} dB`; };
  f.addEventListener('input', calc); onLang(calc);
  $('#lbAdd').addEventListener('click', e => { T.addB(last); burst(e.currentTarget, e); });
})();

/* ---------- TOOL 2: copper estimator ---------- */
(() => {
  const f = $('#cqF'); if (!f) return; let last = null; const fmt = n => n.toLocaleString('en-US');
  const calc = () => { const v = Object.fromEntries(new FormData(f)); const pts = Math.max(0, parseInt(v.pts) || 0), avg = Math.max(0, parseFloat(v.avg) || 0), slk = +v.slk || 0;
    const m = Math.ceil(pts * avg * (1 + slk / 100)), bx = Math.ceil(m / 305), pp = Math.ceil(pts / 24), pc = pts * 2;
    $('#cqSl').textContent = slk + '%';
    const bump = (id, val) => { const el = $(id); if (el.textContent !== fmt(val)){ el.textContent = fmt(val); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } };
    bump('#cqM', m); bump('#cqBx', bx); bump('#cqPp', pp); bump('#cqPc', pc);
    $('#cqW').hidden = avg <= 90;
    last = `${v.cat}: ${fmt(pts)} pts × ${avg} m (+${slk}%) → ${fmt(bx)} × 305 m, ${fmt(pp)} × 24p panels, ${fmt(pc)} patch cords`; };
  f.addEventListener('input', calc); onLang(calc);
  $('#cqAdd').addEventListener('click', e => { T.addB(last); burst(e.currentTarget, e); });
})();

/* ---------- WhatsApp chat widget ---------- */
(() => {
  const btn = $('#waBtn'), card = $('#waCard'); if (!btn) return;
  const set = o => { card.hidden = !o; btn.setAttribute('aria-expanded', o); $('#wa').classList.toggle('open', o); if (o) setTimeout(() => { const q = $('#waQ button'); q && q.focus(); }, 50); };
  btn.addEventListener('click', () => set(card.hidden));
  $('#waX').addEventListener('click', () => { set(false); btn.focus(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !card.hidden){ set(false); btn.focus(); } });
  onLang(() => { $('#waQ').innerHTML = [1,2,3,4].map(i => `<a href="https://wa.me/201229738212?text=${encodeURIComponent(t('wa.q' + i) + ' — 3tech-eg.com')}" target="_blank" rel="noopener">${esc(t('wa.q' + i))}</a>`).join(''); });
  // nudge once, a while after load
  setTimeout(() => $('#wa').classList.add('nudge'), 9000);
  // stay above the quote basket button
  const fab = $('#fab'); const pos = () => $('#wa').classList.toggle('up', fab.classList.contains('show')); new MutationObserver(pos).observe(fab, {attributes:true, attributeFilter:['class']}); pos();
})();

/* ---------- back to top ---------- */
(() => {
  const b = $('#totop'), v = $('#ttV'); if (!b) return; const C = 2 * Math.PI * 19; v.style.strokeDasharray = C;
  const upd = () => { const h = root, p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight); v.style.strokeDashoffset = C * (1 - p); b.classList.toggle('show', h.scrollTop > innerHeight * .9); };
  addEventListener('scroll', upd, {passive:true}); upd();
  b.addEventListener('click', () => lenis ? lenis.scrollTo(0, {duration:1.4}) : scrollTo({top:0, behavior: RM ? 'auto' : 'smooth'}));
})();

})();
