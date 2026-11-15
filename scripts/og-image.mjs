// Megosztási kép (public/og.png, 1200x630) generálása.
// Futtatás: node scripts/og-image.mjs
// A szöveget a public/fonts/*.woff2 fontokból vektoros útvonallá alakítja (fontkitten),
// így nincs szükség telepített fontra; a rasztert a sharp készíti.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';
import { create } from 'fontkitten';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (f) => create(readFileSync(path.join(root, 'public/fonts', f)));
const oswald = font('oswald-700-latin.woff2');
const plex600 = font('plexmono-600-latin.woff2');
const plex500 = font('plexmono-500-latin.woff2');

const C = { wall: '#211e1a', cream: '#efead8', oxblood: '#7a1f1f', cast: '#2e2a24', cast2: '#5a5246' };
const W = 1200;
const H = 630;

/** Szöveg → { d, width } SVG-útvonal a (0,0) alapvonalon, px-ben. */
function textPath(f, text, size, tracking = 0) {
  const k = size / f.unitsPerEm;
  let x = 0;
  let d = '';
  for (const ch of text) {
    const g = f.glyphForCodePoint(ch.codePointAt(0));
    d += `<path transform="translate(${x.toFixed(2)} 0) scale(${k} ${-k})" d="${g.path.toSVG()}"/>`;
    x += g.advanceWidth * k + tracking;
  }
  return { d, width: x - tracking };
}
const centered = (p, y, fill) =>
  `<g transform="translate(${((W - p.width) / 2).toFixed(2)} ${y})" fill="${fill}">${p.d}</g>`;

// Wordmark: Masina | mágus, a közepén vékony oxblood sáv
const WM = 172;
const a = textPath(oswald, 'Masina', WM, 1.5);
const b = textPath(oswald, 'mágus', WM, 1.5);
const slotW = WM * 0.085;
const slotH = WM * 0.78;
const gap = WM * 0.13;
const total = a.width + gap + slotW + gap + b.width;
const x0 = (W - total) / 2;
const wmBase = 310;
const wordmark = `
  <g transform="translate(${x0.toFixed(2)} ${wmBase})" fill="${C.cast}">${a.d}</g>
  <rect x="${(x0 + a.width + gap).toFixed(2)}" y="${wmBase - slotH + WM * 0.06}" width="${slotW}" height="${slotH}" rx="3" fill="${C.oxblood}"/>
  <g transform="translate(${(x0 + a.width + gap + slotW + gap).toFixed(2)} ${wmBase})" fill="${C.cast}">${b.d}</g>`;

const phone = textPath(plex600, '+36 20 246 8226', 66, 1);
const tag = textPath(plex500, 'Kétbodony · ECU-kalibráció · diagnosztika', 29, 0.5);

// csavarok a tábla sarkaiban
const screw = (cx, cy) =>
  `<circle cx="${cx}" cy="${cy}" r="11" fill="#d8d1b8" stroke="#b9b095" stroke-width="2"/>
   <line x1="${cx - 6}" y1="${cy + 4}" x2="${cx + 6}" y2="${cy - 4}" stroke="#8d856c" stroke-width="2.5" stroke-linecap="round"/>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${C.wall}"/>
  <rect x="58" y="58" width="1084" height="514" rx="26" fill="${C.cream}" stroke="${C.oxblood}" stroke-width="16"/>
  <rect x="82" y="82" width="1036" height="466" rx="14" fill="none" stroke="${C.oxblood}" stroke-opacity="0.28" stroke-width="2"/>
  ${screw(108, 108)}${screw(1092, 108)}${screw(108, 522)}${screw(1092, 522)}
  ${wordmark}
  <rect x="${W / 2 - 60}" y="368" width="120" height="4" rx="2" fill="${C.oxblood}"/>
  ${centered(phone, 450, C.oxblood)}
  ${centered(tag, 506, C.cast2)}
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(path.join(root, 'public/og.png'));
console.log('public/og.png kész');
