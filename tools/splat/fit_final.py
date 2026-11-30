import json, numpy as np, sys
L=json.load(open('.splat/caleido/reg/level.json')); M=np.array(L['M'])
C=np.array([c['xy']+[c['z']] for c in L['cams']])
cams=json.load(open('captures/caleido-splat/cams.json'))['cams']
kx=111320*np.cos(np.radians(40.479)); ky=110574
picks=[[-3.68941675,40.47791339,771.86],[-3.69013071,40.47802625,772.75],[-3.69004827,40.47770764,768.09]]
P=np.array([[(p[0]+3.6887)*kx,(p[1]-40.479)*ky,p[2]] for p in picks])
den=4*np.tan(np.radians(28.6))
f1,f2=int(sys.argv[1]),int(sys.argv[2])
TW=[(240,-32,-146,.50),(240,65,-254,.66),(440,-32,-146,.575),(440,65,-254,.775)]
AX={k:M@np.array(cams[k]['m']).reshape(3,3) for k in (240,440)}
lineA,lineB=P[0,:2],P[1,:2]; ld=(lineB-lineA)/np.linalg.norm(lineB-lineA); ln=np.array([-ld[1],ld[0]])
def tr(x,v):
    s,hd,te,tn=x; a=np.radians(hd); return np.array([v[0]*s*np.sin(a)-v[1]*s*np.cos(a)+te, v[0]*s*np.cos(a)+v[1]*s*np.sin(a)+tn])
def rot(x,v):
    a=np.radians(x[1]); return np.array([v[0]*np.sin(a)-v[1]*np.cos(a), v[0]*np.cos(a)+v[1]*np.sin(a), v[2]])
def res(x):
    r=[]
    r+=list((tr(x,C[f1])-P[1,:2])/2.0); r+=list((tr(x,C[f2])-P[2,:2])/2.0)
    for f in range(66,130,8): r.append(((tr(x,C[f])-lineA)@ln)/1.0)
    for k,e,n,u in TW:
        c=tr(x,C[k]); A=AX[k]; d=np.array([e-c[0],n-c[1],100.0]); Z=-(d@rot(x,A[:,2])); uu=0.5+(d@rot(x,A[:,0]))/Z/den if Z>0 else 5
        r.append((uu-u)/0.03)
    return np.array(r)
best=None
for s0 in [8,10,12,14]:
  for hd0 in range(240,300,10):
    x=np.array([s0,hd0,-120.,-125.]); c=(res(x)**2).sum(); st=np.array([1,5,8,8.])
    while st.max()>1e-3:
      imp=False
      for d in range(4):
        for sg in (1,-1):
          y=x.copy(); y[d]+=sg*st[d]; cy=(res(y)**2).sum()
          if cy<c: x,c,imp=y,cy,True
      if not imp: st*=0.5
    if best is None or c<best[0]: best=(c,x)
c,x=best; r=res(x)
print('frames',f1,f2,'cost',round(c,2),'s hd te tn',x.round(3))
print(' pair err m',(r[:4]*2).round(2),' bridge line dist m',r[4:12].round(2),' tower u err',(r[12:]*0.03).round(3))
m=np.mean([P[1,2]-(C[f1,2]-0.147)*x[0], P[2,2]-(C[f2,2]-0.147)*x[0]])
print(' m',round(m,2),'height resid',round(P[1,2]-((C[f1,2]-.147)*x[0]+m),2),round(P[2,2]-((C[f2,2]-.147)*x[0]+m),2),' eye m',round(.147*x[0],2))
json.dump({'s':x[0],'hd':x[1],'te':x[2],'tn':x[3],'m':m,'frames':[f1,f2]},open('.splat/caleido/reg/fit-%d-%d.json'%(f1,f2),'w'))
