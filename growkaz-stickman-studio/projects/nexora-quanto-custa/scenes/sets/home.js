// sets/home.js — sala do paciente à noite: janela com cidade, abajur quente (key), sofá.
import { E, V, mood, layer, rr, seg, circle, linGrad, glow, alpha, shade } from '/engine/core.js';
import * as FX from '/engine/fx2d.js';

export const homeGround = () => E.H * V(0.8, 0.68);
export function sofa(g, x, GY, s, M) {
  const c = shade(M.wall, 0.25), d = shade(M.wall, -0.2);
  g.save(); g.translate(x, GY); g.scale(s, s);
  rr(g, -170, -150, 340, 90, 30); g.fillStyle = d; g.fill();          // encosto
  rr(g, -180, -82, 360, 62, 24); g.fillStyle = c; g.fill();           // assento
  rr(g, -200, -120, 50, 100, 22); g.fillStyle = d; g.fill(); rr(g, 150, -120, 50, 100, 22); g.fill();
  g.fillStyle = shade(M.dark, -0.2); g.fillRect(-170, -22, 14, 22); g.fillRect(156, -22, 14, 22);
  g.restore();
}
export function home(g, t, cam, o = {}) {
  const M = mood(o.mood || 'night'), GY = homeGround(), CX = E.W / 2;
  layer(g, cam, 0.35, (g) => {
    g.fillStyle = linGrad(g, 0, -E.H, 0, GY, [M.dark, shade(M.wall, -0.1)]); g.fillRect(-E.W * 1.5, -E.H, E.W * 4, GY + E.H);
    const wx = CX - V(500, 330), wy = GY - V(620, 980), ww = V(460, 420), wh = V(380, 520);
    FX.windowFrame(g, { x: wx, y: wy, w: ww, h: wh, cols: 2, rows: 2, frame: shade(M.wall, -0.5), bar: 10 }, (g, x, y, w, h) => {
      g.fillStyle = linGrad(g, 0, y, 0, y + h, M.sky); g.fillRect(x, y, w, h);
      FX.stars(g, t, { area: [x, y, w, h * 0.5], count: 30 });
      FX.moon(g, x + w * 0.75, y + h * 0.22, 26);
      FX.skyline(g, { x, y: y + h, w, maxH: h * 0.55, color: alpha(shade(M.wall, -0.4), 0.9), windowColor: alpha(M.practical, 0.7), lit: 0.3, seed: 7 });
    });
    // abajur
    const lx = CX + V(420, 330);
    seg(g, [[lx, GY - 10], [lx, GY - V(330, 360)]], 6, shade(M.dark, 0.1));
    g.fillStyle = M.practical; g.beginPath(); g.moveTo(lx - 50, GY - V(330, 360)); g.lineTo(lx + 50, GY - V(330, 360)); g.lineTo(lx + 32, GY - V(400, 430)); g.lineTo(lx - 32, GY - V(400, 430)); g.closePath(); g.fill();
    glow(g, lx, GY - V(350, 380), 260, M.practical, 0.45);
    FX.lightCone(g, lx, GY - V(330, 360), { angle: Math.PI / 2, spread: 0.9, len: 420, color: M.practical, a: 0.12 });
  });
  layer(g, cam, 0.85, (g) => {
    g.fillStyle = linGrad(g, 0, GY - 10, 0, GY + 600, [shade(M.floor, 0.1), M.dark]); g.fillRect(-E.W * 1.5, GY - 10, E.W * 4, E.H * 2);
    FX.floorLines(g, GY, GY + 700, 'rgba(0,0,0,.25)', 0.07);
    FX.pool(g, CX + V(300, 220), GY + 30, 420, 70, M.practical, 0.2);
  });
  return { GY, CX, M };
}
