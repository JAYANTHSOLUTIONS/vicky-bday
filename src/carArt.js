// Drawn pieces for the car theme (all SVG, no images needed).
import { esc } from "./art.js";

export const CAR_DEFS = `
<linearGradient id="carBody" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#5c0008"/><stop offset=".18" stop-color="#c0101e"/><stop offset=".42" stop-color="#ff3b47"/><stop offset=".5" stop-color="#ff6a72"/><stop offset=".58" stop-color="#ff3b47"/><stop offset=".82" stop-color="#c0101e"/><stop offset="1" stop-color="#5c0008"/></linearGradient>
<linearGradient id="carRoof" x1="0" x2="1"><stop offset="0" stop-color="#7a0610"/><stop offset=".5" stop-color="#d81e2c"/><stop offset="1" stop-color="#7a0610"/></linearGradient>
<linearGradient id="carGlass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4656"/><stop offset=".45" stop-color="#0c1016"/><stop offset="1" stop-color="#1b2430"/></linearGradient>
<linearGradient id="carBodyB" x1="0" x2="1"><stop offset="0" stop-color="#08204a"/><stop offset=".2" stop-color="#1446a8"/><stop offset=".5" stop-color="#3f7cff"/><stop offset=".8" stop-color="#1446a8"/><stop offset="1" stop-color="#08204a"/></linearGradient>
<linearGradient id="carRoofB" x1="0" x2="1"><stop offset="0" stop-color="#0b2a66"/><stop offset=".5" stop-color="#2a63d8"/><stop offset="1" stop-color="#0b2a66"/></linearGradient>
<radialGradient id="carShadow"><stop offset=".55" stop-color="#000" stop-opacity=".7"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="lamp"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#fff2c4"/><stop offset="1" stop-color="#ffcf6e" stop-opacity="0"/></radialGradient>
<radialGradient id="tail"><stop offset="0" stop-color="#ffd0d3"/><stop offset=".4" stop-color="#ff2233"/><stop offset="1" stop-color="#ff0018" stop-opacity="0"/></radialGradient>
<linearGradient id="gaugeArc" x1="0" x2="1"><stop offset="0" stop-color="#ffb020"/><stop offset=".7" stop-color="#ff6a2a"/><stop offset="1" stop-color="#ff2233"/></linearGradient>
<linearGradient id="chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".45" stop-color="#9aa3ad"/><stop offset=".55" stop-color="#5b636d"/><stop offset="1" stop-color="#d9dee3"/></linearGradient>`;

// top-down sports car, nose pointing up (viewBox 120 × 240)
export const carSVG = `<svg viewBox="0 0 120 240" aria-hidden="true">
  <defs><clipPath id="carClip"><path d="M60 6C92 6 108 18 110 50L112 120C113 170 110 205 104 222C98 236 80 238 60 238C40 238 22 236 16 222C10 205 7 170 8 120L10 50C12 18 28 6 60 6Z"/></clipPath></defs>
  <ellipse cx="60" cy="126" rx="66" ry="128" fill="url(#carShadow)"/>
  <rect x="3" y="42" width="14" height="38" rx="5" fill="#0b0b0d"/><rect x="103" y="42" width="14" height="38" rx="5" fill="#0b0b0d"/>
  <rect x="3" y="164" width="14" height="42" rx="5" fill="#0b0b0d"/><rect x="103" y="164" width="14" height="42" rx="5" fill="#0b0b0d"/>
  <path d="M60 6C92 6 108 18 110 50L112 120C113 170 110 205 104 222C98 236 80 238 60 238C40 238 22 236 16 222C10 205 7 170 8 120L10 50C12 18 28 6 60 6Z" fill="url(#carBody)"/>
  <g clip-path="url(#carClip)">
    <rect x="49" y="0" width="7" height="240" fill="#fff" opacity=".92"/><rect x="64" y="0" width="7" height="240" fill="#fff" opacity=".92"/>
    <path d="M22 30Q60 18 98 30" stroke="#000" stroke-opacity=".25" fill="none"/>
    <path d="M30 40Q34 70 30 96M90 40Q86 70 90 96" stroke="#000" stroke-opacity=".22" fill="none"/>
    <path d="M14 40C18 90 18 150 14 210" stroke="#fff" stroke-opacity=".25" stroke-width="3" fill="none"/>
  </g>
  <path d="M24 104C30 82 90 82 96 104L92 114C80 107 40 107 28 114Z" fill="url(#carGlass)"/>
  <path d="M32 98C40 90 60 88 70 89" stroke="#fff" stroke-opacity=".35" stroke-width="2" fill="none" stroke-linecap="round"/>
  <rect x="27" y="113" width="66" height="50" rx="14" fill="url(#carRoof)"/>
  <rect x="49" y="113" width="7" height="50" fill="#fff" opacity=".85"/><rect x="64" y="113" width="7" height="50" fill="#fff" opacity=".85"/>
  <path d="M30 164C42 170 78 170 90 164L94 182C80 188 40 188 26 182Z" fill="url(#carGlass)"/>
  <ellipse cx="7" cy="100" rx="6" ry="4" fill="#8a0a14"/><ellipse cx="113" cy="100" rx="6" ry="4" fill="#8a0a14"/>
  <path d="M18 22L36 14L38 22L22 30Z" fill="#fff8e1"/><path d="M102 22L84 14L82 22L98 30Z" fill="#fff8e1"/>
  <circle cx="28" cy="21" r="10" fill="url(#lamp)" class="lamp"/><circle cx="92" cy="21" r="10" fill="url(#lamp)" class="lamp"/>
  <rect x="20" y="226" width="22" height="5" rx="2" fill="#ff2a3a"/><rect x="78" y="226" width="22" height="5" rx="2" fill="#ff2a3a"/>
  <circle cx="31" cy="229" r="12" fill="url(#tail)"/><circle cx="89" cy="229" r="12" fill="url(#tail)"/>
</svg>`;

// rev gauge in amber LED colours. The needle group is rotated from JS (see Love.jsx).
const GA = (deg, r) => { const a = (deg * Math.PI) / 180; return [150 + r * Math.sin(a), 160 - r * Math.cos(a)]; };
export function gaugeSVG() {
  let ticks = "";
  for (let k = 0; k <= 40; k++) {
    const deg = -120 + (k / 40) * 240, major = k % 5 === 0, [x1, y1] = GA(deg, 122), [x2, y2] = GA(deg, major ? 103 : 113);
    const red = k >= 35;
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${red ? "#ff2a3a" : "#ffb020"}" stroke-width="${major ? 3.2 : 1.4}" stroke-linecap="round" opacity="${major ? 1 : 0.7}"/>`;
    if (major) { const [tx, ty] = GA(deg, 87); ticks += `<text x="${tx.toFixed(1)}" y="${(ty + 6).toFixed(1)}" text-anchor="middle" font-family="Doto,Rajdhani,monospace" font-weight="900" font-size="17" fill="${red ? "#ff3b3b" : "#ffc23d"}">${k / 5}</text>`; }
  }
  const [sx, sy] = GA(-120, 132), [ex, ey] = GA(120, 132);
  return `<svg viewBox="0 0 300 250" aria-hidden="true">
    <defs><pattern id="ledDots" width="5" height="5" patternUnits="userSpaceOnUse"><circle cx="2.5" cy="2.5" r=".9" fill="#1e1d1b"/></pattern>
      <radialGradient id="gFace"><stop offset="0" stop-color="#1a1714"/><stop offset="1" stop-color="#070707"/></radialGradient></defs>
    <circle cx="150" cy="160" r="146" fill="url(#gFace)" stroke="url(#chrome)" stroke-width="6"/>
    <circle cx="150" cy="160" r="140" fill="url(#ledDots)"/>
    <circle cx="150" cy="160" r="139" fill="none" stroke="#e10a1c" stroke-opacity=".55" stroke-width="2"/>
    <path d="M${GA(90, 122).map((v) => v.toFixed(1)).join(" ")}A122 122 0 0 1 ${GA(120, 122).map((v) => v.toFixed(1)).join(" ")}" stroke="#ff2a3a" stroke-opacity=".4" stroke-width="12" fill="none"/>
    <path d="M${sx.toFixed(1)} ${sy.toFixed(1)}A132 132 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#241c12" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path class="g-arc" pathLength="1" d="M${sx.toFixed(1)} ${sy.toFixed(1)}A132 132 0 1 1 ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="url(#gaugeArc)" stroke-width="7" fill="none" stroke-linecap="round"/>
    ${ticks}
    <text x="150" y="118" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#a8742a">RPM × 1000</text>
    <rect x="118" y="186" width="64" height="40" rx="6" fill="#0b0a09" stroke="#3a3128"/>
    <text class="g-read" x="150" y="218" text-anchor="middle" font-family="Doto,Rajdhani,monospace" font-weight="900" font-size="32" fill="#ffb020">N</text>
    <text x="150" y="240" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="10" letter-spacing="3" fill="#a8742a">GEAR</text>
    <g class="g-needle" transform="rotate(-110 150 160)"><path d="M146.5 168L150 42L153.5 168Z" fill="#ff4a1f"/><path d="M150 44L150 160" stroke="#ffd2b8" stroke-width="1" opacity=".7"/></g>
    <circle cx="150" cy="160" r="16" fill="url(#chrome)"/><circle cx="150" cy="160" r="7" fill="#111"/>
  </svg>`;
}

// H-pattern gate positions for up to 6 gears (1,3,5 on top; 2,4,6 below), neutral row at y = 100
export const GEARS = [null, [70, 38], [70, 162], [150, 38], [150, 162], [230, 38], [230, 162]];
export function gearboxSVG(n) {
  const cols = Math.ceil(n / 2), lastX = GEARS[Math.min(n, 6) % 2 ? Math.min(n, 6) : Math.min(n, 6) - 1][0];
  let gate = `<path d="M70 100H${lastX}" />`;
  for (let k = 1; k <= Math.min(n, 6); k++) gate += `<path d="M${GEARS[k][0]} 100V${GEARS[k][1]}"/>`;
  const labels = Array.from({ length: Math.min(n, 6) }, (_, i) => i + 1).map((k) => {
    const [x, y] = GEARS[k], ly = y < 100 ? y - 30 : y + 38;
    return `<g class="gl" data-g="${k}"><circle cx="${x}" cy="${ly - 6}" r="15" class="gl-dot"/><text x="${x}" y="${ly}" text-anchor="middle">${k}</text></g>`;
  }).join("");
  return `<svg viewBox="0 -22 300 240" aria-hidden="true">
    <defs>
      <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3b3f46"/><stop offset=".5" stop-color="#23262b"/><stop offset="1" stop-color="#383c43"/></linearGradient>
      <radialGradient id="knob" cx=".38" cy=".32"><stop offset="0" stop-color="#5a5f68"/><stop offset=".45" stop-color="#1b1c20"/><stop offset="1" stop-color="#050506"/></radialGradient>
      <radialGradient id="boot"><stop offset=".55" stop-color="#151517"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>
    <rect x="8" y="-18" width="284" height="236" rx="18" fill="url(#plate)" stroke="url(#chrome)" stroke-width="3"/>
    ${[[24, -2], [276, -2], [24, 202], [276, 202]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="url(#chrome)"/>`).join("")}
    <g stroke="#060607" stroke-width="18" stroke-linecap="round" fill="none">${gate}</g>
    <g stroke="#ffb020" stroke-opacity=".18" stroke-width="2" stroke-linecap="round" fill="none">${gate}</g>
    ${labels}
    <g class="knob" transform="translate(150 100)">
      <circle r="34" fill="url(#boot)"/>
      <circle r="21" fill="url(#knob)" stroke="url(#chrome)" stroke-width="3"/>
      <g stroke="#e10a1c" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M-8 -8V8M0 -8V8M8 -8V8M-8 0H8"/></g>
      <circle r="21" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="1"/>
    </g>
  </svg>`;
}

// cassette tape with two reels that spin while music plays
export function cassetteSVG(title) {
  const reel = (cx) => `<g class="reel" style="transform-origin:${cx}px 104px"><circle cx="${cx}" cy="104" r="22" fill="#e9e3d6"/><circle cx="${cx}" cy="104" r="8" fill="#22242a"/>${[0, 60, 120, 180, 240, 300].map((a) => `<rect x="${cx - 2}" y="84" width="4" height="9" fill="#22242a" transform="rotate(${a} ${cx} 104)"/>`).join("")}</g>`;
  return `<svg viewBox="0 0 300 200" aria-hidden="true">
    <ellipse cx="150" cy="190" rx="130" ry="10" fill="#000" opacity=".45"/>
    <rect x="10" y="10" width="280" height="172" rx="14" fill="#22242a" stroke="#3a3e47" stroke-width="2"/>
    ${[[24, 24], [276, 24], [24, 168], [276, 168], [150, 168]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="url(#chrome)"/>`).join("")}
    <rect x="30" y="24" width="240" height="122" rx="8" fill="#f4efe4"/>
    <rect x="30" y="24" width="240" height="26" rx="8" fill="#e10a1c"/><rect x="30" y="44" width="240" height="6" fill="#e10a1c"/>
    <text x="44" y="42" font-family="Rajdhani,sans-serif" font-weight="700" font-size="14" fill="#fff" letter-spacing="1">${esc((title || "BIRTHDAY MIX").toUpperCase()).slice(0, 26)}</text>
    <text x="256" y="42" text-anchor="end" font-family="Rajdhani,sans-serif" font-weight="700" font-size="14" fill="#fff">A</text>
    <rect x="70" y="78" width="160" height="52" rx="26" fill="#1a1c21"/>
    <path d="M100 126Q150 136 200 126" stroke="#4a2c1c" stroke-width="3" fill="none"/>
    ${reel(100)}${reel(200)}
    <path d="M60 182L80 152H220L240 182Z" fill="#2c2f36"/>
    ${[110, 130, 150, 170, 190].map((x) => `<circle cx="${x}" cy="168" r="3" fill="#15161a"/>`).join("")}
  </svg>`;
}

export const CAR_ICONS = {
  letter: () => `<svg viewBox="0 0 64 56"><rect x="4" y="10" width="56" height="36" rx="3" fill="#f2f2f2"/><path d="M4 10L32 30L60 10" fill="#d9dce1" stroke="#9aa0aa" stroke-opacity=".4"/><circle cx="32" cy="30" r="7" fill="#e10a1c"/><path d="M29 30h6M32 27v6" stroke="#fff" stroke-width="1.5"/></svg>`,
  love: () => `<svg viewBox="0 0 64 56"><circle cx="32" cy="32" r="24" fill="#111317" stroke="url(#chrome)" stroke-width="2"/><path d="M14 40A20 20 0 1 1 50 40" stroke="#2a2e36" stroke-width="4" fill="none"/><path d="M14 40A20 20 0 0 1 44 16" stroke="url(#gaugeArc)" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M32 32L45 19" stroke="#ff2a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="32" cy="32" r="3.5" fill="url(#chrome)"/></svg>`,
  story: () => `<svg viewBox="0 0 64 56"><path d="M18 54C20 36 44 34 40 18C38 10 30 6 32 2" stroke="#2b2e35" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M18 54C20 36 44 34 40 18C38 10 30 6 32 2" stroke="#ffd34d" stroke-width="1.6" stroke-dasharray="4 4" fill="none"/></svg>`,
  photos: () => `<svg viewBox="0 0 64 56"><g transform="rotate(-12 32 28)"><rect x="10" y="8" width="30" height="36" fill="#fffdf9"/><rect x="13" y="11" width="24" height="22" fill="#3b4a5c"/></g><g transform="rotate(8 32 28)"><rect x="24" y="10" width="30" height="36" fill="#fffdf9"/><rect x="27" y="13" width="24" height="22" fill="#e1501f"/><circle cx="44" cy="20" r="4" fill="#ffd34d"/></g></svg>`,
  date: (c) => `<svg viewBox="0 0 64 56"><rect x="12" y="10" width="40" height="38" rx="4" fill="#15171c" stroke="#3a3e47"/><text x="32" y="38" text-anchor="middle" font-family="Rajdhani,sans-serif" font-weight="700" font-size="20" fill="#ff3b47">${c.date?.iso ? new Date(c.date.iso + "T00:00").getDate() : "★"}</text><path d="M12 18H52" stroke="#e10a1c" stroke-width="6"/></svg>`,
  places: () => `<svg viewBox="0 0 64 56"><rect x="6" y="8" width="52" height="40" rx="6" fill="#15171c" stroke="#3a3e47"/><path d="M10 40Q22 22 34 32T54 16" stroke="#3d7cff" stroke-width="2.4" fill="none"/><path d="M54 6C48 6 45 10 45 14C45 19 54 26 54 26S63 19 63 14C63 10 60 6 54 6Z" fill="#ff2a3a" transform="translate(-6 0) scale(.9)"/><circle cx="43" cy="12" r="2.5" fill="#fff"/></svg>`,
  dreams: () => `<svg viewBox="0 0 64 56"><rect x="22" y="34" width="3" height="20" fill="#8b929c"/><rect x="39" y="34" width="3" height="20" fill="#8b929c"/><rect x="6" y="6" width="52" height="30" rx="4" fill="#0a6a3c" stroke="#fff" stroke-width="2"/><path d="M16 26H40L36 22M40 26L36 30" stroke="#fff" stroke-width="2" fill="none"/><rect x="42" y="12" width="10" height="6" fill="#ffd34d"/></svg>`,
  song: () => `<svg viewBox="0 0 64 56"><rect x="4" y="10" width="56" height="36" rx="5" fill="#22242a"/><rect x="9" y="14" width="46" height="20" rx="3" fill="#f4efe4"/><rect x="9" y="14" width="46" height="6" fill="#e10a1c"/><g class="spin" style="transform-origin:22px 28px"><circle cx="22" cy="28" r="5" fill="#22242a"/><circle cx="22" cy="28" r="2" fill="#f4efe4"/></g><g class="spin" style="transform-origin:42px 28px"><circle cx="42" cy="28" r="5" fill="#22242a"/><circle cx="42" cy="28" r="2" fill="#f4efe4"/></g></svg>`
};

// the same car as a <g> for use inside another SVG, nose pointing up, centred on 0,0
// livery: "red" (default) or "blue" (rival)
export function carGroup(livery = "red") {
  let inner = carSVG.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  if (livery === "blue") inner = inner.replace(/url\(#carBody\)/g, "url(#carBodyB)").replace(/url\(#carRoof\)/g, "url(#carRoofB)").replace(/carClip/g, "carClipB");
  return `<g transform="translate(-60 -120)">${inner}</g>`;
}
