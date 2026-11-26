/* ---------- animated product illustrations ---------- */
const ILL = (() => {
  const S = (inner) => `<svg viewBox="0 0 120 72" aria-hidden="true" focusable="false">${inner}</svg>`;
  const ears = `<rect class="ib" x="2" y="23" width="9" height="26" rx="2"/><rect class="ib" x="109" y="23" width="9" height="26" rx="2"/><circle class="ih" cx="6.5" cy="29" r="1.6"/><circle class="ih" cx="6.5" cy="43" r="1.6"/><circle class="ih" cx="113.5" cy="29" r="1.6"/><circle class="ih" cx="113.5" cy="43" r="1.6"/>`;
  const lc = (x, y) => `<rect class="id" x="${x}" y="${y}" width="9" height="11" rx="1.5"/><rect class="iw" x="${x+2}" y="${y+3}" width="2" height="5"/><rect class="iw" x="${x+5}" y="${y+3}" width="2" height="5"/>`;
  const rj = (x, y) => `<rect class="id" x="${x}" y="${y}" width="10" height="10" rx="1"/><rect class="iw" x="${x+3}" y="${y+7}" width="4" height="3"/>`;
  return {
    fpanel: S(`${ears}<rect class="ib" x="10" y="22" width="100" height="28" rx="3"/>
      ${[0,1,2,3,4,5,6,7].map(i => lc(16+i*11.5, 28)).join('')}
      ${[0,1,2,3,4,5,6,7].map(i => `<circle class="il blink" style="animation-delay:${i*.18}s" cx="${20.5+i*11.5}" cy="44" r="1.6"/>`).join('')}
      <path class="ic" d="M20 39 C20 58 34 66 52 70"/><path class="ic" d="M43 39 C43 56 58 64 72 70"/><path class="ic" d="M66 39 C66 54 80 62 94 70"/>
      <path class="flow" d="M20 39 C20 58 34 66 52 70"/><path class="flow d2" d="M43 39 C43 56 58 64 72 70"/><path class="flow d3" d="M66 39 C66 54 80 62 94 70"/>`),
    cupanel: S(`${ears}<rect class="ib" x="10" y="22" width="100" height="28" rx="3"/>
      ${[0,1,2,3,4,5,6,7].map(i => rj(15+i*11.6, 27)).join('')}
      ${[0,1,2,3,4,5,6,7].map(i => `<circle class="${i%3?'ig':'iy'} blink" style="animation-delay:${i*.23}s" cx="${20+i*11.6}" cy="43" r="1.5"/>`).join('')}
      <path class="icu" d="M20 37 C20 58 40 64 58 70"/><path class="icu c2" d="M55 37 C55 56 70 64 86 70"/>
      <path class="flow" d="M20 37 C20 58 40 64 58 70"/><path class="flow d2" d="M55 37 C55 56 70 64 86 70"/>`),
    cassette: S(`<rect class="ib" x="10" y="8" width="100" height="56" rx="8"/><rect class="ih2" x="16" y="14" width="88" height="44" rx="6"/>
      <ellipse class="ic" cx="60" cy="36" rx="38" ry="15"/><ellipse class="ic" cx="60" cy="36" rx="30" ry="10"/>
      <ellipse class="flow" cx="60" cy="36" rx="38" ry="15"/><ellipse class="flow d2" cx="60" cy="36" rx="30" ry="10"/>
      <rect class="isl" x="48" y="17" width="24" height="5" rx="2.5"/><rect class="isl" x="48" y="50" width="24" height="5" rx="2.5"/>
      <circle class="spark" cx="60" cy="19.5" r="3"/><circle class="spark d2" cx="60" cy="52.5" r="3"/>`),
    cable: S(`<g class="spin6" style="transform-origin:42px 36px"><circle class="ijk" cx="42" cy="36" r="27"/><circle class="ifoil" cx="42" cy="36" r="22"/>
      <circle cx="33" cy="27" r="5" fill="#2F6FED"/><circle cx="39" cy="24" r="5" fill="#fff" stroke="#2F6FED" stroke-width="2"/>
      <circle cx="51" cy="27" r="5" fill="#F28C28"/><circle cx="54" cy="33" r="5" fill="#fff" stroke="#F28C28" stroke-width="2"/>
      <circle cx="51" cy="45" r="5" fill="#22A35A"/><circle cx="45" cy="49" r="5" fill="#fff" stroke="#22A35A" stroke-width="2"/>
      <circle cx="33" cy="45" r="5" fill="#8B5A2B"/><circle cx="30" cy="39" r="5" fill="#fff" stroke="#8B5A2B" stroke-width="2"/>
      <path d="M42 30v12M36 36h12" stroke="#93A4C3" stroke-width="1.5"/></g>
      <path class="ijk2" d="M70 30h46v12H70z"/><path class="pulse-line" d="M72 36h42"/>`),
    fcable: S(`<rect class="ijk" x="4" y="27" width="70" height="18" rx="9"/>
      <path class="ic" d="M74 31 C88 31 96 18 116 14"/><path class="ic" d="M74 34 C90 34 98 28 116 26" style="stroke:#F28C28"/><path class="ic" d="M74 38 C90 38 98 44 116 46" style="stroke:#22A35A"/><path class="ic" d="M74 41 C88 41 96 54 116 58" style="stroke:#2F6FED"/>
      <path class="flow" d="M4 36h70 C90 36 98 28 116 26"/><path class="flow d2" d="M4 36h70 C88 41 96 54 116 58"/><path class="flow d3" d="M4 36h70 C88 31 96 18 116 14"/>
      <circle class="il glow" cx="116" cy="14" r="2.2"/><circle class="il glow d2" cx="116" cy="58" r="2.2"/>`),
    fiber: S(`<path class="iclad" d="M4 50 C34 10 70 70 116 22"/><path class="icore" d="M4 50 C34 10 70 70 116 22"/>
      <path class="flow fast" d="M4 50 C34 10 70 70 116 22"/><path class="flow fast d2" d="M4 50 C34 10 70 70 116 22"/>
      <circle class="il glow" cx="116" cy="22" r="4"/>`),
    jack: S(`<rect class="ib" x="64" y="16" width="44" height="40" rx="4"/><rect class="id" x="70" y="26" width="22" height="20" rx="2"/>
      <g class="ins"><rect class="iplug" x="40" y="28" width="26" height="16" rx="2"/><rect class="iw" x="44" y="31" width="14" height="3"/><path class="iplugt" d="M44 44v4h12v-4"/><path class="icu" d="M40 36 C24 36 18 50 4 52"/></g>
      <circle class="ig blink" cx="101" cy="22" r="2"/><path class="iw" d="M73 30h2v6h-2zM77 30h2v6h-2zM81 30h2v6h-2zM85 30h2v6h-2z"/>`),
    plug: S(`<g class="bob"><rect class="iplug" x="54" y="22" width="40" height="26" rx="3"/><path class="iplugt" d="M62 22v-6h24v6"/>
      ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${58+i*4.2}" y="40" width="2.4" height="6" fill="#D4A62A"/>`).join('')}
      <path class="icu" d="M54 35 C36 35 26 50 6 52"/><path class="flow" d="M6 52 C26 50 36 35 54 35"/></g>`),
    adapter: S(`<rect class="ib" x="48" y="22" width="24" height="28" rx="3"/><rect class="id" x="52" y="27" width="16" height="7" rx="1"/><rect class="id" x="52" y="38" width="16" height="7" rx="1"/>
      <g class="ins"><rect class="iconn" x="26" y="27" width="22" height="18" rx="2"/><path class="ic" d="M26 36 H4"/></g>
      <g class="insr"><rect class="iconn2" x="72" y="27" width="22" height="18" rx="2"/><path class="ic" d="M94 36 H116"/></g>
      <path class="flow fast" d="M4 36 H116"/>`),
    connector: S(`<path class="ic" d="M6 58 C30 58 34 36 64 36"/><path class="flow" d="M6 58 C30 58 34 36 64 36"/>
      <rect class="iboot" x="62" y="31" width="14" height="10" rx="2"/><rect class="iconn" x="76" y="27" width="26" height="18" rx="2"/>
      <rect class="iw" x="102" y="33" width="10" height="6" rx="1"/><circle class="il glow" cx="113" cy="36" r="3"/>`),
    cord: S(`<path class="ic" d="M24 40 C40 72 80 72 96 40"/><path class="flow" d="M24 40 C40 72 80 72 96 40"/><path class="flow d2" d="M96 40 C80 72 40 72 24 40"/>
      <g class="bob"><rect class="iboot" x="18" y="28" width="12" height="12" rx="2"/><rect class="iconn" x="16" y="10" width="16" height="18" rx="2"/><rect class="iw" x="20" y="4" width="8" height="6"/></g>
      <g class="bob d2"><rect class="iboot" x="90" y="28" width="12" height="12" rx="2"/><rect class="iconn2" x="88" y="10" width="16" height="18" rx="2"/><rect class="iw" x="92" y="4" width="8" height="6"/></g>`),
    box: S(`<rect class="ib" x="30" y="6" width="60" height="58" rx="5"/><rect class="ih2" x="35" y="11" width="50" height="48" rx="3"/>
      <rect class="isl" x="44" y="16" width="32" height="10" rx="2"/><path class="ic" d="M60 26 V34"/>
      ${[0,1,2,3,4,5].map(i => `<path class="ic" d="M60 34 L${40+i*8} 48"/><rect class="id" x="${37+i*8}" y="48" width="6" height="7" rx="1"/><circle class="il blink" style="animation-delay:${i*.2}s" cx="${40+i*8}" cy="58.5" r="1.3"/>`).join('')}
      <path class="flow" d="M60 64 V70"/><path class="flow" d="M60 26 V34"/>
      <rect class="idoor" x="30" y="6" width="60" height="58" rx="5"/>`),
    closure: S(`<g class="bob"><path class="ib" d="M38 58 V22 a22 22 0 0 1 44 0 V58z"/>
      ${[0,1,2,3].map(i => `<rect class="isl" x="44" y="${20+i*8}" width="32" height="5" rx="2"/>`).join('')}
      <path class="flow" d="M46 22 h28"/><path class="flow d2" d="M46 30 h28"/><path class="flow d3" d="M46 38 h28"/>
      <rect class="iclamp" x="34" y="56" width="52" height="7" rx="2"/></g>
      <path class="ijk2" d="M48 63 v8M60 63 v8M72 63 v8"/>`),
    rack: S(`<rect class="ib" x="34" y="2" width="52" height="68" rx="3"/>
      ${[0,1,2,3,4,5].map(i => `<rect class="ih2" x="39" y="${8+i*10}" width="42" height="7" rx="1"/><circle class="${i%2?'ig':'il'} blink" style="animation-delay:${i*.3}s" cx="76" cy="${11.5+i*10}" r="1.4"/><circle class="ig blink" style="animation-delay:${i*.3+.5}s" cx="71" cy="${11.5+i*10}" r="1.4"/>`).join('')}
      <rect class="idoor door" x="34" y="2" width="52" height="68" rx="3"/>`),
    fan: S(`<rect class="ib" x="32" y="8" width="56" height="56" rx="6"/><circle class="ih2" cx="60" cy="36" r="23"/>
      <g class="spin2" style="transform-origin:60px 36px">${[0,72,144,216,288].map(a => `<path class="iblade" transform="rotate(${a} 60 36)" d="M60 36 C62 22 72 18 76 22 C72 28 66 32 60 36z"/>`).join('')}<circle class="id" cx="60" cy="36" r="5"/></g>
      <path class="air" d="M92 24 h22"/><path class="air d2" d="M92 36 h24"/><path class="air d3" d="M92 48 h22"/>`),
    outlet: S(`<rect class="ib" x="34" y="14" width="44" height="44" rx="6"/><rect class="id" x="41" y="26" width="13" height="13" rx="1.5"/><rect class="id" x="58" y="26" width="13" height="13" rx="1.5"/>
      <rect class="iw" x="45" y="35" width="5" height="4"/><rect class="iw" x="62" y="35" width="5" height="4"/><circle class="ig blink" cx="56" cy="49" r="1.6"/>
      <path class="wave" d="M86 26 a14 14 0 0 1 0 20"/><path class="wave d2" d="M93 20 a22 22 0 0 1 0 32"/><path class="wave d3" d="M100 14 a30 30 0 0 1 0 44"/>`),
    splitter: S(`<path class="ic" d="M4 36 H42"/><path class="flow" d="M4 36 H42"/><rect class="ib" x="42" y="24" width="24" height="24" rx="4"/><path class="iw" d="M48 36 h12"/>
      ${[0,1,2,3,4,5,6,7].map(i => `<path class="ic" d="M66 36 C84 36 84 ${8+i*8} 104 ${8+i*8}"/><path class="flow d${(i%3)+1}" d="M66 36 C84 36 84 ${8+i*8} 104 ${8+i*8}"/><circle class="il blink" style="animation-delay:${i*.15}s" cx="108" cy="${8+i*8}" r="2"/>`).join('')}`)
  };
})();
function illType(name){
  const s = name.toLowerCase();
  if (/fan|ventilation|cooling|climate/.test(s)) return 'fan';
  if (/cabinet|unirack|fibereasyrack|enclosure/.test(s)) return 'rack';
  if (/closure/.test(s)) return 'closure';
  if (/splitter/.test(s)) return 'splitter';
  if (/cassette|termination kit/.test(s)) return 'cassette';
  if (/patch cord|cords|powersafe/.test(s)) return 'cord';
  if (/panel|odf|netscale|eliso|shelf|frame|cabling manager|holding plate|blanking/.test(s)) return /cat|rj45|utp|stp|keystone|cmx|cm6|cm5/.test(s) ? 'cupanel' : 'fpanel';
  if (/wall box|wall mount box|distribution box|tap box|polaris|venus|conexio|multimedia box|u-box|floor distributor/.test(s)) return 'box';
  if (/outlet|faceplate|mptl|din rail|single pair|ceiling|industrial ap/.test(s)) return 'outlet';
  if (/adapter|coupler/.test(s)) return 'adapter';
  if (/rj45 plug/.test(s)) return 'plug';
  if (/keystone|module|rj45/.test(s)) return 'jack';
  if (/pigtail|connector|fm45/.test(s)) return 'connector';
  if (/optical fiber|fiber family|2d optical|eka/.test(s)) return 'fiber';
  if (/cable/.test(s) && /cat|utp|stp|awg|installation cables|raceway/.test(s)) return 'cable';
  if (/raceway/.test(s)) return 'cable';
  if (/cable|microduct|drop|loose|aerial|adss|fith|breakout|preterm|micromodule/.test(s)) return 'fcable';
  return 'fpanel';
}
function illDominant(items){ const c = {}; items.forEach(i => { const k = illType(i); c[k] = (c[k]||0) + 1; }); return Object.entries(c).sort((a,b) => b[1]-a[1])[0][0]; }


window.ILL=ILL;window.illType=illType;window.illDominant=illDominant;
