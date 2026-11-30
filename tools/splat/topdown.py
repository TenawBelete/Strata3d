"""Top-down view of the COLMAP reconstruction, levelled using the camera up vectors.
Writes topdown.png and level.json (rotation into a level frame, in COLMAP units)."""
import struct, sys, json
import numpy as np
from PIL import Image
S = sys.argv[1]; OUT = sys.argv[2]
def qrot(q):
    w,x,y,z=q
    return np.array([[1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y)],[2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x)],[2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]])
cams=[]
with open(S+'/images.bin','rb') as f:
    n=struct.unpack('<Q',f.read(8))[0]
    for _ in range(n):
        iid=struct.unpack('<I',f.read(4))[0]; q=struct.unpack('<4d',f.read(32)); t=np.array(struct.unpack('<3d',f.read(24))); cid=struct.unpack('<I',f.read(4))[0]
        name=b''
        while True:
            c=f.read(1)
            if c==b'\0': break
            name+=c
        np2=struct.unpack('<Q',f.read(8))[0]; f.read(24*np2)
        R=qrot(q); cams.append((name.decode(),-R.T@t,R))
cams.sort(key=lambda c:c[0])
C=np.array([c[1] for c in cams])
up=-np.mean([c[2][1] for c in cams],axis=0); up/=np.linalg.norm(up)   # camera -y is up in COLMAP
pts=[];col=[]
with open(S+'/points3D.bin','rb') as f:
    n=struct.unpack('<Q',f.read(8))[0]
    for _ in range(n):
        f.read(8); xyz=struct.unpack('<3d',f.read(24)); rgb=f.read(3); f.read(8); L=struct.unpack('<Q',f.read(8))[0]; f.read(8*L)
        pts.append(xyz); col.append(tuple(rgb))
P=np.array(pts); K=np.array(col)
# level frame: z=up, x = principal direction of camera path
fwd=C[-1]-C[0]; fwd-=up*fwd.dot(up); fwd/=np.linalg.norm(fwd); side=np.cross(up,fwd)
M=np.stack([fwd,side,up])
c0=C.mean(0)
Pl=(P-c0)@M.T; Cl=(C-c0)@M.T
eye=np.median(Cl[:,2])
ground=np.percentile(Pl[:,2],5)
print('cams',len(C),'points',len(P),'path length',np.sum(np.linalg.norm(np.diff(C,axis=0),axis=1)).round(2),'eye-ground',round(eye-ground,3))
keep=(np.abs(Pl[:,0])<np.percentile(np.abs(Pl[:,0]),97))&(np.abs(Pl[:,1])<np.percentile(np.abs(Pl[:,1]),97))
Pl=Pl[keep];K=K[keep]
lo=np.minimum(Pl[:,:2].min(0),Cl[:,:2].min(0)); hi=np.maximum(Pl[:,:2].max(0),Cl[:,:2].max(0))
W=1600; s=W/(hi-lo).max(); img=np.zeros((int((hi[1]-lo[1])*s)+20,W+20,3),np.uint8)+20
order=np.argsort(Pl[:,2])
for p,k in zip(Pl[order],K[order]):
    u=int((p[0]-lo[0])*s)+10; v=int((hi[1]-p[1])*s)+10; img[v,u]=k
for i,c in enumerate(Cl):
    u=int((c[0]-lo[0])*s)+10; v=int((hi[1]-c[1])*s)+10; img[max(0,v-2):v+3,max(0,u-2):u+3]=(255,40,40) if i%40 else (255,255,0)
Image.fromarray(img).save(OUT+'/topdown.png')
json.dump({'M':M.tolist(),'c0':c0.tolist(),'eye':float(eye),'ground5':float(ground),'lo':lo.tolist(),'hi':hi.tolist(),'pxPerUnit':float(s),
  'cams':[{'n':c[0],'xy':Cl[i,:2].round(4).tolist(),'z':round(float(Cl[i,2]),4)} for i,c in enumerate(cams)]},open(OUT+'/level.json','w'))
