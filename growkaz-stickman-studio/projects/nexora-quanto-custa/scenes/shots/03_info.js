// shots/03_info.js — rebobinar (s06), 3 passos (s08), final (s11).
import { E, V, S, registerShot, ease, prog, clamp, lerp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime, rng } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { pop } from './_ui.js';

// s06 — "Agora, o outro jeito."
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, r = rng(Math.floor(t * 24) + 3);
  for (let i = 0; i < 9; i++) { const y = r() * E.H, h = 6 + r() * 30; g.fillStyle = alpha(i % 2 ? ui.gold : '#ffffff', 0.08 + r() * 0.12); g.fillRect(-20 + (r() - 0.5) * 80, y, E.W + 40, h); }
  for (let y = 0; y < E.H; y += 6) { g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(0, y, E.W, 2); }
  const k = ease.outBack(prog(t, 0.05, 0.35)), cy = E.H * 0.42;
  g.save(); g.translate(E.W / 2, cy); g.scale(k, k);
  for (const dx of [-60, 30]) { g.fillStyle = ui.gold; g.beginPath(); g.moveTo(dx + 50, -60); g.lineTo(dx + 50, 60); g.lineTo(dx - 40, 0); g.closePath(); g.fill(); }
  glow(g, 0, 0, 260, ui.gold, 0.25); g.restore();
  text(g, 'O OUTRO JEITO', E.W / 2, cy + 170, { size: 84, color: ui.cream, glow: 24, glowColor: alpha(ui.gold, 0.6), spacing: 4, alpha: clamp((t - 0.35) / 0.2) });
  FX.clock(g, E.W / 2, cy - 250, 70, 21 * 3600 + 31 * 60 - t * 900, { face: '#eaf4fb' });
} });

function heart(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.moveTo(x, y + r * 0.6); g.bezierCurveTo(x - r * 1.1, y - r * 0.1, x - r * 0.5, y - r * 0.9, x, y - r * 0.3); g.bezierCurveTo(x + r * 0.5, y - r * 0.9, x + r * 1.1, y - r * 0.1, x, y + r * 0.6); g.stroke(); }
function talk(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; rr(g, x - r * 0.8, y - r * 0.6, r * 1.6, r * 1.05, r * 0.3); g.stroke(); for (let i = 0; i < 2; i++) seg(g, [[x - r * 0.45, y - r * 0.25 + i * r * 0.32], [x + r * (i ? 0.15 : 0.45), y - r * 0.25 + i * r * 0.32]], 5, c); }
function cal(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; rr(g, x - r * 0.75, y - r * 0.6, r * 1.5, r * 1.3, r * 0.2); g.stroke(); seg(g, [[x - r * 0.75, y - r * 0.2], [x + r * 0.75, y - r * 0.2]], 5, c); circle(g, x + r * 0.3, y + r * 0.25, r * 0.13, c); }
function tooth(g, x, y, s, c) { g.strokeStyle = c; g.lineWidth = 4; g.beginPath(); g.moveTo(x - 20 * s, y - 20 * s); g.quadraticCurveTo(x, y - 28 * s, x + 20 * s, y - 20 * s); g.quadraticCurveTo(x + 28 * s, y, x + 14 * s, y + 26 * s); g.lineTo(x + 4 * s, y + 8 * s); g.lineTo(x - 4 * s, y + 8 * s); g.lineTo(x - 14 * s, y + 26 * s); g.quadraticCurveTo(x - 28 * s, y, x - 20 * s, y - 20 * s); g.stroke(); }

// s08 — "Depois, explique que o valor depende da avaliação, porque cada caso é diferente."
registerShot('s08', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), gold = ui.gold, g0 = info.shot.start;
  const tE = (wordTime('explique', g0) ?? g0 + 0.5) - g0, tC = (wordTime('cada', g0) ?? g0 + 3) - g0;
  const steps = [['ACOLHER', heart, -1], ['EXPLICAR', talk, tE], ['OFERECER 2 HORÁRIOS', cal, 99]];
  const x = V(260, 230), R = 95, ys = [E.H * 0.22, E.H * 0.41, E.H * 0.6], drift = 20 * ease.inOut(t / info.dur);
  steps.forEach(([lab, ic, at], i) => { const y = ys[i] - drift, lit = t >= at, col = lit ? gold : alpha(c, 0.45);
    if (i < 2) { g.setLineDash([10, 12]); seg(g, [[x, y + R + 12], [x, ys[i + 1] - drift - R - 12]], 3, alpha(c, 0.35)); g.setLineDash([]); }
    const k = i === 1 ? 0.6 + 0.4 * ease.outBack(prog(t, tE - 0.1, tE + 0.3)) : 1;
    g.save(); g.translate(x, y); g.scale(k, k); ring(g, 0, 0, R, 4, col); if (lit) glow(g, 0, 0, R * 1.7, gold, 0.22); ic(g, 0, 0, R * 0.6, col); g.restore();
    text(g, `${i + 1}`, x - R - 40, y, { size: 44, color: col, font: FONTS.ui, weight: 900 });
    text(g, lab, x + R + 40, y, { size: i === 2 ? 46 : 58, color: col, font: FONTS.ui, weight: 900, spacing: 2, align: 'left' }); });
  // "cada caso é diferente": 3 dentes diferentes sob EXPLICAR
  if (t > tC) [0, 1, 2].forEach((i) => { const k = pop(t, tC + i * 0.15); if (k <= 0) return; tooth(g, x + R + 80 + i * 110, ys[1] - drift + 110, (0.8 + i * 0.25) * Math.min(1, k), alpha(ui.cream, 0.85)); });
  FX.dust(g, t, { count: 18, color: '#bfe6f8', a: 0.2 });
} });

// s11 — "Salve este vídeo e mande para a sua recepção."  (topo livre para o logo)
function bookmark(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - r * 0.55, y - r * 0.8); g.lineTo(x + r * 0.55, y - r * 0.8); g.lineTo(x + r * 0.55, y + r * 0.8); g.lineTo(x, y + r * 0.35); g.lineTo(x - r * 0.55, y + r * 0.8); g.closePath(); g.stroke(); }
function plane(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 8; g.lineJoin = 'round'; g.beginPath(); g.moveTo(x - r * 0.9, y - r * 0.1); g.lineTo(x + r * 0.9, y - r * 0.7); g.lineTo(x + r * 0.35, y + r * 0.8); g.lineTo(x - r * 0.05, y + r * 0.15); g.closePath(); g.stroke(); seg(g, [[x - r * 0.05, y + r * 0.15], [x + r * 0.9, y - r * 0.7]], 6, c); }
registerShot('s11', { draw(g, t, info) {
  UI.blueprint(g, { a: 0.04 }); const ui = S().ui;
  const y0 = E.H * 0.48, k1 = pop(t, 0.2), k2 = pop(t, 0.45);
  if (k1 > 0) { g.save(); g.translate(E.W / 2 - 150, y0); g.scale(k1, k1); ring(g, 0, 0, 110, 4, ui.gold); glow(g, 0, 0, 200, ui.gold, 0.2); bookmark(g, 0, 0, 62, ui.gold); g.restore(); }
  if (k2 > 0) { g.save(); g.translate(E.W / 2 + 150, y0); g.scale(k2, k2); ring(g, 0, 0, 110, 4, ui.gold); glow(g, 0, 0, 200, ui.gold, 0.2); plane(g, 0, 0, 62, ui.gold); g.restore(); }
  const a = clamp((t - 0.7) / 0.3);
  text(g, 'SALVE E MANDE', E.W / 2, y0 + 230, { size: 92, color: ui.cream, glow: 20, glowColor: alpha(ui.gold, 0.5), spacing: 3, alpha: a });
  text(g, 'PARA A SUA RECEPÇÃO', E.W / 2, y0 + 330, { size: 64, color: ui.gold, spacing: 3, alpha: a });
  text(g, 'Fale com a Nexora · link na bio', E.W / 2, y0 + 450, { size: 40, color: alpha(ui.cream, 0.8), font: FONTS.ui, weight: 800, alpha: clamp((t - 1.2) / 0.3) });
} });
