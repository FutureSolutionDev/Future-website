import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_DIR = path.join(ROOT, 'public', 'og');

const WIDTH = 1200;
const HEIGHT = 630;

const CARDS = [
    {
        file: 'default.png',
        font: 'Segoe UI, Arial, sans-serif',
        direction: 'ltr',
        title: 'Custom Software Development',
        subtitle: 'Web &#183; Mobile &#183; SaaS &#183; AI — Serving MENA &amp; Worldwide',
    },
    {
        file: 'default-ar.png',
        font: 'IBM Plex Sans Arabic, Segoe UI, Arial, sans-serif',
        direction: 'rtl',
        title: 'شركة برمجة في مصر',
        subtitle: 'مواقع &#183; تطبيقات موبايل &#183; منصات SaaS &#183; ذكاء اصطناعي',
    },
];

function Background(card) {
    return Buffer.from(`
<svg width="${WIDTH}" height="${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <radialGradient id="glow" cx="50%" cy="35%" r="75%">
      <stop offset="0%" stop-color="#0B1E33"/>
      <stop offset="55%" stop-color="#071424"/>
      <stop offset="100%" stop-color="#050B14"/>
    </radialGradient>
    <linearGradient id="line" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1DA1F2" stop-opacity="0"/>
      <stop offset="50%" stop-color="#00E5FF"/>
      <stop offset="100%" stop-color="#1DA1F2" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#glow)"/>
  <rect x="150" y="468" width="900" height="3" rx="1.5" fill="url(#line)"/>
  <text x="600" y="520" text-anchor="middle" direction="${card.direction}"
        font-family="${card.font}" font-size="34" fill="#E6F1FF" font-weight="600">
    ${card.title}
  </text>
  <text x="600" y="568" text-anchor="middle" direction="${card.direction}"
        font-family="${card.font}" font-size="26" fill="#7FB3D5">
    ${card.subtitle}
  </text>
</svg>
`);
}

await mkdir(OUT_DIR, { recursive: true });

const logo = await sharp(path.join(ROOT, 'public', 'favico', 'logo.webp'))
    .resize({ width: 560, withoutEnlargement: false })
    .toBuffer();
const logoMeta = await sharp(logo).metadata();

for (const card of CARDS) {
    const target = path.join(OUT_DIR, card.file);
    await sharp(Background(card))
        .composite([
            {
                input: logo,
                left: Math.round((WIDTH - (logoMeta.width ?? 560)) / 2),
                top: Math.round((440 - (logoMeta.height ?? 356)) / 2) + 20,
            },
        ])
        .png({ compressionLevel: 9 })
        .toFile(target);
    const size = await sharp(target).metadata();
    console.log(`og/${card.file} generated: ${size.width}x${size.height}`);
}
