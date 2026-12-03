// shots/01_info.js — blueprint: agenda cheia × agenda com buracos, gangorra dos meses, "indicação + mais", sorte, de onde vêm.
// Regras: nenhum número inventado (barras sem valores), nenhum logo.
import { E, V, S, registerShot, ease, prog, clamp, lerp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';

const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;

// agenda 5×6; empty = conjunto de "dia-linha" vagos
function agenda(g, t, title, empty, tVago, showLabel) {
  const ui = S().ui, c = UI.bpStroke();
  const days = ['SEG', 'TER', 'QUA', 'QUI', 'SEX'], x0 = 110, cw = (E.W - 220) / 5, y0 = E.H * 0.27, rh = 120, rows = 6;
  text(g, title, E.W / 2, y0 - 120, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 4, alpha: ease.out(prog(t, 0, 0.3)) });
  days.forEach((d, i) => {
    text(g, d, x0 + cw * (i + 0.5), y0 - 30, { size: 38, color: alpha(c, 0.9), font: FONTS.ui, weight: 900 });
    for (let j = 0; j < rows; j++) {
      const k = ease.out(prog(t, 0.04 * (i + j), 0.04 * (i + j) + 0.3)); if (k <= 0) continue;
      const vago = empty.has(`${i}-${j}`), x = x0 + cw * i + 10, y = y0 + j * rh + 10, w = cw - 20, h = rh - 20;
      rr(g, x, y, w, h, 14);
      if (vago && t > tVago) { const b = 0.55 + 0.45 * Math.sin((t - tVago) * 9); g.fillStyle = alpha(ui.accent, 0.18 + 0.2 * b); g.fill(); g.strokeStyle = alpha(ui.accent, 0.9); g.lineWidth = 3; g.stroke(); glow(g, x + w / 2, y + h / 2, 70, ui.accent, 0.22 * b); }
      else if (vago) { g.fillStyle = alpha(ui.gold, 0.55 * k); g.fill(); }
      else { g.fillStyle = alpha(ui.gold, 0.55 * k); g.fill(); }
    }
  });
  if (showLabel && t > tVago) text(g, 'HORÁRIO VAGO', E.W / 2, y0 + rows * rh + 100, { size: 70, color: ui.accent, font: FONTS.title, weight: 700, spacing: 3, glow: 20, glowColor: alpha(ui.accent, 0.6), alpha: ease.out(prog(t, tVago, tVago + 0.25)) });
}

// s01 — "Mês passado, a agenda da clínica estava ótima."
registerShot('s01', { draw(g, t, info) {
  UI.blueprint(g); const z = 1 + 0.04 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  agenda(g, t, 'MÊS PASSADO', new Set(), 99, false);
  const tOk = wt('tima', info, 1.9);
  if (t > tOk) { const p = ease.outBack(prog(t, tOk, tOk + 0.4)), y = E.H * 0.27 + 6 * 120 + 110;
    g.save(); g.translate(E.W / 2, y); g.scale(p, p); ring(g, 0, 0, 56, 6, S().ui.good); seg(g, [[-24, 0], [-6, 18], [26, -16]], 8, S().ui.good); g.restore(); }
  g.restore();
} });

// s02 — "Este mês, horário vago no meio da semana."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const z = 1.04 + 0.04 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  agenda(g, t, 'ESTE MÊS', new Set(['1-1', '1-2', '1-4', '2-0', '2-2', '2-3', '2-5', '3-3']), wt('vago', info, 1.3), true);
  g.restore();
} });

// s07 — "Mas ela não chega quando você quer, e não dá para prever o próximo mês."  barras sobem e descem, sem valores
registerShot('s07', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tP = wt('prever', info, 2.4);
  const labels = ['MÊS 1', 'MÊS 2', 'MÊS 3', 'MÊS 4', 'MÊS 5'], hs = [0.85, 0.35, 0.7, 0.25, 0.6];
  const x0 = 120, bw = (E.W - 240) / 6, base = E.H * 0.66, maxH = E.H * 0.34;
  text(g, 'PACIENTES POR INDICAÇÃO', E.W / 2, E.H * 0.24, { size: 50, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, 0, 0.3)) });
  seg(g, [[x0 - 20, base], [E.W - x0 + 20, base]], 4, alpha(c, 0.6));
  labels.forEach((l, i) => { const p = ease.outBack(prog(t, 0.15 + i * 0.35, 0.55 + i * 0.35)), x = x0 + bw * i + bw * 0.15, w = bw * 0.7, h = maxH * hs[i] * clamp(p);
    if (p > 0) { rr(g, x, base - h, w, h, 14); g.fillStyle = alpha(ui.gold, 0.75); g.fill(); }
    text(g, l, x + w / 2, base + 50, { size: 30, color: alpha(c, 0.9), font: FONTS.ui, weight: 900 }); });
  // próximo mês: tracejado + "?"
  const x = x0 + bw * 5 + bw * 0.15, w = bw * 0.7, a = ease.out(prog(t, tP - 0.1, tP + 0.3));
  if (a > 0) { g.save(); g.globalAlpha *= a; g.setLineDash([12, 12]); rr(g, x, base - maxH * 0.6, w, maxH * 0.6, 14); g.strokeStyle = ui.accent; g.lineWidth = 4; g.stroke(); g.setLineDash([]);
    text(g, '?', x + w / 2, base - maxH * 0.3, { size: 120 * (1 + 0.05 * Math.sin(t * 6)), color: ui.accent, glow: 22, glowColor: alpha(ui.accent, 0.6) });
    text(g, 'PRÓXIMO', x + w / 2, base + 50, { size: 30, color: ui.accent, font: FONTS.ui, weight: 900 }); g.restore(); }
} });

// ícones genéricos
export function peopleIcon(g, x, y, r, c) { ring(g, x - r * 0.32, y - r * 0.3, r * 0.22, 6, c); ring(g, x + r * 0.32, y - r * 0.3, r * 0.22, 6, c);
  g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.arc(x - r * 0.32, y + r * 0.45, r * 0.38, Math.PI, 0); g.stroke(); g.beginPath(); g.arc(x + r * 0.32, y + r * 0.45, r * 0.38, Math.PI, 0); g.stroke(); }
export function searchIcon(g, x, y, r, c) { ring(g, x - r * 0.15, y - r * 0.15, r * 0.5, 7, c); seg(g, [[x + r * 0.22, y + r * 0.22], [x + r * 0.6, y + r * 0.6]], 9, c); }
export function gridIcon(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; rr(g, x - r * 0.65, y - r * 0.65, r * 1.3, r * 1.3, r * 0.3); g.stroke(); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) { rr(g, x - r * 0.45 + i * r * 0.32, y - r * 0.45 + j * r * 0.32, r * 0.24, r * 0.24, 4); g.fillStyle = alpha(c, 0.8); g.fill(); } }

// s08 — "indicação, e mais."
registerShot('s08', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, gold = ui.gold, tI = wt('indicao', info, 0.2), tM = wt('mais', info, 1.0);
  const R = 120, y = E.H * 0.42;
  const p1 = ease.outBack(prog(t, tI - 0.15, tI + 0.3)), x1 = lerp(E.W / 2, E.W * 0.3, ease.inOut(prog(t, tM - 0.4, tM)));
  g.save(); g.translate(x1, y); g.scale(p1, p1); ring(g, 0, 0, R, 5, gold); glow(g, 0, 0, R * 1.6, gold, 0.2); peopleIcon(g, 0, 0, R * 0.62, gold); g.restore();
  text(g, 'INDICAÇÃO', x1, y + R + 70, { size: 54, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: clamp(p1) });
  const p2 = ease.outBack(prog(t, tM - 0.05, tM + 0.35));
  if (p2 > 0) {
    text(g, '+', E.W / 2 + 10, y, { size: 150, color: gold, glow: 26, glowColor: alpha(gold, 0.7), alpha: clamp(p2) });
    g.save(); g.translate(E.W * 0.72, y); g.scale(p2, p2); ring(g, 0, 0, R, 5, gold); searchIcon(g, -R * 0.18, -R * 0.1, R * 0.5, gold); gridIcon(g, R * 0.32, R * 0.3, R * 0.34, gold); g.restore();
    text(g, 'E MAIS', E.W * 0.72, y + R + 70, { size: 54, color: gold, font: FONTS.ui, weight: 900, spacing: 3, alpha: clamp(p2) });
  }
  FX.dust(g, t, { count: 20, color: '#bfe6f8', a: 0.25 });
} });

// dado
function die(g, x, y, s, rot, face, col, ink) {
  g.save(); g.translate(x, y); g.rotate(rot); rr(g, -s / 2, -s / 2, s, s, s * 0.2); g.fillStyle = col; g.fill();
  const P = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] }[face];
  for (const [i, j] of P) circle(g, i * s * 0.26, j * s * 0.26, s * 0.08, ink);
  g.restore();
}
// s12 — "Só não depender só da sorte."
registerShot('s12', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tS = wt('sorte', info, 1.1);
  const faces = [3, 5, 2, 6, 1, 4];
  [[-1, 0.0], [1, 0.25]].forEach(([d, off], i) => {
    const k = clamp(prog(t, off, off + 0.9)), x = E.W / 2 + d * 150, y = E.H * 0.4 - 260 * (1 - k) * Math.abs(Math.cos(k * Math.PI * 1.5));
    const rot = (1 - ease.out(k)) * 6 * d, face = k < 1 ? faces[Math.floor(t * 14 + i) % 6] : (i ? 3 : 4);
    die(g, x, y, 200, rot, face, ui.cream, '#071a33');
  });
  const a = ease.out(prog(t, 0.35, 0.7));
  text(g, 'NÃO DEPENDER', E.W / 2, E.H * 0.6, { size: 70, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, alpha: a });
  text(g, 'SÓ DA SORTE', E.W / 2, E.H * 0.6 + 100, { size: 92, color: ui.gold, font: FONTS.title, weight: 700, spacing: 4, glow: 26, glowColor: alpha(ui.gold, 0.7), alpha: ease.out(prog(t, tS - 0.2, tS + 0.2)) });
} });

// s13 — "Quer entender de onde vêm os seus pacientes hoje?"
function toothIcon(g, x, y, r, c) {
  g.beginPath(); g.moveTo(x - r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x - r * 0.75, y - r * 0.95, x - r * 0.2, y - r * 0.95, x, y - r * 0.7);
  g.bezierCurveTo(x + r * 0.2, y - r * 0.95, x + r * 0.75, y - r * 0.95, x + r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x + r * 0.65, y + r * 0.1, x + r * 0.45, y + r * 0.9, x + r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x + r * 0.1, y + r * 0.9, x + r * 0.1, y + r * 0.3, x, y + r * 0.3);
  g.bezierCurveTo(x - r * 0.1, y + r * 0.3, x - r * 0.1, y + r * 0.9, x - r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x - r * 0.45, y + r * 0.9, x - r * 0.65, y + r * 0.1, x - r * 0.7, y - r * 0.4);
  g.closePath(); g.strokeStyle = c; g.lineWidth = 7; g.stroke();
}
export { toothIcon };
registerShot('s13', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, gold = ui.gold, c = UI.bpStroke(), tP = wt('pacientes', info, 1.2);
  const cx = E.W / 2, cy = E.H * 0.45, R = 130;
  text(g, 'DE ONDE VÊM', cx, E.H * 0.2, { size: 66, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, alpha: ease.out(prog(t, 0, 0.3)) });
  text(g, 'SEUS PACIENTES?', cx, E.H * 0.2 + 90, { size: 72, color: gold, font: FONTS.title, weight: 700, spacing: 3, glow: 22, glowColor: alpha(gold, 0.6), alpha: ease.out(prog(t, tP - 0.2, tP + 0.2)) });
  const pc = ease.outBack(prog(t, 0.1, 0.5)); g.save(); g.translate(cx, cy); g.scale(pc, pc); ring(g, 0, 0, R, 5, gold); glow(g, 0, 0, R * 1.5, gold, 0.2); toothIcon(g, 0, 0, R * 0.6, gold); g.restore();
  const src = [['INDICAÇÃO', -1, peopleIcon], ['GOOGLE', 0, searchIcon], ['INSTAGRAM', 1, gridIcon]];
  src.forEach(([l, d, ic], i) => { const p = ease.out(prog(t, 0.6 + i * 0.35, 1.1 + i * 0.35)); if (p <= 0) return;
    const sx = cx + d * 330, sy = E.H * 0.7, r = 80;
    g.setLineDash([12, 12]); seg(g, [[sx, sy - r - 10], [lerp(sx, cx + d * 60, p), lerp(sy - r - 10, cy + R + 10, p)]], 4, alpha(c, 0.7)); g.setLineDash([]);
    ring(g, sx, sy, r, 4, alpha(gold, p)); ic(g, sx, sy, r * 0.6, alpha(gold, p));
    text(g, l, sx, sy + r + 45, { size: 32, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: p }); });
  FX.dust(g, t, { count: 18, color: '#bfe6f8', a: 0.25 });
} });
