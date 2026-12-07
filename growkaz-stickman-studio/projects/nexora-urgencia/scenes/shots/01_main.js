// nexora-urgencia — feriado, dor de dente, busca no celular: o perfil da clínica tem informação clara? Sem logo do Google (texto + ícones genéricos).
import { E, V, S, registerShot, layer, veil, ease, prog, clamp, rr, seg, circle, ring, glow, alpha, text, FONTS } from '/engine/core.js';
import { drawFigure, POSES, breathe } from '/engine/rig2d.js';
import * as FX from '/engine/fx2d.js';
import * as UI from '/engine/ui2d.js';
import { street } from '/nexora-kit/sets/street.js';
import { home, sofa } from '/nexora-kit/sets/home.js';
import { PAT } from '/nexora-kit/cast.js';
import { pop, fadeIn, wt, blink, PH, phone, handUnder, searchBar, result, tap, stepBadge, bigText, card, iconDisc, clockIcon, phoneIcon, chatIcon, checkIcon, xIcon, star, endScene, bgHome } from '/nexora-kit/ui.js';

const Q = 'dentista aberto agora';

// s01 — "Feriado. Muitos consultórios fechados."
registerShot('s01', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.12 + 0.05 * k, x: -20 * k, y: -40 };
  street(g, t, cam); veil(g, '#040a16', 0.55);
  const ui = S().ui, tF = wt('fechados', info, 2.0);
  stepBadge(g, 'FERIADO', fadeIn(t, 0.05));
  [-1, 1].forEach((d, i) => card(g, E.W / 2 + d * 220, E.H * 0.36, 360, 130, pop(t, tF - 0.4 + i * 0.15), (g) => { xIcon(g, -110, 0, 30, ui.accent); text(g, 'FECHADO', 30, 4, { size: 44, color: ui.cream, font: FONTS.ui, weight: 900 }); }));
  bigText(g, [['MUITOS CONSULTÓRIOS', { at: 0.8, size: 64 }], ['FECHADOS', { at: tF - 0.2, red: true, size: 96 }]], E.H * 0.5, t);
} });

// s02 — "E, de repente, o dente dói."
registerShot('s02', { draw(g, t, info) {
  const k = ease.inOut(t / info.dur), cam = { z: 1.2 + 0.07 * k, x: -20 * k, y: -40 };
  const { GY, M } = home(g, t, cam); const s = V(1.5, 1.6), x = E.W / 2 - V(60, 40), tD = wt('di', info, 1.4);
  layer(g, cam, 1, (g) => { sofa(g, x + 20, GY, s, M);
    const hurt = t > tD - 0.3, pose = hurt ? { ...POSES.sit, eF: [24, -150], hF: [16, -196] } : POSES.sitBack;
    drawFigure(g, { x, y: GY - 18 * s, s, facing: 1, outfit: PAT, pose: breathe(pose, t), expr: hurt ? 'sad' : 'smile', look: [0.3, 0.2], rim: { color: M.rim, dir: [1, -0.4] }, shadow: false, blink: blink(t, 2.4) });
    if (hurt) { const p = 0.5 + 0.5 * Math.sin((t - tD) * 10), hx = x + 70 * s, hy = GY - 18 * s - 215 * s;
      for (let i = 0; i < 3; i++) seg(g, [[hx + 20 + i * 18, hy - 30 - i * 26], [hx + 50 + i * 18, hy - 44 - i * 26], [hx + 36 + i * 18, hy - 60 - i * 26]], 6, alpha(S().ui.accent, 0.5 + 0.5 * p)); } });
  bigText(g, [['O DENTE DÓI', { at: tD - 0.2, red: true, size: 100 }]], E.H * 0.2, t);
  FX.dust(g, t, { count: 22, color: '#ffe8c8', a: 0.2 });
} });

// s03 — "A primeira coisa que o paciente faz é pegar o celular e procurar."
registerShot('s03', { draw(g, t, info) {
  bgHome(g, t);
  const a = wt('procurar', info, 2.8) - 0.6, n = Math.round(Q.length * clamp((t - a) / 1.0)), cx = E.W / 2, cy = E.H * 0.5 - 20 * ease.inOut(t / info.dur);
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => { searchBar(g, x, y, w, Q.slice(0, n), Math.floor(t * 3) % 2 === 0 || n < Q.length);
    for (let i = 0; i < 4; i++) { rr(g, x + 60, y + 270 + i * 60, (w - 120) * (0.8 - i * 0.12), 22, 11); g.fillStyle = alpha('#eaf4fb', 0.08); g.fill(); } });
  handUnder(g, cx, cy, PH.h);
} });

// s04 — "Ele quer saber quem atende, em que horário, e como falar com alguém."
registerShot('s04', { draw(g, t, info) {
  bgHome(g, t, 40); const ui = S().ui, cx = E.W / 2, cy = E.H * 0.5;
  const tt = [wt('atende', info, 0.9), wt('horrio', info, 1.9), wt('falar', info, 3.2)];
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    searchBar(g, x, y, w, Q, false);
    [['Quem atende?', chatIcon], ['Que horário?', clockIcon], ['Como falar?', phoneIcon]].forEach(([s, ic], i) => { const p = pop(t, tt[i] - 0.15); if (p <= 0) return;
      g.save(); g.globalAlpha *= Math.min(1, p); const yy = y + 300 + i * 190;
      rr(g, x + 40, yy - 70, w - 80, 140, 26); g.fillStyle = alpha(ui.gold, 0.14); g.fill(); g.strokeStyle = alpha(ui.gold, 0.7); g.lineWidth = 3; g.stroke();
      ic(g, x + 110, yy, 44, ui.gold); text(g, s, x + 170, yy + 4, { size: 44, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' }); g.restore(); });
  });
  handUnder(g, cx, cy, PH.h);
} });

// s05 — "Se o perfil da sua clínica no Google estiver incompleto, ele passa para o próximo."
registerShot('s05', { draw(g, t, info) {
  bgHome(g, t, -40); const ui = S().ui, cx = E.W / 2, cy = E.H * 0.5;
  const tI = wt('incompleto', info, 2.8), tP = wt('prximo', info, 4.8);
  phone(g, cx, cy, PH.w, PH.h, (g, x, y, w, h) => {
    const sh = 200 * ease.inOut(prog(t, tP - 0.6, tP));
    g.save(); g.translate(0, -sh);
    // perfil incompleto da "sua clínica"
    rr(g, x + 40, y + 260, w - 80, 300, 26); g.fillStyle = alpha('#eaf4fb', 0.08); g.fill();
    text(g, 'Sua clínica', x + 80, y + 320, { size: 40, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
    [['Horário: ?', 0], ['Telefone: ?', 1], ['Sem avaliações recentes', 2]].forEach(([s, i]) => { const a = fadeIn(t, tI - 0.4 + i * 0.15);
      text(g, s, x + 80, y + 390 + i * 52, { size: 30, color: alpha(i === 2 ? '#eaf4fb' : ui.accent, 0.4 + 0.6 * a), font: FONTS.ui, weight: 800, align: 'left' }); });
    if (t > tP - 0.6) { g.fillStyle = alpha('#05080f', 0.5 * fadeIn(t, tP - 0.6)); rr(g, x + 40, y + 260, w - 80, 300, 26); g.fill(); }
    result(g, x, y + 600, w, { title: 'Outra clínica', tag: 'Aberto agora', stars: 5, lit: t > tP }, 1);
    result(g, x, y + 800, w, {}, 1);
    g.restore();
    g.fillStyle = '#0d1a2e'; g.fillRect(x, y, w, 235); searchBar(g, x, y, w, Q, false);
    tap(g, x + w / 2, y + 685 - sh, t, tP + 0.1);
  });
  handUnder(g, cx, cy, PH.h);
  stepBadge(g, 'PERFIL INCOMPLETO', fadeIn(t, tI - 0.3));
} });

// s06 — "Horário certo, telefone clicável e avaliações recentes fazem diferença."
registerShot('s06', { draw(g, t, info) {
  UI.blueprint(g); const ui = S().ui;
  const items = [['HORÁRIO CERTO', 'horrio', clockIcon], ['TELEFONE CLICÁVEL', 'telefone', phoneIcon], ['AVALIAÇÕES RECENTES', 'avaliaes', (g, x, y, r, c) => star(g, x, y, r * 0.75, c)]];
  bigText(g, [['O QUE FAZ DIFERENÇA', { at: 0.05, gold: true, size: 70 }]], E.H * 0.16, t);
  items.forEach(([s, w, ic], i) => { const at = wt(w, info, 0.2 + i * 1.3), y = E.H * 0.3 + i * 190;
    card(g, E.W / 2, y, 900, 160, pop(t, at - 0.15), (g) => { ic(g, -370, 0, 44, ui.gold); text(g, s, -300, 4, { size: 48, color: ui.cream, font: FONTS.ui, weight: 900, align: 'left', spacing: 1 }); checkIcon(g, 385, 0, 28, ui.good); }); });
} });

// s07 — CTA
registerShot('s07', { draw(g, t, info) { endScene(g, t, info, { pill: 'DIAGNÓSTICO GRATUITO', sub: 'LINK NA BIO', pillW: 820 }); } });
