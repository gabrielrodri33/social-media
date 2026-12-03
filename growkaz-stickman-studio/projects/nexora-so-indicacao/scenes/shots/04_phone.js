// shots/04_phone.js — celular genérico (sem logo de terceiro): busca "dentista perto de mim" e um perfil com fotos do trabalho.
import { E, V, S, registerShot, blurLayer, veil, ease, prog, clamp, rr, seg, circle, glow, alpha, text, FONTS, wordTime } from '/engine/core.js';
import { street } from '../sets/street.js';
import { clinic } from '../sets/clinic.js';
import { PAT } from '../cast.js';
import { toothIcon } from './01_info.js';

function phone(g, cx, cy, w, h, drawScreen) {
  rr(g, cx - w / 2 - 14, cy - h / 2 - 14, w + 28, h + 28, 56); g.fillStyle = '#05080f'; g.fill();
  g.save(); rr(g, cx - w / 2, cy - h / 2, w, h, 44); g.clip(); g.fillStyle = '#0d1a2e'; g.fillRect(cx - w / 2, cy - h / 2, w, h); drawScreen(g, cx - w / 2, cy - h / 2, w, h); g.restore();
  glow(g, cx, cy, w * 1.1, '#7fdcff', 0.12);
}
function handUnder(g, cx, cy, h) {
  const ink = S().ink;
  seg(g, [[cx + 40, cy + h * 0.38], [cx + 140, E.H + 200]], 150, ink);
  seg(g, [[cx + 90, cy + h * 0.62], [cx + 190, E.H + 300]], 190, PAT.color);
}
const searchBar = (g, x, y, w, str, caret) => {
  rr(g, x + 40, y + 160, w - 80, 110, 55); g.fillStyle = '#eaf4fb'; g.fill();
  g.strokeStyle = '#0d1a2e'; g.lineWidth = 6; g.beginPath(); g.arc(x + 110, y + 212, 22, 0, 7); g.stroke(); seg(g, [[x + 126, y + 228], [x + 146, y + 248]], 7, '#0d1a2e');
  text(g, str + (caret ? '|' : ''), x + 160, y + 216, { size: 40, color: '#0d1a2e', font: FONTS.ui, weight: 800, align: 'left' });
};

// s09 — "Aparecer para quem já procura dentista no bairro,"  digitação + 3 resultados, o 1º acende
registerShot('s09', { draw(g, t, info) {
  blurLayer(g, 14, (g) => street(g, t, { z: 1.6, y: -200 })); veil(g, '#040a16', 0.35);
  const g0 = info.shot.start, ui = S().ui;
  const a = (wordTime('procura', g0) ?? g0 + 1) - g0, b = (wordTime('bairro', g0) ?? g0 + 2) - g0;
  const full = 'dentista perto de mim', n = Math.round(full.length * clamp((t - a) / (b - a)));
  const cx = E.W / 2, cy = E.H * 0.46 - 20 * ease.inOut(t / info.dur), w = 640, h = 1140;
  phone(g, cx, cy, w, h, (g, x, y, w, h) => {
    searchBar(g, x, y, w, full.slice(0, n), Math.floor(t * 3) % 2 === 0 || n < full.length);
    for (let i = 0; i < 3; i++) { const yy = y + 330 + i * 190, p = ease.out(prog(t, b + 0.05 + i * 0.12, b + 0.35 + i * 0.12)), on = i === 0 && t > b + 0.5;
      if (p <= 0) continue; g.save(); g.globalAlpha *= p;
      rr(g, x + 40, yy, w - 80, 160, 26); g.fillStyle = on ? alpha(ui.gold, 0.28) : alpha('#eaf4fb', 0.08); g.fill();
      if (on) { g.strokeStyle = ui.gold; g.lineWidth = 4; g.stroke(); }
      text(g, i === 0 ? 'Sua clínica' : 'Clínica odontológica', x + 80, yy + 56, { size: 34, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
      rr(g, x + 80, yy + 92, w * 0.45, 14, 7); g.fillStyle = alpha('#eaf4fb', 0.25); g.fill(); g.restore(); }
  });
  handUnder(g, cx, cy, h);
} });

// s10 — "e um perfil que mostra o seu trabalho."  perfil genérico: avatar com dente + grade de fotos do consultório
registerShot('s10', { draw(g, t, info) {
  blurLayer(g, 14, (g) => clinic(g, t, { z: 1.5, y: -150 })); veil(g, '#040a16', 0.4);
  const g0 = info.shot.start, ui = S().ui, tT = (wordTime('trabalho', g0) ?? g0 + 1.3) - g0;
  const cx = E.W / 2, cy = E.H * 0.46 - 16 * ease.inOut(t / info.dur), w = 640, h = 1140;
  phone(g, cx, cy, w, h, (g, x, y, w, h) => {
    circle(g, x + 130, y + 190, 80, alpha(ui.gold, 0.25)); g.strokeStyle = ui.gold; g.lineWidth = 5; g.beginPath(); g.arc(x + 130, y + 190, 80, 0, 7); g.stroke();
    toothIcon(g, x + 130, y + 195, 46, ui.gold);
    text(g, 'Sua clínica', x + 250, y + 165, { size: 40, color: '#eaf4fb', font: FONTS.ui, weight: 900, align: 'left' });
    rr(g, x + 250, y + 205, w * 0.42, 14, 7); g.fillStyle = alpha('#eaf4fb', 0.25); g.fill();
    const gw = (w - 100) / 3;
    for (let i = 0; i < 9; i++) { const c = i % 3, r = Math.floor(i / 3), p = ease.outBack(prog(t, 0.15 + i * 0.09, 0.45 + i * 0.09)); if (p <= 0) continue;
      const tx = x + 40 + c * (gw + 10), ty = y + 330 + r * (gw + 10), lit = t > tT && (i === 4 || i === 0 || i === 8);
      g.save(); g.translate(tx + gw / 2, ty + gw / 2); g.scale(p, p);
      rr(g, -gw / 2, -gw / 2, gw, gw, 14); g.fillStyle = [ '#14294a', '#1d5a8a', '#0e1f38' ][i % 3]; g.fill();
      // mini cena: cadeira / luz / dente (genérico)
      if (i % 3 === 0) { seg(g, [[-50, 30], [40, 30], [60, -10]], 16, alpha('#3fe0f5', 0.6)); }
      else if (i % 3 === 1) { circle(g, 0, -10, 26, alpha('#bff4ff', 0.6)); seg(g, [[-60, 50], [60, 50]], 10, alpha('#eaf4fb', 0.3)); }
      else toothIcon(g, 0, 0, 40, alpha('#eaf4fb', 0.6));
      if (lit) { g.strokeStyle = ui.gold; g.lineWidth = 5; rr(g, -gw / 2, -gw / 2, gw, gw, 14); g.stroke(); }
      g.restore(); }
  });
  handUnder(g, cx, cy, h);
} });
