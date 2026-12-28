# Macht aus den gemalten Hintergründen Bilder fürs Spiel: weißer Papierrand weg, größer gerechnet, leicht geschärft, etwas Papierkorn
import sys, os
from PIL import Image, ImageFilter, ImageChops
von, nach = sys.argv[1], sys.argv[2]
for n in sorted(os.listdir(von)):
    if not n.endswith('.png'): continue
    im = Image.open(os.path.join(von, n)).convert('RGB'); w, h = im.size
    r = 15 if im.getpixel((2, 2))[0] > 225 and im.getpixel((w - 3, h - 3))[0] > 225 or n[:-4] in ('w0', 'w1', 'w5', 'w7', 'aussen', 'zimmer', 'w4') else 3
    im = im.crop((r, r + (4 if r > 5 else 0), w - r, h - r)); im = im.resize((820, round(820 * im.height / im.width)), Image.LANCZOS).filter(ImageFilter.UnsharpMask(2.2, 85, 2))
    u = {'kueche': 58, 'garten': 44, 'aussen': 26, 'w5': 24, 'w3': 20, 'w8': 16}.get(n[:-4], 8); im = im.crop((8, 8, im.width - 8, im.height - u)).resize((820, round(820 * (im.height - 8 - u) / (im.width - 16))), Image.LANCZOS) # ausgefranster Rand
    k = Image.effect_noise(im.size, 13).filter(ImageFilter.GaussianBlur(.5)); im = Image.blend(im, ImageChops.overlay(im, Image.merge('RGB', (k,) * 3)), .5)
    im.save(os.path.join(nach, n[:-4] + '.jpg'), quality=80, optimize=True, progressive=True); print(n, im.size, os.path.getsize(os.path.join(nach, n[:-4] + '.jpg')) // 1024, 'KB')
