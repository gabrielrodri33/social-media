// nexora-kit/ui.js — peças compartilhadas pelos vídeos animados da Nexora (importar de '/nexora-kit/ui.js').
// Regras: nenhum logo desenhado (nem de terceiro: Google/WhatsApp/Instagram = ícone genérico + texto); nenhum número inventado.
import { E, V, S, layer, blurLayer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { clinic, chairX, dentalChair } from './sets/clinic.js';
import { home, sofa } from './sets/home.js';
import { reception, counterFront } from './sets/reception.js';
import { PAT, DENT, REC } from './cast.js';

export const pop = (t, at) => ease.outBack(prog(t, at, at + 0.3));
export const fadeIn = (t, at, d = 0.3) => ease.out(prog(t, at, at + d));
// tempo da palavra dentro do shot (prefixo sem acento: 'pgina' para "página"); fb = fallback em s
export const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;
export const blink = (t, p = 2.7) => (t % p) > p - 0.1;

// ---------- celular / chat ----------
export const PH = { w: 660, h: 1160 };
export function phone(g, cx, cy, w, h, drawScreen) {
  rr(g, cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28, 56); g.fillStyle = '#05080f'; g.fill();
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 44); g.clip(); g.fillStyle = '#0d1a2e'; g.fillRect(cx - w / 2, cy - h / 2, w, h); drawScreen(g, cx - w / 2, cy - h / 2, w, h); g.restore();
  glow(g, cx, cy, w * 1.1, '#7fdcff', 0.12);
}
export function chatHeader(g, x, y, w, name, sub = null) {
  g.fillStyle = '#12304f'; g.fillRect(x, y, w, 120); circle(g, x + 70, y + 66, 32, alpha('#eaf4fb', 0.3));
  text(g, name, x + 120, y + (sub ? 52 : 68), { size: 36, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
  if (sub) text(g, sub, x + 120, y + 92, { size: 24, color: alpha('#eaf4fb', 0.6), font: FONTS.ui, weight: 700, align: 'left' });
}
// bolha: lines = array de strings; out = mensagem da clínica (direita, ciano)
export function bubble(g, x, y, w, lines, out, k = 1, time = null, size = 34) {
  if (k <= 0) return 0;
  const lh = size * 1.35, h = lines.length * lh + 40 + (time ? 26 : 0);
  g.save(); g.globalAlpha *= Math.min(1, k); g.translate(0, (1 - Math.min(1, k)) * 30);
  rr(g, x, y, w, h, 30); g.fillStyle = out ? S().ui.gold : '#1d3d63'; g.fill();
  lines.forEach((ln, i) => text(g, ln, x + 26, y + 20 + size * 0.65 + i * lh, { size, color: out ? '#071a33' : '#eaf4fb', font: FONTS.ui, weight: out ? 800 : 600, align: 'left' }));
  if (time) text(g, time, x + w - 24, y + h - 22, { size: 22, color: out ? 'rgba(7,26,51,.6)' : 'rgba(234,244,251,.55)', font: FONTS.ui, weight: 800, align: 'right' });
  g.restore(); return h;
}
export function typing(g, x, y, t, k = 1) {   // "digitando…" (3 pontos)
  if (k <= 0) return; g.save(); g.globalAlpha *= Math.min(1, k);
  rr(g, x, y, 150, 70, 30); g.fillStyle = '#1d3d63'; g.fill();
  for (let i = 0; i < 3; i++) circle(g, x + 45 + i * 30, y + 35 - 6 * Math.max(0, Math.sin(t * 8 - i)), 9, alpha('#eaf4fb', 0.8));
  g.restore();
}
export function handUnder(g, cx, cy, h, sleeve = PAT.color) {
  seg(g, [[cx + 120, cy + h * 0.56], [cx + 170, E.H + 200]], 150, S().ink);
  seg(g, [[cx + 90, cy + h * 0.62], [cx + 190, E.H + 300]], 190, sleeve);
}
export function searchBar(g, x, y, w, str, caret) {
  rr(g, x + 40, y + 110, w - 80, 100, 50); g.fillStyle = '#eaf4fb'; g.fill();
  g.strokeStyle = '#0d1a2e'; g.lineWidth = 6; g.beginPath(); g.arc(x + 105, y + 158, 20, 0, 7); g.stroke(); seg(g, [[x + 120, y + 173], [x + 138, y + 191]], 7, '#0d1a2e');
  text(g, str + (caret ? '|' : ''), x + 150, y + 162, { size: 36, color: '#0d1a2e', font: FONTS.ui, weight: 800, align: 'left' });
}
// resultado de busca genérico. o = { title, tag, lit, stars (0..5 desenhadas, sem número), lines }
export function result(g, x, y, w, o = {}, k = 1) {
  if (k <= 0) return; const ui = S().ui; g.save(); g.globalAlpha *= Math.min(1, k);
  rr(g, x + 40, y, w - 80, 170, 26); g.fillStyle = o.lit ? alpha(ui.gold, 0.25) : alpha('#eaf4fb', 0.08); g.fill();
  if (o.lit) { g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke(); }
  if (o.dim) { g.fillStyle = alpha('#0d1a2e', 0.5); rr(g, x + 40, y, w - 80, 170, 26); g.fill(); }
  if (o.tag) text(g, o.tag, x + 80, y + 40, { size: 24, color: ui.gold, font: FONTS.ui, weight: 900, align: 'left', spacing: 1 });
  text(g, o.title || 'Clínica odontológica', x + 80, y + (o.tag ? 88 : 70), { size: 36, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
  if (o.stars) starRow(g, x + 110, y + 130, 14, o.stars, ui.gold, alpha('#eaf4fb', 0.3), 'left');
  else { rr(g, x + 80, y + (o.tag ? 122 : 108), w * 0.5, 14, 7); g.fillStyle = alpha('#eaf4fb', 0.25); g.fill(); }
  g.restore();
}
export const tap = (g, x, y, t, at) => { if (t < at) return; const r = clamp((t - at) / 0.45); g.strokeStyle = alpha('#ffffff', 1 - r); g.lineWidth = 6; g.beginPath(); g.arc(x, y, 30 + 90 * r, 0, 7); g.stroke(); };

// ---------- selos e textos ----------
export function stepBadge(g, str, a, y = V(180, 300)) { if (a <= 0) return; const ui = S().ui;
  g.save(); g.globalAlpha *= a; const w = Math.max(600, str.length * 34); rr(g, E.W / 2 - w / 2, y - 50, w, 100, 50); g.fillStyle = alpha('#071a33', 0.85); g.fill(); g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke();
  text(g, str, E.W / 2, y, { size: 46, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 3 }); g.restore(); }
// linhas grandes centralizadas: rows = [[str, {gold, size}], ...] com tempo de entrada
export function bigText(g, rows, y0, t) {
  const ui = S().ui; let y = y0;
  rows.forEach(([str, o = {}]) => { const sz = o.size || 86, a = fadeIn(t, o.at ?? 0, 0.3);
    if (a > 0) text(g, str, E.W / 2, y + (1 - a) * 20, { size: sz, color: o.gold ? ui.gold : o.red ? ui.accent : ui.cream, font: FONTS.title, weight: 700, spacing: 2, alpha: a, ...(o.gold || o.red ? { glow: 20, glowColor: alpha(o.red ? ui.accent : ui.gold, 0.6) } : {}) });
    y += sz * 1.25; });
}
export function card(g, cx, cy, w, h, k, draw) {
  if (k <= 0) return; const ui = S().ui, s = 0.85 + 0.15 * Math.min(1, k);
  g.save(); g.globalAlpha *= Math.min(1, k); g.translate(cx, cy); g.scale(s, s);
  rr(g, -w / 2, -h / 2, w, h, 30); g.fillStyle = ui.card; g.fill(); g.strokeStyle = ui.cardLine; g.lineWidth = 3; g.stroke();
  draw(g, w, h); g.restore();
}
export function pill(g, cx, cy, str, k, color = '#1fae5b', w = 700) {
  if (k <= 0) return; g.save(); g.translate(cx, cy); g.scale(k, k);
  rr(g, -w / 2, -62, w, 124, 62); g.fillStyle = color; g.fill(); glow(g, 0, 0, w * 0.6, color, 0.25);
  text(g, str, 0, 4, { size: 50, color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 2 }); g.restore();
}

// ---------- ícones genéricos ----------
export function toothIcon(g, x, y, r, c, lw = 7) {
  g.beginPath(); g.moveTo(x - r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x - r * 0.75, y - r * 0.95, x - r * 0.2, y - r * 0.95, x, y - r * 0.7);
  g.bezierCurveTo(x + r * 0.2, y - r * 0.95, x + r * 0.75, y - r * 0.95, x + r * 0.7, y - r * 0.4);
  g.bezierCurveTo(x + r * 0.65, y + r * 0.1, x + r * 0.45, y + r * 0.9, x + r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x + r * 0.1, y + r * 0.9, x + r * 0.1, y + r * 0.3, x, y + r * 0.3);
  g.bezierCurveTo(x - r * 0.1, y + r * 0.3, x - r * 0.1, y + r * 0.9, x - r * 0.3, y + r * 0.9);
  g.bezierCurveTo(x - r * 0.45, y + r * 0.9, x - r * 0.65, y + r * 0.1, x - r * 0.7, y - r * 0.4);
  g.closePath(); g.strokeStyle = c; g.lineWidth = lw; g.stroke();
}
export const searchIcon = (g, x, y, r, c) => { ring(g, x - r * 0.15, y - r * 0.15, r * 0.5, 7, c); seg(g, [[x + r * 0.22, y + r * 0.22], [x + r * 0.6, y + r * 0.6]], 9, c); };
export const chatIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.65, y - r * 0.5, r * 1.3, r * 0.9, r * 0.3); g.stroke();
  g.beginPath(); g.moveTo(x - r * 0.3, y + r * 0.4); g.lineTo(x - r * 0.45, y + r * 0.7); g.lineTo(x, y + r * 0.4); g.stroke();
  for (let i = -1; i <= 1; i++) circle(g, x + i * r * 0.3, y - r * 0.05, r * 0.08, c); };
export const pageIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.5, y - r * 0.7, r, r * 1.4, r * 0.15); g.stroke();
  for (let i = 0; i < 3; i++) seg(g, [[x - r * 0.3, y - r * 0.35 + i * r * 0.28], [x + r * 0.3, y - r * 0.35 + i * r * 0.28]], 6, c); };
export const clockIcon = (g, x, y, r, c, a = 0) => { ring(g, x, y, r * 0.7, 7, c); seg(g, [[x, y], [x, y - r * 0.45]], 7, c); seg(g, [[x, y], [x + Math.cos(a) * r * 0.38, y + Math.sin(a) * r * 0.38]], 7, c); };
export const checkIcon = (g, x, y, r, c) => { ring(g, x, y, r, Math.max(4, r * 0.18), c); seg(g, [[x - r * 0.45, y], [x - r * 0.1, y + r * 0.35], [x + r * 0.5, y - r * 0.35]], Math.max(4, r * 0.18), c); };
export const xIcon = (g, x, y, r, c) => { ring(g, x, y, r, Math.max(4, r * 0.18), c); seg(g, [[x - r * 0.4, y - r * 0.4], [x + r * 0.4, y + r * 0.4]], Math.max(4, r * 0.18), c); seg(g, [[x + r * 0.4, y - r * 0.4], [x - r * 0.4, y + r * 0.4]], Math.max(4, r * 0.18), c); };
export const pinIcon = (g, x, y, r, c) => { g.beginPath(); g.arc(x, y - r * 0.2, r * 0.5, Math.PI * 0.85, Math.PI * 2.15); g.lineTo(x, y + r * 0.75); g.closePath(); g.strokeStyle = c; g.lineWidth = 7; g.stroke(); circle(g, x, y - r * 0.2, r * 0.17, c); };
export const phoneIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.38, y - r * 0.7, r * 0.76, r * 1.4, r * 0.15); g.stroke(); circle(g, x, y + r * 0.5, r * 0.08, c); };
export const calIcon = (g, x, y, r, c) => { g.strokeStyle = c; g.lineWidth = 7; rr(g, x - r * 0.65, y - r * 0.5, r * 1.3, r * 1.15, r * 0.12); g.stroke(); seg(g, [[x - r * 0.65, y - r * 0.18], [x + r * 0.65, y - r * 0.18]], 6, c);
  seg(g, [[x - r * 0.35, y - r * 0.7], [x - r * 0.35, y - r * 0.38]], 7, c); seg(g, [[x + r * 0.35, y - r * 0.7], [x + r * 0.35, y - r * 0.38]], 7, c); };
export const heartIcon = (g, x, y, r, c, fill = false) => { g.beginPath(); g.moveTo(x, y + r * 0.6); g.bezierCurveTo(x - r * 1.1, y - r * 0.1, x - r * 0.5, y - r * 0.9, x, y - r * 0.35); g.bezierCurveTo(x + r * 0.5, y - r * 0.9, x + r * 1.1, y - r * 0.1, x, y + r * 0.6); g.closePath(); if (fill) { g.fillStyle = c; g.fill(); } else { g.strokeStyle = c; g.lineWidth = 7; g.stroke(); } };
export function star(g, x, y, r, fill, stroke = null, lw = 5) {
  g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr2 = i % 2 ? r * 0.45 : r; g.lineTo(x + Math.cos(a) * rr2, y + Math.sin(a) * rr2); } g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw; g.stroke(); }
}
export function starRow(g, x, y, r, n, on, off, align = 'center') { const x0 = align === 'left' ? x : x - r * 2.3 * 2; for (let i = 0; i < 5; i++) star(g, x0 + i * r * 2.3, y, r, i < n ? on : null, i < n ? null : off, r * 0.14); }
export function iconDisc(g, x, y, R, ic, k = 1, col = S().ui.gold, glowOn = false) {
  if (k <= 0) return; g.save(); g.translate(x, y); g.scale(Math.min(1, k), Math.min(1, k)); circle(g, 0, 0, R, '#0b2a4f'); ring(g, 0, 0, R, 6, col); if (glowOn) glow(g, 0, 0, R * 1.7, col, 0.25); ic(g, 0, 0, R * 0.55, col); g.restore();
}

// ---------- encerramento padrão: dentista na clínica + pílula (ou texto) + topo livre p/ logo ----------
// o = { pill: 'PEÇA O DIAGNÓSTICO', sub: 'LINK NA BIO', pillColor, pose: 'wave' }
export function endScene(g, t, info, o = {}) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: 20 * k, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(120, 170), GY, V(1.0, 1.15), M, t);
    drawFigure(g, { x: E.W / 2 - V(200, 260), y: GY, s: V(1.4, 1.5), facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES[o.pose || 'wave']], [1.8, POSES.relaxed]]), t), expr: 'smile', rim: { color: M.rim, dir: [-1, -0.4], w: 4.5 }, blink: blink(t, 2.9) });
  });
  veil(g, '#040a16', 0.28);
  const ui = S().ui, y = E.H * 0.465;
  if (o.pill) pill(g, E.W / 2, y, o.pill, ease.outBack(prog(t, 0.2, 0.7)), o.pillColor || '#1fae5b', o.pillW || 760);
  if (o.sub) text(g, o.sub, E.W / 2, y + (o.pill ? 125 : 0), { size: o.pill ? 48 : 64, color: o.pill ? ui.cream : ui.gold, font: o.pill ? FONTS.ui : FONTS.title, weight: o.pill ? 900 : 700, spacing: 3, alpha: fadeIn(t, o.pill ? 0.9 : 0.3, 0.4) });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
}

// ---------- cenas-base com personagem ----------
// paciente no sofá à noite mexendo no celular. o = { dx, expr, phone:false, pose }
export function patientSofa(g, t, cam, o = {}) {
  const { GY, M } = home(g, t, cam);
  const s = V(1.5, 1.6), x = E.W / 2 + (o.dx ?? -V(60, 40));
  layer(g, cam, 1, (g) => {
    sofa(g, x + 20, GY, s, M);
    const withPhone = o.phone !== false;
    const pose = o.pose || (withPhone ? { ...POSES.sit, eF: [22, -122], hF: [36, -150], eB: [12, -118], hB: [30, -148] } : POSES.sit);
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: PAT, pose: breathe(pose, t), expr: o.expr || 'neutral', look: o.look || [0.6, 0.5], rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: blink(t, 2.4) });
    if (withPhone) { const px = x + 36 * s, py = GY - 18 * s - 158 * s;
      g.save(); g.translate(px, py); g.rotate(-0.25); rr(g, -14 * s, -24 * s, 28 * s, 48 * s, 6 * s); g.fillStyle = '#05080f'; g.fill(); rr(g, -11 * s, -20 * s, 22 * s, 40 * s, 4 * s); g.fillStyle = '#7fdcff'; g.fill(); g.restore();
      glow(g, px, py, 90 * s, '#7fdcff', 0.25); }
  });
  return { GY, M, x, s };
}
// recepcionista no balcão. o = { typing:true, pose, expr, look, empty }
export function recDesk(g, t, cam, o = {}) {
  const { GY, CX, M } = reception(g, t, cam, o);
  const s = V(1.7, 1.85), x = CX - V(60, 70);
  layer(g, cam, 1, (g) => {
    if (!o.empty) {
      const typ = { ...POSES.holdFront, hF: [40, -150 + (Math.floor(t * 8) % 2) * 4], hB: [34, -152 + (Math.floor(t * 8 + 1) % 2) * 4] };
      const pose = o.pose || (o.typing === false ? POSES.stand : typ);
      drawFigure(g, { x, y: GY, s, facing: 1, outfit: REC, pose: breathe(pose, t), expr: o.expr || 'smile', look: o.look || [0.8, 0.4], rim: { color: M.rim, dir: [-1, -0.4] }, blink: blink(t, 2.9) });
    }
    counterFront(g, CX, GY, M);
  });
  return { GY, CX, M, x, s };
}
export const bgHome = (g, t, x = 0) => { blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200, x })); veil(g, '#040a16', 0.38); };
export const bgRec = (g, t, x = 0) => { blurLayer(g, 14, (g) => reception(g, t, { z: 1.5, y: -150, x })); veil(g, '#040a16', 0.4); };
