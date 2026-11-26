/* Realistic passive-hardware drawing kit (shared gradients + parts) */
(() => {
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const lg = (id, stops, v = true) => `<linearGradient id="${id}" x1="0" y1="0" x2="${v ? 0 : 1}" y2="${v ? 1 : 0}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
const DEFS = [
  lg('rgSteel', [[0,'#5A6475'],[.08,'#3A4252'],[.5,'#2A313E'],[.92,'#1E242F'],[1,'#141920']]),
  lg('rgSteelH', [[0,'#2B323F'],[.5,'#3A4251'],[1,'#252B37']], false),
  lg('rgEar', [[0,'#4A5364'],[1,'#252B36']]),
  lg('rgClear', [[0,'#FFFFFF',.75],[.35,'#E6EEF8',.42],[1,'#B9C8DC',.28]]),
  lg('rgGold', [[0,'#FFE9A3'],[.5,'#E2B64A'],[1,'#A87D22']]),
  lg('rgCeram', [[0,'#FFFFFF'],[.6,'#EEF1F6'],[1,'#C9CED8']]),
  lg('rgWhite', [[0,'#FFFFFF'],[1,'#D4DAE4']]),
  lg('rgBeige', [[0,'#F4ECD6'],[1,'#C8B98F']]),
  lg('rgBlack', [[0,'#3A404B'],[.5,'#1C2027'],[1,'#0B0D11']]),
  lg('rgHole', [[0,'#000'],[1,'#151A22']]),
  lg('rgAqua', [[0,'#8FF0EE'],[.5,'#2FBFC2'],[1,'#178A8E']]),
  lg('rgBlueC', [[0,'#8FB8FF'],[.5,'#3A73E0'],[1,'#1E4AA6']]),
  lg('rgGreenC', [[0,'#9BF0BC'],[.5,'#2FB46A'],[1,'#167A43']]),
  lg('rgYelJ', [[0,'#FFE58A'],[.5,'#F0C02E'],[1,'#B98C12']]),
  lg('rgCat', [[0,'#7FA9F5'],[.5,'#2F67D6'],[1,'#1A3F92']]),
  lg('rgGrey', [[0,'#C3CBD9'],[.5,'#8C97AB'],[1,'#5E687B']]),
  lg('rgRed', [[0,'#FF9A9A'],[.5,'#D93A3E'],[1,'#8E1C22']]),
  lg('rgGreenJ', [[0,'#9BEFB5'],[.5,'#36B56A'],[1,'#1C7442']]),
  lg('rgPurple', [[0,'#D7B4FF'],[.5,'#9A5FE0'],[1,'#5E31A0']]),
  `<radialGradient id="rgScrew"><stop offset="0" stop-color="#C9D1DE"/><stop offset=".7" stop-color="#7B8598"/><stop offset="1" stop-color="#3A4250"/></radialGradient>`,
  `<pattern id="rgMesh" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#151A22"/><circle cx="3" cy="3" r="1.5" fill="#05070A"/></pattern>`
].join('');
const host = document.createElementNS(NS, 'svg');
host.setAttribute('width', '0'); host.setAttribute('height', '0'); host.setAttribute('aria-hidden', 'true');
host.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
host.innerHTML = `<defs>${DEFS}</defs>`;
document.body.prepend(host);

/* jacket colours -> gradient + flat tones */
const J = {
  cat: {g:'url(#rgCat)', base:'#1A3F92', mid:'#2F67D6'}, grey: {g:'url(#rgGrey)', base:'#5E687B', mid:'#8C97AB'},
  red: {g:'url(#rgRed)', base:'#8E1C22', mid:'#D93A3E'}, green: {g:'url(#rgGreenJ)', base:'#1C7442', mid:'#36B56A'},
  yel: {g:'url(#rgYelJ)', base:'#B98C12', mid:'#F0C02E'}, aqua: {g:'url(#rgAqua)', base:'#178A8E', mid:'#2FBFC2'},
  purple: {g:'url(#rgPurple)', base:'#5E31A0', mid:'#9A5FE0'}
};

/* a cable drawn as a shaded cylinder along path d */
const cable = (d, j, w = 6, cls = '') => `<g class="cbl ${cls}"><path d="${d}" fill="none" stroke="#000" stroke-opacity=".28" stroke-width="${w + 3}" stroke-linecap="round" transform="translate(0 2.5)"/>
  <path d="${d}" fill="none" stroke="${j.base}" stroke-width="${w}" stroke-linecap="round"/>
  <path d="${d}" fill="none" stroke="${j.mid}" stroke-width="${w * .62}" stroke-linecap="round" transform="translate(0 ${-w * .1})"/>
  <path d="${d}" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="${Math.max(1, w * .18)}" stroke-linecap="round" transform="translate(0 ${-w * .26})"/></g>`;
/* duplex zip-cord: two thin legs */
const zip = (d, j, w = 3) => `<g class="cbl">${cable(d, j, w)}<g transform="translate(0 ${w + .6})">${cable(d, j, w)}</g></g>`;

/* ---- side views, tip pointing LEFT at x=0, cable exits at x=len ---- */
function rj45Side(j){ // len 78
  return `<g class="rj45">
    <path d="M28 -7.5 H46 Q56 -6.5 64 -4.2 H78 V4.2 H64 Q56 6.5 46 7.5 H28 Z" fill="${j.g}" stroke="${j.base}" stroke-width=".8"/>
    ${[50,54,58,62].map(x => `<path d="M${x} -6 V6" stroke="#000" stroke-opacity=".22" stroke-width="1"/>`).join('')}
    <path d="M28 -9 Q34 -9 36 -5" fill="none" stroke="${j.mid}" stroke-width="1.6"/>
    <path d="M0.8 -6.2 H29 V7.2 H3 Q0.8 7.2 0.8 5 Z" fill="url(#rgClear)" stroke="#B9C6D8" stroke-width=".9"/>
    ${['#F08A24','#2E9E4F','#2F67D6','#8A5A2B'].map((c, i) => `<path d="M12 ${-3.4 + i * 2.2} H28" stroke="${c}" stroke-width="1.1" opacity=".75"/>`).join('')}
    <rect x="1.6" y="-6.1" width="10" height="2.6" fill="url(#rgGold)"/>
    ${[3,4.5,6,7.5,9,10.5].map(x => `<path d="M${x} -6 V-3.6" stroke="#7A5A12" stroke-width=".35"/>`).join('')}
    <path d="M19 -6.2 L7 -10.6 L5.8 -9.4 L15 -6.2 Z" fill="url(#rgClear)" stroke="#B9C6D8" stroke-width=".7"/></g>`;
}
function lcSide(h, j){ // h = housing gradient; len 70; duplex shown by clip
  return `<g class="lc">
    <rect x="0" y="-1.5" width="9" height="3" rx="1.2" fill="url(#rgCeram)" stroke="#A9B0BC" stroke-width=".4"/>
    <rect x="7.5" y="-4.6" width="17" height="9.2" rx="1.6" fill="${h}" stroke="#0B2C3A" stroke-opacity=".5" stroke-width=".6"/>
    <path d="M10 -4.6 L22 -9.4 Q23.6 -9.6 23.8 -8.4 L14.5 -4.6 Z" fill="${h}" stroke="#0B2C3A" stroke-opacity=".4" stroke-width=".5"/>
    <rect x="24" y="-6.8" width="8" height="13.6" rx="1.4" fill="url(#rgBeige)" stroke="#9C8C64" stroke-width=".5"/>
    <path d="M32 -4.4 H50 Q60 -3.4 70 -2 V2 Q60 3.4 50 4.4 H32 Z" fill="${j.g}" stroke="${j.base}" stroke-width=".6"/>
    ${[38,42,46,50,54].map(x => `<path d="M${x} -3.6 V3.6" stroke="#000" stroke-opacity=".18" stroke-width=".8"/>`).join('')}</g>`;
}
function mpoSide(h, j){ // len 84
  return `<g class="mpo"><rect x="0" y="-3.2" width="6" height="6.4" fill="#2A2F38"/>
    <rect x="5" y="-6.5" width="30" height="13" rx="1.6" fill="${h}" stroke="#0B2C3A" stroke-opacity=".5" stroke-width=".6"/>
    <rect x="12" y="-8" width="8" height="2" rx=".6" fill="${h}"/>
    <rect x="8" y="-6.5" width="3" height="13" fill="#000" opacity=".12"/>
    <path d="M35 -5.6 H58 Q70 -4.6 84 -3.4 V3.4 Q70 4.6 58 5.6 H35 Z" fill="#20242B" stroke="#000" stroke-width=".6"/>
    ${[42,47,52,57,62].map(x => `<path d="M${x} -4.8 V4.8" stroke="#fff" stroke-opacity=".08" stroke-width="1"/>`).join('')}</g>`;
}
/* faceplate / panel edge seen from the side (plug enters at x=0 from the right) */
function plateSide(copper){
  return copper
    ? `<g class="plate"><rect x="-26" y="-11" width="20" height="22" rx="2" fill="url(#rgBlack)"/><rect x="-6" y="-30" width="6" height="60" rx="1.5" fill="url(#rgWhite)" stroke="#AEB6C4" stroke-width=".6"/><rect x="-7.5" y="-30" width="1.5" height="60" fill="#000" opacity=".15"/></g>`
    : `<g class="plate"><rect x="-6" y="-32" width="5" height="64" fill="url(#rgSteel)" stroke="#11151C" stroke-width=".6"/><rect x="-14" y="-6" width="20" height="12" rx="1.5" fill="url(#rgAqua)" opacity=".95"/><rect x="-30" y="-1.5" width="18" height="3" fill="#E6EAF0"/></g>`;
}

/* ---- front views (for panels) ---- */
const rjJack = (x, y, w) => { const h = w * .82; return `<g class="jack"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#rgBlack)" stroke="#05070A" stroke-width=".8"/>
  <path d="M${x - w * .36} ${y + h * .2} H${x + w * .36} V${y + h * .72} H${x + w * .16} V${y + h * .86} H${x - w * .16} V${y + h * .72} H${x - w * .36} Z" fill="url(#rgHole)"/>
  ${Array.from({length:8}, (_, i) => `<rect x="${x - w * .3 + i * w * .086}" y="${y + h * .22}" width="${w * .04}" height="${h * .16}" fill="url(#rgGold)"/>`).join('')}</g>`; };
const rjPlugFront = (x, y, w, j) => { const h = w * .82; return `<g class="plugf"><rect x="${x - w * .44}" y="${y + h * .1}" width="${w * .88}" height="${h * .8}" rx="1.4" fill="url(#rgClear)" stroke="#C3CEDD" stroke-width=".7"/>
  <rect x="${x - w * .3}" y="${y + h * .22}" width="${w * .6}" height="${h * .14}" fill="url(#rgGold)" opacity=".9"/>
  <rect x="${x - w * .5}" y="${y + h * .86}" width="${w}" height="${h * .55}" rx="${w * .18}" fill="${j.g}" stroke="${j.base}" stroke-width=".7"/>
  <rect x="${x - w * .5 + 2}" y="${y + h * .9}" width="${w * .18}" height="${h * .4}" rx="1" fill="#fff" opacity=".25"/></g>`; };
const lcAdapter = (x, y, w) => `<g class="lca"><rect x="${x - w / 2}" y="${y}" width="${w}" height="${w * .48}" rx="2" fill="url(#rgAqua)" stroke="#0E5D60" stroke-width=".8"/>
  ${[-1, 1].map(s => `<rect x="${x + s * w * .24 - w * .17}" y="${y + w * .08}" width="${w * .34}" height="${w * .32}" rx="1" fill="url(#rgHole)"/><circle cx="${x + s * w * .24}" cy="${y + w * .24}" r="${w * .055}" fill="url(#rgCeram)"/>`).join('')}</g>`;
const lcPlugFront = (x, y, w, j) => `<g class="lcf">${[-1, 1].map(s => `<rect x="${x + s * w * .24 - w * .19}" y="${y + w * .05}" width="${w * .38}" height="${w * .38}" rx="1.4" fill="url(#rgAqua)" stroke="#0E5D60" stroke-width=".6"/>`).join('')}
  <rect x="${x - w * .46}" y="${y + w * .4}" width="${w * .92}" height="${w * .2}" rx="1.4" fill="url(#rgBeige)" stroke="#9C8C64" stroke-width=".5"/>
  <rect x="${x - w * .2}" y="${y + w * .58}" width="${w * .4}" height="${w * .42}" rx="${w * .08}" fill="${j.g}" stroke="${j.base}" stroke-width=".6"/></g>`;
const screw = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#rgScrew)"/><path d="M${x - r * .6} ${y} H${x + r * .6} M${x} ${y - r * .6} V${y + r * .6}" stroke="#2A303B" stroke-width=".8"/>`;
const ear = (x, y, h) => `<g class="ear"><rect x="${x}" y="${y}" width="28" height="${h}" rx="2" fill="url(#rgEar)" stroke="#11151C" stroke-width=".8"/><rect x="${x + 9}" y="${y + h * .22}" width="10" height="${h * .18}" rx="${h * .09}" fill="#05070A"/><rect x="${x + 9}" y="${y + h * .6}" width="10" height="${h * .18}" rx="${h * .09}" fill="#05070A"/>${screw(x + 14, y + h * .31, 4.4)}</g>`;

window.REAL = {J, cable, zip, rj45Side, lcSide, mpoSide, plateSide, rjJack, rjPlugFront, lcAdapter, lcPlugFront, screw, ear, NS};
})();
