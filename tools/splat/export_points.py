import json, struct, sys, numpy as np
L=json.load(open(sys.argv[2])); M=np.array(L['M']); c0=np.array(L['c0'])
pts=[];col=[]
with open(sys.argv[1]+'/points3D.bin','rb') as f:
    n=struct.unpack('<Q',f.read(8))[0]
    for _ in range(n):
        f.read(8); xyz=struct.unpack('<3d',f.read(24)); rgb=f.read(3); f.read(8); k=struct.unpack('<Q',f.read(8))[0]; f.read(8*k)
        pts.append(xyz); col.append(tuple(rgb))
P=((np.array(pts)-c0)@M.T).astype(np.float32); K=np.array(col,np.uint8)
d=np.hypot(P[:,0],P[:,1]); keep=d<np.percentile(d,97)
P=P[keep];K=K[keep]
C=np.array([c['xy']+[c['z']] for c in L['cams']],np.float32)
open(sys.argv[3]+'/reg-points.bin','wb').write(np.uint32([len(P),len(C)]).tobytes()+P.tobytes()+C.tobytes()+K.tobytes())
print(len(P),len(C))
