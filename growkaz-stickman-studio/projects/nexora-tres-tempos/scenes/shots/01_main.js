// nexora-tres-tempos — lead pediu preço, sumiu e voltou com follow-up no tempo certo. Sem preço, sem número.
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { POSES } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { pop, fadeIn, wt, PH, phone, chatHeader, bubble, typing, stepBadge, bigText, card, iconDisc, chatIcon, clockIcon, checkIcon, xIcon, endScene, patientSofa, recDesk, bgRec } from '/nexora-kit/ui.js';

const Q = ['Oi! Quanto custa', 'um clareamento?'];
const A = ['Oi! Depende do caso. Na', 'avaliação o dentista explica', 'tudo. Quer agendar?'];
function chat(g, x, y, w, t, upto, info) {
  chatHeader(g, x, y, w, 'Paciente', 'WhatsApp da recepção');
  let yy = y + 160;
  yy += bubble(g, x + 30, yy, w - 160, Q, false, 1) + 24;
  if (upto >= 1) yy += bubble(g, x + 70, yy, w - 100, A, true, 1, null, 30) + 24;
  return yy;
}

// s01 — "Primeiro tempo: o paciente pergunta o preço."
registerShot('s01', { draw(g, t, info) {
  bgRec(g, t);
  const tP = wt('pergunta', info, 1.4), cx = E.W / 2, cy = E.H * 0.52;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => { chatHeader(g, x, y, w, 'Paciente', 'WhatsApp da recepção'); bubble(g, x + 30, y + 160, w - 160, Q, false, pop(t, tP)); });
  stepBadge(g, '1º TEMPO', fadeIn(t, 0.05));
} });

// s02 — "A recepção responde, e ele some."
registerShot('s02', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.06 * k, x: 20 - 30 * k, y: -40 };
  const tS = wt('some', info, 1.8);
  recDesk(g, t, cam, { typing: t < tS, pose: t > tS ? POSES.shrug : null, expr: t > tS ? 'thinking' : 'smile' });
  veil(g, '#040a16', 0.15);
  bubble(g, 150, E.H * 0.17, E.W - 300, A, true, pop(t, 0.2), null, 32);
  const a = fadeIn(t, tS - 0.1); if (a > 0) { const ui = S().ui;
    g.save(); g.globalAlpha *= a; text(g, 'visualizado', E.W - 160, E.H * 0.17 + 210, { size: 30, color: alpha('#eaf4fb', 0.7), font: FONTS.ui, weight: 800, align: 'right' }); g.restore();
    bigText(g, [['E ELE SOME.', { at: tS, red: true, size: 84 }]], E.H * 0.36, t); }
} });

// s03 — "Segundo tempo: silêncio. A clínica acha que perdeu."
registerShot('s03', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tS = wt('silncio', info, 0.9), tP = wt('perdeu', info, 2.6);
  stepBadge(g, '2º TEMPO', fadeIn(t, 0.05));
  iconDisc(g, E.W / 2, E.H * 0.36, 130, (g, x, y, r, c) => clockIcon(g, x, y, r, c, t * 2), pop(t, 0.1), alpha(ui.cream, 0.6));
  bigText(g, [['SILÊNCIO', { at: tS - 0.2, size: 110 }]], E.H * 0.55, t);
  bigText(g, [['A CLÍNICA ACHA', { at: tP - 0.9, size: 64 }], ['QUE PERDEU', { at: tP - 0.2, red: true, size: 90 }]], E.H * 0.64, t);
  FX.dust(g, t, { count: 14, color: '#bfe6f8', a: 0.18 });
} });

// s04 — "Terceiro tempo: uma mensagem curta, sem cobrança."
registerShot('s04', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.15 + 0.08 * k, x: -10, y: -40 };
  const tC = wt('curta', info, 1.9), tS = wt('cobrana', info, 2.8);
  recDesk(g, t, cam, { typing: t > tC - 0.6, pose: t < tC - 0.6 ? POSES.think : null, expr: t < tC - 0.6 ? 'thinking' : 'smile' });
  veil(g, '#040a16', 0.38);
  stepBadge(g, '3º TEMPO', fadeIn(t, 0.05));
  const ui = S().ui;
  [['MENSAGEM CURTA', tC], ['SEM COBRANÇA', tS]].forEach(([s, at], i) => { const p = pop(t, at - 0.15); if (p <= 0) return; const y = E.H * 0.3 + i * 120;
    g.save(); g.globalAlpha *= Math.min(1, p); checkIcon(g, E.W / 2 - 300, y, 36, ui.good); text(g, s, E.W / 2 - 240, y + 4, { size: 58, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 2 }); g.restore(); });
} });

// s05 — "Ainda tem interesse na avaliação? Separei dois horários pra você."
registerShot('s05', { draw(g, t, info) {
  bgRec(g, t, 30);
  const tH = wt('separei', info, 2.1), cx = E.W / 2, cy = E.H * 0.52;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    let yy = chat(g, x, y, w, t, 1, info);
    g.globalAlpha = 0.5; text(g, 'alguns dias depois', x + w / 2, yy + 10, { size: 24, color: '#eaf4fb', font: FONTS.ui, weight: 800 }); g.globalAlpha = 1; yy += 50;
    yy += bubble(g, x + 70, yy, w - 100, ['Oi! Ainda tem interesse', 'na avaliação?'], true, pop(t, 0.2), null, 30) + 20;
    bubble(g, x + 70, yy, w - 100, ['Separei dois horários', 'pra você. 🙂'.replace(' 🙂', '')], true, pop(t, tH - 0.1), null, 30);
  });
  stepBadge(g, '3º TEMPO', 1);
} });

// s06 — "E a conversa volta."
registerShot('s06', { draw(g, t, info) {
  bgRec(g, t, 60);
  const tV = wt('volta', info, 0.9), cx = E.W / 2, cy = E.H * 0.52 - 30 * ease.inOut(t / info.dur), ui = S().ui;
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    chatHeader(g, x, y, w, 'Paciente', 'online');
    let yy = y + 160;
    yy += bubble(g, x + 70, yy, w - 100, ['Oi! Ainda tem interesse', 'na avaliação?'], true, 1, null, 30) + 20;
    yy += bubble(g, x + 70, yy, w - 100, ['Separei dois horários', 'pra você.'], true, 1, null, 30) + 20;
    typing(g, x + 30, yy, t, t < tV - 0.3 ? pop(t, 0.05) : 0);
    bubble(g, x + 30, yy, w - 160, ['Tenho sim! Qual', 'horário tem?'], false, pop(t, tV - 0.3));
  });
  if (t > tV) FX.sparkle(g, cx + 260, cy - 60, 30, ui.gold, 0.9 * (1 - clamp((t - tV) / 1)));
} });

// s07 — "Muita gente não sumiu. Só se distraiu."
registerShot('s07', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.08 * k, x: 10, y: -50 };
  const tD = wt('distraiu', info, 2.0);
  patientSofa(g, t, cam, { phone: false, pose: POSES.sitBack, expr: 'smile', look: [-0.6, -0.3] });
  veil(g, '#040a16', 0.3);
  bigText(g, [['MUITA GENTE', { at: 0.1, size: 70 }], ['NÃO SUMIU.', { at: 0.4, size: 90 }]], E.H * 0.17, t);
  bigText(g, [['SÓ SE DISTRAIU', { at: tD - 0.3, gold: true, size: 92 }]], E.H * 0.36, t);
} });

// s08 — "Follow-up no tempo certo traz a conversa de volta."
registerShot('s08', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui, tC = wt('certo', info, 1.3), tV = wt('volta', info, 2.5);
  const y = E.H * 0.36, xs = [-300, 0, 300];
  seg(g, [[E.W / 2 - 300, y], [E.W / 2 - 300 + 600 * clamp(t / 1.2), y]], 6, alpha(ui.gold, 0.7));
  [chatIcon, clockIcon, chatIcon].forEach((ic, i) => { iconDisc(g, E.W / 2 + xs[i], y, 85, ic, pop(t, 0.1 + i * 0.35), i === 2 && t > tV ? ui.good : ui.gold, i === 2 && t > tV);
    text(g, ['1º', '2º', '3º'][i], E.W / 2 + xs[i], y + 140, { size: 50, color: ui.cream, font: FONTS.title, weight: 700, alpha: fadeIn(t, 0.2 + i * 0.35) }); });
  bigText(g, [['FOLLOW-UP', { at: 0.1, gold: true, size: 110 }], ['NO TEMPO CERTO', { at: tC - 0.3, size: 72 }]], E.H * 0.56, t);
} });

// s09 — "Quer montar esse processo na sua clínica? Diagnóstico gratuito, link na bio."
registerShot('s09', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
