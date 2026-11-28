# Nullstorm · tools/build-itch-art.py
# Draws the store and website art from the press screenshots: itch.io cover, theme banner (logo),
# page background, embed background, launch devlog header and the jeremyanderson.tech hero.
# Run: python3 tools/build-itch-art.py   (needs Pillow, fonttools and brotli)
import os, random, tempfile
from PIL import Image, ImageDraw, ImageFilter, ImageFont
from fontTools.ttLib import TTFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = ROOT + '/docs/press/'
O = P + 'itch/'
os.makedirs(O, exist_ok=True)
BG = (5, 4, 15); CY = (79, 243, 255); MG = (255, 63, 164); YL = (255, 225, 74); DIM = (144, 151, 196)

def ttf(name):
    out = os.path.join(tempfile.gettempdir(), name.replace('.woff2', '.ttf'))
    f = TTFont(P + 'fonts/' + name); f.flavor = None; f.save(out); return out
ORB = ttf('orbitron-latin-900-normal.woff2'); CHK = ttf('chakra-petch-latin-600-normal.woff2')
font = lambda path, sz: ImageFont.truetype(path, sz)

def glow_text(im, xy, s, f, col, anchor='mm', glow=(CY, MG), r=(6, 18)):
    """Draw text with the title's two-colour neon glow (cyan close in, magenta further out)."""
    for gc, gr in zip(glow, r):
        lay = Image.new('RGBA', im.size, (0, 0, 0, 0))
        ImageDraw.Draw(lay).text(xy, s, font=f, fill=gc + (255,), anchor=anchor)
        g = lay.filter(ImageFilter.GaussianBlur(gr))
        im.alpha_composite(g); im.alpha_composite(g)
    lay = Image.new('RGBA', im.size, (0, 0, 0, 0))
    ImageDraw.Draw(lay).text(xy, s, font=f, fill=col + (255,), anchor=anchor)
    im.alpha_composite(lay)

def logo(w, h, tag=True):
    """Transparent NULLSTORM wordmark with its tagline."""
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0))
    sz = int(h * (0.42 if tag else 0.6))
    glow_text(im, (w // 2, int(h * (0.42 if tag else 0.5))), 'NULLSTORM', font(ORB, sz), (255, 255, 255), r=(sz // 12, sz // 4))
    if tag:
        d = ImageDraw.Draw(im)
        d.text((w // 2, int(h * 0.82)), 'VECTOR BULLET-HELL  ·  ROGUELITE DRAFTS', font=font(CHK, int(h * 0.12)), fill=DIM + (255,), anchor='mm')
    return im

def vgrad(w, h, top, bot, y0, y1):
    g = Image.new('L', (1, h))
    for y in range(h):
        t = 0 if y < y0 else 1 if y > y1 else (y - y0) / (y1 - y0)
        g.putpixel((0, y), int(top + (bot - top) * t))
    return g.resize((w, h))

field = lambda n: Image.open(P + 'screenshots/playfield/' + n + '.png').convert('RGBA')

# Cover 630x500 (and 2x): the Seraph's second form, title over the bottom
for s, name in ((1, 'cover.png'), (2, 'cover@2x.png')):
    W, H = 630 * s, 500 * s
    f = field('04-boss-seraph').crop((0, 64, 516, 474)).resize((W, int(W * 410 / 516)), Image.LANCZOS)
    im = Image.new('RGBA', (W, H), BG + (255,)); im.alpha_composite(f, (0, 0))
    im = Image.composite(Image.new('RGBA', (W, H), BG + (255,)), im, vgrad(W, H, 0, 255, int(H * .45), int(H * .72)))
    im = Image.composite(Image.new('RGBA', (W, H), BG + (255,)), im, vgrad(W, H, 255, 0, 0, int(H * .12)))
    im.alpha_composite(logo(W, int(H * .3)), (0, int(H * .68)))
    im.convert('RGB').save(O + name)

# Theme banner: the wordmark on transparent, 960 wide
logo(960, 230).save(O + 'banner.png')

# Page background 1920x1080: deep violet void, stars and faint vector-monitor scanlines
W, H = 1920, 1080; rnd = random.Random(11)
bg = Image.new('RGBA', (W, H), BG + (255,)); d = ImageDraw.Draw(bg)
for y in range(H):
    t = abs(y - H * .3) / H; c = tuple(int((21, 15, 56)[i] + (BG[i] - (21, 15, 56)[i]) * min(1, t * 1.6)) for i in range(3))
    d.line([(0, y), (W, y)], fill=c + (255,))
for _ in range(320):
    x, y = rnd.randrange(W), rnd.randrange(H); a = rnd.randrange(50, 190)
    d.point((x, y), fill=(220, 225, 255, a))
for _ in range(40):
    x, y = rnd.randrange(W), rnd.randrange(H); col = rnd.choice([CY, MG, YL])
    d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=col + (90,))
lay = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dl = ImageDraw.Draw(lay)
for x in range(0, W, 64): dl.line([(x, 0), (x, H)], fill=(44, 36, 96, 40))
for y in range(0, H, 64): dl.line([(0, y), (W, y)], fill=(44, 36, 96, 40))
bg.alpha_composite(lay)
bg.convert('RGB').save(O + 'background.png', optimize=True)

# Embed background 960x720: dimmed wave screenshot behind the Run game button
im = Image.open(P + 'screenshots/03-wave-later.png').convert('RGBA').resize((960, 681), Image.LANCZOS)
e = Image.new('RGBA', (960, 720), BG + (255,)); e.alpha_composite(im, (0, 20))
e = Image.alpha_composite(e, Image.new('RGBA', (960, 720), BG + (170,)))
e.convert('RGB').save(O + 'embed-bg.png')

# Devlog header 960x400 and website hero 1200x450: three playfield slices with the wordmark across
def strip(W, H, logo_h):
    im = Image.new('RGBA', (W, H), BG + (255,))
    names = ['03-wave-later', '04-boss-seraph', '05-boss-maw']; cw = W // 3
    for i, n in enumerate(names):
        f = field(n); sc = cw / f.width; f = f.resize((cw, int(f.height * sc)), Image.LANCZOS)
        top = int(f.height * .12); im.alpha_composite(f.crop((0, top, cw, top + H)), (i * cw, 0))
    im = Image.alpha_composite(im, Image.new('RGBA', (W, H), BG + (110,)))
    band = vgrad(W, H, 0, 0, 0, 1); dd = ImageDraw.Draw(band)
    for y in range(H): dd.line([(0, y), (W, y)], fill=int(230 * max(0, 1 - abs(y - H / 2) / (H * .42))))
    im = Image.composite(Image.new('RGBA', (W, H), BG + (255,)), im, band)
    edge = Image.new('L', (W, H), 0); de = ImageDraw.Draw(edge)
    for y in range(H): de.line([(0, y), (W, y)], fill=int(255 * max(0, 1 - min(y, H - 1 - y) / (H * .16))))
    im = Image.composite(Image.new('RGBA', (W, H), BG + (255,)), im, edge)
    im.alpha_composite(logo(W, logo_h), (0, (H - logo_h) // 2))
    return im
strip(960, 400, 200).convert('RGB').save(O + 'devlog-launch.png')
strip(1200, 450, 230).convert('RGB').save(O + 'site-hero.png')
print('wrote', sorted(os.listdir(O)))
