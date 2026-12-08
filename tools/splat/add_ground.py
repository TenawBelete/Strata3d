#!/usr/bin/env python3
"""Add the surveyed ground heights (LiDAR, capture frame) to a coverage mask, for the viewer's ground floor.
Usage: python3 tools/splat/add_ground.py ground_grid.f32 mask.json out.json"""
import base64, json, sys
import numpy as np
g = np.fromfile(sys.argv[1], '<f4'); nx, ny = int(g[0]), int(g[1]); x0, y0, c = map(float, g[2:5])
H = g[5:5 + nx * ny].copy(); H[~np.isfinite(H)] = -10000.0
m = json.load(open(sys.argv[2]))
m['ground'] = {'x0': x0, 'y0': y0, 'cell': c, 'nx': nx, 'ny': ny,
               'z': 'metres in the capture frame (add the viewer height zc + lift); -10000 = none; float32 LE base64',
               'data': base64.b64encode(H.astype('<f4').tobytes()).decode()}
json.dump(m, open(sys.argv[3], 'w'))
print('ground added: %dx%d cells' % (nx, ny))
