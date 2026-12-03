// shots/03_street.js — bairro: o pedido de indicação, depender de alguém lembrar, o paciente satisfeito indicando.
import { E, V, S, registerShot, mood, layer, blurLayer, veil, ease, prog, clamp, rr, circle, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { drawFigure, POSES, posesAt, breathe, bigFace } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import { street } from '../sets/street.js';
import { PAT, FRIEND } from '../cast.js';
import { toothIcon } from './01_info.js';

const rim = (M) => ({ color: M.rim, dir: [-1, -0.5] });
function speech(g, x, y, lines, a, color = '#EAF4FB') {
  if (a <= 0) return; g.save(); g.globalAlpha *= clamp(a); g.translate(x, y); g.scale(0.85 + 0.15 * clamp(a), 0.85 + 0.15 * clamp(a));
  const w = 620, h = 70 + lines.length * 62; rr(g, -w / 2, -h / 2, w, h, 40); g.fillStyle = color; g.fill();
  g.beginPath(); g.moveTo(-w * 0.22, h / 2 - 2); g.lineTo(-w * 0.3, h / 2 + 46); g.lineTo(-w * 0.06, h / 2 - 2); g.fill();
  lines.forEach((l, i) => text(g, l, 0, -((lines.length - 1) * 62) / 2 + i * 62, { size: 50, color: '#071a33', font: FONTS.ui, weight: 900 }));
  g.restore();
}

// s04 — "Quando a clínica vive só de indicação,"  amigo pergunta: "Conhece um dentista bom?"
registerShot('s04', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.06 * k, x: -20 * k, y: -40 };
  const { GY, M } = street(g, t, cam), s = V(1.25, 1.4);
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 - V(220, 190), y: GY, s, facing: 1, outfit: FRIEND, pose: breathe(posesAt(t, [[0, POSES.stand], [0.2, POSES.talk]]), t), expr: 'neutral', talk: t > 0.2 && t < 1.6, look: [1, 0], rim: rim(M) });
    drawFigure(g, { x: E.W / 2 + V(200, 170), y: GY, s, facing: -1, outfit: PAT, pose: breathe(posesAt(t, [[0, POSES.stand], [1.2, POSES.think]]), t), expr: t > 1.2 ? 'thinking' : 'neutral', look: [-1, 0], rim: rim(M) });
  });
  speech(g, E.W / 2 - V(40, 30), E.H * 0.3, ['Conhece um', 'dentista bom?'], ease.outBack(prog(t, 0.15, 0.5)));
  FX.dust(g, t, { count: 30, color: '#ffe8c8', a: 0.3 });
} });

// s05 — "ela depende de alguém lembrar dela."  close: o paciente tenta lembrar; o dente no balão pisca (aparece/some)
registerShot('s05', { draw(g, t, info) {
  blurLayer(g, 16, (g) => street(g, t, { z: 1.7, x: -120, y: -160 })); veil(g, '#040a16', 0.35);
  const M = mood('golden'), ui = S().ui, r = V(280, 300) * (1 + 0.04 * t), fx = E.W / 2 - 60, fy = E.H * 0.6;
  bigFace(g, fx, fy, r, { outfit: PAT, expr: 'thinking', look: [0.5, -0.6], rimColor: M.rim, rimSide: -1, blink: (t % 2.5) > 2.4 });
  const a = ease.out(prog(t, 0.1, 0.5)), bx = E.W / 2 + 150, by = E.H * 0.25;
  g.save(); g.globalAlpha *= a;
  circle(g, fx + r * 0.75, fy - r * 1.05, 18, alpha('#EAF4FB', 0.9)); circle(g, fx + r * 0.95, fy - r * 1.3, 28, alpha('#EAF4FB', 0.9));
  for (const [dx, dy, rr2] of [[-120, 20, 110], [0, -40, 140], [130, 10, 115], [40, 80, 110], [-60, 85, 95]]) circle(g, bx + dx, by + dy, rr2, '#EAF4FB');
  const tL = (wordTime('lembrar', info.shot.start) ?? info.shot.start + 1) - info.shot.start;
  const flick = t < tL ? 0.25 : (Math.sin((t - tL) * 7) > -0.2 ? 1 : 0.15);
  g.globalAlpha *= flick; toothIcon(g, bx, by + 20, 95, '#0B2A4F');
  g.restore();
} });

// s06 — "Indicação é ótima. Paciente satisfeito indicando é o melhor elogio."  paciente aponta a clínica, amigo sorri e vai
registerShot('s06', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.1 + 0.05 * k, x: 20 * k, y: -30 };
  const { GY, M } = street(g, t, cam), s = V(1.2, 1.35), ui = S().ui;
  const tE = (wordTime('elogio', info.shot.start) ?? info.shot.start + 3.5) - info.shot.start;
  const walk = clamp((t - 2.6) / 1.6);
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: E.W / 2 + V(230, 200), y: GY, s, facing: -1, outfit: PAT, pose: breathe(posesAt(t, [[0, POSES.talk], [0.8, POSES.point]]), t), expr: 'smile', talk: t < 2.4, look: [-1, -0.2], rim: rim(M) });
    drawFigure(g, { x: E.W / 2 - V(220, 190) - walk * V(60, 50), y: GY, s, facing: 1, outfit: FRIEND, pose: breathe(posesAt(t, [[0, POSES.stand], [1.4, POSES.relaxed]]), t), expr: t > 1.2 ? 'happy' : 'neutral', look: [t > 0.8 && t < 2 ? -1 : 1, -0.2], rim: rim(M) });
  });
  if (t > 1.0) for (const [dx, dy, ph] of [[-80, -60, 0], [60, -140, 1.3], [140, -20, 2.1]]) FX.sparkle(g, E.W / 2 + dx, E.H * 0.45 + dy, 26 + 10 * Math.sin(t * 5 + ph), ui.gold, 0.5 + 0.4 * Math.sin(t * 4 + ph));
  const a = ease.outBack(prog(t, tE - 0.15, tE + 0.25));
  if (a > 0) { g.save(); g.translate(E.W / 2, E.H * 0.22); g.scale(a, a);
    text(g, 'O MELHOR ELOGIO', 0, 0, { size: V(78, 88), color: ui.gold, font: FONTS.title, weight: 700, spacing: 3, glow: 24, glowColor: alpha(ui.gold, 0.7) }); g.restore(); }
  FX.dust(g, t, { count: 30, color: '#ffe8c8', a: 0.3 });
} });
