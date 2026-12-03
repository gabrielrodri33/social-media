// shots/02_clinic.js — consultório: "ninguém sabe por quê", "sem promessa milagrosa", encerramento (topo livre para o logo).
import { E, V, S, registerShot, layer, blurLayer, veil, ease, prog, rr, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { clinic, chairX, dentalChair } from '../sets/clinic.js';
import { DENT } from '../cast.js';

const rimOf = (M) => ({ color: M.rim, dir: [-1, -0.4], w: 4.5 });
const REC = { top: 'tshirt', color: '#1f3a5e', head: 'headband', headColor: '#3fe0f5' };

// s03 — "E ninguém sabe explicar por quê."  dentista e recepcionista dão de ombros, "?" no ar
registerShot('s03', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.22 + 0.05 * k, x: -20 * k, y: -50 };
  const { GY, M } = clinic(g, t, cam);
  const s = V(1.35, 1.45);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(200, 260), GY, V(1.0, 1.15), M, t, false);
    drawFigure(g, { x: E.W / 2 - V(300, 230), y: GY, s, facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES.shrug]]), t), expr: 'confused', look: [1, 0], rim: rimOf(M), blink: (t % 2.6) > 2.5 });
    drawFigure(g, { x: E.W / 2 + V(60, 40), y: GY, s: s * 0.95, facing: -1, outfit: REC, pose: breathe(posesAt(t, [[0, POSES.stand], [0.5, POSES.shrug]]), t), expr: 'confused', look: [-1, 0], rim: rimOf(M), blink: (t % 3.0) > 2.9 });
  });
  const ui = S().ui, a = ease.outBack(prog(t, 0.35, 0.7));
  if (a > 0) { g.save(); g.translate(E.W / 2 - V(120, 95), E.H * 0.44 + 10 * Math.sin(t * 4)); g.scale(a, a);
    text(g, '?', 0, 0, { size: 200, color: ui.gold, glow: 30, glowColor: alpha(ui.gold, 0.7) }); g.restore(); }
  FX.dust(g, t, { count: 35, color: '#dff6ff', a: 0.3 });
} });

// s11 — "Sem promessa milagrosa."
registerShot('s11', { draw(g, t, info) {
  blurLayer(g, 14, (g) => { const { GY, M } = clinic(g, t, { z: 1.2 + 0.03 * t }); dentalChair(g, chairX(), GY, V(1.0, 1.15), M, t); });
  veil(g, '#040a16', 0.5);
  const ui = S().ui, a = ease.out(prog(t, 0.05, 0.35)) * Math.min(1, (info.dur - t) / 0.25), sc = 1 + 0.04 * t;
  g.save(); g.globalAlpha *= a; g.translate(E.W / 2, E.H * 0.42); g.scale(sc, sc);
  text(g, 'SEM PROMESSA', 0, -V(60, 70), { size: V(92, 104), color: ui.cream, glow: 26, glowColor: alpha(ui.gold, 0.6), spacing: 3 });
  text(g, 'MILAGROSA', 0, V(60, 70), { size: V(110, 124), color: ui.gold, glow: 30, glowColor: alpha(ui.gold, 0.8), spacing: 4 });
  g.restore();
  FX.dust(g, t, { count: 25, color: '#dff6ff', a: 0.25 });
} });

// s14 — "Chame a gente no WhatsApp: link na bio."  dentista acena; pílula verde genérica; topo livre p/ logo oficial (overlay depois)
registerShot('s14', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: 20 * k, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  layer(g, cam, 1, (g) => {
    dentalChair(g, chairX() + V(120, 170), GY, V(1.0, 1.15), M, t);
    drawFigure(g, { x: E.W / 2 - V(200, 170), y: GY, s: V(1.4, 1.5), facing: 1, outfit: DENT, pose: breathe(posesAt(t, [[0, POSES.stand], [0.3, POSES.wave], [1.8, POSES.relaxed]]), t), expr: 'smile', rim: rimOf(M), blink: (t % 2.9) > 2.8 });
  });
  veil(g, '#040a16', 0.25);
  const ui = S().ui, sp = ease.outBack(prog(t, 0.2, 0.7)), y = E.H * 0.74;
  g.save(); g.translate(E.W / 2, y); g.scale(sp, sp);
  rr(g, -V(330, 390), -V(56, 64), V(660, 780), V(112, 128), V(56, 64)); g.fillStyle = '#1fae5b'; g.fill();
  glow(g, 0, 0, V(400, 460), '#1fae5b', 0.25);
  text(g, 'CHAME NO WHATSAPP', 0, 4, { size: V(46, 54), color: '#ffffff', font: FONTS.ui, weight: 900, spacing: 2 });
  g.restore();
  const tL = (wordTime('link', info.shot.start) ?? info.shot.start + 1.6) - info.shot.start;
  text(g, 'LINK NA BIO', E.W / 2, y + V(120, 140), { size: V(44, 50), color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: ease.out(prog(t, tL - 0.1, tL + 0.25)) });
  FX.dust(g, t, { count: 30, color: '#dff6ff', a: 0.3 });
} });
