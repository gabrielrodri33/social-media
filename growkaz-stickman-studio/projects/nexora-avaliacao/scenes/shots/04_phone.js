// shots/04_phone.js — celular genérico (sem logo nem interface de terceiro): avaliação de 1 estrela, resposta digitada, próximo paciente lendo.
import { E, V, S, registerShot, blurLayer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { bigFace } from '/engine/rig2d.js';
import { street } from '../sets/street.js';
import { clinic } from '../sets/clinic.js';
import { DENT, READER } from '../cast.js';
import { star, starRow } from './01_info.js';

const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;
const INK = '#0d1a2e', PAPER = '#eaf4fb';

function phone(g, cx, cy, w, h, drawScreen) {
  rr(g, cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28, 56); g.fillStyle = '#05080f'; g.fill();
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 44); g.clip(); g.fillStyle = '#0d1a2e'; g.fillRect(cx - w / 2, cy - h / 2, w, h); drawScreen(g, cx - w / 2, cy - h / 2, w, h); g.restore();
  glow(g, cx, cy, w * 1.1, '#7fdcff', 0.12);
}
function handUnder(g, cx, cy, h, sleeve = '#ebe7f0') {
  const ink = S().ink;
  seg(g, [[cx + 40, cy + h * 0.38], [cx + 140, E.H + 200]], 150, ink);
  seg(g, [[cx + 90, cy + h * 0.62], [cx + 190, E.H + 300]], 190, sleeve);
}
// card de avaliação genérico: avatar, nome em barra, estrelas (1 de 5), texto em barras
function reviewCard(g, x, y, w, pulse = 0) {
  const ui = S().ui; rr(g, x, y, w, 300, 28); g.fillStyle = PAPER; g.fill();
  circle(g, x + 70, y + 70, 38, '#b9c9da'); rr(g, x + 128, y + 50, w * 0.4, 20, 10); g.fillStyle = '#9fb2c6'; g.fill();
  for (let i = 0; i < 5; i++) { const sx = x + 60 + i * 66, sy = y + 150, r = 26;
    if (i === 0) { if (pulse > 0) glow(g, sx, sy, 70, ui.accent, 0.5 * pulse); star(g, sx, sy, r * (1 + 0.25 * pulse), '#f2b632'); }
    else star(g, sx, sy, r, null, '#b9c9da', 4); }
  for (let i = 0; i < 2; i++) { rr(g, x + 40, y + 210 + i * 40, (w - 80) * (i ? 0.5 : 0.85), 16, 8); g.fillStyle = '#c9d6e3'; g.fill(); }
}

// s01 — "Chegou uma avaliação de uma estrela no Google da sua clínica."
registerShot('s01', { draw(g, t, info) {
  blurLayer(g, 14, (g) => clinic(g, t, { z: 1.5, y: -150 })); veil(g, '#040a16', 0.4);
  const ui = S().ui, tE = wt('estrela', info, 1.3);
  const cx = E.W / 2, cy = E.H * 0.46 - 16 * ease.inOut(t / info.dur), w = 640, h = 1140;
  const shake = t > 0.5 && t < 1.0 ? Math.sin(t * 90) * 6 : 0;
  phone(g, cx + shake, cy, w, h, (g, x, y, w, h) => {
    text(g, 'Avaliações da sua clínica', x + w / 2, y + 120, { size: 36, color: PAPER, font: FONTS.ui, weight: 900 });
    const p = ease.outBack(prog(t, 0.45, 0.85));
    if (p > 0) { g.save(); g.translate(x + w / 2, y + 230); g.scale(p, p); rr(g, -150, -34, 300, 68, 34); g.fillStyle = ui.accent; g.fill();
      text(g, 'NOVA', 0, 4, { size: 36, color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 3 }); g.restore(); }
    const q = ease.out(prog(t, 0.7, 1.1));
    if (q > 0) { g.save(); g.globalAlpha *= q; g.translate(0, 40 * (1 - q)); reviewCard(g, x + 40, y + 300, w - 80, t > tE ? Math.max(0, Math.sin((t - tE) * 6)) : 0); g.restore(); }
    for (let i = 0; i < 2; i++) { const yy = y + 650 + i * 220; rr(g, x + 40, yy, w - 80, 190, 28); g.fillStyle = alpha(PAPER, 0.1); g.fill(); starRow(g, x + 200, yy + 70, 18, 5, alpha('#f2b632', 0.5), alpha(PAPER, 0.3)); }
  });
  handUnder(g, cx + shake, cy, h);
} });

// s05 — "Agradeça o retorno, sem discutir e sem expor nada do atendimento."  resposta sendo digitada + chips ✓/✕
const REPLY = ['Olá! Obrigado pelo retorno.', 'Sentimos muito pela', 'sua experiência.'];
function chip(g, x, y, ok, label, a) {
  if (a <= 0) return; const ui = S().ui, c = ok ? ui.good : ui.accent; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(0.8 + 0.2 * clamp(a), 0.8 + 0.2 * clamp(a));
  rr(g, -250, -46, 500, 92, 46); g.fillStyle = alpha(c, 0.22); g.fill(); g.strokeStyle = c; g.lineWidth = 4; g.stroke();
  if (ok) seg(g, [[-200, 0], [-186, 14], [-160, -14]], 7, c); else { seg(g, [[-198, -14], [-170, 14]], 7, c); seg(g, [[-170, -14], [-198, 14]], 7, c); }
  text(g, label, -130, 4, { size: 40, color: PAPER, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 }); g.restore();
}
registerShot('s05', { draw(g, t, info) {
  blurLayer(g, 14, (g) => clinic(g, t, { z: 1.5, y: -150 })); veil(g, '#040a16', 0.45);
  const tA = wt('agradea', info, 0.1), tD = wt('discutir', info, 1.6), tX = wt('expor', info, 2.6);
  const cx = E.W / 2, cy = E.H * 0.46 - 12 * ease.inOut(t / info.dur), w = 640, h = 1140;
  phone(g, cx, cy, w, h, (g, x, y, w, h) => {
    g.save(); g.globalAlpha *= 0.6; reviewCard(g, x + 40, y + 70, w - 80); g.restore();
    rr(g, x + 40, y + 400, w - 80, 250, 28); g.fillStyle = alpha(PAPER, 0.14); g.fill();
    text(g, 'Sua resposta', x + 70, y + 445, { size: 30, color: alpha(PAPER, 0.8), font: FONTS.ui, weight: 900, align: 'left' });
    const total = REPLY.join('').length, n = Math.round(total * clamp((t - tA) / 1.8)); let used = 0;
    REPLY.forEach((l, i) => { const k = Math.max(0, Math.min(l.length, n - used)); used += l.length;
      text(g, l.slice(0, k) + (k > 0 && k < l.length && Math.floor(t * 4) % 2 ? '|' : ''), x + 70, y + 500 + i * 50, { size: 36, color: PAPER, font: FONTS.ui, weight: 800, align: 'left' }); });
    chip(g, x + w / 2, y + 700, true, 'AGRADEÇA', ease.outBack(prog(t, tA, tA + 0.3)));
    chip(g, x + w / 2, y + 805, false, 'DISCUTIR', ease.outBack(prog(t, tD - 0.1, tD + 0.2)));
    chip(g, x + w / 2, y + 910, false, 'EXPOR O CASO', ease.outBack(prog(t, tX - 0.1, tX + 0.2)));
  });
  handUnder(g, cx, cy, h);
} });

// s09 — "Lembre: quem lê a sua resposta é o próximo paciente."  close do próximo paciente; o card com a resposta flutua
registerShot('s09', { draw(g, t, info) {
  blurLayer(g, 16, (g) => street(g, t, { z: 1.7, x: -120, y: -160 })); veil(g, '#040a16', 0.35);
  const ui = S().ui, tP = wt('prximo', info, 2.2), r = V(210, 220) * (1 + 0.03 * t), fx = E.W / 2 - 120, fy = E.H * 0.58;
  bigFace(g, fx, fy, r, { outfit: READER, expr: t > tP ? 'thinking' : 'neutral', look: [0.7, -0.7], rimColor: '#ffc68a', rimSide: -1, blink: (t % 2.6) > 2.5 });
  const a = ease.outBack(prog(t, 0.15, 0.5)), cx = E.W / 2 + 110, cy = E.H * 0.2;
  if (a > 0) { g.save(); g.translate(cx, cy + 8 * Math.sin(t * 2)); g.scale(a * 0.9, a * 0.9);
    rr(g, -330, -260, 660, 560, 36); g.fillStyle = '#071a33'; g.fill(); g.strokeStyle = alpha(PAPER, 0.4); g.lineWidth = 4; g.stroke();
    reviewCard(g, -290, -220, 580);
    rr(g, -290, 110, 580, 150, 24); g.fillStyle = alpha(ui.gold, 0.25); g.fill(); g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke();
    text(g, 'Resposta da clínica', -250, 155, { size: 32, color: ui.gold, font: FONTS.ui, weight: 900, align: 'left' });
    for (let i = 0; i < 2; i++) { rr(g, -250, 190 + i * 34, 480 * (i ? 0.6 : 1), 14, 7); g.fillStyle = alpha(PAPER, 0.5); g.fill(); }
    g.restore(); }
  const b = ease.outBack(prog(t, tP - 0.2, tP + 0.2));
  if (b > 0) { g.save(); g.translate(E.W / 2, E.H * 0.375); g.scale(b, b);
    text(g, 'O PRÓXIMO PACIENTE', 0, 0, { size: 66, color: ui.gold, font: FONTS.title, weight: 700, spacing: 3, glow: 24, glowColor: alpha(ui.gold, 0.7) }); g.restore(); }
} });
