// nexora-paciente-antigo — "Paciente antigo não é paciente perdido." Reativar a base com cuidado. Sem número, sem promessa.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe, posesAt, walkPose } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { street } from '/nexora-kit/sets/street.js';
import { reception, counterFront } from '/nexora-kit/sets/reception.js';
import { REC, PAT } from '/nexora-kit/cast.js';
import { pop, fadeIn, wt, blink, PH, phone, chatHeader, bubble, stepBadge, bigText, card, iconDisc, toothIcon, searchIcon, heartIcon, checkIcon, xIcon, clockIcon, calIcon, endScene, recDesk, bgRec } from '/nexora-kit/ui.js';

// s01 — "Paciente antigo não é paciente perdido."
registerShot('s01', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tP = wt('perdido', info, 1.6);
  card(g, E.W / 2, E.H * 0.32, 640, 300, pop(t, 0.05), (g) => {
    circle(g, -200, -20, 70, alpha('#eaf4fb', 0.2)); circle(g, -200, -45, 26, alpha('#eaf4fb', 0.5));
    g.beginPath(); g.arc(-200, 20, 42, Math.PI, 0); g.fillStyle = alpha('#eaf4fb', 0.5); g.fill();
    text(g, 'FICHA DO', 80, -40, { size: 34, color: alpha(ui.cream, 0.7), font: FONTS.ui, weight: 900, spacing: 3 });
    text(g, 'PACIENTE', 80, 10, { size: 52, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2 });
    for (let i = 0; i < 2; i++) { rr(g, -40, 60 + i * 34, 260 - i * 80, 14, 7); g.fillStyle = alpha('#eaf4fb', 0.2); g.fill(); }
  });
  bigText(g, [['ANTIGO', { at: 0.2, gold: true, size: 110 }], ['NÃO É', { at: tP - 0.7, size: 70 }]], E.H * 0.55, t);
  const a = fadeIn(t, tP - 0.15); if (a > 0) { text(g, 'PERDIDO', E.W / 2, E.H * 0.55 + 230, { size: 100, color: alpha(ui.accent, 0.9), font: FONTS.title, weight: 700, spacing: 3, alpha: a });
    const q = clamp((t - tP - 0.1) / 0.3); seg(g, [[E.W / 2 - 250, E.H * 0.55 + 225], [E.W / 2 - 250 + 500 * q, E.H * 0.55 + 225]], 10, ui.accent); }
} });

// s02 — "Ele já conhece a clínica, o dentista e o caminho até a recepção."
registerShot('s02', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: -10 * k, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  layer(g, cam, 1, (g) => {
    drawFigure(g, { x: CX - V(60, 70), y: GY, s: V(1.6, 1.7), facing: 1, outfit: REC, pose: breathe(posesAt(t, [[0, POSES.stand], [0.6, POSES.wave], [2.2, POSES.relaxed]]), t), expr: 'smile', look: [1, 0], rim: { color: M.rim, dir: [-1, -0.4] }, blink: blink(t) });
    counterFront(g, CX, GY, M);
    drawFigure(g, { x: CX + V(300, 250), y: GY + 40, s: V(1.7, 1.8), facing: -1, outfit: PAT, pose: breathe(POSES.relaxed, t), expr: 'smile', look: [-1, 0], rim: { color: M.rim, dir: [1, -0.4] }, blink: blink(t, 3.1) });
  });
  veil(g, '#040a16', 0.25);
  const ui = S().ui;
  [['A CLÍNICA', 'clnica'], ['O DENTISTA', 'dentista'], ['O CAMINHO', 'caminho']].forEach(([s, w], i) => { const at = wt(w, info, 0.8 + i * 1.2), p = pop(t, at - 0.1); if (p <= 0) return; const y = E.H * 0.17 + i * 105;
    g.save(); g.globalAlpha *= Math.min(1, p); checkIcon(g, E.W / 2 - 230, y, 32, ui.good); text(g, s, E.W / 2 - 175, y + 4, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 }); g.restore(); });
} });

// s03 — "Fez uma avaliação, faltou, ou ficou de voltar."
registerShot('s03', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui;
  [['FEZ AVALIAÇÃO', 'avaliao', checkIcon, ui.good], ['FALTOU', 'faltou', xIcon, ui.accent], ['FICOU DE VOLTAR', 'ficou', clockIcon, ui.gold]].forEach(([s, w, ic, c], i) => {
    const at = wt(w, info, 0.4 + i * 1.0), y = E.H * 0.26 + i * 210;
    card(g, E.W / 2, y, 820, 170, pop(t, at - 0.15), (g) => { ic(g, -320, 0, 44, c); text(g, s, -240, 4, { size: 60, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 }); }); });
} });

// s04 — "E a vida seguiu."  paciente passa pela rua, segue andando
registerShot('s04', { draw(g, t, info) {
  const cam = { z: 1.15, x: 0, y: -40 };
  const { GY, M } = street(g, t, cam), s = V(1.25, 1.4);
  layer(g, cam, 1, (g) => {
    const x = E.W * 0.2 + t * 170;
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: PAT, pose: walkPose(t * 7), expr: 'neutral', look: [1, 0], rim: { color: M.rim, dir: [1, -0.4] } });
  });
  veil(g, '#040a16', 0.2);
  bigText(g, [['E A VIDA', { at: 0.1, size: 80 }], ['SEGUIU', { at: wt('seguiu', info, 0.8) - 0.2, gold: true, size: 110 }]], E.H * 0.2, t);
  FX.dust(g, t, { count: 30, color: '#ffe8c8', a: 0.3 });
} });

// s05 — "Antes de buscar gente nova, olhe para quem já confiou em você."
registerShot('s05', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tO = wt('olhe', info, 1.6), tC = wt('confiou', info, 2.9), y = E.H * 0.33;
  const dim = fadeIn(t, tO - 0.2);
  g.save(); g.globalAlpha *= 1 - 0.6 * dim; iconDisc(g, E.W / 2 - 230, y, 120, searchIcon, pop(t, 0.1), alpha(ui.cream, 0.7));
  text(g, 'GENTE NOVA', E.W / 2 - 230, y + 180, { size: 46, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 2, alpha: fadeIn(t, 0.2) }); g.restore();
  iconDisc(g, E.W / 2 + 230, y, 120 + 14 * dim, (g, X, Y, r, c) => heartIcon(g, X, Y, r, c, t > tC), pop(t, tO - 0.2), ui.gold, t > tC);
  text(g, 'QUEM JÁ', E.W / 2 + 230, y + 180, { size: 46, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 2, alpha: fadeIn(t, tO) });
  text(g, 'CONFIOU EM VOCÊ', E.W / 2 + 230, y + 240, { size: 46, color: ui.gold, font: FONTS.ui, weight: 900, spacing: 2, alpha: fadeIn(t, tC - 0.3) });
  bigText(g, [['ANTES DE', { at: 0, size: 60 }], ['BUSCAR GENTE NOVA', { at: 0.1, size: 70 }]], E.H * 0.6, t);
} });

// s06 — "Uma mensagem com cuidado pode reabrir essa porta."
registerShot('s06', { draw(g, t, info) {
  bgRec(g, t);
  const ui = S().ui, tP = wt('porta', info, 2.6), cx = E.W / 2, cy = E.H * 0.53;
  phone(g, cx, cy, PH.w, PH.h * 0.8, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Ana', 'paciente da clínica');
    bubble(g, x + 70, y + 170, w - 100, ['Oi, Ana! Tudo bem? Faz um', 'tempo que você não vem.', 'Quer agendar um retorno?'], true, pop(t, 0.2), null, 30);
  });
  bigText(g, [['REABRIR', { at: tP - 0.6, size: 80 }], ['ESSA PORTA', { at: tP - 0.2, gold: true, size: 100 }]], E.H * 0.17 - 30, t);
} });

// s07 — CTA
registerShot('s07', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
