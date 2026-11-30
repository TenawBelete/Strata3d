import json, numpy as np
L=json.load(open('.splat/caleido/reg/level.json'))
C=np.array([c['xy']+[c['z']] for c in L['cams']])
picks=[[-3.68941675,40.47791339,771.86],[-3.69013071,40.47802625,772.75],[-3.69004827,40.47770764,768.09]]
kx=111320*np.cos(np.radians(40.479)); ky=110574
P=np.array([[(p[0]+3.6887)*kx,(p[1]-40.479)*ky,p[2]] for p in picks])
print('picks EN',P.round(1), 'bridge len',np.linalg.norm(P[0,:2]-P[1,:2]).round(1))
seg=np.linalg.norm(np.diff(C[:,:2],axis=0),axis=1); cum=np.r_[0,np.cumsum(seg)]
for a,b in [(56,64),(64,88),(88,112),(112,280),(280,300),(300,320)]: print('frames',a,b,'units',round(cum[b]-cum[a],2))
best=[]
for s in np.arange(6,40,1.0):
  for hd in np.arange(0,360,2.0):
    a=np.radians(hd); ca,sa=np.cos(a),np.sin(a)
    E=C[:,0]*s*sa-C[:,1]*s*ca; N=C[:,0]*s*ca+C[:,1]*s*sa
    # for each frame i assign as match for pick0, translation = P0 - path[i]; evaluate others
    for i in range(0,200,3):
      te=P[0,0]-E[i]; tn=P[0,1]-N[i]
      d1=np.hypot(E[i:]+te-P[1,0],N[i:]+tn-P[1,1]); j=d1.argmin()+i
      d2=np.hypot(E[j:]+te-P[2,0],N[j:]+tn-P[2,1]); k=d2.argmin()+j
      c=d1[j-i]**2+d2[k-j]**2
      best.append((c,s,hd,i,j,k,te,tn))
best.sort(key=lambda r:r[0])
for r in best[:15]: print([round(float(v),2) for v in r])
