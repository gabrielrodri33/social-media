// shots/02_clinica.js — mapa (perto + procurando), recepção no WhatsApp, corrente traz/convence/agenda, encerramento.
// Regras: nenhum número inventado, nenhum logo de terceiro (ícones genéricos).
import { E, V, S, registerShot, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { reception, counterFront } from '../sets/reception.js';
import { clinic, chairX, dentalChair } from '../sets/clinic.js';
import { REC, DENT } from '../cast.js';
import { pop, bubble } from './_ui.js';
import { stepBadge } from './01_paciente.js';

const wt = (w, info, d) => (wordTime(w, info.shot.start) ?? info.shot.start + d) - info.shot.start;
function toothIcon(g, x, y, r, c, lw = 7) {
  g.beginPath(); g.moveTo(x - r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x - r * 0.75, y - r * 0.95, x - r * 0.2, y - r * 0.95, x, y - r * 0.7);
  g.bezierCurveTo(x + r * 0.2, y - r * 0.95, x + r * 0.75, y - r * 0.95, x + r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x + r * 0.65, y + r * 0.1, x + r * 0.45, y + r * 0.9, x + r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x + r * 0.1, y + r * 0.9, x + r * 0.1, y + r * 0.3, x, y + r * 0.3);
  g.bezierCurveTo(x - r * 0.1, y + r * 0.3, x - r * 0.1, y + r * 0.9, x - r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x - r * 0.45, y + r * 0.9, x - r * 0.65, y + r * 0.1, x - r * 0.7, y - r * 0.4);
  g.closePath(); g.strokeStyle = c; g.lineWidth = lw; g.stroke();
}
const searchIcon = (g, x, y, r, c) => { ring(g, x - r * 0.15, y - r * 0.15, r * 0.5, 7, c); seg(g, [[x + r * 0.22, y + r * 0.22], [x + r * 0.6, y + r * 0.6]], 9, c); };
const pageIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.5, y - r * 0.7, r, r * 1.4, r * 0.15); g.stroke();
  for (let i = 0; i < 3; i++) seg(g, [[x - r * 0.3, y - r * 0.35 + i * r * 0.28], [x + r * 0.3, y - r * 0.35 + i * r * 0.28]], 6, c); rr(g, x - r * 0.3, y + r * 0.35, r * 0.6, r * 0.2, r * 0.1); g.fillStyle = c; g.fill(); };
const chatIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.65, y - r * 0.5, r * 1.3, r * 0.9, r * 0.3); g.stroke();
  g.beginPath(); g.moveTo(x - r * 0.3, y + r * 0.4); g.lineTo(x - r * 0.45, y + r * 0.7); g.lineTo(x, y + r * 0.4); g.stroke();
  for (let i = -1; i <= 1; i++) circle(g, x + i * r * 0.3, y - r * 0.05, r * 0.08, c); };

// s04 — "entre os primeiros resultados, para quem está perto e procurando agora."  mapa genérico do bairro
registerShot('s04', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, c = UI.bpStroke(), tP = wt('perto', info, 2.5), tA = wt('procurando', info, 2.9);
  const cx = E.W / 2, cy = E.H * 0.47, z = 1 + 0.04 * ease.inOut(t / info.dur);
  g.save(); g.translate(cx, cy); g.scale(z, z); g.translate(-cx, -cy);
  for (let i = -5; i <= 5; i++) { seg(g, [[cx + i * 170, cy - 760], [cx + i * 170 + 60, cy + 760]], 3, alpha(c, 0.18)); seg(g, [[cx - 700, cy + i * 160], [cx + 700, cy + i * 160 - 40]], 3, alpha(c, 0.18)); }
  text(g, 'OS PRIMEIROS RESULTADOS', cx, E.H * 0.235, { size: 50, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, 0, 0.3)) });
  const R = 360 * ease.out(prog(t, tP - 0.2, tP + 0.5));
  if (R > 0) { circle(g, cx, cy, R, alpha(ui.gold, 0.1)); g.setLineDash([16, 14]); ring(g, cx, cy, R, 4, alpha(ui.gold, 0.8)); g.setLineDash([]); }
  const pts = [[-0.55, -0.4, 1], [0.45, -0.55, 0], [0.6, 0.3, 1], [-0.3, 0.55, 1], [0.1, 0.15, 0], [-1.6, -0.9, 0], [1.5, 0.9, 1], [-1.4, 1.1, 0], [1.3, -1.2, 0]];
  pts.forEach(([dx, dy, busca], i) => { const x = cx + dx * 360, y = cy + dy * 360, inside = Math.hypot(dx, dy) < 1, on = inside && busca && t > tA + i * 0.05;
    const p = pop(t, 0.15 + i * 0.06); if (p <= 0) return; g.save(); g.translate(x, y); g.scale(Math.min(1, p), Math.min(1, p));
    circle(g, 0, -26, 16, on ? ui.gold : alpha(c, 0.6)); g.beginPath(); g.arc(0, 18, 28, Math.PI, 0); g.fillStyle = on ? ui.gold : alpha(c, 0.6); g.fill();
    if (on) { glow(g, 0, 0, 90, ui.gold, 0.25); searchIcon(g, 44, -50, 34, ui.gold); } g.restore(); });
  const pc = pop(t, 0.1); g.save(); g.translate(cx, cy); g.scale(Math.min(1, pc), Math.min(1, pc));
  circle(g, 0, 0, 72, '#0b2a4f'); ring(g, 0, 0, 72, 6, ui.gold); toothIcon(g, 0, 2, 42, ui.gold); g.restore();
  g.restore();
  text(g, 'PERTO', cx - 250, E.H * 0.71, { size: 66, color: ui.gold, font: FONTS.title, weight: 700, spacing: 3, glow: 18, glowColor: alpha(ui.gold, 0.6), alpha: ease.out(prog(t, tP - 0.1, tP + 0.25)) });
  text(g, '+', cx + 10, E.H * 0.71, { size: 66, color: ui.cream, font: FONTS.title, weight: 700, alpha: ease.out(prog(t, tA - 0.2, tA + 0.1)) });
  text(g, 'PROCURANDO', cx + 260, E.H * 0.71, { size: 56, color: ui.gold, font: FONTS.title, weight: 700, spacing: 2, glow: 18, glowColor: alpha(ui.gold, 0.6), alpha: ease.out(prog(t, tA - 0.1, tA + 0.25)) });
} });

// s07 — "No WhatsApp, a recepção da clínica tira as dúvidas e marca a avaliação."
registerShot('s07', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.06 * k, x: 20 - 30 * k, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  const s = V(1.7, 1.85), x = CX - V(60, 70), tT = wt('tira', info, 2.0), tM = wt('marca', info, 3.0);
  layer(g, cam, 1, (g) => {
    const typing = { ...POSES.holdFront, hF: [40, -150 + (Math.floor(t * 8) % 2) * 4], hB: [34, -152 + (Math.floor(t * 8 + 1) % 2) * 4] };
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: REC, pose: breathe(typing, t), expr: t > tM ? 'happy' : 'smile', look: [0.8, 0.4], rim: { color: M.rim, dir: [-1, -0.4] }, blink: (t % 2.9) > 2.8 });
    counterFront(g, CX, GY, M);
  });
  const ui = S().ui, bx = 90, bw = E.W - 180;
  bubble(g, bx, E.H * 0.2, bw - 120, ['Oi! Vi o anúncio e quero', 'agendar uma avaliação.'], false, pop(t, 0.3));
  bubble(g, bx + 120, E.H * 0.2 + 170, bw - 120, ['Claro! Tenho quinta às 10h', 'ou sexta às 15h. Pode ser?'], true, pop(t, tT));
  const c = pop(t, tM); if (c > 0) { const cx = E.W / 2, cy = E.H * 0.2 + 400; g.save(); g.globalAlpha *= Math.min(1, c); g.translate(cx, cy); g.scale(0.85 + 0.15 * Math.min(1, c), 0.85 + 0.15 * Math.min(1, c));
    rr(g, -330, -66, 660, 132, 30); g.fillStyle = ui.card; g.fill(); g.strokeStyle = ui.cardLine; g.lineWidth = 3; g.stroke();
    ring(g, -270, 0, 32, 6, ui.good); seg(g, [[-286, 0], [-274, 12], [-254, -12]], 6, ui.good);
    text(g, 'AVALIAÇÃO MARCADA', 45, 4, { size: 42, color: ui.cream, font: FONTS.ui, weight: 900 }); g.restore();
    FX.sparkle(g, cx + 300, cy - 60, 26, ui.gold, 0.8 * (1 - clamp((t - tM - 0.4) / 1))); }
  stepBadge(g, '3 · WHATSAPP', ease.out(prog(t, 0.05, 0.35)));
  FX.dust(g, t, { count: 25, color: '#dff6ff', a: 0.22 });
} });

// corrente: 3 elos verticais
const NODES = [['ANÚNCIO', 'TRAZ', searchIcon], ['PÁGINA', 'CONVENCE', pageIcon], ['WHATSAPP', 'AGENDA', chatIcon]];
function chain(g, t, times, o = {}) {
  const ui = S().ui, c = UI.bpStroke(), x = E.W / 2 - 170, y0 = E.H * 0.22, gap = V(300, 310), R = 100;
  NODES.forEach(([lab, verb, ic], i) => { const at = times[i], p = pop(t, at - 0.15); if (p <= 0) return; const y = y0 + i * gap;
    const bad = o.bad === i, col = bad ? ui.accent : ui.gold;
    if (i > 0) { const q = clamp((t - (at - 0.3)) / 0.3); const y1 = y - gap + R + 10, y2 = y1 + (gap - 2 * R - 20) * q;
      if (o.broken === i) { seg(g, [[x, y1], [x, y1 + (gap - 2 * R) * 0.35]], 8, alpha(ui.accent, 0.9)); seg(g, [[x, y2 - (gap - 2 * R) * 0.35], [x, y2]], 8, alpha(ui.accent, 0.9)); }
      else seg(g, [[x, y1], [x, y2]], 8, alpha(o.glow ? ui.gold : c, o.glow ? 0.95 : 0.6)); }
    g.save(); g.translate(x, y); g.scale(Math.min(1, p), Math.min(1, p)); circle(g, 0, 0, R, '#0b2a4f'); ring(g, 0, 0, R, 6, col); if (o.glow) glow(g, 0, 0, R * 1.7, col, 0.25); ic(g, 0, 0, R * 0.55, col); g.restore();
    text(g, lab, x + R + 40, y - 30, { size: 40, color: alpha(ui.cream, 0.85 * Math.min(1, p)), font: FONTS.ui, weight: 900, align: 'left', spacing: 2 });
    text(g, verb, x + R + 40, y + 34, { size: 64, color: col, font: FONTS.title, weight: 700, align: 'left', spacing: 2, glow: 18, glowColor: alpha(col, 0.6), alpha: Math.min(1, p) }); });
}
// s08 — "O anúncio traz. A página convence. O WhatsApp agenda."
registerShot('s08', { draw(g, t, info) {
  UI.blueprint(g); chain(g, t, [wt('traz', info, 0.5), wt('convence', info, 1.6), wt('agenda', info, 3.0)]);
  FX.dust(g, t, { count: 18, color: '#bfe6f8', a: 0.22 });
} });
// s09 — "Cada parte tem uma função, e nenhuma pode falhar."  elos acendem; no "falhar" o do meio quebra e pisca
registerShot('s09', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tN = wt('nenhuma', info, 1.9), tF = wt('falhar', info, 2.5);
  const broken = t > tN && t < tF + 0.6 && Math.floor((t - tN) * 6) % 2 === 0;
  chain(g, t, [-1, -1, -1], { glow: t < tN, broken: broken ? 2 : -1, bad: broken ? 2 : -1 });
  const a = ease.out(prog(t, tF - 0.25, tF + 0.15));
  text(g, 'NENHUMA', E.W / 2, E.H * 0.65, { size: 70, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, alpha: a });
  text(g, 'PODE FALHAR', E.W / 2, E.H * 0.65 + 95, { size: 86, color: ui.accent, font: FONTS.title, weight: 700, spacing: 3, glow: 22, glowColor: alpha(ui.accent, 0.6), alpha: a });
} });

// s10 — "Quer montar esse caminho na sua clínica?"  dentista pensa; os 3 ícones aparecem no ar
registerShot('s10', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.05 * k, x: -15 * k, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(150, 200), GY, V(1.0, 1.15), M, t);
    drawFigure(g, { x: E.W / 2 - V(220, 180), y: GY, s: V(1.4, 1.5), facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES.think]]), t), expr: 'thinking', look: [0.3, -0.8], rim: { color: M.rim, dir: [-1, -0.4], w: 4.5 }, blink: (t % 2.6) > 2.5 });
  });
  veil(g, '#040a16', 0.2);
  const ui = S().ui, y = E.H * 0.24, icons = [searchIcon, pageIcon, chatIcon];
  icons.forEach((ic, i) => { const p = pop(t, 0.3 + i * 0.3); if (p <= 0) return; const x = E.W / 2 + (i - 1) * 260;
    g.save(); g.translate(x, y); g.scale(Math.min(1, p), Math.min(1, p)); circle(g, 0, 0, 80, '#0b2a4f'); ring(g, 0, 0, 80, 5, ui.gold); ic(g, 0, 0, 44, ui.gold); g.restore();
    if (i < 2 && t > 0.6 + i * 0.3) { g.setLineDash([10, 10]); seg(g, [[x + 90, y], [x + 170, y]], 4, alpha(ui.gold, 0.8)); g.setLineDash([]); } });
  text(g, '?', E.W / 2 - V(80, 60), E.H * 0.44 + 8 * Math.sin(t * 4), { size: 150 * Math.min(1, pop(t, 0.9)), color: ui.gold, glow: 24, glowColor: alpha(ui.gold, 0.6) });
  FX.dust(g, t, { count: 25, color: '#dff6ff', a: 0.25 });
} });

// s11 — "Chame a Nexora no WhatsApp."  dentista acena; pílula verde; topo livre p/ logo oficial (overlay depois)
registerShot('s11', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: 20 * k, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(120, 170), GY, V(1.0, 1.15), M, t);
    drawFigure(g, { x: E.W / 2 - V(200, 170), y: GY, s: V(1.4, 1.5), facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES.wave], [1.8, POSES.relaxed]]), t), expr: 'smile', rim: { color: M.rim, dir: [-1, -0.4], w: 4.5 }, blink: (t % 2.9) > 2.8 });
  });
  veil(g, '#040a16', 0.25);
  const ui = S().ui, sp = ease.outBack(prog(t, 0.2, 0.7)), y = E.H * 0.40;
  g.save(); g.translate(E.W / 2, y); g.scale(sp, sp);
  rr(g, -V(330, 390), -V(56, 64), V(660, 780), V(112, 128), V(56, 64)); g.fillStyle = '#1fae5b'; g.fill();
  glow(g, 0, 0, V(400, 460), '#1fae5b', 0.25);
  text(g, 'CHAME NO WHATSAPP', 0, 4, { size: V(46, 54), color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 2 });
  g.restore();
  text(g, 'LINK NA BIO', E.W / 2, y + V(120, 140), { size: V(44, 50), color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, 0.9, 1.3)) });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });
