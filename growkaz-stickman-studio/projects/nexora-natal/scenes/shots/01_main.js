// nexora-natal — mensagem de Natal da equipe, sem venda e sem CTA. Topo livre no fim para o logo oficial.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { clinic, chairX, dentalChair } from '/nexora-kit/sets/clinic.js';
import { reception, counterFront } from '/nexora-kit/sets/reception.js';
import { home, sofa } from '/nexora-kit/sets/home.js';
import { REC, DENT, PAT } from '/nexora-kit/cast.js';
import { pop, fadeIn, wt, blink, bigText, iconDisc, toothIcon, calIcon, heartIcon, star } from '/nexora-kit/ui.js';

const ASB = { top: 'tshirt', color: '#3fae9a', head: 'none' };   // auxiliar (genérica)
const snow = (g, t, n = 120) => FX.snow(g, t, { count: n, color: '#eaf4fb', speed: 50 });

// s01 — "Hoje a agenda pode esperar."  recepção vazia, luz baixa, neve na janela
registerShot('s01', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.05 * k, x: 0, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  layer(g, cam, 1, (g) => counterFront(g, CX, GY, M));
  veil(g, '#030814', 0.45);
  const ui = S().ui, tE = wt('esperar', info, 1.5);
  iconDisc(g, E.W / 2, E.H * 0.28, 110, calIcon, pop(t, 0.1), alpha(ui.cream, 0.8));
  bigText(g, [['HOJE A AGENDA', { at: 0.2, size: 74 }], ['PODE ESPERAR', { at: tE - 0.3, gold: true, size: 100 }]], E.H * 0.43, t);
  snow(g, t, 90);
} });

// s02 — "Feliz Natal para quem cuida de sorrisos o ano inteiro."
registerShot('s02', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tS = wt('sorrisos', info, 1.6);
  const p = pop(t, 0.1); iconDisc(g, E.W / 2, E.H * 0.3, 150, (g, X, Y, r, c) => toothIcon(g, X, Y, r, c, 9), p, ui.gold, true);
  if (p > 0.5) star(g, E.W / 2 + 120, E.H * 0.3 - 130, 34 * Math.min(1, p), ui.gold);
  bigText(g, [['FELIZ NATAL', { at: 0.2, gold: true, size: 130 }], ['PARA QUEM CUIDA', { at: tS - 0.8, size: 64 }], ['DE SORRISOS', { at: tS - 0.2, size: 64 }]], E.H * 0.5, t);
  snow(g, t);
} });

// s03 — "Para o dentista, para a recepção, para toda a equipe da clínica."
registerShot('s03', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.08 + 0.04 * k, x: 0, y: -30 };
  const { GY, M } = clinic(g, t, cam);
  const tt = [wt('dentista', info, 0.4), wt('recepo', info, 1.5), wt('equipe', info, 3.0)], s = V(1.25, 1.3), xs = [-280, 0, 280];
  const ui = S().ui;
  layer(g, cam, 1, (g) => {
    [DENT, REC, ASB].forEach((out, i) => { const on = t > tt[i] - 0.2;
      drawFigure(g, { x: E.W / 2 + xs[i], y: GY, s, facing: i === 2 ? -1 : 1, outfit: out, pose: breathe(on ? posesAt(t - tt[i], [[0, POSES.relaxed], [0.1, POSES.wave], [1.6, POSES.relaxed]]) : POSES.relaxed, t + i), expr: 'smile', look: [0, 0], rim: { color: M.rim, dir: [-1, -0.4], w: 4 }, blink: blink(t + i, 2.7) }); });
  });
  veil(g, '#040a16', 0.25);
  ['DENTISTA', 'RECEPÇÃO', 'EQUIPE'].forEach((lab, i) => text(g, lab, E.W / 2 + xs[i], E.H * 0.47, { size: 40, color: i === 2 ? ui.gold : ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: fadeIn(t, tt[i] - 0.15) }));
  snow(g, t, 70);
} });

// s04 — "Que o descanso seja tão bom quanto o cuidado que vocês entregam."  dentista descansando em casa
registerShot('s04', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.06 * k, x: -10, y: -50 };
  const { GY, M } = home(g, t, cam), s = V(1.5, 1.6), x = E.W / 2 - V(60, 40);
  layer(g, cam, 1, (g) => { sofa(g, x + 20, GY, s, M);
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: DENT, pose: breathe(POSES.sitBack, t), expr: 'happy', look: [0.3, -0.3], rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: (t % 3.2) > 3.0 }); });
  veil(g, '#040a16', 0.3);
  const ui = S().ui, tD = wt('descanso', info, 0.5), tC = wt('cuidado', info, 2.6);
  bigText(g, [['BOM DESCANSO', { at: tD - 0.2, gold: true, size: 96 }]], E.H * 0.17, t);
  bigText(g, [['TÃO BOM QUANTO', { at: tC - 0.9, size: 60 }], ['O CUIDADO DE VOCÊS', { at: tC - 0.2, size: 60 }]], E.H * 0.27, t);
  snow(g, t, 60);
} });

// s05 — "Feliz Natal, da equipe Nexora."  sem CTA; topo livre para o logo
registerShot('s05', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui;
  for (let i = 0; i < 5; i++) { const a = (t * 0.6 + i * 1.3) % 6.28; FX.sparkle(g, E.W / 2 + Math.cos(a) * 380, E.H * 0.6 + Math.sin(a) * 120, 18, ui.gold, 0.6); }
  bigText(g, [['FELIZ NATAL', { at: 0.15, gold: true, size: 130 }], ['DA EQUIPE NEXORA', { at: 0.6, size: 66 }]], E.H * 0.47, t);
  heartIcon(g, E.W / 2, E.H * 0.66, 40 * Math.min(1, Math.max(0, pop(t, 0.9))), ui.accent, true);
  snow(g, t, 140);
} });
