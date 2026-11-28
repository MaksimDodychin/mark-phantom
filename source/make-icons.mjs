// make-icons.mjs — иконка «Тайна поместья Фантомовых»:
// полупрозрачный призрак над тёмным домом, рядом щётка пылесоса. Всё математикой.
import { writeFileSync, mkdirSync } from 'node:fs';
import zlib from 'node:zlib';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = dirname(fileURLToPath(import.meta.url));
const PWA = join(DIR, 'pwa');
mkdirSync(PWA, { recursive: true });

/* ── PNG без зависимостей ───────────────────────────────────────────────── */
const crcTable = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xFFFFFFFF; for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crc]);
}
function encodePNG(size, px) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4); ihdr[8] = 8; ihdr[9] = 6;
  const raw = Buffer.alloc(size * (size * 4 + 1)); let o = 0;
  for (let y = 0; y < size; y++) {
    raw[o++] = 0;
    for (let x = 0; x < size; x++) { const p = px(x, y, size); raw[o++] = p[0]; raw[o++] = p[1]; raw[o++] = p[2]; raw[o++] = p[3]; }
  }
  return Buffer.concat([sig, chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

/* ── помощники рисования ────────────────────────────────────────────────── */
const кл = (v, a, b) => Math.min(b, Math.max(a, v));
const плавно = (a, b, x) => { const t = кл((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const смесь = (c1, c2, k) => [c1[0] + (c2[0] - c1[0]) * k, c1[1] + (c2[1] - c1[1]) * k, c1[2] + (c2[2] - c1[2]) * k];
const цв = h => [(h >> 16) & 255, (h >> 8) & 255, h & 255];

/* ── сама картинка. u,v ∈ [0,1]; масштаб — для maskable (запас по краям) ── */
/* 👻 сам рисунок: u,v в 0..1 */
function рисунок(u, v, м) {
  const x = (u - 0.5) / м, y = (v - 0.5) / м;          // -0.5..0.5 с запасом под обрезку
  const см = (a, b, t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t, a[2] + (b[2]-a[2])*t];

  // ночное небо с лёгким свечением сверху
  let c = см([8, 11, 22], [30, 38, 66], Math.max(0, 0.5 - v) * 1.5);

  // 🏚 силуэт дома внизу с двумя жёлтыми окнами
  const домВерх = 0.14, домНиз = 0.42;
  if (y > домВерх && y < домНиз && Math.abs(x) < 0.40) {
    c = [22, 24, 34];
    for (const ox of [-0.22, -0.02, 0.18]) {
      if (Math.abs(x - ox) < 0.055 && y > 0.19 && y < 0.28) c = [235, 190, 90];
    }
  }
  // крыша
  if (y > домВерх - 0.13 && y <= домВерх && Math.abs(x) < 0.40 * (1 - (домВерх - y) / 0.13) + 0.06) c = [40, 30, 40];

  // 👻 призрак: тело-капля с волнистым низом
  const gx = x + 0.02, gy = y + 0.16;
  const R = 0.235;
  let вПризраке = false;
  if (gy < 0) { вПризраке = (gx*gx + gy*gy) < R*R; }                    // купол
  else {
    const низ = 0.24 + Math.sin(gx * 34) * 0.022;                        // подол волной
    вПризраке = Math.abs(gx) < R && gy < низ;
  }
  if (вПризраке) {
    const край = 1 - Math.min(1, Math.hypot(gx, gy * 0.8) / (R * 1.25));
    c = см([176, 205, 235], [244, 250, 255], край);
    // глаза и рот
    if ((Math.hypot(gx + 0.075, gy + 0.055) < 0.042) ||
        (Math.hypot(gx - 0.075, gy + 0.055) < 0.042) ||
        (Math.hypot(gx, gy + 0.075) < 0.030 && gy > -0.09)) c = [12, 16, 28];
  }

  // 🧹 щётка пылесоса снизу справа, тянется к призраку
  const tx = x - 0.30, ty = y - 0.30;
  const вдоль = tx * 0.72 + ty * -0.69, поперёк = tx * 0.69 + ty * 0.72;
  if (Math.abs(поперёк) < 0.022 && вдоль > -0.30 && вдоль < 0.16) c = [190, 200, 214];
  if (Math.abs(поперёк) < 0.055 && вдоль > 0.10 && вдоль < 0.17) c = [47, 111, 191];

  return c.map(v2 => Math.max(0, Math.min(255, v2 | 0)));
}


/* сглаживание: 3×3 подпикселя на точку */
function пиксель(масштаб) {
  return (x, y, size) => {
    let r = 0, g = 0, b = 0;
    for (let sy = 0; sy < 3; sy++) for (let sx = 0; sx < 3; sx++) {
      const p = рисунок((x + (sx + 0.5) / 3) / size, (y + (sy + 0.5) / 3) / size, масштаб);
      r += p[0]; g += p[1]; b += p[2];
    }
    return [(r / 9) | 0, (g / 9) | 0, (b / 9) | 0, 255];
  };
}

const файлы = [
  ['icon-192.png', 192, 1],
  ['icon-512.png', 512, 1],
  ['icon-512-maskable.png', 512, 1.32],   // запас под круглую обрезку Android
  ['apple-touch-icon.png', 180, 1],       // iOS: без прозрачности, иначе фон чёрный
  ['favicon-64.png', 64, 1],
];
for (const [имя, size, масштаб] of файлы) {
  writeFileSync(join(PWA, имя), encodePNG(size, пиксель(масштаб)));
  console.log('  ', имя, size + '×' + size);
}
console.log('✅ иконки готовы:', PWA);
