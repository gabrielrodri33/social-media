// helpers compartilhados (arquivo começa com _ : não é carregado como cena, só importado)
import { E, S, rr, seg, circle, glow, alpha, text, FONTS, ease, prog } from '/engine/core.js';
import { PAT } from '../cast.js';

export function phone(g, cx, cy, w, h, drawScreen) {
  rr(g, cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28, 56); g.fillStyle = '#05080f'; g.fill();
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 44); g.clip(); g.fillStyle = '#0d1a2e'; g.fillRect(cx - w / 2, cy - h / 2, w, h); drawScreen(g, cx - w / 2, cy - h / 2, w, h); g.restore();
  glow(g, cx, cy, w * 1.1, '#7fdcff', 0.12);
}
export function chatHeader(g, x, y, w, name) {
  g.fillStyle = '#12304f'; g.fillRect(x, y, w, 120); circle(g, x + 70, y + 66, 32, alpha('#eaf4fb', 0.3));
  text(g, name, x + 120, y + 68, { size: 38, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
}
// bolha: lines = array de strings; out = mensagem da clínica (direita, ciano)
export function bubble(g, x, y, w, lines, out, k = 1, time = null) {
  if (k <= 0) return 0;
  const lh = 46, h = lines.length * lh + 40 + (time ? 26 : 0);
  g.save(); g.globalAlpha *= Math.min(1, k); g.translate(0, (1 - Math.min(1, k)) * 30);
  rr(g, x, y, w, h, 30); g.fillStyle = out ? S().ui.gold : 'rgba(234,244,251,.12)'; g.fill();
  lines.forEach((ln, i) => text(g, ln, x + 26, y + 42 + i * lh, { size: 34, color: out ? '#071a33' : '#eaf4fb', font: FONTS.ui, weight: out ? 800 : 600, align: 'left' }));
  if (time) text(g, time, x + w - 24, y + h - 22, { size: 22, color: out ? 'rgba(7,26,51,.6)' : 'rgba(234,244,251,.55)', font: FONTS.ui, weight: 800, align: 'right' });
  g.restore(); return h;
}
export function handUnder(g, cx, cy, h) {
  seg(g, [[cx + 120, cy + h * 0.56], [cx + 170, E.H + 200]], 150, S().ink);
  seg(g, [[cx + 90, cy + h * 0.62], [cx + 190, E.H + 300]], 190, PAT.color);
}
export const pop = (t, at) => ease.outBack(prog(t, at, at + 0.3));
