from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter, ImageFont
import math
import random


OUT = Path(__file__).resolve().parents[1] / "public" / "assets" / "generated"
OUT.mkdir(parents=True, exist_ok=True)

GREEN = (0, 98, 65)
ACCENT = (0, 117, 74)
HOUSE = (30, 57, 50)
UPLIFT = (43, 81, 72)
GOLD = (203, 162, 88)
CREAM = (242, 240, 235)
CERAMIC = (237, 235, 233)
WHITE = (255, 255, 255)
INK = (36, 43, 40)
STEEL = (164, 174, 170)
DARK_STEEL = (88, 104, 99)


def load_font(size, bold=False):
    candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf",
    ]
    for path in candidates:
        try:
            return ImageFont.truetype(path, size)
        except OSError:
            continue
    return ImageFont.load_default()


def mix(a, b, t):
    return tuple(int(a[i] * (1 - t) + b[i] * t) for i in range(3))


def canvas(w, h, top=CREAM, bottom=WHITE):
    img = Image.new("RGB", (w, h), top)
    px = img.load()
    for y in range(h):
        t = y / max(h - 1, 1)
        c = mix(top, bottom, t)
        for x in range(w):
            px[x, y] = c
    return img.convert("RGBA")


def soft_shadow(base, box, radius=24, offset=(0, 12), alpha=70):
    shadow = Image.new("RGBA", base.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(shadow)
    x0, y0, x1, y1 = box
    dx, dy = offset
    d.rounded_rectangle((x0 + dx, y0 + dy, x1 + dx, y1 + dy), radius, fill=(0, 0, 0, alpha))
    shadow = shadow.filter(ImageFilter.GaussianBlur(18))
    base.alpha_composite(shadow)


def rounded_panel(draw, box, fill, radius=26, outline=None, width=1):
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def metallic_cylinder(draw, cx, cy, w, h, fill=STEEL, stroke=DARK_STEEL):
    x0, y0, x1, y1 = cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2
    draw.rounded_rectangle((x0, y0 + h * 0.12, x1, y1 - h * 0.12), int(w * 0.16), fill=fill, outline=stroke, width=3)
    draw.ellipse((x0, y0, x1, y0 + h * 0.26), fill=mix(fill, WHITE, 0.22), outline=stroke, width=3)
    draw.ellipse((x0, y1 - h * 0.26, x1, y1), fill=mix(fill, INK, 0.12), outline=stroke, width=3)
    draw.arc((x0 + 20, y0 + 24, x1 - 20, y1 - 24), 205, 335, fill=mix(fill, WHITE, 0.48), width=5)
    for i in range(5):
        xx = x0 + 28 + i * (w - 56) / 4
        draw.line((xx, y0 + h * 0.22, xx + 18, y1 - h * 0.2), fill=(255, 255, 255, 70), width=2)


def draw_recipro(draw, cx, cy, scale=1.0):
    body = (cx - 105 * scale, cy - 92 * scale, cx + 100 * scale, cy + 120 * scale)
    draw.rounded_rectangle(body, int(48 * scale), fill=(105, 122, 118), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.ellipse((cx - 72 * scale, cy - 80 * scale, cx + 78 * scale, cy + 86 * scale), fill=(132, 146, 142), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.rounded_rectangle((cx - 38 * scale, cy - 142 * scale, cx + 34 * scale, cy - 62 * scale), int(22 * scale), fill=(82, 98, 94), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.arc((cx + 28 * scale, cy - 134 * scale, cx + 168 * scale, cy + 16 * scale), 205, 318, fill=ACCENT, width=max(5, int(8 * scale)))
    draw.line((cx - 80 * scale, cy + 116 * scale, cx - 128 * scale, cy + 150 * scale), fill=DARK_STEEL, width=max(4, int(7 * scale)))
    draw.line((cx + 76 * scale, cy + 116 * scale, cx + 124 * scale, cy + 150 * scale), fill=DARK_STEEL, width=max(4, int(7 * scale)))
    draw.ellipse((cx - 42 * scale, cy - 12 * scale, cx + 44 * scale, cy + 74 * scale), fill=mix(STEEL, WHITE, 0.2), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.arc((cx - 80 * scale, cy - 60 * scale, cx + 70 * scale, cy + 80 * scale), 210, 310, fill=(235, 241, 238), width=max(3, int(5 * scale)))


def draw_rotary(draw, cx, cy, scale=1.0):
    metallic_cylinder(draw, cx, cy, int(205 * scale), int(235 * scale), fill=(118, 132, 129))
    draw.ellipse((cx - 58 * scale, cy - 48 * scale, cx + 58 * scale, cy + 68 * scale), fill=mix(STEEL, WHITE, 0.22), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.pieslice((cx - 54 * scale, cy - 44 * scale, cx + 54 * scale, cy + 64 * scale), 25, 335, fill=(87, 104, 99))
    draw.ellipse((cx - 22 * scale, cy - 12 * scale, cx + 22 * scale, cy + 32 * scale), fill=GOLD)
    draw.arc((cx - 98 * scale, cy - 120 * scale, cx + 96 * scale, cy + 116 * scale), 285, 44, fill=ACCENT, width=max(5, int(8 * scale)))
    draw.line((cx - 78 * scale, cy + 116 * scale, cx - 112 * scale, cy + 154 * scale), fill=DARK_STEEL, width=max(4, int(7 * scale)))
    draw.line((cx + 78 * scale, cy + 116 * scale, cx + 112 * scale, cy + 154 * scale), fill=DARK_STEEL, width=max(4, int(7 * scale)))


def draw_scroll(draw, cx, cy, scale=1.0):
    metallic_cylinder(draw, cx, cy + 12 * scale, int(220 * scale), int(215 * scale), fill=(128, 142, 138))
    draw.ellipse((cx - 78 * scale, cy - 70 * scale, cx + 78 * scale, cy + 86 * scale), fill=mix(STEEL, WHITE, 0.24), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    for r in [66, 48, 30]:
        draw.arc((cx - r * scale, cy - (r - 8) * scale, cx + r * scale, cy + (r + 8) * scale), 40, 340, fill=HOUSE, width=max(4, int(6 * scale)))
    draw.rounded_rectangle((cx - 48 * scale, cy - 148 * scale, cx + 54 * scale, cy - 80 * scale), int(18 * scale), fill=(85, 101, 96), outline=DARK_STEEL, width=max(2, int(3 * scale)))
    draw.arc((cx + 52 * scale, cy - 132 * scale, cx + 176 * scale, cy - 4 * scale), 205, 318, fill=ACCENT, width=max(5, int(8 * scale)))


def draw_motor(draw, cx, cy, scale=1.0, washer=False):
    if washer:
        draw.ellipse((cx - 118 * scale, cy - 118 * scale, cx + 118 * scale, cy + 118 * scale), fill=(114, 128, 124), outline=DARK_STEEL, width=max(3, int(5 * scale)))
        draw.ellipse((cx - 82 * scale, cy - 82 * scale, cx + 82 * scale, cy + 82 * scale), fill=mix(STEEL, WHITE, 0.32), outline=DARK_STEEL, width=max(2, int(4 * scale)))
        for i in range(12):
            a = i * math.tau / 12
            x = cx + math.cos(a) * 52 * scale
            y = cy + math.sin(a) * 52 * scale
            draw.line((cx, cy, x, y), fill=HOUSE, width=max(2, int(4 * scale)))
        draw.ellipse((cx - 26 * scale, cy - 26 * scale, cx + 26 * scale, cy + 26 * scale), fill=GOLD)
    else:
        draw.rounded_rectangle((cx - 132 * scale, cy - 58 * scale, cx + 132 * scale, cy + 58 * scale), int(54 * scale), fill=(112, 128, 124), outline=DARK_STEEL, width=max(3, int(4 * scale)))
        draw.ellipse((cx - 148 * scale, cy - 68 * scale, cx - 42 * scale, cy + 68 * scale), fill=mix(STEEL, WHITE, 0.26), outline=DARK_STEEL, width=max(3, int(4 * scale)))
        draw.ellipse((cx - 28 * scale, cy - 52 * scale, cx + 76 * scale, cy + 52 * scale), fill=mix(STEEL, WHITE, 0.18), outline=DARK_STEEL, width=max(3, int(4 * scale)))
        draw.line((cx + 120 * scale, cy, cx + 178 * scale, cy), fill=GOLD, width=max(5, int(8 * scale)))
        draw.ellipse((cx + 168 * scale, cy - 12 * scale, cx + 192 * scale, cy + 12 * scale), fill=GOLD)


def add_circuit(draw, w, h, seed=0, dark=False):
    random.seed(seed)
    color = (255, 255, 255, 48) if dark else (0, 98, 65, 38)
    node = GOLD if dark else ACCENT
    for _ in range(18):
        x = random.randint(30, w - 30)
        y = random.randint(30, h - 30)
        length = random.randint(32, 100)
        horizontal = random.choice([True, False])
        if horizontal:
            draw.line((x, y, min(w - 20, x + length), y), fill=color, width=2)
            draw.ellipse((min(w - 20, x + length) - 4, y - 4, min(w - 20, x + length) + 4, y + 4), fill=node)
        else:
            draw.line((x, y, x, min(h - 20, y + length)), fill=color, width=2)
            draw.ellipse((x - 4, min(h - 20, y + length) - 4, x + 4, min(h - 20, y + length) + 4), fill=node)


def save(img, name):
    img = img.convert("RGB")
    img.save(OUT / name, quality=92, optimize=True)


def product_card(name, kind):
    img = canvas(960, 720, CREAM, WHITE)
    d = ImageDraw.Draw(img, "RGBA")
    add_circuit(d, 960, 720, seed=len(name))
    soft_shadow(img, (210, 140, 750, 580), radius=42, alpha=54)
    d.rounded_rectangle((210, 140, 750, 580), 42, fill=(255, 255, 255, 232), outline=(255, 255, 255, 220), width=2)
    d.ellipse((260, 178, 700, 618), fill=(0, 117, 74, 18))
    if kind == "recipro":
        draw_recipro(d, 480, 365, 1.35)
    elif kind == "rotary":
        draw_rotary(d, 480, 365, 1.35)
    elif kind == "scroll":
        draw_scroll(d, 480, 365, 1.35)
    elif kind == "vacuum":
        draw_motor(d, 480, 365, 1.15, washer=False)
    else:
        draw_motor(d, 480, 365, 1.2, washer=True)
    save(img, name)


def hero():
    img = canvas(1440, 1080, CREAM, WHITE)
    d = ImageDraw.Draw(img, "RGBA")
    font_caption = load_font(26, bold=True)
    font_body = load_font(28)
    font_title = load_font(54, bold=True)
    font_metric = load_font(24, bold=True)

    d.ellipse((820, 40, 1460, 680), fill=(0, 98, 65, 18))
    d.ellipse((40, 340, 760, 1100), fill=(0, 98, 65, 12))
    add_circuit(d, 1440, 1080, seed=11)

    soft_shadow(img, (90, 126, 1350, 950), radius=52, alpha=48)
    d.rounded_rectangle((90, 126, 1350, 950), 54, fill=(255, 255, 255, 240), outline=(255, 255, 255, 230), width=2)
    d.rounded_rectangle((138, 168, 640, 908), 42, fill=(248, 247, 244, 255))
    d.rounded_rectangle((676, 168, 1302, 560), 42, fill=(243, 243, 240, 255))
    d.rounded_rectangle((676, 590, 1302, 908), 42, fill=(247, 246, 242, 255))

    d.rounded_rectangle((170, 200, 390, 250), 24, fill=HOUSE)
    d.text((200, 212), "SAMSUNG HVAC", font=font_caption, fill=WHITE)
    d.text((170, 286), "Digital Inverter\nScroll Compressor", font=font_title, fill=INK, spacing=4)
    d.text((170, 432), "High efficiency scroll stage inspired by Samsung\ncompressor product visuals and inverter positioning.", font=font_body, fill=DARK_STEEL, spacing=8)

    d.rounded_rectangle((170, 556, 306, 604), 22, fill=(0, 117, 74, 24))
    d.text((192, 568), "BLDC DRIVE", font=font_metric, fill=HOUSE)
    d.rounded_rectangle((324, 556, 476, 604), 22, fill=(203, 162, 88, 28))
    d.text((349, 568), "R410A / R454B", font=font_metric, fill=HOUSE)

    draw_scroll(d, 402, 740, 1.5)

    d.rounded_rectangle((724, 212, 906, 258), 22, fill=HOUSE)
    d.text((751, 223), "WASHER MOTOR", font=font_metric, fill=WHITE)
    d.text((724, 286), "Samsung direct-drive washer motor\npaired with compressor control context.", font=font_body, fill=DARK_STEEL, spacing=8)
    draw_motor(d, 1114, 390, 0.82, washer=True)

    d.rounded_rectangle((724, 632, 938, 678), 22, fill=ACCENT)
    d.text((751, 643), "SYSTEM VIEW", font=font_metric, fill=WHITE)
    for i, (label, value, width) in enumerate([
        ("Efficiency", "Inverter optimized", 458),
        ("Application", "Unitary / Heat Pump", 504),
        ("Design cue", "Samsung industrial finish", 520),
    ]):
        y = 730 + i * 62
        d.text((724, y), label, font=font_metric, fill=INK)
        d.rounded_rectangle((910, y - 2, 910 + width, y + 28), 14, fill=(0, 98, 65, 26))
        d.text((930, y + 1), value, font=font_body, fill=HOUSE)
    save(img, "hero-ai-hub.png")


def workflow():
    img = canvas(1320, 760, HOUSE, UPLIFT)
    d = ImageDraw.Draw(img, "RGBA")
    add_circuit(d, 1320, 760, seed=22, dark=True)
    for i, (x, y, w, h) in enumerate([(80, 105, 330, 210), (495, 72, 330, 210), (910, 105, 330, 210), (278, 422, 330, 210), (712, 422, 330, 210)]):
        soft_shadow(img, (x, y, x + w, y + h), radius=26, alpha=45)
        fill = (255, 255, 255, 238) if i % 2 == 0 else (242, 240, 235, 238)
        d.rounded_rectangle((x, y, x + w, y + h), 26, fill=fill)
        d.rounded_rectangle((x + 24, y + 26, x + 118, y + 50), 12, fill=ACCENT if i != 3 else GOLD)
        d.rounded_rectangle((x + 24, y + 76, x + w - 24, y + 88), 6, fill=(0, 98, 65, 50))
        d.rounded_rectangle((x + 24, y + 106, x + w - 78, y + 118), 6, fill=(0, 98, 65, 34))
        d.ellipse((x + w - 92, y + 120, x + w - 40, y + 172), fill=(0, 117, 74, 36), outline=ACCENT, width=3)
    for x0, y0, x1, y1 in [(410, 210, 495, 178), (825, 178, 910, 210), (245, 315, 332, 422), (765, 282, 815, 422)]:
        d.line((x0, y0, x1, y1), fill=GOLD, width=5)
        d.ellipse((x1 - 7, y1 - 7, x1 + 7, y1 + 7), fill=GOLD)
    save(img, "workflow-ai-board.png")


def app_news(name, seed, accent=ACCENT, subject="compressor"):
    img = canvas(860, 540, HOUSE, UPLIFT)
    d = ImageDraw.Draw(img, "RGBA")
    add_circuit(d, 860, 540, seed=seed, dark=True)
    d.rounded_rectangle((42, 42, 818, 498), 34, fill=(255, 255, 255, 26), outline=(255, 255, 255, 50), width=2)
    d.rounded_rectangle((78, 76, 300, 116), 20, fill=accent)
    d.rounded_rectangle((78, 146, 470, 164), 9, fill=(255, 255, 255, 80))
    d.rounded_rectangle((78, 182, 378, 198), 8, fill=(255, 255, 255, 52))
    d.rounded_rectangle((78, 220, 235, 330), 26, fill=(255, 255, 255, 235))
    d.rounded_rectangle((270, 220, 427, 330), 26, fill=(242, 240, 235, 235))
    d.rounded_rectangle((78, 366, 427, 412), 23, fill=(255, 255, 255, 42), outline=(255, 255, 255, 62))
    cx, cy = 625, 292
    d.ellipse((cx - 160, cy - 160, cx + 160, cy + 160), fill=(255, 255, 255, 34))
    if subject == "rotary":
        draw_rotary(d, cx, cy, 0.82)
    elif subject == "scroll":
        draw_scroll(d, cx, cy, 0.82)
    elif subject == "motor":
        draw_motor(d, cx, cy, 0.65, washer=seed % 2 == 0)
    elif subject == "market":
        for i in range(5):
            x = 505 + i * 52
            d.rounded_rectangle((x, 390 - i * 38, x + 34, 410), 12, fill=mix(accent, GOLD, i / 6))
        draw_recipro(d, cx + 35, cy - 40, 0.58)
    elif subject == "training":
        draw_scroll(d, cx, cy - 18, 0.58)
        for i in range(3):
            d.ellipse((520 + i * 72, 365, 560 + i * 72, 405), fill=mix(GOLD, WHITE, i / 5))
    else:
        draw_recipro(d, cx, cy, 0.82)
    save(img, name)


hero()
workflow()
product_card("recipro-compressor-render.png", "recipro")
product_card("rotary-compressor-render.png", "rotary")
product_card("scroll-compressor-render.png", "scroll")
product_card("vacuum-motor-render.png", "vacuum")
product_card("washer-motor-render.png", "washer")
app_news("app-spec-navigator.png", 31, ACCENT, "recipro")
app_news("app-rfq-brief.png", 32, GOLD, "rotary")
app_news("app-claim-insight.png", 33, (68, 136, 120), "scroll")
app_news("app-motor-match.png", 34, ACCENT, "motor")
app_news("app-market-radar.png", 35, GOLD, "market")
app_news("app-training-studio.png", 36, (68, 136, 120), "training")
