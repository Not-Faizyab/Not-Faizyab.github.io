# The stained glass on the GlassMax page. Every pane wishes for a colour, and no two panes that touch may share one.
# GlassMax finds the colouring that grants the most wishes. Writes data/glass.json, which art.mjs draws.
# Needs numpy, scipy and shapely, and a built GlassMax:  python tools/glass.py /path/to/glassmax tools/data/glass.json
import json, subprocess, sys, tempfile
import numpy as np
from scipy.spatial import Voronoi
from shapely.geometry import Polygon, box
W, H, N = 1400, 1000, 620
rng = np.random.default_rng(34)
frame, pts = box(0, 0, W, H), rng.random((N, 2)) * [W, H]
def cells(p):
    mirror = np.vstack([p, p * [-1, 1], p * [-1, 1] + [2 * W, 0], p * [1, -1], p * [1, -1] + [0, 2 * H]])
    v = Voronoi(mirror)
    return v, [Polygon(v.vertices[v.regions[v.point_region[i]]]).intersection(frame) for i in range(len(p))]
for _ in range(14):
    v, c = cells(pts); pts = np.array([[q.centroid.x, q.centroid.y] for q in c])
v, c = cells(pts)
touch = sorted({(int(min(a, b)), int(max(a, b))) for (a, b), r in zip(v.ridge_points, v.ridge_vertices) if a < N and b < N and np.linalg.norm(v.vertices[r[0]] - v.vertices[r[1]]) > 1e-6})
def region(x, y): # hills, the sun, its rays, the sky
    if y > 800 + 70 * np.sin(x / 210): return 3
    dx, dy = x - 700, y - 640; r, a = np.hypot(dx, dy), np.arctan2(dy, dx)
    return 0 if r < 235 else 1 if r < 600 and np.cos(a * 18) > 0 else 2
SHADES = 4
of = [region(x, y) for x, y in pts]; wish = rng.integers(0, SHADES, N)
var = lambda i, s: i * SHADES + s + 1
lines = []
for i in range(N):
    lines.append('h ' + ' '.join(str(var(i, s)) for s in range(SHADES)) + ' 0')
    lines += [f'h -{var(i, s)} -{var(i, t)} 0' for s in range(SHADES) for t in range(s)]
    lines.append(f'1 {var(i, wish[i])} 0')
lines += [f'h -{var(a, s)} -{var(b, s)} 0' for a, b in touch if of[a] == of[b] for s in range(SHADES)]
with tempfile.NamedTemporaryFile('w', suffix='.wcnf') as f:
    f.write('\n'.join(lines) + '\n'); f.flush()
    out = subprocess.run([sys.argv[1], '--time-limit', '50', f.name], capture_output=True, text=True).stdout
status = [l[2:] for l in out.splitlines() if l.startswith('s ')][-1]
model = [l[2:].split() for l in out.splitlines() if l.startswith('v ')][-1]
true = {k + 1 for k, b in enumerate(model[0]) if b == '1'} if len(model) == 1 else {int(x) for x in model if int(x) > 0}
got = [[s for s in range(SHADES) if var(i, s) in true] for i in range(N)]
assert all(len(g) == 1 for g in got); got = [g[0] for g in got]
assert all(got[a] != got[b] for a, b in touch if of[a] == of[b]) # checked here again, without trusting the solver
kept = sum(int(g == w) for g, w in zip(got, wish))
cost = [int(l.split()[1]) for l in out.splitlines() if l.startswith('o ')][-1]
assert cost == N - kept
print(status, N, 'panes', kept, 'wishes granted', len(touch), 'touching pairs')
json.dump({'w': W, 'h': H, 'status': status, 'granted': kept, 'panes': [[of[i], got[i], int(got[i] == wish[i]), [[round(x, 1), round(y, 1)] for x, y in list(c[i].exterior.coords)[:-1]]] for i in range(N)]}, open(sys.argv[2], 'w'), separators=(',', ':'))
