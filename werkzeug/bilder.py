# Macht aus den gemalten Hintergründen Bilder fürs Spiel: Rand weg, 1000 Punkte breit, ein Hauch Papierkorn. Aufruf: python3 werkzeug/bilder.py QUELLE ZIEL [Namen]
import sys, os
from PIL import Image, ImageFilter, ImageChops
von, nach, nur = sys.argv[1], sys.argv[2], sys.argv[3:]
for n in sorted(os.listdir(von)):
    if not n.endswith('.png') or nur and n[:-4] not in nur: continue
    im = Image.open(os.path.join(von, n)).convert('RGB'); r = round(im.width * .007); im = im.crop((r, r, im.width - r, im.height - r)); B = 1600 if im.width > im.height else 1000
    im = im.resize((B, round(B * im.height / im.width)), Image.LANCZOS)
    if B > im.width * 1.2: im = im.filter(ImageFilter.UnsharpMask(2, 60, 2))
    k = Image.effect_noise(im.size, 9).filter(ImageFilter.GaussianBlur(.6)); im = Image.blend(im, ImageChops.overlay(im, Image.merge('RGB', (k,) * 3)), .35)
    z = os.path.join(nach, n[:-4] + '.jpg'); im.save(z, quality=80, optimize=True, progressive=True); print(n, im.size, os.path.getsize(z) // 1024, 'KB')
