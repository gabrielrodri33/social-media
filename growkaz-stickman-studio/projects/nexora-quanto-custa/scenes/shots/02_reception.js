// shots/02_reception.js — a recepção: resposta seca (s03) e resposta que acolhe (s07).
import { E, V, S, registerShot, layer, ease, prog, rr, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { reception, counterFront } from '../sets/reception.js';
import { REC } from '../cast.js';
import { pop } from './_ui.js';

function recScene(g, t, info, expr, o = {}) {
  const k = ease.inOut(t / info.dur), cam = { z: (o.z ?? 1.2) + 0.06 * k, x: 20 - 30 * k, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  const s = V(1.7, 1.85), x = CX - V(60, 70);
  layer(g, cam, 1, (g) => {
    const typing = { ...POSES.holdFront, hF: [40, -150 + (Math.floor(t * 8) % 2) * 4], hB: [34, -152 + (Math.floor(t * 8 + 1) % 2) * 4] };
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: REC, pose: breathe(typing, t), expr, look: [0.8, 0.4], rim: { color: M.rim, dir: [-1, -0.4] }, blink: (t % 2.9) > 2.8 });
    counterFront(g, CX, GY, M);
  });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.25 });
  return { GY, x, s };
}
// s03 — "A recepção responde só com o número."
registerShot('s03', { draw(g, t, info) {
  const { GY, x, s } = recScene(g, t, info, 'neutral');
  const k = pop(t, 0.9); if (k <= 0) return;
  const bx = x + 80, by = GY - 470 * s; g.save(); g.globalAlpha *= Math.min(1, k);
  rr(g, bx, by, 250, 96, 48); g.fillStyle = S().ui.gold; g.fill(); text(g, 'R$ ●●●', bx + 125, by + 50, { size: 40, color: '#071a33', font: FONTS.ui, weight: 900 }); g.restore();
} });
// s07 — "Primeiro, acolha: 'Que bom que você chamou!'"
registerShot('s07', { draw(g, t, info) {
  const { GY, x, s } = recScene(g, t, info, t > 0.4 ? 'happy' : 'smile', { z: 1.25 });
  const at = (wordTime('que', info.shot.start) ?? info.shot.start + 1.2) - info.shot.start;
  const k = pop(t, at); if (k <= 0) return;
  const bw = 600, bx = E.W / 2 - bw / 2 + 40, by = GY - 520 * s; g.save(); g.globalAlpha *= Math.min(1, k); g.translate(0, (1 - Math.min(1, k)) * 30);
  rr(g, bx, by, bw, 110, 55); g.fillStyle = S().ui.gold; g.fill(); text(g, 'Que bom que você chamou! 😊', bx + bw / 2, by + 57, { size: 38, color: '#071a33', font: FONTS.ui, weight: 900 }); g.restore();
  UIbadge(g, '1 · ACOLHER', ease.out(prog(t, 0.2, 0.5)));
} });
function UIbadge(g, str, a) { if (a <= 0) return; text(g, str, E.W - 90, V(160, 300), { size: 44, color: S().ui.gold, glow: 18, glowColor: alpha(S().ui.gold, 0.6), align: 'right', alpha: a, font: FONTS.ui, weight: 900 }); }
