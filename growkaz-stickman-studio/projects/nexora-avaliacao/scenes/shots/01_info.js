// shots/01_info.js — blueprint: impulsos riscados, sigilo, público → particular, denunciar só se falsa, sem brinde, reputação.
// Regras: nenhum logo (o Google vira texto e ícone genérico), nenhum número inventado, nenhuma nota média.
import { E, V, S, registerShot, ease, prog, clamp, lerp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';

export const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;

// estrela de 5 pontas
export function star(g, x, y, r, fill, stroke = null, lw = 5) {
  g.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); }
  g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
// fileira de 5 estrelas, `n` cheias
export function starRow(g, cx, y, r, n, on, off) { for (let i = 0; i < 5; i++) star(g, cx + (i - 2) * r * 2.3, y, r, i < n ? on : null, i < n ? null : off, r * 0.14); }

function xMark(g, x, y, r, c, p) {
  if (p <= 0) return; const k1 = clamp(p * 2), k2 = clamp(p * 2 - 1);
  seg(g, [[x - r, y - r], [lerp(x - r, x + r, k1), lerp(y - r, y + r, k1)]], r * 0.28, c);
  if (k2 > 0) seg(g, [[x + r, y - r], [lerp(x + r, x - r, k2), lerp(y - r, y + r, k2)]], r * 0.28, c);
}

// ícones simples
function angryIcon(g, x, y, r, c) { ring(g, x, y, r, 6, c); seg(g, [[x - r * 0.5, y - r * 0.35], [x - r * 0.15, y - r * 0.2]], 6, c); seg(g, [[x + r * 0.5, y - r * 0.35], [x + r * 0.15, y - r * 0.2]], 6, c);
  g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.arc(x, y + r * 0.55, r * 0.35, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); }
function trashIcon(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; rr(g, x - r * 0.5, y - r * 0.4, r, r * 1.1, 8); g.stroke(); seg(g, [[x - r * 0.7, y - r * 0.55], [x + r * 0.7, y - r * 0.55]], 6, c); seg(g, [[x - r * 0.2, y - r * 0.75], [x + r * 0.2, y - r * 0.75]], 6, c);
  for (const d of [-0.2, 0.2]) seg(g, [[x + d * r, y - r * 0.2], [x + d * r, y + r * 0.5]], 5, c); }
function eyeOffIcon(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.moveTo(x - r * 0.8, y); g.quadraticCurveTo(x, y - r * 0.75, x + r * 0.8, y); g.quadraticCurveTo(x, y + r * 0.75, x - r * 0.8, y); g.stroke();
  ring(g, x, y, r * 0.22, 6, c); seg(g, [[x - r * 0.7, y + r * 0.6], [x + r * 0.7, y - r * 0.6]], 7, c); }
export function lockIcon(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 7; g.beginPath(); g.arc(x, y - r * 0.15, r * 0.4, Math.PI, 0); g.stroke(); rr(g, x - r * 0.6, y - r * 0.15, r * 1.2, r * 0.9, 12); g.fillStyle = c; g.fill(); circle(g, x, y + r * 0.25, r * 0.12, '#071a33'); }
function flagIcon(g, x, y, r, c) { seg(g, [[x - r * 0.5, y + r * 0.8], [x - r * 0.5, y - r * 0.8]], 7, c); g.fillStyle = c; g.beginPath(); g.moveTo(x - r * 0.45, y - r * 0.78); g.quadraticCurveTo(x, y - r * 0.95, x + r * 0.6, y - r * 0.6); g.lineTo(x + r * 0.6, y); g.quadraticCurveTo(x, y - r * 0.3, x - r * 0.45, y - r * 0.1); g.closePath(); g.fill(); }
function giftIcon(g, x, y, r, c) { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.7, y - r * 0.2, r * 1.4, r, 10); g.stroke(); rr(g, x - r * 0.8, y - r * 0.5, r * 1.6, r * 0.32, 8); g.stroke();
  seg(g, [[x, y - r * 0.5], [x, y + r * 0.8]], 7, c); g.beginPath(); g.ellipse(x - r * 0.25, y - r * 0.68, r * 0.25, r * 0.14, -0.4, 0, 7); g.stroke(); g.beginPath(); g.ellipse(x + r * 0.25, y - r * 0.68, r * 0.25, r * 0.14, 0.4, 0, 7); g.stroke(); }
function peopleIcon(g, x, y, r, c) { for (const d of [-0.55, 0, 0.55]) { ring(g, x + d * r, y - r * 0.3, r * 0.2, 5, c); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(x + d * r, y + r * 0.35, r * 0.3, Math.PI, 0); g.stroke(); } }

// três cards de impulso (s02 e s03 compartilham o layout)
const IMP = [['REBATER', angryIcon, 'rebater'], ['TIRAR DO AR', trashIcon, 'tirar'], ['FINGIR QUE', eyeOffIcon, 'fingir', 'NÃO VIU']];
function impulses(g, t, info, appear, crossAt) {
  const ui = S().ui, c = UI.bpStroke(), x0 = E.W / 2, h = 250, gap = 40, y0 = E.H * 0.25;
  text(g, 'O PRIMEIRO IMPULSO', x0, y0 - 90, { size: 56, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3 });
  IMP.forEach(([l, ic, , l2], i) => {
    const p = appear ? ease.outBack(prog(t, appear[i] - 0.1, appear[i] + 0.3)) : 1; if (p <= 0) return;
    const y = y0 + i * (h + gap), w = E.W - 200;
    g.save(); g.translate(x0, y + h / 2); g.scale(p, p);
    rr(g, -w / 2, -h / 2, w, h, 30); g.fillStyle = alpha(ui.gold, 0.12); g.fill(); g.strokeStyle = alpha(c, 0.8); g.lineWidth = 4; g.stroke();
    ic(g, -w / 2 + 140, 0, 70, ui.gold);
    if (l2) { text(g, l, -w / 2 + 260, -36, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left' }); text(g, l2, -w / 2 + 260, 44, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left' }); }
    else text(g, l, -w / 2 + 260, 4, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left' });
    if (crossAt != null) { const k = prog(t, crossAt + i * 0.12, crossAt + i * 0.12 + 0.3);
      if (k > 0) { g.globalAlpha *= 1; veil(g, k); xMark(g, w / 2 - 75, 0, 42, ui.accent, k); } }
    g.restore();
  });
  function veil(g, k) { rr(g, -(E.W - 200) / 2, -h / 2, E.W - 200, h, 30); g.fillStyle = alpha('#040a16', 0.45 * k); g.fill(); }
}

// s02 — "O primeiro impulso é rebater, pedir para tirar do ar ou fingir que não viu."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const z = 1 + 0.03 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  impulses(g, t, info, [wt('rebater', info, 0.9), wt('tirar', info, 2.0), wt('fingir', info, 3.2)], null);
  g.restore();
} });

// s03 — "Não faça nada disso."
registerShot('s03', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, z = 1.03 + 0.02 * ease.inOut(t / info.dur);
  g.save(); g.translate(E.W / 2, E.H / 2); g.scale(z, z); g.translate(-E.W / 2, -E.H / 2);
  impulses(g, t, info, null, 0.15);
  g.restore();
  const a = ease.outBack(prog(t, 0.45, 0.8));
  if (a > 0) { g.save(); g.translate(E.W / 2, E.H * 0.25 + 3 * 290 + 60); g.scale(a, a);
    text(g, 'NÃO FAÇA NADA DISSO', 0, 0, { size: 70, color: ui.accent, font: FONTS.title, weight: 700, spacing: 3, glow: 22, glowColor: alpha(ui.accent, 0.6) }); g.restore(); }
} });

// s06 — "O sigilo do paciente vem antes de qualquer defesa."  ficha do paciente com linhas borradas + cadeado
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tS = wt('sigilo', info, 0.4), tD = wt('defesa', info, 2.0);
  const cx = E.W / 2, cy = E.H * 0.42, w = 560, h = 700, p = ease.outBack(prog(t, 0, 0.35));
  g.save(); g.translate(cx, cy); g.scale(p, p);
  rr(g, -w / 2, -h / 2, w, h, 30); g.fillStyle = alpha(ui.cream, 0.1); g.fill(); g.strokeStyle = alpha(c, 0.85); g.lineWidth = 5; g.stroke();
  text(g, 'FICHA DO PACIENTE', 0, -h / 2 + 70, { size: 40, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 });
  for (let i = 0; i < 7; i++) { rr(g, -w / 2 + 60, -h / 2 + 150 + i * 72, (w - 120) * [0.8, 0.6, 0.9, 0.5, 0.75, 0.65, 0.4][i], 22, 11); g.fillStyle = alpha(c, 0.35); g.fill(); }
  const k = ease.outBack(prog(t, tS - 0.1, tS + 0.3));
  if (k > 0) { g.save(); g.scale(k, k); circle(g, 0, 40, 150, alpha('#040a16', 0.75)); glow(g, 0, 40, 220, ui.gold, 0.3); lockIcon(g, 0, 50, 120, ui.gold); g.restore(); }
  g.restore();
  text(g, 'SIGILO', cx, cy + h / 2 + 100, { size: 96, color: ui.gold, font: FONTS.title, weight: 700, spacing: 6, glow: 26, glowColor: alpha(ui.gold, 0.7), alpha: ease.out(prog(t, tS, tS + 0.3)) });
  text(g, 'ANTES DE QUALQUER DEFESA', cx, cy + h / 2 + 190, { size: 46, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, tD - 0.3, tD)) });
} });

// balão de conversa
function bubble(g, x, y, w, h, c, tailLeft = true) { rr(g, x - w / 2, y - h / 2, w, h, h * 0.4); g.fillStyle = c; g.fill();
  g.beginPath(); const tx = tailLeft ? x - w * 0.25 : x + w * 0.25; g.moveTo(tx - 20, y + h / 2 - 4); g.lineTo(tx + (tailLeft ? -26 : 26), y + h / 2 + 34); g.lineTo(tx + 24, y + h / 2 - 4); g.fill(); }

// s07 — "Convide para continuar a conversa no particular."  EM PÚBLICO (pessoas) → NO PARTICULAR (1 a 1, cadeado)
registerShot('s07', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tP = wt('particular', info, 1.6);
  const yA = E.H * 0.27, yB = E.H * 0.58, a = ease.out(prog(t, 0, 0.3)), b = ease.outBack(prog(t, tP - 0.2, tP + 0.25));
  g.save(); g.globalAlpha *= a; ring(g, E.W / 2, yA, 120, 5, alpha(c, 0.8)); peopleIcon(g, E.W / 2, yA, 120, ui.cream);
  text(g, 'EM PÚBLICO', E.W / 2, yA + 170, { size: 50, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
  // seta tracejada que desce
  const k = clamp(prog(t, 0.5, tP)); g.setLineDash([14, 14]); seg(g, [[E.W / 2, yA + 220], [E.W / 2, lerp(yA + 220, yB - 160, k)]], 6, alpha(ui.gold, 0.8)); g.setLineDash([]);
  if (b > 0) { g.save(); g.translate(E.W / 2, yB); g.scale(b, b);
    bubble(g, -110, -30, 260, 110, alpha(ui.cream, 0.9), true); bubble(g, 120, 70, 260, 110, alpha(ui.gold, 0.9), false);
    for (let i = 0; i < 3; i++) { circle(g, -170 + i * 60, -30, 12, '#071a33'); circle(g, 60 + i * 60, 70, 12, '#071a33'); }
    circle(g, 0, -150, 56, alpha('#040a16', 0.8)); lockIcon(g, 0, -146, 48, ui.gold);
    g.restore();
    text(g, 'NO PARTICULAR', E.W / 2, yB + 230, { size: 64, color: ui.gold, font: FONTS.title, weight: 700, spacing: 3, glow: 22, glowColor: alpha(ui.gold, 0.6), alpha: clamp(b) }); }
} });

// s08 — "Avaliação falsa? Aí sim, denuncie pelo próprio Google."  card de avaliação com "?" → bandeira DENUNCIAR
registerShot('s08', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tF = wt('falsa', info, 0.6), tD = wt('denuncie', info, 1.9);
  const cx = E.W / 2, cy = E.H * 0.34, w = E.W - 220, h = 360, p = ease.outBack(prog(t, 0, 0.3));
  g.save(); g.translate(cx, cy); g.scale(p, p);
  rr(g, -w / 2, -h / 2, w, h, 30); g.fillStyle = alpha(ui.cream, 0.1); g.fill(); g.strokeStyle = alpha(c, 0.8); g.lineWidth = 4; g.stroke();
  circle(g, -w / 2 + 90, -h / 2 + 90, 44, alpha(c, 0.35)); rr(g, -w / 2 + 160, -h / 2 + 66, 260, 22, 11); g.fillStyle = alpha(c, 0.5); g.fill();
  starRow(g, -w / 2 + 240, -h / 2 + 175, 30, 1, ui.gold, alpha(c, 0.6));
  for (let i = 0; i < 2; i++) { rr(g, -w / 2 + 60, -h / 2 + 240 + i * 50, (w - 120) * (i ? 0.55 : 0.85), 20, 10); g.fillStyle = alpha(c, 0.3); g.fill(); }
  const q = ease.outBack(prog(t, tF - 0.1, tF + 0.25)); if (q > 0) { g.save(); g.translate(w / 2 - 90, -h / 2 + 90); g.scale(q, q); circle(g, 0, 0, 56, ui.accent); text(g, '?', 0, 6, { size: 80, color: '#ffffff', font: FONTS.ui, weight: 900 }); g.restore(); }
  g.restore();
  text(g, 'AVALIAÇÃO FALSA?', cx, cy + h / 2 + 100, { size: 72, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, alpha: ease.out(prog(t, tF - 0.1, tF + 0.2)) });
  const d = ease.outBack(prog(t, tD - 0.15, tD + 0.3));
  if (d > 0) { const y = cy + h / 2 + 300; g.save(); g.translate(cx, y); g.scale(d, d);
    rr(g, -330, -70, 660, 140, 70); g.fillStyle = alpha(ui.gold, 0.2); g.fill(); g.strokeStyle = ui.gold; g.lineWidth = 5; g.stroke();
    flagIcon(g, -230, 0, 50, ui.gold); text(g, 'DENUNCIE', 40, 4, { size: 62, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 3 }); g.restore();
    text(g, 'PELO PRÓPRIO GOOGLE', cx, y + 130, { size: 44, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: clamp(d) }); }
} });

// s11 — "Sem brinde, sem troca."
registerShot('s11', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tB = wt('brinde', info, 0.4), tT = wt('troca', info, 1.1);
  const cx = E.W / 2, cy = E.H * 0.38, p = ease.outBack(prog(t, 0, 0.3));
  g.save(); g.translate(cx, cy); g.scale(p, p); glow(g, 0, 0, 260, ui.gold, 0.2); giftIcon(g, 0, 0, 170, ui.gold); g.restore();
  const k = prog(t, tB, tB + 0.35); if (k > 0) { g.save(); g.translate(cx, cy); ring(g, 0, 0, 230, 14, alpha(ui.accent, clamp(k * 2))); const e = clamp(k * 1.5);
    seg(g, [[-160, -160], [lerp(-160, 160, e), lerp(-160, 160, e)]], 16, ui.accent); g.restore(); }
  text(g, 'SEM BRINDE', cx, cy + 340, { size: 88, color: ui.cream, font: FONTS.title, weight: 700, spacing: 4, alpha: ease.out(prog(t, tB - 0.1, tB + 0.2)) });
  text(g, 'SEM TROCA', cx, cy + 450, { size: 88, color: ui.gold, font: FONTS.title, weight: 700, spacing: 4, glow: 24, glowColor: alpha(ui.gold, 0.6), alpha: ease.out(prog(t, tT - 0.1, tT + 0.2)) });
} });

// s12 — "Reputação também é marketing."  estrelas acendem uma a uma (sem nota), frase
registerShot('s12', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tM = wt('marketing', info, 1.1);
  const cx = E.W / 2, y = E.H * 0.34, r = 70;
  for (let i = 0; i < 5; i++) { const k = ease.outBack(prog(t, 0.05 + i * 0.12, 0.35 + i * 0.12)), x = cx + (i - 2) * r * 2.4;
    star(g, x, y, r, null, alpha(c, 0.5), 6);
    if (k > 0) { g.save(); g.translate(x, y); g.scale(k, k); glow(g, 0, 0, r * 1.6, ui.gold, 0.25); star(g, 0, 0, r, ui.gold); g.restore(); } }
  text(g, 'REPUTAÇÃO', cx, y + 260, { size: 100, color: ui.cream, font: FONTS.title, weight: 700, spacing: 4, alpha: ease.out(prog(t, 0.1, 0.4)) });
  text(g, 'TAMBÉM É', cx, y + 380, { size: 70, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, alpha: ease.out(prog(t, 0.3, 0.6)) });
  text(g, 'MARKETING', cx, y + 500, { size: 110, color: ui.gold, font: FONTS.title, weight: 700, spacing: 5, glow: 30, glowColor: alpha(ui.gold, 0.7), alpha: ease.out(prog(t, tM - 0.15, tM + 0.2)) });
  FX.dust(g, t, { count: 20, color: '#bfe6f8', a: 0.25 });
} });
