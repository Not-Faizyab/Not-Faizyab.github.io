# Outlines of the big words, from Commissioner with its flared terminals. Writes letters.json in units of 1/1000 em, y down.
# Only needed when a big word changes. Needs fonttools, brotli and uharfbuzz, and the file commissioner-latin-full-normal.woff2
# from the npm package @fontsource-variable/commissioner:
#   python letters.py commissioner-latin-full-normal.woff2 letters.json 'Syed Faizyab Mujtaba' Syed Faizyab Mujtaba Maths ...
import sys, io, json
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.recordingPen import DecomposingRecordingPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.svgPathPen import SVGPathPen
import uharfbuzz as hb
src, out, words = sys.argv[1], sys.argv[2], sys.argv[3:]
def static(w):
    f = TTFont(src); f.flavor = None
    f = instancer.instantiateVariableFont(f, {'wght': w, 'slnt': 0, 'FLAR': 100, 'VOLM': 100})
    b = io.BytesIO(); f.save(b); return f, b.getvalue()
font, data = static(680)
gs = font.getGlyphSet(); names = font.getGlyphOrder(); s = 1000 / font['head'].unitsPerEm
face = hb.Face(data); hf = hb.Font(face)
res = {}
for w in words:
    buf = hb.Buffer(); buf.add_str(w); buf.guess_segment_properties(); hb.shape(hf, buf, {'kern': True, 'liga': False})
    x, glyphs = 0, []
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        g = names[info.codepoint]
        rec = DecomposingRecordingPen(gs); gs[g].draw(TransformPen(rec, (s, 0, 0, -s, (x + pos.x_offset) * s, 0)))
        sp = SVGPathPen(gs, ntos=lambda v: ('%.1f' % v).rstrip('0').rstrip('.')); rec.replay(sp)
        if rec.value: glyphs.append(sp.getCommands())
        x += pos.x_advance
    res[w] = {'width': round(x * s, 1), 'paths': glyphs}
    print(w, round(x * s))
json.dump(res, open(out, 'w'))
