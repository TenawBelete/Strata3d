import json, struct, sys, numpy as np
from PIL import Image
L=json.load(open(sys.argv[2])); M=np.array(L['M']); c0=np.array(L['c0'])
pts=[];col=[]
with open(sys.argv[1]+'/points3D.bin','rb') as f:
    n=struct.unpack('<Q',f.read(8))[0]
    for _ in range(n):
        f.read(8); xyz=struct.unpack('<3d',f.read(24)); rgb=f.read(3); err=struct.unpack('<d',f.read(8))[0]; k=struct.unpack('<Q',f.read(8))[0]; f.read(8*k)
        pts.append(xyz); col.append(tuple(rgb))
P=(np.array(pts)-c0)@M.T; K=np.array(col)
C=np.array([c['xy']+[c['z']] for c in L['cams']])
hs=[]
for i in range(0,len(C),10):
    d=np.hypot(*(P[:,:2]-C[i,:2]).T); m=(d<0.25)&(P[:,2]<C[i,2])
    if m.sum()>15: hs.append((i,C[i,2]-np.percentile(P[m,2],50),m.sum()))
for h in hs: print(h[0],round(h[1],3),h[2])
print('median', np.median([h[1] for h in hs]))
# height-coded slice: points within [cam-ground-ish] near-ground only
