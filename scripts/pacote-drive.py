#!/usr/bin/env python3
"""Empacota um post renderizado no padrão do PADRAO-ENTREGA.md.
Uso: python3 scripts/pacote-drive.py brands/<marca>/posts/<slug> [--final]
Gera <post>/render/drive/ com: 01.jpg | 01.jpg,02.jpg… | 01.mp4 + capa.jpg (1080x1920), 01-story.png, LEGENDA.txt.
Sem --final, todo arquivo leva o prefixo RASCUNHO-. Reel acima de ~10 MB ganha cópia recomprimida na MESMA resolução (limite do upload por aqui = 10 MB)."""
import sys, re, glob, os, shutil, subprocess, pathlib
from PIL import Image

post = pathlib.Path(sys.argv[1]); final = '--final' in sys.argv
pre = '' if final else 'RASCUNHO-'
md = (post / 'post.md').read_text()
fm = dict(re.findall(r'^(\w+):\s*"?([^"\n]*)"?\s*$', md.split('---')[1], re.M))
def sec(name, text):
    m = re.search(rf'^## {name}\n(.*?)(?=^## |\Z)', text, re.M | re.S); return m.group(1).strip() if m else ''
tipo = fm.get('tipo') or {'reel': 'reel', 'carousel': 'carrossel'}.get(fm.get('format'), 'imagem')
assert tipo in ('reel', 'imagem', 'carrossel'), tipo
data, hora = fm['date'], fm.get('hora') or '18:00'
render = post / 'render'; out = render / 'drive'; shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
slug = post.name
LIMITE = 9_500_000

def jpg(src, dst, size=None):
    im = Image.open(src).convert('RGB')
    if size: im = im.resize(size, Image.LANCZOS)
    im.save(dst, 'JPEG', quality=92, optimize=True)

if tipo == 'reel':
    mp4 = render / f'{slug}.mp4'; dst = out / f'{pre}01.mp4'
    # Limite do upload por referência daqui: 10 MB. Mantém a resolução (1440p mínimo, Gabriel 2026-12-03); só sobe o CRF até caber.
    if mp4.stat().st_size > LIMITE:
        for crf in (22, 24, 26, 28, 30):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(mp4), '-c:v', 'libx264', '-crf', str(crf), '-preset', 'medium', '-pix_fmt', 'yuv420p',
                            '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', str(dst)], check=True)
            if dst.stat().st_size <= LIMITE: break
        assert dst.stat().st_size <= LIMITE, f'{dst} acima de 10 MB mesmo com CRF 30'
    else: shutil.copy(mp4, dst)
    jpg(render / f'{slug}-capa.png', out / f'{pre}capa.jpg', (1080, 1920))
elif tipo == 'imagem':
    jpg(render / f'{slug}.png', out / f'{pre}01.jpg')
else:
    slides = sorted(glob.glob(str(render / f'{slug}-[0-9][0-9].png')))
    assert 1 < len(slides) <= 10, slides
    for i, s in enumerate(slides, 1): jpg(s, out / f'{pre}{i:02d}.jpg')

story = ''
if (render / f'{slug}-story.png').exists():
    shutil.copy(render / f'{slug}-story.png', out / f'{pre}01-story.png')
    st = (post / 'story.md').read_text(); story = sec('Arte', st).replace('**', '') + '\n\nComo publicar: ' + sec('Como publicar', st).replace('**', '')
legenda = sec('Legenda', md) + '\n\n' + sec('Hashtags', md)
assert len(legenda) <= 2200, f'legenda com {len(legenda)} caracteres'
(out / f'{pre}LEGENDA.txt').write_text(f"TIPO: {tipo}\nDATA: {data}\nHORA: {hora}\n\nLEGENDA DO FEED:\n{legenda}\n\n---\nSTORY DO DIA:\n{story or '(sem story nesta pasta)'}\n")
for f in sorted(out.iterdir()): print(f'{f.stat().st_size/1e6:6.2f} MB  {f}')
