// shots/02_clinic.js — consultório: responder com calma, pedir avaliação a quem saiu satisfeito, encerramento (topo livre p/ logo).
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { clinic, chairX, dentalChair } from '../sets/clinic.js';
import { DENT, PAT } from '../cast.js';

const rimOf = (M) => ({ color: M.rim, dir: [-1, -0.4], w: 4.5 });
const wt = (w, info, fb) => (wordTime(w, info.shot.start) ?? info.shot.start + fb) - info.shot.start;

function speech(g, x, y, lines, a, tailLeft = true) {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(0.85 + 0.15 * clamp(a), 0.85 + 0.15 * clamp(a));
  const w = 700, h = 70 + lines.length * 62; rr(g, -w / 2, -h / 2, w, h, 40); g.fillStyle = '#EAF4FB'; g.fill();
  const tx = tailLeft ? -w * 0.22 : w * 0.22; g.beginPath(); g.moveTo(tx - 30, h / 2 - 2); g.lineTo(tx + (tailLeft ? -40 : 40), h / 2 + 46); g.lineTo(tx + 30, h / 2 - 2); g.fill();
  lines.forEach((l, i) => text(g, l, 0, -((lines.length - 1) * 62) / 2 + i * 62, { size: 50, color: '#071a33', font: FONTS.ui, weight: 900 }));
  g.restore();
}

// s04 — "Respire e responda em público, com calma e educação."
registerShot('s04', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.06 * k, x: -10 * k, y: -50 };
  const { GY, M } = clinic(g, t, cam), ui = S().ui;
  const tR = wt('responda', info, 0.7), tC = wt('calma', info, 1.8);
  const inhale = Math.sin(clamp(t / Math.max(0.3, tR)) * Math.PI);           // respira fundo até "responda"
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(160, 220), GY, V(1.0, 1.15), M, t, false);
    drawFigure(g, { x: E.W / 2 - V(180, 150), y: GY - inhale * 6, s: V(1.4, 1.5), facing: 1, outfit: DENT,
      pose: breathe(posesAt(t, [[0, POSES.relaxed], [tR, POSES.phone]]), t), prop: t > tR ? { type: 'phone' } : null,
      expr: t < tR ? 'neutral' : 'smile', look: t > tR ? [1, 0.4] : [0, -0.3], rim: rimOf(M), blink: t < tR * 0.8 ? t > 0.2 : (t % 2.7) > 2.6 });
  });
  const a = ease.out(prog(t, tR - 0.1, tR + 0.25)), b = ease.outBack(prog(t, tC - 0.15, tC + 0.25));
  if (a > 0) { rr(g, 60, E.H * 0.17 - 70, E.W - 120, 250, 40); g.fillStyle = alpha('#040a16', 0.6 * a); g.fill(); }
  text(g, 'RESPONDA EM PÚBLICO', E.W / 2, E.H * 0.17, { size: 66, color: ui.cream, font: FONTS.title, weight: 700, spacing: 3, glow: 18, glowColor: alpha('#000', 0.6), alpha: a });
  if (b > 0) { g.save(); g.translate(E.W / 2, E.H * 0.17 + 100); g.scale(b, b);
    text(g, 'COM CALMA E EDUCAÇÃO', 0, 0, { size: 56, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 3, glow: 18, glowColor: alpha(ui.gold, 0.5) }); g.restore(); }
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });

// s10 — "E peça avaliação a quem saiu satisfeito."  paciente satisfeito se despede; dentista pede a avaliação
registerShot('s10', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.16 + 0.05 * k, x: 15 * k, y: -40 };
  const { GY, M } = clinic(g, t, cam), s = V(1.3, 1.4), tA = wt('avaliao', info, 0.5), tS = wt('satisfeito', info, 1.6);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(230, 290), GY, V(1.0, 1.15), M, t, false);
    drawFigure(g, { x: E.W / 2 - V(230, 200), y: GY, s, facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.2, POSES.talk], [1.8, POSES.relaxed]]), t), expr: 'smile', talk: t > 0.2 && t < 1.7, look: [1, 0], rim: rimOf(M), blink: (t % 2.8) > 2.7 });
    drawFigure(g, { x: E.W / 2 + V(170, 150), y: GY, s, facing: -1, outfit: PAT, pose: breathe(posesAt(t, [[0, POSES.stand], [tS - 0.2, POSES.cheer]]), t), expr: t > tS - 0.2 ? 'joy' : 'happy', look: [-1, -0.1], rim: rimOf(M), blink: (t % 3.1) > 3.0 });
  });
  speech(g, E.W / 2 - V(40, 30), E.H * 0.24, ['Pode deixar sua', 'avaliação pra gente?'], ease.outBack(prog(t, tA - 0.3, tA + 0.1)));
  const ui = S().ui;
  if (t > tS) for (const [dx, dy, ph] of [[180, -80, 0], [300, -10, 1.4], [240, 60, 2.2]]) FX.sparkle(g, E.W / 2 + dx, E.H * 0.42 + dy, 24 + 10 * Math.sin(t * 5 + ph), ui.gold, 0.5 + 0.4 * Math.sin(t * 4 + ph));
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });

// s13 — "A Nexora cuida disso com você."  dentista acena; pílula verde genérica; topo livre p/ logo oficial (overlay depois)
registerShot('s13', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: 20 * k, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(120, 170), GY, V(1.0, 1.15), M, t);
    drawFigure(g, { x: E.W / 2 - V(200, 170), y: GY, s: V(1.4, 1.5), facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES.wave], [1.8, POSES.relaxed]]), t), expr: 'smile', rim: rimOf(M), blink: (t % 2.9) > 2.8 });
  });
  veil(g, '#040a16', 0.25);
  const ui = S().ui, sp = ease.outBack(prog(t, 0.6, 1.1)), y = E.H * 0.74;
  g.save(); g.translate(E.W / 2, y); g.scale(sp, sp);
  rr(g, -V(330, 390), -V(56, 64), V(660, 780), V(112, 128), V(56, 64)); g.fillStyle = '#1fae5b'; g.fill();
  glow(g, 0, 0, V(400, 460), '#1fae5b', 0.25);
  text(g, 'CHAME NO WHATSAPP', 0, 4, { size: V(46, 54), color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 2 });
  g.restore();
  text(g, 'LINK NA BIO', E.W / 2, y + V(120, 140), { size: V(44, 50), color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, 1.0, 1.4)) });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });
