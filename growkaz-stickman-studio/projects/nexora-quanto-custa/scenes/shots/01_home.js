// shots/01_home.js — o lado do paciente: sofá, celular, rosto confuso, horários, "Quinta!".
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, lerp, rr, seg, circle, ring, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { home, sofa } from '../sets/home.js';
import { PAT } from '../cast.js';
import { phone, chatHeader, bubble, handUnder, pop } from './_ui.js';

const PH = { w: 660, h: 1160 };
const wt = (w, info, d) => (wordTime(w, info.shot.start) ?? info.shot.start + d) - info.shot.start;
function sofaScene(g, t, info, o = {}) {
  const k = ease.inOut(t / info.dur), cam = { z: (o.z ?? 1.15) + 0.06 * k, x: (o.x ?? 0) - 25 * k, y: o.y ?? -40 };
  const { GY, M } = home(g, t, cam);
  const s = V(1.5, 1.6), x = E.W / 2 - V(60, 40);
  layer(g, cam, 1, (g) => {
    sofa(g, x + 20, GY, s, M);
    const pose = { ...POSES.sit, eF: [20, -118], hF: [30, -138] };
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: PAT, pose: breathe(pose, t), expr: o.expr || 'neutral', look: [0.6, 0.8], prop: { type: 'phone' },
      rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: (t % 3.2) > 3.1 });
  });
  FX.dust(g, t, { count: 30, color: '#ffe8c8', a: 0.25 });
  return { GY, M, s, x };
}

// s01 — "O paciente manda no WhatsApp:"
registerShot('s01', { draw(g, t, info) { sofaScene(g, t, info, { expr: 'thinking' }); } });

// s02 — "Quanto custa o clareamento?"
registerShot('s02', { draw(g, t, info) {
  blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200 })); veil(g, '#040a16', 0.35);
  const cx = E.W / 2, cy = E.H * 0.44 - 20 * ease.inOut(t / info.dur);
  const full = 'Quanto custa o clareamento?', n = Math.round(full.length * clamp(t / 1.1));
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Clínica');
    if (t < 1.3) { rr(g, x + 30, y + h - 130, w - 60, 90, 45); g.fillStyle = '#eaf4fb'; g.fill(); text(g, full.slice(0, n) + (Math.floor(t * 4) % 2 ? '|' : ''), x + 60, y + h - 84, { size: 32, color: '#071a33', font: FONTS.ui, weight: 700, align: 'left' }); }
    else bubble(g, x + w - 470, y + h - 220, 440, ['Quanto custa o', 'clareamento?'], false, pop(t, 1.3), '21:14');
  });
  handUnder(g, cx, cy, PH.h);
} });

// s04 — "E a conversa morre ali."  resposta só com o número (mascarado) + visualizado + apaga
registerShot('s04', { draw(g, t, info) {
  blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200, x: 60 })); veil(g, '#040a16', 0.35);
  const cx = E.W / 2, cy = E.H * 0.44;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Clínica');
    bubble(g, x + w - 470, y + h - 420, 440, ['Quanto custa o', 'clareamento?'], false, 1, '21:14');
    bubble(g, x + 30, y + h - 250, 300, ['R$ ●●●'], true, pop(t, 0.15), '21:31');
    if (t > 0.6) text(g, 'visualizado', x + w - 40, y + h - 60, { size: 26, color: alpha('#eaf4fb', 0.55 * clamp((t - 0.6) / 0.2)), font: FONTS.ui, weight: 800, align: 'right' });
    const off = clamp((t - 0.95) / 0.35); if (off > 0) { g.fillStyle = `rgba(0,0,0,${0.8 * off})`; g.fillRect(x, y, w, h); }
  });
  handUnder(g, cx, cy, PH.h);
} });

// s05 — "Ele não sabe o que está incluso, nem por que vale a pena."
registerShot('s05', { draw(g, t, info) {
  blurLayer(g, 16, (g) => home(g, t, { z: 1.7, x: -100, y: -160 })); veil(g, '#040a16', 0.4);
  const M = mood('night'), r = V(300, 320) * (1 + 0.03 * t), cx = E.W / 2, cy = E.H * 0.5;
  const tVale = wt('vale', info, 2.1);
  bigFace(g, cx, cy, r, { outfit: PAT, expr: 'thinking', look: [-0.2, -0.3], rimColor: M.rim, rimSide: 1, blink: (t % 2.6) > 2.5 });
  const qs = [[-0.95, -0.85, 0.2], [0.9, -1.0, 0.6], [-1.15, -0.1, 1.0], [1.1, -0.25, 1.4]];
  qs.forEach(([dx, dy, at], i) => { const k = pop(t, at); if (k <= 0) return;
    text(g, '?', cx + dx * r, cy + dy * r + Math.sin(t * 2 + i) * 10, { size: 120 * k, color: S().ui.gold, glow: 20, glowColor: alpha(S().ui.gold, 0.6), font: FONTS.title, weight: 700 }); });
} });

// s09 — "E ofereça dois horários: quinta às duas ou sexta às dez."
registerShot('s09', { draw(g, t, info) {
  blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200, x: -60 })); veil(g, '#040a16', 0.35);
  const cx = E.W / 2, cy = E.H * 0.44 - 15 * ease.inOut(t / info.dur);
  const tQ = wt('quinta', info, 1.5), tS = wt('sexta', info, 2.6);
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Clínica');
    bubble(g, x + w - 470, y + 160, 440, ['Quanto custa o', 'clareamento?'], false, 1, '21:14');
    bubble(g, x + 30, y + 360, w - 120, ['Que bom que você chamou! 😊', 'O valor depende da avaliação:', 'cada caso é diferente.'], true, 1, '21:15');
    bubble(g, x + 30, y + 630, w - 120, ['Tenho dois horários:'], true, pop(t, 0.3), '21:15');
    [['QUINTA · 14h', tQ], ['SEXTA · 10h', tS]].forEach(([lab, at], i) => { const k = pop(t, at); if (k <= 0) return;
      const bx = x + 40, by = y + 790 + i * 130, bw = w - 80;
      g.save(); g.globalAlpha *= Math.min(1, k); rr(g, bx, by, bw, 104, 52); g.strokeStyle = S().ui.gold; g.lineWidth = 4; g.stroke();
      g.fillStyle = alpha(S().ui.gold, 0.14); g.fill(); text(g, lab, bx + bw / 2, by + 54, { size: 38, color: '#eaf4fb', font: FONTS.ui, weight: 900 }); g.restore(); });
  });
  handUnder(g, cx, cy, PH.h);
} });

// s10 — "Em vez de encerrar ... você abre caminho para a avaliação."
registerShot('s10', { draw(g, t, info) {
  const { GY, s, x } = sofaScene(g, t, info, { expr: t > 0.6 ? 'happy' : 'smile', z: 1.2 });
  const hx = x + 30 * s, hy = GY - 300 * s, ui = S().ui;
  const k = pop(t, 0.9);
  if (k > 0) { g.save(); g.globalAlpha *= Math.min(1, k); rr(g, hx - 20, hy - 190, 270, 100, 50); g.fillStyle = ui.gold; g.fill();
    text(g, 'Quinta! 🙌', hx + 115, hy - 138, { size: 40, color: '#071a33', font: FONTS.ui, weight: 900 }); g.restore(); }
  const c = pop(t, 2.0);
  if (c > 0) { const cx = E.W / 2, cy = E.H * 0.2; g.save(); g.globalAlpha *= Math.min(1, c); g.translate(cx, cy); g.scale(0.8 + 0.2 * c, 0.8 + 0.2 * c);
    rr(g, -330, -70, 660, 140, 30); g.fillStyle = ui.card; g.fill(); g.strokeStyle = ui.cardLine; g.lineWidth = 3; g.stroke();
    ring(g, -250, 0, 34, 6, ui.good); seg(g, [[-266, 0], [-254, 12], [-234, -12]], 6, ui.good);
    text(g, 'AVALIAÇÃO · QUI 14h', 30, 4, { size: 42, color: ui.cream, font: FONTS.ui, weight: 900 }); g.restore();
    FX.sparkle(g, cx + 300, cy - 60, 26, ui.gold, 0.8 * (1 - clamp((t - 2.4) / 1))); }
} });
