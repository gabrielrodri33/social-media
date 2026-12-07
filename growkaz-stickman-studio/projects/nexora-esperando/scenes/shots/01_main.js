// nexora-esperando — "O paciente não sumiu. Ele só cansou de esperar resposta."  Duas clínicas, quem responde primeiro agenda.
// Regras: nenhum logo desenhado; nenhum número inventado (sem "minutos" contados, sem preço).
import { E, V, S, registerShot, layer, blurLayer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { home, sofa } from '/nexora-kit/sets/home.js';
import { reception, counterFront } from '/nexora-kit/sets/reception.js';
import { REC, PAT } from '/nexora-kit/cast.js';
import { pop, fadeIn, wt, blink, PH, phone, chatHeader, bubble, typing, stepBadge, bigText, card, iconDisc, toothIcon, chatIcon, clockIcon, checkIcon, endScene } from '/nexora-kit/ui.js';

// paciente no sofá com o celular (reutilizado)
export function patientSofa(g, t, cam, o = {}) {
  const { GY, M } = home(g, t, cam);
  const s = V(1.5, 1.6), x = E.W / 2 + (o.dx ?? -V(60, 40));
  layer(g, cam, 1, (g) => {
    sofa(g, x + 20, GY, s, M);
    const pose = { ...POSES.sit, eF: [22, -122], hF: [36, -150], eB: [12, -118], hB: [30, -148] };
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: PAT, pose: breathe(pose, t), expr: o.expr || 'neutral', look: [0.6, 0.5], rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: blink(t, 2.4) });
    const px = x + 36 * s, py = GY - 18 * s - 158 * s;
    g.save(); g.translate(px, py); g.rotate(-0.25); rr(g, -14 * s, -24 * s, 28 * s, 48 * s, 6 * s); g.fillStyle = '#05080f'; g.fill(); rr(g, -11 * s, -20 * s, 22 * s, 40 * s, 4 * s); g.fillStyle = '#7fdcff'; g.fill(); g.restore();
    glow(g, px, py, 90 * s, '#7fdcff', 0.25);
  });
  return { GY, M, x, s };
}

// s01 — "Duas clínicas. O mesmo tratamento."
registerShot('s01', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tM = wt('mesmo', info, 1.1);
  [-1, 1].forEach((d, i) => { const x = E.W / 2 + d * 230, y = E.H * 0.38, p = pop(t, 0.1 + i * 0.35);
    iconDisc(g, x, y, 150, (g, X, Y, r, c) => toothIcon(g, X, Y, r, c, 9), p);
    text(g, i ? 'CLÍNICA B' : 'CLÍNICA A', x, y + 220, { size: 52, color: ui.cream, font: FONTS.ui, weight: 900, spacing: 3, alpha: fadeIn(t, 0.3 + i * 0.35) }); });
  text(g, '=', E.W / 2, E.H * 0.38 + 10, { size: 120, color: ui.gold, font: FONTS.title, weight: 700, alpha: fadeIn(t, tM - 0.1) });
  bigText(g, [['MESMO', { at: tM - 0.1, size: 70 }], ['TRATAMENTO', { at: tM + 0.1, gold: true, size: 96 }]], E.H * 0.62, t);
  FX.dust(g, t, { count: 18, color: '#bfe6f8', a: 0.22 });
} });

// s02 — "A mesma pergunta chega no WhatsApp das duas."  paciente manda a mesma mensagem, ela se divide em A e B
registerShot('s02', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.06 * k, x: -15 * k, y: -40 };
  patientSofa(g, t, cam);
  veil(g, '#040a16', 0.2);
  const ui = S().ui, tP = wt('pergunta', info, 0.6), tD = wt('duas', info, 2.2);
  bubble(g, 90, E.H * 0.17, E.W - 180, ['Oi! Vocês têm horário', 'para avaliação essa semana?'], false, pop(t, tP));
  [-1, 1].forEach((d, i) => { const p = pop(t, tD - 0.5 + i * 0.2), x = E.W / 2 + d * 230, y = E.H * 0.38;
    if (p > 0) { g.setLineDash([12, 12]); seg(g, [[E.W / 2, E.H * 0.17 + 150], [x, y - 90]], 4, alpha(ui.gold, 0.7 * Math.min(1, p))); g.setLineDash([]); }
    iconDisc(g, x, y, 80, chatIcon, p);
    text(g, i ? 'B' : 'A', x + 95, y - 60, { size: 56, color: ui.gold, font: FONTS.title, weight: 700, alpha: Math.min(1, Math.max(0, p)) }); });
  FX.dust(g, t, { count: 20, color: '#ffe8c8', a: 0.2 });
} });

// s03 — "Uma responde em poucos minutos."  clínica A: recepcionista digita, resposta chega
registerShot('s03', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.06 * k, x: 20 - 30 * k, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  const s = V(1.7, 1.85), x = CX - V(60, 70), tR = wt('responde', info, 0.4);
  layer(g, cam, 1, (g) => {
    const typ = { ...POSES.holdFront, hF: [40, -150 + (Math.floor(t * 8) % 2) * 4], hB: [34, -152 + (Math.floor(t * 8 + 1) % 2) * 4] };
    drawFigure(g, { x, y: GY, s, facing: 1, outfit: REC, pose: breathe(typ, t), expr: 'smile', look: [0.8, 0.4], rim: { color: M.rim, dir: [-1, -0.4] }, blink: blink(t, 2.9) });
    counterFront(g, CX, GY, M);
  });
  const ui = S().ui;
  stepBadge(g, 'CLÍNICA A', fadeIn(t, 0.05));
  typing(g, 140, E.H * 0.3, t, t < tR + 0.4 ? pop(t, 0.1) : 0);
  bubble(g, 210, E.H * 0.3, E.W - 300, ['Oi! Temos sim. Quinta de', 'manhã ou sexta à tarde?'], true, pop(t, tR + 0.4));
  const c = fadeIn(t, tR + 0.9); if (c > 0) { clockIcon(g, E.W / 2 - 320, E.H * 0.235, 46, ui.good, t * 3); text(g, 'POUCOS MINUTOS', E.W / 2 + 40, E.H * 0.235 + 4, { size: 50, color: ui.good, font: FONTS.ui, weight: 900, spacing: 2, alpha: c }); }
  FX.dust(g, t, { count: 22, color: '#dff6ff', a: 0.22 });
} });

// s04 — "A outra só responde no dia seguinte."  clínica B: recepção vazia, celular vibra no balcão, a noite cai
registerShot('s04', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.05 * k, x: -20 + 30 * k, y: -40 };
  const { GY, CX, M } = reception(g, t, cam);
  layer(g, cam, 1, (g) => {
    counterFront(g, CX, GY, M);
    const bz = Math.sin(t * 60) * 4 * (Math.floor(t * 1.5) % 2), px = CX - V(120, 120) + bz, py = GY - V(150, 158);
    rr(g, px - 40, py - 14, 80, 28, 8); g.fillStyle = '#05080f'; g.fill(); glow(g, px, py, 70, '#7fdcff', 0.3 * (Math.floor(t * 1.5) % 2));
  });
  const ui = S().ui, night = ease.inOut(prog(t, 0.4, info.dur * 0.8));
  veil(g, '#030814', 0.15 + 0.5 * night);
  stepBadge(g, 'CLÍNICA B', fadeIn(t, 0.05));
  const tD = wt('dia', info, 1.6);
  FX.moon(g, E.W * 0.75, E.H * 0.33, 60 * fadeIn(t, 0.4, 0.6), '#eaf4fb');
  clockIcon(g, E.W / 2, E.H * 0.47, 80, alpha(ui.accent, fadeIn(t, 0.2)), t * 9);
  bigText(g, [['SÓ NO', { at: tD - 0.4, size: 60 }], ['DIA SEGUINTE', { at: tD - 0.2, red: true, size: 92 }]], E.H * 0.58, t);
} });

// s05 — "Quando a resposta chega, o paciente já marcou a avaliação na primeira."
registerShot('s05', { draw(g, t, info) {
  blurLayer(g, 14, (g) => home(g, t, { z: 1.6, y: -200 })); veil(g, '#040a16', 0.38);
  const ui = S().ui, tC = wt('chega', info, 1.0), tM = wt('marcou', info, 2.6), cx = E.W / 2, cy = E.H * 0.5;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Clínica B');
    bubble(g, x + 30, y + 170, w - 160, ['Oi! Vocês têm horário', 'para avaliação essa', 'semana?'], false, 1, 'ontem');
    bubble(g, x + 130, y + 420, w - 160, ['Oi! Desculpe a demora,', 'temos horário sim.'], true, pop(t, tC - 0.2), 'hoje');
    if (t > tM) { g.fillStyle = alpha('#05080f', 0.55 * fadeIn(t, tM)); g.fillRect(x, y, w, h); }
  });
  card(g, cx, cy - 40, 760, 260, pop(t, tM), (g) => {
    checkIcon(g, -270, -10, 50, ui.good);
    text(g, 'AVALIAÇÃO MARCADA', 60, -40, { size: 46, color: ui.cream, font: FONTS.ui, weight: 900 });
    text(g, 'NA CLÍNICA A', 60, 30, { size: 46, color: ui.good, font: FONTS.ui, weight: 900 });
  });
} });

// s06 — "Ele não sumiu. Só cansou de esperar."
registerShot('s06', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.22 + 0.08 * k, x: 10, y: -50 };
  patientSofa(g, t, cam, { expr: t > wt('cansou', info, 1.3) ? 'sad' : 'neutral' });
  veil(g, '#040a16', 0.3);
  const tS = wt('sumiu', info, 0.5), tC = wt('cansou', info, 1.3);
  bigText(g, [['ELE NÃO SUMIU.', { at: tS - 0.3, size: 80 }]], E.H * 0.2, t);
  bigText(g, [['SÓ CANSOU', { at: tC - 0.2, gold: true, size: 92 }], ['DE ESPERAR', { at: tC + 0.1, gold: true, size: 92 }]], E.H * 0.31, t);
  FX.dust(g, t, { count: 20, color: '#ffe8c8', a: 0.2 });
} });

// s07 — "Responder rápido também é marketing."
registerShot('s07', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tM = wt('marketing', info, 1.6);
  iconDisc(g, E.W / 2, E.H * 0.33, 140, chatIcon, pop(t, 0.05), ui.gold, true);
  for (let i = 0; i < 3; i++) { const a = fadeIn(t, 0.3 + i * 0.1); seg(g, [[E.W / 2 - 220 - i * 40, E.H * 0.30 + i * 40], [E.W / 2 - 330 - i * 40, E.H * 0.30 + i * 40]], 8, alpha(ui.gold, 0.7 * a)); }
  bigText(g, [['RESPONDER RÁPIDO', { at: 0.1, size: 80 }], ['TAMBÉM É', { at: tM - 0.6, size: 70 }], ['MARKETING', { at: tM - 0.15, gold: true, size: 120 }]], E.H * 0.52, t);
} });

// s08 — "Quer ver onde sua clínica perde tempo? Peça o diagnóstico gratuito. Link na bio."
registerShot('s08', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
