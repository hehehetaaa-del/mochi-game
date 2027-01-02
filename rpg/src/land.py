# 정령의 숲 그림(spirit.png, 사용자 그림) → ../spirit.webp (지도 화면) + ../land.webp (2D용 구조물 오려 낸 것). 실행: cd rpg/src && python3 land.py
import json, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
im = Image.open('spirit.webp').convert('RGB'); A = np.array(im).astype(int); R, G, B = A[..., 0], A[..., 1], A[..., 2]
green = (G > R + 14) & (G > B + 14)
P = {
 'frost': ([(350,194),(350,128),(398,112),(412,92),(444,76),(462,64),(478,58),(488,38),(504,56),(520,68),(526,98),(550,120),(520,140),(508,156),(440,150),(425,194)], ~green),
 'sakura': ([(762,84),(848,84),(848,104),(838,112),(842,140),(828,140),(824,118),(786,118),(784,140),(768,140),(770,112),(762,104)], G < 125),
 'storm': ([(1032,196),(1030,120),(1062,82),(1090,56),(1120,38),(1166,6),(1206,46),(1232,72),(1262,96),(1310,128),(1328,168),(1280,176),(1222,212),(1164,208),(1140,186),(1080,196)], ~green),
 'desert': ([(258,424),(254,362),(268,334),(300,324),(326,328),(340,350),(352,372),(376,384),(376,404),(350,424)], ~green),
 'crys': ([(756,386),(778,360),(800,386),(799,440),(840,448),(864,470),(850,500),(800,520),(752,520),(704,500),(692,472),(716,446),(752,438)], None),
 'elder': ([(1168,408),(1176,370),(1196,346),(1240,322),(1290,318),(1340,328),(1376,356),(1394,392),(1386,426),(1336,440),(1318,470),(1346,498),(1318,508),(1222,508),(1216,496),(1256,468),(1240,438),(1190,430)], B >= G - 6),
 'lava': ([(256,724),(262,690),(292,668),(312,652),(346,646),(392,654),(408,650),(430,690),(428,716),(374,724)], ~green),
 'moon': ([(684,700),(684,636),(706,610),(760,598),(812,600),(856,622),(872,660),(868,700)], ~green),
 'mill': ([(1104,610),(1126,610),(1160,644),(1196,610),(1222,626),(1186,664),(1218,696),(1206,714),(1188,702),(1202,752),(1186,764),(1142,764),(1130,752),(1138,704),(1118,712),(1104,694),(1142,662)], ~green)}
S = {}
for k, (pts, key) in P.items():
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon(pts, fill=1); m = np.array(m) > 0
    if key is not None:
        q = m & key; q = nd.binary_closing(q, iterations=2) & m; l, n = nd.label(q); q = l == 1 + int(np.argmax(nd.sum(q, l, range(1, n + 1))))
        m = q if k in ('sakura', 'mill') else nd.binary_fill_holes(q)
    y, x = np.where(m); b = (x.min(), y.min(), x.max() + 1, y.max() + 1)
    S[k] = Image.fromarray(np.dstack([A.astype('uint8'), (m * 255).astype('uint8')]), 'RGBA').crop(b)
W = 560; x = y = h = 0; pos = {}
for k, s in sorted(S.items(), key=lambda e: -e[1].height):
    if x + s.width > W: x = 0; y += h + 1; h = 0
    pos[k] = [x, y, s.width, s.height]; x += s.width + 1; h = max(h, s.height)
at = Image.new('RGBA', (W, y + h))
for k, s in S.items(): at.paste(s, pos[k][:2])
at.save('../land.webp', lossless=True, method=6); im.save('../spirit.webp', quality=84, method=6)
print('const LAND=' + json.dumps(pos, separators=(',', ':')) + ';')
