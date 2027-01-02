# 사용자가 준 마을 그림(village.webp) → 게임 그림. 실행: cd rpg/src && python3 art.py (Pillow·numpy·scipy 필요)
# 결과: ../village.webp (집을 뺀 마을 바닥), ../art.webp (오려 낸 집·나무·가로등·분수 + 다른 맵용 타일 4벌), ../art.json
import json, random
import numpy as np
from PIL import Image
from scipy import ndimage as nd
HOUSE = .84  # 집 크기 (1 = 그림 그대로)
random.seed(7)
im = Image.open('village.webp').convert('RGB'); A = np.array(im).astype(int)
R, G, B = A[..., 0], A[..., 1], A[..., 2]
grass = (G > 205) & (R > 120) & (B < 135) & (G - B > 95) & (G - R > 35)
shade = (G > 140) & (G - R > 40) & (G - B > 60) & (R > 85) & (B > 45)  # 나무 아래 그늘
def cut(box, trunk=None, holes=True, drop_shade=False):
    x0, y0, x1, y1 = box; m = ~grass[y0:y1, x0:x1]
    if drop_shade: # 줄기 높이에서는 갈색만 남긴다
        ty = trunk - y0; br = (R[y0:y1, x0:x1] >= G[y0:y1, x0:x1] - 4); m[ty:] &= nd.binary_dilation(br[ty:], iterations=2) & ~shade[y0:y1, x0:x1][ty:]
    m = nd.binary_opening(m, iterations=1); l, n = nd.label(m)
    if n: m = l == 1 + int(np.argmax(nd.sum(m, l, range(1, n + 1))))
    if holes: m = nd.binary_fill_holes(m)
    return Image.fromarray(np.dstack([A[y0:y1, x0:x1].astype('uint8'), (m * 255).astype('uint8')]), 'RGBA')
def small(s, k=.5):
    w, h = max(1, round(s.width * k)), max(1, round(s.height * k)); p = s.convert('RGBa').resize((w, h), Image.BOX if k == .5 else Image.LANCZOS).convert('RGBA')
    a = np.array(p); a[..., 3] = np.where(a[..., 3] > 127, 255, 0); return Image.fromarray(a, 'RGBA')
# 깨끗한 풀밭 조각 모으기
def clean(mask, n, k=32, box=(140, 130, 1400, 880)):
    f = nd.uniform_filter(mask.astype(float), k); lum = A.sum(2); v = nd.uniform_filter((lum - nd.uniform_filter(lum.astype(float), k)) ** 2, k); c = []
    for y in range(box[1] + 16, box[3] - 16, 8):
        for x in range(box[0] + 16, box[2] - 16, 8):
            if f[y, x] > .995: c.append((v[y, x], x - 16, y - 16))
    c.sort(); return [im.crop((x, y, x + 32, y + 32)) for _, x, y in c[:n]]
sand = (R > 235) & (G > 200) & (B > 120) & (B < 190); stone = (abs(R - G) < 30) & (R > 165) & (B > 145) & (R - B < 50)
GR, PA, ST = clean(grass, 40), clean(sand, 12), [im.crop((x, y, x + 32, y + 32)) for x, y in [(556, 466), (556, 500), (556, 534), (952, 500)]]
# ---- 마을: 집을 오려 내고 그 자리를 풀로 메운다 ----
HS = {'book': (300, 180, 490, 353), 'chief': (512, 184, 696, 353), 'job': (842, 174, 1030, 353), 'shop': (1058, 184, 1230, 353), 'inn': (294, 596, 480, 765), 'play': (504, 594, 690, 765), 'tip': (852, 594, 1036, 765), 'smith': (1060, 586, 1240, 765)}
bg = im.copy(); SPR = {}; OB = []
for k, b in HS.items():
    s = cut(b); ch = {'inn': (420, 460), 'play': (625, 663), 'tip': (981, 1019), 'smith': (1181, 1220)}.get(k)
    if ch: q = np.array(s); t = (613 if k != 'smith' else 611) - b[1]; q[:t, :ch[0] - b[0], 3] = 0; q[:t, ch[1] - b[0]:, 3] = 0; s = Image.fromarray(q, 'RGBA') # 지붕 위에 붙은 길 조각 지우기
    box = s.getbbox(); cx = (b[0] + box[0] + b[0] + box[2]) / 2; s = s.crop(box); q = small(s, .5 * HOUSE); SPR['h_' + k] = q; OB.append(['h_' + k, round(cx / 2), (b[1] + box[3]) // 2, k])
    for y in range(b[1] - 4, b[3] + 6, 16):
        for x in range(b[0] - 6, b[2] + 8, 16):
            if y > b[3] - 12 and abs(x + 8 - cx) < 34: continue
            p = random.choice(GR); bg.paste(p.crop((8, 8, 24, 24)), (x, y))
TR = [(566, 68, 662, 187), (884, 78, 972, 187), (180, 180, 268, 293), (1267, 175, 1365, 296), (150, 372, 264, 512), (1342, 372, 1424, 474), (149, 572, 249, 698), (1288, 570, 1394, 698), (1226, 808, 1305, 895), (576, 838, 648, 900), (884, 836, 953, 897), (312, 880, 436, 1012), (1108, 880, 1232, 1012), (963, 910, 1072, 1018), (468, 922, 576, 1024), (73, 814, 197, 966), (1334, 842, 1453, 986)]
for i, b in enumerate(TR): SPR['t%d' % i] = small(cut(b, b[3] - 26, drop_shade=True)); OB.append(['t%d' % i, (b[0] + b[2]) // 4, b[3] // 2 - 4, ''])
LP = [(595, 376, 627, 464), (911, 376, 943, 464), (595, 522, 627, 606), (911, 522, 943, 606)]
def dark(b): # 가로등: 돌바닥 위라서 어두운 색·불빛만 남긴다
    x0, y0, x1, y1 = b; c = A[y0:y1, x0:x1]; m = (c.sum(2) < 430) | ((c[..., 0] - c[..., 2]) > 110); m = nd.binary_fill_holes(nd.binary_closing(m, iterations=1)); return Image.fromarray(np.dstack([c.astype('uint8'), (m * 255).astype('uint8')]), 'RGBA')
for i, b in enumerate(LP): SPR['l%d' % i] = small(dark(b)); OB.append(['l%d' % i, (b[0] + b[2]) // 4, b[3] // 2 - 3, ''])
fb = (698, 444, 840, 556); f = im.crop(fb).convert('RGBA'); yy, xx = np.mgrid[0:112, 0:142]; m = (((xx - 71) / 70) ** 2 + ((yy - 62) / 49) ** 2 < 1) | ((abs(xx - 71) < 24) & (yy < 60) & (np.array(f)[..., 2] > 200) & (np.array(f)[..., 0] < 190)); fa = np.array(f); fa[..., 3] = m * 255; SPR['fount'] = small(Image.fromarray(fa, 'RGBA')); OB.append(['fount', 384, 268, ''])
# 분수 둘레 나무 화단 4개 지우기 (사용자 요청): 광장 돌바닥으로 메운다
for i, (x0, y0) in enumerate([(646, 410), (830, 410), (646, 526), (830, 526)]):
    for y in range(0, 64, 16):
        for x in range(0, 64, 16): bg.paste(ST[i].crop((x % 32, y % 32, x % 32 + 16, y % 32 + 16)), (x0 + x, y0 + y))
bg.resize((768, 512), Image.BOX).save('../village.webp', lossless=True, method=6)
# ---- 다른 맵: 같은 그림을 색만 바꿔 네 벌 (들판·폐허·설산·동굴) ----
def mixc(s, lo, hi, g=1.0): # 밝기에 따라 lo→hi 색으로
    a = np.array(s.convert('RGBA')).astype(float); l = (a[..., :3] @ [.3, .59, .11]) / 255; l = np.clip((l - .1) / .8, 0, 1) ** g
    for i in range(3): a[..., i] = lo[i] + (hi[i] - lo[i]) * l
    return Image.fromarray(a.clip(0, 255).astype('uint8'), 'RGBA')
def leaf(s, lo, hi, g=1.0): # 초록 부분만 바꾸고 줄기·꽃은 그대로
    a = np.array(s.convert('RGBA')); b = np.array(mixc(s, lo, hi, g)); n = a[..., :3].astype(int); m = (n[..., 1] > n[..., 0] + 8); a[m] = b[m]; return Image.fromarray(a, 'RGBA')
cliff = im.crop((328, 62, 456, 126)); big = cut(TR[4], 486, drop_shade=True); lit = cut(TR[8], 872, drop_shade=True)
fl = cut((272, 150, 332, 198)); bu = cut((576, 838, 648, 900), 874, drop_shade=True); ro = cut((1338, 804, 1386, 842)); sg = cut((1458, 406, 1518, 470)); q = np.array(sg); q[sand[406:470, 1458:1518], 3] = 0; q[52:, :20, 3] = 0; q[52:, 36:, 3] = 0; sg = Image.fromarray(q, 'RGBA')
half = lambda s: small(s.convert('RGBA'))
I = lambda s: s.convert('RGBA')
TH = {'grass': dict(g=I, p=I, c=I, t=I, f=I),
 'ash': dict(g=lambda s: mixc(s, (70, 58, 54), (188, 172, 150), 1.6), p=lambda s: mixc(s, (70, 56, 50), (158, 134, 112), 2), c=lambda s: mixc(s, (38, 28, 32), (150, 112, 100)), t=lambda s: leaf(s, (66, 22, 20), (238, 134, 62), .9), f=lambda s: leaf(s, (74, 52, 44), (176, 138, 96))),
 'snow': dict(g=lambda s: mixc(s, (150, 184, 214), (250, 253, 255), .7), p=lambda s: mixc(s, (130, 158, 190), (214, 226, 238), 1.6), c=lambda s: mixc(s, (62, 82, 122), (196, 216, 238)), t=lambda s: leaf(s, (30, 96, 132), (255, 255, 255), .8), f=lambda s: leaf(s, (88, 140, 166), (236, 248, 255))),
 'cave': dict(g=lambda s: mixc(s, (46, 24, 42), (142, 92, 112), 1.5), p=lambda s: mixc(s, (46, 24, 42), (160, 108, 120), 1.5), c=lambda s: mixc(s, (30, 12, 28), (186, 112, 138)), t=lambda s: leaf(s, (50, 30, 80), (190, 150, 230)), f=lambda s: leaf(s, (60, 36, 90), (200, 160, 236)))}
for th, q in TH.items():
    tl = Image.new('RGBA', (128, 32)); base = ST * 2 if th == 'cave' else GR
    for i in range(8): tl.paste(half(q['g'](base[i % len(base)])), (i * 16, 0)); tl.paste(half(q['p']((ST * 2 if th == 'cave' else PA)[i % 8])), (i * 16, 16))
    SPR[th + '_tl'] = tl; SPR[th + '_cl'] = half(q['c'](cliff)); SPR[th + '_t0'] = small(q['t'](big)); SPR[th + '_t1'] = small(q['t'](lit)); SPR[th + '_fl'] = small(q['f'](fl)); SPR[th + '_bu'] = small(q['t'](bu)); SPR[th + '_ro'] = small(q['f'](ro)); SPR[th + '_sg'] = small(sg)
# 한 장에 모으기
W = 512; x = y = h = 0; pos = {}
for k, s in sorted(SPR.items(), key=lambda e: -e[1].height):
    if x + s.width > W: x = 0; y += h + 1; h = 0
    pos[k] = [x, y, s.width, s.height]; x += s.width + 1; h = max(h, s.height)
at = Image.new('RGBA', (W, y + h))
for k, s in SPR.items(): at.paste(s, pos[k][:2])
at.save('../art.webp', lossless=True, method=6)
# 지나갈 수 있는 곳 (8px 칸, 96×64). 원래 그림 좌표로 적는다
from PIL import ImageDraw
M = Image.new('L', (1536, 1024), 1); d = ImageDraw.Draw(M)
d.polygon([(728, 0), (810, 0), (810, 104), (850, 116), (970, 132), (1205, 134), (1300, 176), (1366, 236), (1388, 330), (1420, 470), (1536, 462), (1536, 528), (1424, 530), (1404, 690), (1384, 850), (1330, 892), (850, 892), (810, 900), (810, 1024), (728, 1024), (728, 900), (690, 892), (215, 880), (140, 800), (138, 240), (180, 194), (305, 136), (560, 132), (690, 112), (728, 104)], fill=0)
for k, b in HS.items():
    n, cx, by, _ = next(o for o in OB if o[3] == k); w, hh = SPR[n].size; d.rectangle([cx * 2 - w + 4, by * 2 - hh * 2 + 70, cx * 2 + w - 4, by * 2 - 6], fill=1)
for b in TR[:11]: cx = (b[0] + b[2]) // 2; d.ellipse([cx - 22, b[3] - 32, cx + 22, b[3] - 4], fill=1)
for b in LP: cx = (b[0] + b[2]) // 2; d.rectangle([cx - 10, b[3] - 18, cx + 10, b[3] - 2], fill=1)
d.ellipse([702, 458, 836, 550], fill=1)
bits = (np.array(M.resize((96, 64), Image.BOX, None), dtype=float) if False else np.array(M)[:1024, :1536].reshape(64, 16, 96, 16).mean((1, 3)) > .45)
json.dump({'s': pos, 'ob': OB, 'mk': [''.join('1' if v else '0' for v in r) for r in bits]}, open('../art.json', 'w'), separators=(',', ':'))
print(at.size, len(pos))
# ---- 3D용 마을 바닥: 길과 광장만 남기고 나무·집·절벽·가로등 자리는 풀(광장 안은 돌)로 메운다 ----
def fill(size, ps):
    c = Image.new('RGB', size)
    for y in range(0, size[1], 16):
        for x in range(0, size[0], 16): o = random.randint(0, 2) * 8; c.paste(random.choice(ps).crop((o, o, o + 16, o + 16)), (x, y))
    return np.array(c)
yy, xx = np.mgrid[0:1024, 0:1536]; near = (((xx - 769) / 236) ** 2 + ((yy - 505) / 122) ** 2 < 1)
sm = nd.binary_opening(nd.binary_closing(sand, iterations=2), iterations=3); l, n = nd.label(sm); sz = nd.sum(sm, l, range(1, n + 1)); sm = np.isin(l, [i + 1 for i, v in enumerate(sz) if v > 2500])
pm = near
sm[20:112, 726:812] = True; sm[880:1024, 728:810] = True; sm[0:112, 728:810] = True; sm[486:524, 980:1536] = True
g0, s0, p0 = fill((1536, 1024), GR), fill((1536, 1024), ST), fill((1536, 1024), PA)
out = g0.copy(); m = nd.binary_dilation(sm, iterations=3); ok = sand | grass; out[m] = np.where(ok[m][:, None], A[m], p0[m]); out[pm] = s0[pm]
Image.fromarray(out.astype('uint8')).resize((768, 512), Image.BOX).save('../ground.webp', quality=92, method=6)
