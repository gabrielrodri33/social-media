// Renderiza o vídeo de apresentação quadro a quadro (GSAP pausado + seek) e gera MP4 1080x1920 30 fps com SFX.
// Uso: node brands/nexora/apresentacao/render.mjs <gabriel|joao> [--fps=30] [--sem-som]
// Saída: brands/nexora/apresentacao/render/apresentacao-<pessoa>.mp4 (+ capa.png e frames de conferência)
import { createRequire } from 'node:module';
import { spawn, execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require('/opt/node22/lib/node_modules/playwright')); }

const DIR = path.dirname(fileURLToPath(import.meta.url));
const SFX_DIR = path.resolve(DIR, '../assets/audio/sfx');
const args = process.argv.slice(2);
const who = args.find((a) => !a.startsWith('--')) || 'gabriel';
const FPS = Number((args.find((a) => a.startsWith('--fps=')) || '--fps=30').split('=')[1]);
const SOUND = !args.includes('--sem-som');
const OUT = path.join(DIR, 'render');
mkdirSync(OUT, { recursive: true });

const exe = ['/opt/pw-browsers/chromium', ...(existsSync('/opt/pw-browsers') ? readdirSync('/opt/pw-browsers').filter((d) => d.startsWith('chromium-')).map((d) => `/opt/pw-browsers/${d}/chrome-linux/chrome`) : [])].find((p) => existsSync(p));
const browser = await chromium.launch(exe ? { executablePath: exe } : {});
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[página]', m.text()); });
page.on('pageerror', (e) => console.log('[erro]', e.message));
await page.goto(pathToFileURL(path.join(DIR, 'index.html')).href + `?p=${who}&render=1`);
await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
const { DUR, CUES } = await page.evaluate(() => ({ DUR: window.DUR, CUES: window.CUES }));
const total = Math.round(DUR * FPS);

// trilha de efeitos (sem música: música entra pela biblioteca do Instagram)
const wav = path.join(OUT, `sfx-${who}.wav`);
if (SOUND && CUES.length) {
  const inputs = []; const filters = [];
  CUES.forEach((c, i) => {
    inputs.push('-i', path.join(SFX_DIR, `${c.sfx}.wav`));
    filters.push(`[${i}:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=${c.vol},adelay=${Math.round(c.t * 1000)}|${Math.round(c.t * 1000)}[a${i}]`);
  });
  filters.push(`${CUES.map((_, i) => `[a${i}]`).join('')}amix=inputs=${CUES.length}:normalize=0,apad,atrim=0:${DUR},alimiter=limit=0.7[out]`);
  execFileSync('ffmpeg', ['-y', '-v', 'error', ...inputs, '-filter_complex', filters.join(';'), '-map', '[out]', wav]);
}

const mp4 = path.join(OUT, `apresentacao-${who}.mp4`);
const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
  ...(SOUND && CUES.length ? ['-i', wav] : []),
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-movflags', '+faststart',
  ...(SOUND && CUES.length ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), mp4], { stdio: ['pipe', 'inherit', 'inherit'] });

const t0 = Date.now();
for (let f = 0; f < total; f++) {
  await page.evaluate((t) => window.seek(t), f / FPS);
  const buf = await page.screenshot({ type: 'png' });
  if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
  if (f % 60 === 0) process.stdout.write(`\r${who}: quadro ${f}/${total}`);
}
ff.stdin.end();
await new Promise((r) => ff.on('close', r));

// capa (quadro com nome + foto) e quadros de conferência
await page.evaluate(() => window.seek(4.6));
await page.screenshot({ path: path.join(OUT, `capa-${who}.png`) });
await browser.close();
console.log(`\n${mp4} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
