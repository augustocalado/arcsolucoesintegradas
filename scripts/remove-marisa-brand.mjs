// Remove a marca "marisa" da foto de case (antenas RF).
// - Letreiro da fachada: vira uma placa rosa lisa (sem texto)
// - Faixas das portas, adesivo da vitrine e sacola: blur local forte sobre o texto
// Uso: node scripts/remove-marisa-brand.mjs
import sharp from 'sharp';
import path from 'node:path';

const input = path.resolve('public/images/case_marisa_rf_generated_1777419740237.png');
const output = path.resolve('public/images/case_antenas_rf_loja.png');
const W = 1024;
const H = 1024;

async function avgColor(img, left, top, width, height) {
  const { data } = await img.clone().extract({ left, top, width, height }).raw().toBuffer({ resolveWithObject: true });
  let r = 0, g = 0, b = 0;
  const px = width * height;
  for (let i = 0; i < px; i++) {
    r += data[i * 3];
    g += data[i * 3 + 1];
    b += data[i * 3 + 2];
  }
  return [Math.round(r / px), Math.round(g / px), Math.round(b / px)];
}

const img = sharp(input);

const signTop = await avgColor(img, 730, 55, 40, 20);
const signBottom = await avgColor(img, 350, 290, 40, 15);

const hex = ([r, g, b]) => `rgb(${r},${g},${b})`;

// Letreiro como placa rosa lisa
const signSvg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0.2" y2="1">
      <stop offset="0%" stop-color="${hex(signTop)}"/>
      <stop offset="100%" stop-color="${hex([Math.round(signBottom[0] * 0.9), Math.round(signBottom[1] * 0.9), Math.round(signBottom[2] * 0.9)])}"/>
    </linearGradient>
  </defs>
  <polygon points="320,100 802,18 804,262 320,330" fill="url(#g)"/>
</svg>`;
const sign = await sharp(Buffer.from(signSvg)).blur(1.5).png().toBuffer();

// Áreas com o texto "marisa" (x, y, w, h)
const textAreas = [
  { x: 352, y: 642, w: 102, h: 40 },  // faixa/adesivo na vitrine
  { x: 806, y: 684, w: 150, h: 38 },  // faixa na porta de vidro
  { x: 600, y: 696, w: 66, h: 40 },   // sacola da cliente
];

const rects = textAreas
  .map(({ x, y, w, h }) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#fff"/>`)
  .join('');
const mask = await sharp(Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">${rects}</svg>`))
  .blur(5)
  .png()
  .toBuffer();

const blurred = await sharp(input).blur(28).png().toBuffer();
const blurPatch = await sharp(blurred)
  .composite([{ input: mask, blend: 'dest-in' }])
  .png()
  .toBuffer();

await sharp(input)
  .composite([{ input: blurPatch }, { input: sign }])
  .png()
  .toFile(output);

console.log('Gerado:', output, { signTop, signBottom });
