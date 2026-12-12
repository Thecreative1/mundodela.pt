// Cor: contraste WCAG AA da paleta e procura no dicionário de Sanzo Wada. Só lê; não altera o site.
//   node scripts/cor/contraste.js                  valida as variáveis de site/mulher.css
//   node scripts/cor/contraste.js proposta.json    valida uma proposta: {"--green-primary": "#802626", …} por cima das atuais
//   node scripts/cor/contraste.js --perto "#8e3f43"  as 6 cores do Wada mais próximas e as suas combinações
// Dados: wada-colors.json, de mattdesl/dictionary-of-colour-combinations (MIT, ver wada-LICENSE.md).
const fs = require('fs'), path = require('path');
const canais = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const lum = h => canais(h).reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
// Distância no espaço OKLab (×100): chega para ordenar por semelhança.
const oklab = h => { const [r, g, b] = canais(h); const l = Math.cbrt(0.4122 * r + 0.5363 * g + 0.0515 * b), m = Math.cbrt(0.2119 * r + 0.6807 * g + 0.1074 * b), s = Math.cbrt(0.0883 * r + 0.2817 * g + 0.63 * b); return [0.2105 * l + 0.7936 * m - 0.0041 * s, 1.978 * l - 2.4286 * m + 0.4506 * s, 0.0259 * l + 0.7828 * m - 0.8087 * s]; };
const hexValido = h => /^#[0-9a-f]{6}$/i.test(h || '');

const arg = process.argv[2];
if (arg === '--perto') {
  const alvo = process.argv[3];
  if (!hexValido(alvo)) { console.error('Indica uma cor assim: "#8e3f43"'); process.exit(1); }
  const W = JSON.parse(fs.readFileSync(path.join(__dirname, 'wada-colors.json'), 'utf8')), a = oklab(alvo);
  W.map(c => ({ c, d: 100 * Math.hypot(...oklab(c.hex).map((v, i) => v - a[i])) })).sort((x, y) => x.d - y.d).slice(0, 6)
    .forEach(({ c, d }) => console.log(`${d.toFixed(1).padStart(5)}  ${c.hex}  ${c.name}  · combinações ${c.combinations.join(', ')}`));
} else {
  const css = fs.readFileSync(path.join(__dirname, '../../site/mulher.css'), 'utf8'), v = {};
  for (const m of css.matchAll(/(--[a-z0-9-]+):\s*(#[0-9a-f]{6})\s*;/gi)) v[m[1]] = m[2];
  if (arg) Object.assign(v, JSON.parse(fs.readFileSync(arg, 'utf8')));
  const PARES = [
    ['--text-main', '--bg-main'], ['--text-secondary', '--bg-main'], ['--text-secondary', '--bg-surface'], ['--muted-soft', '--bg-main'],
    ['#ffffff', '--green-primary'], ['#ffffff', '--green-hover'], ['--green-primary', '--bg-main'], ['--green-primary', '--bg-surface'], ['--green-primary', '--rose-soft'],
    ['--gold-main', '--bg-main'], ['--gold-main', '--bg-surface'], ['--gold-main', '--blush-tint'], ['--sage', '--bg-surface'], ['--sage', '--sage-tint'],
    ['--on-plum', '--plum'], ['--on-plum-soft', '--plum'], ['--blush', '--plum'], ['--gold-on-plum', '--plum'], ['--plum', '--blush'],
  ];
  let falhas = 0;
  for (const par of PARES) {
    const [t, f] = par.map(k => k[0] === '#' ? k : v[k]);
    if (!hexValido(t) || !hexValido(f)) { falhas++; console.log(`FALHA  sem cor válida: ${par.join(' sobre ')}`); continue; }
    const r = contraste(t, f); if (r < 4.5) falhas++;
    console.log(`${r < 4.5 ? 'FALHA' : 'ok   '} ${r.toFixed(2).padStart(5)}  ${par.join(' sobre ')}`);
  }
  console.log(`${falhas} par(es) abaixo de 4,5:1`);
  process.exitCode = falhas ? 1 : 0;
}
