import json, numpy as np
L=json.load(open('.splat/caleido/reg/level.json')); M=np.array(L['M'])
C=np.array([c['xy']+[c['z']] for c in L['cams']])
cams=json.load(open('captures/caleido-splat/cams.json'))['cams']
kx=111320*np.cos(np.radians(40.479)); ky=110574
picks=[[-3.68941675,40.47791339,771.86],[-3.69013071,40.47802625,772.75],[-3.69004827,40.47770764,768.09]]
P=np.array([[(p[0]+3.6887)*kx,(p[1]-40.479)*ky,p[2]] for p in picks])
den=4*np.tan(np.radians(28.6))
def tow(x,k,e,n):
    s,hd,te,tn=x; a=np.radians(hd); A=M@np.array(cams[k]['m']).reshape(3,3)
    t=lambda v:np.array([v[0]*np.sin(a)-v[1]*np.cos(a), v[0]*np.cos(a)+v[1]*np.sin(a), v[2]])
    c=t(C[k]*s)+np.array([te,tn,0]); d=np.array([e-c[0],n-c[1],100.0]); Z=-(d@t(A[:,2])); return 0.5+(d@t(A[:,0]))/Z/den
for frames in [(64,136,302),(64,130,300),(66,140,304),(62,132,298)]:
    X=np.array([C[f,:2] for f in frames]); Y=P[:,:2]
    # 2D similarity (Umeyama) with complex numbers: y = z*x + t
    xc=X[:,0]+1j*X[:,1]; yc=Y[:,0]+1j*Y[:,1]
    xm,ym=xc.mean(),yc.mean(); z=((yc-ym)*np.conj(xc-xm)).sum()/((abs(xc-xm)**2).sum()); t=ym-z*xm
    r=abs(z*xc+t-yc); s=abs(z)
    # convert to my param: E = x*s*sin a - y*s*cos a ; N = x*s*cos a + y*s*sin a  => complex E+iN = s*(sin a + i cos a)*(x) + ... check
    ang=np.degrees(np.angle(z))  # rotation of x-axis in EN plane, measured from E toward N
    hd=(90-ang)%360  # bearing from north
    # verify mapping convention
    a=np.radians(hd); E=X[:,0]*s*np.sin(a)-X[:,1]*s*np.cos(a); N=X[:,0]*s*np.cos(a)+X[:,1]*s*np.sin(a)
    te,tn=(Y[:,0]-E).mean(),(Y[:,1]-N).mean()
    rr=np.hypot(E+te-Y[:,0],N+tn-Y[:,1])
    x=(s,hd,te,tn)
    # heights: ground under camera = (z-0.147)*s + m  ; fit m
    m=np.mean([P[i,2]-(C[f,2]-0.147)*s for i,f in enumerate(frames)])
    hz=[round(P[i,2]-((C[f,2]-0.147)*s+m),2) for i,f in enumerate(frames)]
    print(frames,'s',round(s,2),'hd',round(hd,1),'te,tn',round(te,1),round(tn,1),'resid m',rr.round(2),'mirror?',np.round(abs(z*xc+t-yc),2),'h resid',hz,
      'towers u: 240',round(tow(x,240,-32,-146),3),round(tow(x,240,65,-254),3),'(want .50 .66) 440',round(tow(x,440,-32,-146),3),round(tow(x,440,65,-254),3),'(want .575 .775)','m',round(m,2))
