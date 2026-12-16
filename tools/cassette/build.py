"""Builds templates/cassette-player.json: a cassette deck design made from the pictures in tools/cassette/art.

The pictures are cut out, cleaned (baked-in words and needles taken off so live values can go there) and packed
into the design file as PNG assets. Run from the repository root:  python3 tools/cassette/build.py
Needs Pillow and numpy.
"""
import base64
import io
import json
import math
import os

import numpy as np
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "../.."))
ART = os.path.join(HERE, "art")
OUT = os.path.join(ROOT, "templates", "cassette-player.json")
PREVIEW = os.environ.get("CASSETTE_PREVIEW")  # a folder to save the cut-out pictures in, for checking

# The card is the player body from body-empty.png: everything is laid out in that picture's pixels.
OX, OY = 62, 133
W, H = 632, 1148
MP = "media_player.cassette_deck"


def load(name):
    return Image.open(os.path.join(ART, name)).convert("RGBA")


def lum(a):
    return a[..., 0] * 0.299 + a[..., 1] * 0.587 + a[..., 2] * 0.114


def dilate(mask, r=1):
    m = mask.copy()
    for _ in range(r):
        n = m.copy()
        n[1:] |= m[:-1]
        n[:-1] |= m[1:]
        n[:, 1:] |= m[:, :-1]
        n[:, :-1] |= m[:, 1:]
        m = n
    return m


def erase_rows(im, mask):
    """Paints over the masked pixels with what is either side of them on the same row (brushed metal, LCD glass and
    paper all run sideways, so this hides words and lines cleanly)."""
    a = np.array(im).astype(np.float32)
    xs = np.arange(a.shape[1])
    for y in range(a.shape[0]):
        m = mask[y]
        good = ~m
        if not m.any() or good.sum() < 2:
            continue
        for c in range(a.shape[2]):
            a[y, m, c] = np.interp(xs[m], xs[good], a[y, good, c])
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")


def rect_mask(shape, rects):
    m = np.zeros(shape, bool)
    for x0, y0, x1, y1 in rects:
        m[y0:y1, x0:x1] = True
    return m


def desaturate(im, darken=0.9):
    """An unlit copy of a lit key: colour taken out of the frame and glow, a little darker."""
    a = np.array(im).astype(np.float32)
    rgb = a[..., :3]
    mx, mn = rgb.max(-1), rgb.min(-1)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)
    grey = lum(a)[..., None].repeat(3, -1)
    k = np.clip((sat - 0.12) / 0.25, 0, 1)[..., None]
    a[..., :3] = rgb * (1 - k) + grey * darken * k
    # The coloured glow outside the key becomes a plain shadow.
    a[..., 3] = a[..., 3] * (1 - 0.55 * k[..., 0] * (a[..., 3] < 250))
    return Image.fromarray(a.clip(0, 255).astype(np.uint8), "RGBA")


def round_mask(size, rect, r, scale=4):
    big = Image.new("L", (size[0] * scale, size[1] * scale), 0)
    ImageDraw.Draw(big).rounded_rectangle([v * scale for v in rect], r * scale, fill=255)
    return big.resize(size, Image.LANCZOS)


def circle_cut(im, cx, cy, r, feather=1.5):
    """A round piece of a picture (a reel hub that spins), with a soft edge."""
    box = (int(cx - r - 2), int(cy - r - 2), int(cx + r + 2), int(cy + r + 2))
    piece = im.crop(box)
    w, h = piece.size
    yy, xx = np.mgrid[0:h, 0:w]
    d = np.hypot(xx + box[0] + 0.5 - cx, yy + box[1] + 0.5 - cy)
    alpha = np.clip((r - d) / feather + 0.5, 0, 1)
    a = np.array(piece)
    a[..., 3] = (a[..., 3] * alpha).astype(np.uint8)
    return Image.fromarray(a, "RGBA"), box


def stretch_middle(im, width, left, right):
    """Makes a bar longer without stretching its rounded ends: the ends are kept and the middle is stretched."""
    w, h = im.size
    out = Image.new("RGBA", (width, h))
    out.paste(im.crop((0, 0, left, h)), (0, 0))
    out.paste(im.crop((w - right, 0, w, h)), (width - right, 0))
    out.paste(im.crop((left, 0, w - right, h)).resize((width - left - right, h), Image.LANCZOS), (left, 0))
    return out


def png(im):
    b = io.BytesIO()
    im.save(b, "PNG", optimize=True)
    return "data:image/png;base64," + base64.b64encode(b.getvalue()).decode()


# ---------------------------------------------------------------------------------------------------- pictures
assets = {}


def asset(key, im):
    if PREVIEW:
        os.makedirs(PREVIEW, exist_ok=True)
        im.save(os.path.join(PREVIEW, f"{key}.png"))
    assets[key] = {"name": f"{key}.png", "type": "image/png", "data": png(im)}
    return f"lc-asset:{key}"


body = load("body-empty.png")
keys = load("keys-and-knobs.png")
meters = load("meters.png")
sheet = load("control-sheet.png")
window = load("cassette-window.png")  # body-full.png's cassette window, 136,428 to 620,749

# Body: the empty player, cut out of the phone around it, with the three small switch wells painted over (the
# controls that go there are bigger than the wells).
bg = body.crop((OX, OY, OX + W, OY + H))
wells = rect_mask((H, W), [(282 - OX, 1082 - OY, 345 - OX, 1120 - OY), (405 - OX, 1082 - OY, 485 - OX, 1120 - OY),
                           (539 - OX, 1082 - OY, 619 - OX, 1120 - OY)])
bg = erase_rows(bg, wells)
shape = Image.new("L", (W, H), 0)
shape.paste(round_mask((W, H), (91 - OX, 0, 665 - OX, 1281 - OY), 79), (0, 0))
grips = round_mask((W, H), (62 - OX, 813 - OY, 101 - OX, 1125 - OY), 10)
grips2 = round_mask((W, H), (655 - OX, 813 - OY, 694 - OX, 1125 - OY), 10)
mask = np.maximum.reduce([np.array(shape), np.array(grips), np.array(grips2)])
# Square top corners would show the phone: round them a little.
top = np.array(round_mask((W, H + 200), (91 - OX, 0, 665 - OX, H + 200), 36))[:H]
mask = np.minimum(mask, np.maximum(top, np.array(grips) | np.array(grips2)))
bga = np.array(bg)
bga[..., 3] = mask
asset("body", Image.fromarray(bga, "RGBA"))

# Transport keys (same place as in the layout). Play and pause come lit; their unlit copies are made here.
KEYS = [("eject", (135, 276, 210, 358)), ("rewind", (223, 276, 298, 358)), ("forward", (305, 275, 380, 358)),
        ("play", (380, 265, 462, 371)), ("stop", (469, 276, 545, 358)), ("pause", (551, 276, 626, 358))]
key_pics = {}
for k, b in KEYS:
    im = keys.crop(b)
    if k == "play":
        # The crop reaches up into the PLAY word printed above the key: keep only the key and its glow.
        pa = np.array(im)
        pa[: 272 - b[1], :, 3] = 0
        im = Image.fromarray(pa, "RGBA")
    if k in ("play", "pause"):
        off = desaturate(im)
        if k == "play":
            # The lit key glows well past its edges; the unlit one keeps only the key and a soft shadow.
            keep = np.array(round_mask(im.size, (386 - b[0], 276 - b[1], 457 - b[0], 362 - b[1]), 7)).astype(np.float32) / 255
            oa = np.array(off)
            oa[..., 3] = (oa[..., 3] * keep).astype(np.uint8)
            off = Image.fromarray(oa, "RGBA")
        key_pics[k] = (asset(f"key_{k}", off), b)
        key_pics[k + "_lit"] = (asset(f"key_{k}_lit", im), b)
    else:
        key_pics[k] = (asset(f"key_{k}", im), b)

# Cassette with a blank label, and the two reel hubs on their own so they can spin.
cas = window.copy()
label = rect_mask((cas.height, cas.width), [(172 - 136, 462 - 428, 586 - 136, 533 - 428)])
dark = (lum(np.array(cas).astype(np.float32)) < 125) & label
cas = erase_rows(cas, dilate(dark, 2))
asset("cassette", cas)
reels = {}
for k, (cx, cy) in {"left": (276, 580), "right": (480, 580)}.items():
    piece, box = circle_cut(window, cx - 136, cy - 428, 47)
    reels[k] = (asset(f"reel_{k}", piece), (box[0] + 136, box[1] + 428, box[2] + 136, box[3] + 428))

# VU meters from meters.png with their needles taken off; the needle is the control sheet's, turned by the value.
VU = {"left": ((324, 807, 470, 894), (352, 843), (397, 890)), "right": ((482, 807, 629, 894), (510, 843), (555, 890))}
vu_pics = {}
for k, (b, tip, pivot) in VU.items():
    im = meters.crop(b)
    a = np.array(im).astype(np.float32)
    h, w = a.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    # Distance from each pixel to the needle's line, tip to where it meets the dome.
    px, py = tip[0] - b[0], tip[1] - b[1]
    # The needle runs from the tip down-right to the dome: find its other end from the dark pixels just above the dome.
    row = 878 - b[1]
    cand = np.where(lum(a[row]) < 110)[0]
    cand = cand[(cand > px) & (cand < pivot[0] - b[0])]
    qx = float(cand.mean()) if len(cand) else pivot[0] - b[0] - 10
    qy = row
    dx, dy = qx - px, qy - py
    t = np.clip(((xx - px) * dx + (yy - py) * dy) / (dx * dx + dy * dy), 0, 1)
    d = np.hypot(xx - (px + t * dx), yy - (py + t * dy))
    needle = (d < 2.6) & (lum(a) < 200) & (yy < 882 - b[1])
    tipzone = np.hypot(xx - px, yy - py) < 4
    vu_pics[k] = (asset(f"vu_{k}", erase_rows(im, dilate(needle | (tipzone & (lum(a) < 150)), 1))), b, pivot)

# The sheet's needle, stood upright with its pivot in the middle of a square (so the layer turns about the pivot).
nd = sheet.crop((627, 465, 648, 517)).resize((84, 208), Image.LANCZOS)
na = np.array(nd)
ys, xs = np.where(na[..., 3] > 60)
top_i = ys.argmin()
tip_xy = (xs[top_i], ys[top_i])
low = ys > ys.max() - 26
piv_xy = (xs[low].mean(), ys[low].mean())
ang = math.degrees(math.atan2(tip_xy[0] - piv_xy[0], piv_xy[1] - tip_xy[1]))
L = int(math.ceil(math.hypot(tip_xy[0] - piv_xy[0], tip_xy[1] - piv_xy[1]) + 26))
sq = Image.new("RGBA", (2 * L, 2 * L))
sq.paste(nd, (int(round(L - piv_xy[0])), int(round(L - piv_xy[1]))), nd)
sq = sq.rotate(ang, resample=Image.BICUBIC, center=(L, L))
needle_url = asset("vu_needle", sq)
needle_len = (L - 26) / L  # share of half the square that the needle reaches

# LCD with its words taken off.
lcd = meters.crop((127, 924, 629, 981))
la = np.array(lcd).astype(np.float32)
inner = rect_mask(la.shape[:2], [(14, 12, 490, 46)])
asset("lcd", erase_rows(lcd, dilate((lum(la) < 120) & inner, 1)))

# Volume bar (meters.png): an empty track, a full bar, the handle and the scale under it.
bar = meters.crop((145, 998, 611, 1018))
bw = bar.width
dark_mid = bar.crop((330, 0, 420, 20))
r_end = bar.crop((bw - 14, 0, bw, 20))
track = Image.new("RGBA", bar.size)
track.paste(stretch_middle(Image.merge("RGBA", (*dark_mid.split(),)), bw - 28, 2, 2), (14, 0))
track.paste(r_end.transpose(Image.FLIP_LEFT_RIGHT), (0, 0))
track.paste(r_end, (bw - 14, 0))
l_end = bar.crop((0, 0, 14, 20))
lit = bar.crop((60, 0, 200, 20))
fill = Image.new("RGBA", bar.size)
fill.paste(lit.resize((bw - 28, 20), Image.LANCZOS), (14, 0))
fill.paste(l_end, (0, 0))
fill.paste(l_end.transpose(Image.FLIP_LEFT_RIGHT), (bw - 14, 0))
asset("bar_track", track)
asset("bar_fill", fill)
asset("bar_handle", meters.crop((356, 996, 401, 1021)))
scale = meters.crop((148, 1017, 608, 1030))
sa = np.array(scale).astype(np.float32)
cols = np.where(sa[..., 3].max(0) > 60)[0]
ticks = [c for c in cols if c - 1 not in cols]  # left edge of each tick
clean = [t for t in ticks if not 200 <= t <= 262]
step = (clean[-1] - clean[0]) / round((clean[-1] - clean[0]) / np.median(np.diff(clean)))
sa[:, 200:262] = 0
one = sa[:, clean[0]:clean[0] + 3].copy()
n = 0
while clean[0] + n * step < sa.shape[1] - 2:
    x = int(round(clean[0] + n * step))
    if 200 <= x < 262:
        sa[:, x:x + 3] = one
    n += 1
asset("bar_scale", Image.fromarray(sa.clip(0, 255).astype(np.uint8), "RGBA"))

# Small parts from keys-and-knobs.png.
asset("thumbwheel", keys.crop((124, 1086, 212, 1231)))
asset("jack", keys.crop((479, 1176, 533, 1231)))

# Control sheet pieces.
asset("toggle_a_off", sheet.crop((301, 37, 439, 100)))
asset("toggle_a_on", sheet.crop((573, 37, 711, 100)))
asset("toggle_b_off", sheet.crop((847, 37, 970, 100)))
asset("toggle_b_on", sheet.crop((1114, 37, 1236, 100)))
asset("button_off", sheet.crop((335, 137, 414, 215)))
asset("button_on", sheet.crop((607, 137, 686, 215)))
# Knob face: its numbers are dark for a white page; made light for the dark panel.
face = sheet.crop((330, 338, 410, 418))
fa = np.array(face).astype(np.float32)
fy, fx = np.mgrid[0:fa.shape[0], 0:fa.shape[1]]
outside = np.hypot(fx - 40, fy - 40.5) > 25.5
fa[outside, :3] = np.maximum(fa[outside, :3], 0) * 0 + np.array([226, 231, 238])
asset("knob_face", Image.fromarray(fa.clip(0, 255).astype(np.uint8), "RGBA"))
asset("knob_turn", sheet.crop((879, 351, 938, 410)))
sb = sheet.crop((293, 567, 447, 617))
half_l, half_r = sb.crop((0, 0, 77, 50)).resize((50, 50), Image.LANCZOS), sb.crop((77, 0, 154, 50)).resize((50, 50), Image.LANCZOS)
mid = sb.crop((6, 0, 72, 50)).resize((60, 50), Image.LANCZOS)
stepbg = Image.new("RGBA", (160, 50))
stepbg.paste(half_l, (0, 0))
stepbg.paste(mid, (50, 0))
stepbg.paste(half_r, (110, 0))
asset("stepper_bg", stepbg)
asset("stepper_minus", sheet.crop((602, 567, 682, 617)))
asset("stepper_plus", sheet.crop((869, 567, 949, 617)))
ch = sheet.crop((265, 665, 475, 708))
ca = np.array(ch).astype(np.float32)
asset("choice_bg", erase_rows(ch, dilate((lum(ca) < 120) & rect_mask(ca.shape[:2], [(10, 8, 200, 36)]), 1)))
asset("choice_on", sheet.crop((611, 672, 674, 701)))


# ---------------------------------------------------------------------------------------------------- layout
layers = []
r2 = lambda n: round(n, 2)


def box(x0, y0, x1, y1):
    """A box given in body-empty.png pixels, as the layer's % of the card."""
    return {"x": r2((x0 - OX) / W * 100), "y": r2((y0 - OY) / H * 100), "width": r2((x1 - x0) / W * 100),
            "height": r2((y1 - y0) / H * 100)}


def pic(name, url, b, **extra):
    l = {"name": name, "picture": {"url": url, "fit": "stretch"}, **box(*b), "interactive": False, **extra}
    layers.append(l)
    return l


def text(name, content, b, t=None, **extra):
    l = {"name": name, "text": {"content": content, "size": 11, "weight": 600, "align": "center", "valign": "middle",
                                "font": "Roboto Condensed", "color": "#e4e8ee", **(t or {})}, **box(*b),
         "interactive": False, **extra}
    layers.append(l)
    return l


def hit(name, b, **extra):
    l = {"name": name, "shape": {"type": "rectangle", "fill": "transparent"}, **box(*b), **extra}
    layers.append(l)
    return l


def control(name, c, b, **extra):
    l = {"name": name, "control": c, **box(*b), **extra}
    layers.append(l)
    return l


def state(entity, s):
    return [{"condition": "state", "entity": entity, "state": s}]


ENGRAVED = [{"type": "drop_shadow", "color": "rgba(255,255,255,0.7)", "x": 0, "y": 1, "blur": 0, "opacity": 1},
            {"type": "drop_shadow", "color": "rgba(0,0,0,0.35)", "x": 0, "y": -1, "blur": 0, "opacity": 1}]
PRINTED = [{"type": "drop_shadow", "color": "rgba(0,0,0,0.6)", "x": 0, "y": 1, "blur": 1, "opacity": 1}]
PLAYING = state(MP, "playing")

pic("Player body", "lc-asset:body", (OX, OY, OX + W, OY + H))

# Faceplate: a plain title instead of a brand.
text("Title", "MIXTAPE", (140, 160, 616, 212), {"font": "Audiowide", "size": 38, "weight": 400, "color": "#2c3036",
                                              "letter_spacing": 6}, effects=ENGRAVED)
text("Subtitle", "STEREO CASSETTE PLAYER  •  AUTO REVERSE", (140, 210, 616, 230),
     {"size": 11, "weight": 500, "color": "#3a3f46", "letter_spacing": 2}, effects=ENGRAVED)
ACTIONS = {"eject": ("EJECT", {"action": "more-info", "entity": MP}),
           "rewind": ("REW", {"action": "perform-action", "perform_action": "media_player.media_previous_track", "target": {"entity_id": MP}}),
           "forward": ("FF", {"action": "perform-action", "perform_action": "media_player.media_next_track", "target": {"entity_id": MP}}),
           "play": ("PLAY", {"action": "perform-action", "perform_action": "media_player.media_play", "target": {"entity_id": MP}}),
           "stop": ("STOP", {"action": "perform-action", "perform_action": "media_player.media_stop", "target": {"entity_id": MP}}),
           "pause": ("PAUSE", {"action": "perform-action", "perform_action": "media_player.media_pause", "target": {"entity_id": MP}})}
for k, b in KEYS:
    word, act = ACTIONS[k]
    cx = (b[0] + b[2]) / 2
    url, kb = key_pics[k]
    pic(f"{word.title()} key", url, kb)
    if k + "_lit" in key_pics:
        lit_url, lb = key_pics[k + "_lit"]
        pic(f"{word.title()} key lit", lit_url, lb, visibility=state(MP, "playing" if k == "play" else "paused"), transition=250)
    text(f"{word.title()} label", word, (cx - 40, 249, cx + 40, 269), {"size": 12, "weight": 600, "color": "#23272c", "letter_spacing": 0.5}, effects=ENGRAVED)
    hit(f"{word.title()} press", (b[0] + 4, b[1] + 4, b[2] - 4, b[3] - 8), tap_action=act)

# Cassette window: the tape, its reels (spinning while playing) and the label, written from what's playing.
pic("Cassette", "lc-asset:cassette", (136, 428, 620, 749))
for k in ("left", "right"):
    url, rb = reels[k]
    pic(f"Reel {k}", url, rb, overrides=[{"name": "Playing", "conditions": PLAYING,
                                          "set": {"animation": {"type": "spin_reverse", "duration": 2.4}}}])
LABEL = {"font": "Permanent Marker", "weight": 400, "color": "#2a2520", "align": "left", "fit": "shrink"}
text("Label side", "SIDE A", (182, 468, 268, 496), {**LABEL, "size": 17})
text("Label artist", f"{{{{ {MP}.media_artist | default('Mixtape') }}}}", (284, 468, 578, 496), {**LABEL, "size": 17})
text("Label title", f"{{{{ {MP}.media_title | default('Insert a tape') }}}}", (182, 498, 578, 526), {**LABEL, "size": 17})
hit("Cassette press", (140, 432, 616, 745), tap_action={"action": "more-info", "entity": MP})

# Counter: three drums showing the track number, and the small button beside it plays or pauses.
DRUMS = [(142, 172), (172, 202), (202, 232)]
for i, (x0, x1) in enumerate(DRUMS):
    text(f"Counter digit {i + 1}", f"{{{{ {MP}.media_track | digit({2 - i}) | default('0') }}}}", (x0 + 2, 834, x1 - 2, 874),
         {"font": "Roboto Mono", "size": 22, "weight": 500, "color": "#eef0f2"},
         effects=[{"type": "drop_shadow", "color": "rgba(0,0,0,0.8)", "x": 0, "y": 1, "blur": 2, "opacity": 1}])
control("Play/pause button", {"type": "button", "entity": MP, "text": "", "icon_only": True,
                              "images": {"background": "lc-asset:button_off", "background_on": "lc-asset:button_on"}},
        (244, 837, 280, 873))

# VU meters: the needle follows the volume and flickers while playing.
for k in ("left", "right"):
    url, b, (px, py) = vu_pics[k]
    pic(f"VU {k}", url, b)
    half = 60 / needle_len
    pic(f"VU {k} needle", needle_url, (px - half, py - half, px + half, py + half),
        rotation={"entity": MP, "attribute": "volume_level", "min": 0, "max": 1, "from": -47, "to": 46, "default": -47},
        transition=600,
        overrides=[{"name": "Playing", "conditions": PLAYING,
                    "set": {"animation": {"type": "wobble", "angle": 5, "duration": 0.45}}}])
    text(f"VU {k} caption", k.upper(), ((b[0] + b[2]) / 2 - 40, 896, (b[0] + b[2]) / 2 + 40, 912), {"size": 11, "letter_spacing": 1})

# LCD: what the player is doing, its source and the volume.
pic("LCD", "lc-asset:lcd", (127, 924, 629, 981))
LCD = {"font": "Share Tech Mono", "size": 15, "weight": 400, "color": "#1f2a22"}
text("LCD state", f"{{{{ {MP} | map('playing', '▶ PLAYING', 'paused', '❚❚ PAUSED', 'idle', '■ STOPPED', 'off', 'POWER OFF') | upper }}}}",
     (146, 938, 300, 968), {**LCD, "align": "left"})
text("LCD source", f"{{{{ {MP}.source | default('TAPE') | upper }}}} • STEREO", (300, 938, 476, 968), {**LCD, "fit": "shrink"})
text("LCD volume", f"VOL {{{{ {MP}.volume_level | multiply(100) | round(0) | default('–') }}}}%", (476, 938, 612, 968),
     {**LCD, "align": "right"})

# Volume bar and the thumbwheel both set the volume.
pic("Volume scale", "lc-asset:bar_scale", (148, 1017, 608, 1030))
control("Volume bar", {"type": "slider", "style": "classic", "entity": MP, "thickness": 20,
                       "images": {"track": "lc-asset:bar_track", "fill": "lc-asset:bar_fill", "thumb": "lc-asset:bar_handle"},
                       "image_size": 1}, (145, 996, 611, 1021))
text("Volume caption", "VOLUME", (120, 1062, 210, 1078))
pic("Thumbwheel", "lc-asset:thumbwheel", (124, 1086, 212, 1231))
control("Thumbwheel volume", {"type": "slider", "style": "flat", "vertical": True, "entity": MP, "color": "transparent",
                              "track": "transparent", "thumb": "transparent"}, (140, 1090, 186, 1228))

# Switches: Dolby NR and Mega Bass (any on/off helper), tape select (any list helper), balance and tone (number helpers).
DOLBY, BASS = "input_boolean.dolby_nr", "input_boolean.mega_bass"
TAPE, BAL, TONE = "input_select.tape_select", "input_number.balance", "input_number.tone"


def present(entity):
    return [{"condition": "state", "entity": entity, "state_not": "unavailable"}]


text("Dolby caption", "DOLBY NR", (270, 1062, 356, 1078), visibility=present(DOLBY))
control("Dolby NR", {"type": "toggle", "entity": DOLBY, "thumb": "transparent",
                     "images": {"track": "lc-asset:toggle_a_off", "track_on": "lc-asset:toggle_a_on"}}, (276, 1084, 350, 1118))
text("Tape caption", "TAPE SELECT", (365, 1062, 525, 1078), visibility=present(TAPE))
control("Tape select", {"type": "select", "style": "pill", "entity": TAPE, "color": "transparent", "track": "transparent",
                        "images": {"background": "lc-asset:choice_bg", "option_on": "lc-asset:choice_on"}},
        (364, 1084, 526, 1118), color="#23272c", font="Roboto Condensed")
text("Bass caption", "MEGA BASS", (545, 1062, 627, 1078), visibility=present(BASS))
control("Mega bass", {"type": "toggle", "entity": BASS, "thumb": "transparent",
                      "images": {"track": "lc-asset:toggle_b_off", "track_on": "lc-asset:toggle_b_on"}}, (549, 1084, 623, 1118))
text("Balance caption", "BAL", (221, 1150, 281, 1166), visibility=present(BAL))
control("Balance knob", {"type": "knob", "entity": BAL, "color": "transparent", "track": "transparent", "thumb": "transparent",
                         "label": False, "images": {"face": "lc-asset:knob_face", "knob": "lc-asset:knob_turn"}},
        (214, 1168, 288, 1242))
text("Tone caption", "TONE", (305, 1166, 409, 1182), visibility=present(TONE))
control("Tone", {"type": "stepper", "style": "minimal", "entity": TONE,
                 "images": {"background": "lc-asset:stepper_bg", "minus": "lc-asset:stepper_minus", "plus": "lc-asset:stepper_plus"}},
        (303, 1188, 409, 1221), color="#e9edf2")
for i, (x0, x1) in enumerate([(479, 533), (566, 620)]):
    letter = "AB"[i]
    text(f"Phones {letter} caption", f"PHONES {letter}", (x0 - 14, 1156, x1 + 14, 1172))
    pic(f"Phones {letter}", "lc-asset:jack", (x0, 1176, x1, 1231))

# Text on the dark body gets a soft shadow.
for l in layers:
    if "text" in l and l["text"].get("color") == "#e4e8ee":
        l["effects"] = PRINTED

design = {
    "layer_card_design": 1,
    "id": "cassette-player",
    "name": "Cassette player",
    "description": "A portable cassette deck for a media player: transport keys, spinning reels, a label written from "
                   "the song, VU meters, an LCD, volume bar and thumbwheel, plus optional switches for your own helpers.",
    "author": "Layer Card",
    "config": {"design": {"preset": "custom", "width": W, "height": H}, "background": "transparent", "layers": layers},
    "slots": [
        {"id": MP, "domain": "media_player", "label": "Music player"},
        {"id": DOLBY, "domain": "input_boolean", "label": "Dolby NR switch", "optional": True},
        {"id": BASS, "domain": "input_boolean", "label": "Mega Bass switch", "optional": True},
        {"id": TAPE, "domain": "input_select", "label": "Tape select (a list of options)", "optional": True},
        {"id": BAL, "domain": "input_number", "label": "Balance knob", "optional": True},
        {"id": TONE, "domain": "input_number", "label": "Tone stepper", "optional": True},
    ],
    "assets": assets,
}
with open(OUT, "w") as f:
    json.dump(design, f, indent=1, ensure_ascii=False)
    f.write("\n")
print(f"{OUT}: {len(layers)} layers, {len(assets)} pictures, {os.path.getsize(OUT) // 1024} KB")
