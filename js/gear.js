/* 3TECH product-themed layer: patch-cord dividers, live patch panel, product showroom */
(() => {
'use strict';
const T = window.T3; if (!T) return;
const {t, esc, onLang} = T;
const RM = T.RM;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

/* ================= PATCH-CORD DIVIDERS (realistic) ================= */
const R = window.REAL;
const KIND = {
  cu: {j:'cat', print:'3TECH  CAT6A U/FTP  4PR 23AWG  LSZH  500 MHz', lbl:'gd.cu'},
  fo: {j:'aqua', print:'3TECH  OM4 50/125  LC/UPC DUPLEX  LSZH', lbl:'gd.fo'},
  os: {j:'yel', print:'3TECH  OS2 9/125  LC/APC DUPLEX  G.657.A2', lbl:'gd.os'}
};
function divider(kind){
  const k = KIND[kind], id = 'cd' + (++uid), cu = kind === 'cu', j = R.J[k.j];
  const wrap = document.createElement('div'); wrap.className = 'cord-div k-' + kind; wrap.setAttribute('aria-hidden', 'true');
  const draw = () => {
    const W = Math.max(320, Math.round(wrap.clientWidth || innerWidth)), H = 72, y = 30, M = 46, CL = cu ? 78 : 70;
    const L = M + CL, Rr = W - M - CL, sag = Math.min(16, 6 + W * .006);
    const d = `M${L} ${y} C ${(L + (Rr - L) * .3).toFixed(0)} ${y + sag} ${(Rr - (Rr - L) * .3).toFixed(0)} ${y + sag} ${Rr} ${y}`;
    const hous = kind === 'os' ? 'url(#rgGreenC)' : 'url(#rgAqua)';
    const conn = cu ? R.rj45Side(j) : R.lcSide(hous, j);
    const body = cu ? R.cable(d, j, 6) : R.zip(d, j, 2.6);
    wrap.innerHTML = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="${R.NS}">
      <path id="${id}" d="${d}" fill="none" stroke="none"/>
      <g class="cab">${body}</g>
      <text class="cab-p"><textPath href="#${id}" startOffset="12%">${esc(k.print)}</textPath></text>
      <text class="cab-p"><textPath href="#${id}" startOffset="62%">${esc(k.print)}</textPath></text>
      ${cu ? '' : `<path class="cab-light" d="${d}" stroke="#F4FFFF" stroke-width="1.4" fill="none" stroke-linecap="round"/>`}
      <g transform="translate(${M} ${y})">${R.plateSide(cu)}<g class="plug">${conn}</g></g>
      <g transform="translate(${W - M} ${y}) scale(-1 1)">${R.plateSide(cu)}<g class="plug">${conn}</g></g>
      <text class="cab-tag" x="${(W / 2).toFixed(0)}" y="${H - 4}" text-anchor="middle">${esc(t(k.lbl))}</text>
    </svg>`;
    const p = document.getElementById(id); if (p && p.getTotalLength) wrap.style.setProperty('--len', p.getTotalLength().toFixed(0));
  };
  wrap._draw = draw; return wrap;
}
const kinds = ['cu', 'fo', 'os'];
let n = 0;
const divs = [];
$$('main > section.sec, main > .cta-band').forEach((sec, i) => {
  if (i === 0 && sec.matches('main > :first-child')) return;
  const prev = sec.previousElementSibling; if (!prev || prev.classList.contains('pg-hero') || prev.classList.contains('cord-div')) return;
  const dv = divider(kinds[n++ % 3]); sec.parentNode.insertBefore(dv, sec); divs.push(dv);
});
const drawAll = () => divs.forEach(d => d._draw());
onLang(drawAll);
let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(drawAll, 200); }, {passive:true});
const dio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting){ e.target.classList.add('on'); dio.unobserve(e.target); } }), {threshold:.4});
divs.forEach(d => RM ? d.classList.add('on') : dio.observe(d));

/* ================= LIVE PATCH PANEL ================= */
const pp = $('#ppanel');
if (pp){
  const CUC = ['#2F6FE0','#8A99B8','#F2C531','#E5484D','#3EE08F','#B46BE0'];
  const st = {cu: new Set([0,1,2,4,7,8,12,13,15,19,22]), fo: new Set([0,1,3,6,7])};
  const N = {cu:24, fo:12};
  let last = null;
  const sp = (s, i) => s === 'cu' ? (i % 4 === 3 ? '1 Gbps' : '10 Gbps') : (i % 3 === 2 ? 'OS2 · 10G-LR' : 'OM4 · 10G-SR');
  const PJ = ['cat','grey','yel','red','green','purple'];
  function panel(kind){
    const cu = kind === 'cu', cols = cu ? (innerWidth < 700 ? 12 : 24) : 12, rows = Math.ceil(N[kind] / cols);
    const W = 1000, x0 = 60, pw = 880, gap = pw / cols, rowH = cu ? 62 : 66, ph = rowH * rows + 26, H = ph + 150;
    let g = `<rect x="34" y="8" width="932" height="${ph}" rx="3" fill="url(#rgSteel)" stroke="#0E1218" stroke-width="1.2"/>
      <rect x="34" y="8" width="932" height="2" fill="#fff" opacity=".12"/>${R.ear(8, 8, ph)}<g transform="translate(992 0) scale(-1 1)">${R.ear(0, 8, ph)}</g>`;
    if (cu && cols === 24) for (let gi = 0; gi < 4; gi++){ const gx = x0 + gi * gap * 6 + 4; g += `<rect x="${gx}" y="13" width="${gap * 6 - 8}" height="9" rx="1.5" fill="#F2F4F7" opacity=".92"/><text x="${gx + (gap * 6 - 8) / 2}" y="20.2" class="pp-lbl">${gi * 6 + 1}–${gi * 6 + 6}</text>`; }
    for (let i = 0; i < N[kind]; i++){
      const c = i % cols, r = Math.floor(i / cols), x = x0 + gap * c + gap / 2, y = 30 + r * rowH;
      const on = st[kind].has(i), j = R.J[cu ? PJ[i % PJ.length] : (i % 3 === 2 ? 'yel' : 'aqua')];
      const w = cu ? Math.min(30, gap * .74) : Math.min(46, gap * .74);
      const by = cu ? y + w * .82 * 1.4 : y + w * 1.02, cordY = H - 6, sway = ((i % 5) - 2) * 9;
      const cd = `M${x} ${by} C ${x} ${by + 50} ${x + sway} ${cordY - 40} ${x + sway * 1.5} ${cordY}`;
      g += `<g class="pp-p${on ? ' on' : ''}" data-k="${kind}" data-i="${i}" tabindex="0" role="button" aria-pressed="${on}" aria-label="${esc(t('pp.port'))} ${i + 1}">
        <rect class="hit" x="${x - gap / 2}" y="${y - 6}" width="${gap}" height="${rowH}" fill="transparent"/>
        <text class="pp-num" x="${x}" y="${y + (cu ? w * .82 : w * .48) + 11}">${i + 1}</text>
        ${cu ? R.rjJack(x, y, w) : R.lcAdapter(x, y, w)}
        <g class="cord">${cu ? R.cable(cd, j, 5) : R.zip(cd, j, 2.2)}${cu ? R.rjPlugFront(x, y, w, j) : R.lcPlugFront(x, y, w, j)}</g></g>`;
    }
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="${R.NS}" class="pp-svg">${g}</svg>`;
  }
  const count = kind => `${st[kind].size}/${N[kind]} ${t('pp.up')}`;
  function render(){
    $('#ppCu').innerHTML = panel('cu'); $('#ppFo').innerHTML = panel('fo');
    $('#ppCuN').textContent = count('cu'); $('#ppFoN').textContent = count('fo');
    $$('.pp-p', pp).forEach(g => { const go = () => toggle(g.dataset.k, +g.dataset.i); g.addEventListener('click', go); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' '){ e.preventDefault(); go(); } }); });
    say();
  }
  function say(){
    const o = $('#ppOut');
    if (!last){ o.innerHTML = `<span class="dim">${esc(t('pp.idle'))}</span>`; return; }
    const [k, i, up] = last;
    o.innerHTML = `<i class="${up ? 'up' : 'dn'}"></i><b>${k === 'cu' ? 'CU' : 'FO'}-${String(i + 1).padStart(2, '0')}</b><span>${k === 'cu' ? 'Cat6A RJ45' : 'LC duplex'}</span><span class="${up ? 'g' : 'r'}">${esc(t(up ? 'pp.link' : 'pp.down'))}</span>${up ? `<span>${sp(k, i)}</span>` : ''}`;
  }
  function toggle(k, i, force){
    const s = st[k], on = force ?? !s.has(i); on ? s.add(i) : s.delete(i);
    const g = $(`.pp-p[data-k="${k}"][data-i="${i}"]`, pp); if (g){ g.classList.toggle('on', on); g.setAttribute('aria-pressed', on); g.classList.remove('just'); void g.getBBox(); if (on) g.classList.add('just'); }
    last = [k, i, on]; say();
    $('#ppCuN').textContent = count('cu'); $('#ppFoN').textContent = count('fo');
  }
  $('#ppAuto').addEventListener('click', () => { let d = 0; ['cu', 'fo'].forEach(k => { for (let i = 0; i < N[k]; i++) if (!st[k].has(i)){ const ii = i; setTimeout(() => toggle(k, ii, true), RM ? 0 : (d += 70)); } }); });
  $('#ppClr').addEventListener('click', () => { st.cu.clear(); st.fo.clear(); last = null; render(); });
  onLang(render);
  let pw = innerWidth; addEventListener('resize', () => { if ((pw < 700) !== (innerWidth < 700)){ pw = innerWidth; render(); } }, {passive:true});
}

/* ================= PRODUCT SHOWROOM ================= */
const sr = $('#srW');
{
  const loopD = 'M88 58 C 128 58 92 140 150 140 C 208 140 172 58 212 58';
  const ART = {
    fiber: () => `${R.zip(loopD, R.J.aqua, 2.6)}<g transform="translate(18 58)">${R.lcSide('url(#rgAqua)', R.J.aqua)}</g><g transform="translate(282 58) scale(-1 1)">${R.lcSide('url(#rgAqua)', R.J.aqua)}</g>`,
    mpo: () => `${R.cable('M102 58 C 142 58 96 140 150 140 C 204 140 158 58 198 58', R.J.aqua, 7)}<g transform="translate(18 58)">${R.mpoSide('url(#rgAqua)', R.J.aqua)}</g><g transform="translate(282 58) scale(-1 1)">${R.mpoSide('url(#rgAqua)', R.J.aqua)}</g>`,
    copper: () => `${R.cable('M96 58 C 136 58 96 140 150 140 C 204 140 164 58 204 58', R.J.cat, 6)}<g transform="translate(18 58)">${R.rj45Side(R.J.cat)}</g><g transform="translate(282 58) scale(-1 1)">${R.rj45Side(R.J.cat)}</g>`,
    keystone: () => `<path d="M188 46 C 228 30 240 70 280 60" fill="none" stroke="#2F67D6" stroke-width="7" stroke-linecap="round"/>${['#F08A24','#2E9E4F','#2F67D6','#8A5A2B'].map((c, i) => `<path d="M176 ${36 + i * 4} C 190 ${30 + i * 4} 196 ${40 + i * 3} 206 ${44 + i}" fill="none" stroke="${c}" stroke-width="2"/>`).join('')}
      <polygon points="96,40 166,40 206,20 136,20" fill="#3A404B"/><polygon points="166,40 206,20 206,96 166,118" fill="#14171D"/>
      ${['#F08A24','#F6C9A0','#2E9E4F','#BFE6C9','#2F67D6','#BFD2F5','#8A5A2B','#E2CDB8'].map((c, i) => `<rect x="${140 + i * 7 - i * 1.2}" y="${33 - i * 1.9}" width="5" height="3" fill="${c}" transform="skewX(-30)"/>`).join('')}
      <rect x="96" y="40" width="70" height="78" rx="3" fill="url(#rgBlack)" stroke="#05070A"/>${R.rjJack(131, 56, 50)}<rect x="96" y="110" width="70" height="8" fill="#000" opacity=".25"/>`,
    panel: () => { let g = `<rect x="22" y="46" width="256" height="40" rx="2" fill="url(#rgSteel)" stroke="#0E1218"/><rect x="8" y="46" width="16" height="40" rx="2" fill="url(#rgEar)"/><rect x="276" y="46" width="16" height="40" rx="2" fill="url(#rgEar)"/>`;
      for (let i = 0; i < 12; i++){ const x = 36 + i * 19.5 + Math.floor(i / 6) * 6; g += R.rjJack(x, 54, 14); if ([0,1,3,6,7,10].includes(i)) g += `${R.cable(`M${x} 72 C ${x} 100 ${x + 6} 120 ${x + 10} 150`, R.J[['cat','grey','yel','red','green','cat'][i % 6]], 3.6)}${R.rjPlugFront(x, 54, 14, R.J[['cat','grey','yel','red','green','cat'][i % 6]])}`; } return g; },
    odf: () => { let g = `<path d="M30 90 L270 90 L290 118 L10 118 Z" fill="#20262F" stroke="#0E1218"/><ellipse cx="150" cy="104" rx="60" ry="8" fill="none" stroke="#F0C02E" stroke-width="2.4" opacity=".9"/><rect x="22" y="40" width="256" height="50" rx="2" fill="url(#rgSteel)" stroke="#0E1218"/>`;
      for (let i = 0; i < 8; i++) g += R.lcAdapter(48 + i * 29, 52, 24); return g + `<rect x="8" y="40" width="16" height="50" rx="2" fill="url(#rgEar)"/><rect x="276" y="40" width="16" height="50" rx="2" fill="url(#rgEar)"/>`; },
    splitter: () => { let g = `<path d="M20 80 H96" stroke="#F0C02E" stroke-width="2.4"/><rect x="6" y="74" width="16" height="12" rx="1.5" fill="url(#rgGreenC)"/><rect x="2" y="78.5" width="5" height="3" fill="url(#rgCeram)"/>
      <rect x="96" y="62" width="90" height="36" rx="5" fill="url(#rgSteel)" stroke="#0E1218"/><text x="141" y="84" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="10" fill="#C9D1DE">1 × 8 PLC</text>`;
      for (let i = 0; i < 8; i++){ const yy = 30 + i * 14; g += `<path d="M186 ${70 + i * 3} C 220 ${70 + i * 3} 236 ${yy} 262 ${yy}" fill="none" stroke="#F0C02E" stroke-width="1.8"/><rect x="262" y="${yy - 5}" width="16" height="10" rx="1.5" fill="url(#rgGreenC)"/><rect x="278" y="${yy - 1.5}" width="5" height="3" fill="url(#rgCeram)"/>`; } return g; },
    rack: () => `<polygon points="168,10 196,22 196,154 168,146" fill="#11151C"/><rect x="96" y="10" width="72" height="136" rx="3" fill="#1B2028" stroke="#05070A"/><rect x="102" y="18" width="60" height="120" rx="2" fill="url(#rgMesh)"/><rect x="156" y="66" width="4" height="22" rx="2" fill="#9AA4B5"/><rect x="100" y="146" width="8" height="6" fill="#0B0D11"/><rect x="156" y="146" width="8" height="6" fill="#0B0D11"/><rect x="104" y="12" width="56" height="3" fill="#2E3440"/>`
  };
  window.PRODART = ART;
  if (sr){
  const P = [['fiber','lab.html'],['mpo','inventory.html'],['copper','inventory.html'],['keystone','inventory.html'],['panel','inventory.html'],['odf','inventory.html'],['splitter','inventory.html'],['rack','inventory.html']];
  let sw = null;
  onLang(() => {
    sr.innerHTML = P.map(([il, href], i) => { const k = 'sr.' + (i + 1);
      return `<article class="swiper-slide sr-c"><div class="sr-ill"><svg viewBox="0 0 300 160" xmlns="${R.NS}">${ART[il]()}</svg></div><span class="sr-n ltr">${String(i + 1).padStart(2, '0')}</span>
        <h3>${esc(t(k + '.t'))}</h3><p>${esc(t(k + '.d'))}</p><div class="sr-ch">${['a','b','c'].map(x => `<span>${esc(t(k + '.' + x))}</span>`).join('')}</div>
        <div class="sr-a"><button type="button" class="btn btn-p btn-sm" data-add="${esc(t(k + '.t'))}">${esc(t('sr.add'))}</button><a class="sr-l" href="${href}">${esc(t(href === 'lab.html' ? 'sr.lab' : 'sr.inv'))}</a></div></article>`; }).join('');
    $$('[data-add]', sr).forEach(b => b.addEventListener('click', () => T.addB(b.dataset.add)));
    $('#srSw').setAttribute('dir', document.documentElement.dir);
    if (sw){ sw.destroy(true, true); sw = null; }
    if (window.Swiper) sw = new Swiper('#srSw', {slidesPerView:'auto', spaceBetween:16, grabCursor:true, freeMode:{enabled:true, sticky:false}, speed:600,
      autoplay: RM ? false : {delay:2600, disableOnInteraction:true, pauseOnMouseEnter:true}, navigation:{prevEl:'#srPrev', nextEl:'#srNext'}, keyboard:{enabled:true, onlyInViewport:true}});
  });
}
}
})();
