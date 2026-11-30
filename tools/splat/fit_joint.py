import json, numpy as np
L=json.load(open('.splat/caleido/reg/level.json')); M=np.array(L['M'])
C=np.array([c['xy']+[c['z']] for c in L['cams']])
cams=json.load(open('captures/caleido-splat/cams.json'))['cams']
kx=111320*np.cos(np.radians(40.479)); ky=110574
picks=[[-3.68941675,40.47791339,771.86],[-3.69013071,40.47802625,772.75],[-3.69004827,40.47770764,768.09]]
P=np.array([[(p[0]+3.6887)*kx,(p[1]-40.479)*ky,p[2]] for p in picks])
den=4*np.tan(np.radians(28.6))
def ax(k):
    A=M@np.array(cams[k]['m']).reshape(3,3); return A[:,0],A[:,2]
OBS=[(240,[(-32,-146,.50),(65,-254,.66)]),(440,[(-32,-146,.575),(65,-254,.775)])]
def path(x):
    s,hd,te,tn=x; a=np.radians(hd)
    return C[:,0]*s*np.sin(a)-C[:,1]*s*np.cos(a)+te, C[:,0]*s*np.cos(a)+C[:,1]*s*np.sin(a)+tn
def res(x,wp=1.0,wt=1.0):
    s,hd,te,tn=x; a=np.radians(hd); E,N=path(x); r=[]
    for p in P: d=np.hypot(E-p[0],N-p[1]); r.append(wp*d.min())
    for k,ts in OBS:
        xa,za=ax(k); toEN=lambda v:np.array([v[0]*np.sin(a)-v[1]*np.cos(a), v[0]*np.cos(a)+v[1]*np.sin(a), v[2]])
        X3=toEN(xa); Z3=toEN(za)
        for e,n,u in ts:
            d=np.array([e-E[k],n-N[k],100.0]); Z=-(d@Z3)
            uu=0.5+(d@X3)/Z/den if Z>0 else 5
            r.append(wt*(uu-u)/0.02)
    return np.array(r)
best=None
for s0 in [8,9.5,11,13]:
  for hd0 in [255,262,270]:
    for te0,tn0 in [(-117,-128),(-144,-123),(-130,-125)]:
      x=np.array([s0,hd0,te0,tn0],float); c=(res(x)**2).sum(); st=np.array([0.5,2,3,3])
      for it in range(400):
        improved=False
        for d in range(4):
          for sg in (1,-1):
            y=x.copy(); y[d]+=sg*st[d]; cy=(res(y)**2).sum()
            if cy<c: x,c,improved=y,cy,True
        if not improved:
          st*=0.5
          if st.max()<1e-3: break
      if best is None or c<best[0]: best=(c,x,res(x))
c,x,fun=best
print('cost',round(c,2),'s,hd,te,tn',x.round(3)); print('pick dist m',fun[:3].round(2),'tower u err (x0.02)',(fun[3:]*0.02).round(3))
E,N=path(x)
for i,p in enumerate(P): print('pick',i,'nearest frame',int(np.argmin(np.hypot(E-p[0],N-p[1]))))
json.dump({'s':x[0],'hd':x[1],'te':x[2],'tn':x[3]},open('.splat/caleido/reg/fit.json','w'))
