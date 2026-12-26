"""Genera las poses SVG de la mascota K-01.

1. Vectoriza las 10 poses de brand/mascota/Hoja_de_diseno_K-01.png, separadas por piezas.
2. Construye poses nuevas con el torso, la bufanda y la cabeza originales + brazos `limb(...)`.
3. Escribe public/assets/mascota/k01/<pose>.svg (con su animación) y src/components/mascot/k01-data.ts.

Uso:  pip install opencv-python-headless numpy scipy potracer
      python3 brand/mascota/generador/construir_k01.py

Pose nueva: copia un bloque de "poses nuevas", cambia los puntos (x, y, radio) de cada brazo
(hombro, codo, mano), agrega su nombre a LABEL y vuelve a ejecutar.
Lienzo de las poses nuevas: cabeza en (200,106) radio 93; el piso está en y=384.
"""
import cv2, numpy as np, json, potrace, re
from pathlib import Path
from scipy import ndimage
REPO=Path(__file__).resolve().parents[3]
S=8            # sobremuestreo para el trazado
U=2.0          # unidades SVG por px de la hoja
src=cv2.cvtColor(cv2.imread(str(REPO/'brand/mascota/Hoja_de_diseno_K-01.png')),cv2.COLOR_BGR2RGB)
src=src.copy(); src[150:490,535:600]=11   # quita el texto vecino a la pose sentada
boxes={
 'frente':(885,160,1040,461),'perfil':(1105,160,1222,461),'espalda':(1290,160,1425,461),
 'laptop':(650,560,872,726),'pensando':(960,560,1130,719),'relajado':(1222,556,1408,719),
 'durmiendo':(655,760,865,902),'leyendo':(935,745,1135,937),'saludo':(1230,745,1436,937),
 'sentado':(60,178,560,965),
}
OFF=[0,0]
def trace(mask,s,tol=.5,am=1.15,turd=30):
    pl=None
    for f_ in (1,.7,.4,0):      # potracer falla en curvas límite: se reintenta con menos simplificación
        try: pl=potrace.Bitmap(~mask.astype(bool)).trace(turdsize=turd,alphamax=am,opticurve=f_>0,opttolerance=tol*S/4*f_); break
        except ValueError: pass
    f=lambda p:f"{p.x*s-OFF[0]:.1f} {p.y*s-OFF[1]:.1f}"
    d=''
    for c in pl:
        d+='M'+f(c.start_point)
        for g in c.segments:
            d+= f"L{f(g.c)}L{f(g.end_point)}" if g.is_corner else f"C{f(g.c1)} {f(g.c2)} {f(g.end_point)}"
        d+='Z'
    return d
K=6                                               # px por unidad SVG /2 -> px por unidad
def el(r): r=int(round(r)); return cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(2*r+1,2*r+1))
def dil(m,r): return cv2.dilate(m.astype(np.uint8),el(r)).astype(bool)
def ero(m,r): return cv2.erode(m.astype(np.uint8),el(r)).astype(bool)
def close(m,r):
    p=int(r)+4; q=np.pad(m,p); return ero(dil(q,r),r)[p:-p,p:-p]
def smooth(m,s): return cv2.GaussianBlur(m.astype(np.float32),(0,0),s)>.5

class Pose:
    def __init__(s,w,h,k): s.w,s.h,s.k=w,h,k; s.lay=[]
    def add(s,part,col,mask,d=None,sm=.9):
        """part: tail|body|head|wrap|arm|prop…; col: c|r|k|n"""
        if d is None: d=trace(smooth(mask,sm*s.k) if sm else mask,1/s.k,tol=.9)
        if d: s.lay.append(dict(part=part,col=col,d=d,_m=mask))
def seg(n):
    x0,y0,x1,y1=boxes[n]; k=S if n!='sentado' else 4
    im=cv2.GaussianBlur(src[y0:y1,x0:x1].astype(np.float32),(0,0),.6)
    big=cv2.GaussianBlur(cv2.resize(im,None,fx=k,fy=k,interpolation=cv2.INTER_CUBIC),(0,0),k*.5)
    r,g=big[...,0],big[...,1]; cream=g>118
    red=((r-g)>36)&~cv2.dilate(cream.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool)
    cs=[]
    for col,m in (('c',cream),('r',red)):
        lab,_=ndimage.label(m)
        for i,sl in enumerate(ndimage.find_objects(lab),1):
            c=lab==i
            if c.sum()/k/k>=8: cs.append((f"{col}{len(cs)}",col,c))
    return dict((a,(b,c)) for a,b,c in cs), (x1-x0)*U,(y1-y0)*U,k/U
def fitcircle(m,k):
    cn=max(cv2.findContours(m.astype(np.uint8),cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)[0],key=len)[:,0,:].astype(float)
    pts=cn
    for _ in range(12):   # ajuste robusto: ignora donde la bufanda o una mano tapan
        A=np.c_[2*pts,np.ones(len(pts))]; b=(pts**2).sum(1); c=np.linalg.lstsq(A,b,rcond=None)[0]
        r=np.sqrt(c[2]+c[0]**2+c[1]**2); e=np.hypot(cn[:,0]-c[0],cn[:,1]-c[1])-r
        lim=max(np.percentile(abs(e),60),.35*k); pts=cn[abs(e)<=lim]
    return c[0]/k,c[1]/k,r/k
def circ(x,y,r): return f"M{x-r:.1f} {y:.1f}A{r:.1f} {r:.1f} 0 1 1 {x+r:.1f} {y:.1f}A{r:.1f} {r:.1f} 0 1 1 {x-r:.1f} {y:.1f}Z"
def taper(p,w):
    """Trazo de tinta que nace fino, engorda y muere fino. p: 3 puntos (cuadrática)."""
    p=np.array(p,float); t=np.linspace(0,1,9)[:,None]
    q=(1-t)**2*p[0]+2*t*(1-t)*p[1]+t*t*p[2]; d=np.gradient(q,axis=0); n=np.c_[-d[:,1],d[:,0]]/np.linalg.norm(d,axis=1)[:,None]
    ww=(w*np.sin(np.pi*t[:,0])**.8)[:,None]/2; a,b=q+n*ww,(q-n*ww)[::-1]
    return 'M'+'L'.join(f"{x:.1f} {y:.1f}" for x,y in np.r_[a,b[1:-1]])+'Z'

P={}
# receta: orden de capas (parte, componentes). '|cut' corta por una línea y
R={
 'frente':[('tail','r4'),('body','c2'),('body','c1'),('head','c0'),('wrap','r3')],
 'perfil':[('tail','r4'),('body','c2'),('body','c1'),('head','c0'),('wrap','r3')],
 'espalda':[('body','c1'),('tail','r3'),('head','c0'),('wrap','r2')],
 'laptop':[('tail','r4'),('body','c1'),('head','c0'),('wrap','r3'),('laptop','c2'),('laptop','r5')],
 'pensando':[('tail','r7'),('body','c5'),('head','c0'),('wrap','r6'),('body','c4'),('p1','c2'),('p2','c3'),('p3','c1')],
 'relajado':[('body','c1'),('body','c2'),('tail','r4'),('head','c0'),('wrap','r3')],
 'durmiendo':[('body','r7'),('wrap','r5'),('wrap','r6'),('head','c1'),('body','c3'),('body','c4'),('p1','c2'),('p2','c0')],
 'leyendo':[('tail','r4'),('body','c2'),('head','c0'),('wrap','r3'),('libro','r5'),('libro','c1'),('body2','c2')],
 'saludo':[('tail','r5t'),('arm','c4a'),('body','c4b'),('patch','c4p'),('head','c0'),('wrap','r5w'),('p1','c1'),('p2','c2'),('p3','c3')],
 'sentado':[('tail2','r10'),('tail','r9'),('body','c6'),('body','c5'),('body','c4'),('body','c3'),('body','c2'),('body','c1'),('head','c0'),('wrap','r8')],
}
FOLD={'frente':[(104,163),(150,170),(196,160)],'perfil':[(70,164),(105,168),(140,160)],'espalda':[(80,165),(115,180),(176,166)],
 'laptop':[(108,162),(150,176),(196,204)],'pensando':[(74,192),(100,196),(128,204)],'relajado':[(130,184),(180,200),(238,182)],
 'leyendo':[(104,196),(150,206),(196,226)],'saludo':[(100,208),(150,212),(206,236)],'sentado':[(296,470),(370,478),(452,540)]}
raw={}
for n,rec in R.items():
    cs,w,h,k=seg(n); raw[n]=(cs,k); p=Pose(w,h,k)
    yy,xx=None,None
    if n=='saludo':
        H,W=cs['c4'][1].shape; yy,xx=np.mgrid[0:H,0:W]/k
        c=cs['c4'][1]
        # brazo completo como pieza aparte (gira en el hombro); 'patch' tapa la tinta de la unión
        right=xx>np.interp(yy,[0,236,268,300,340,384],[238,238,238,243,250,262])
        cs['c4a']=('c',c&right); cs['c4b']=('c',c&~right); cs['c4p']=('c',c&(abs(xx-238)<10)&(yy<267))
        r=cs['r5'][1]; cs['r5w']=('r',r&(yy<=237.5)); cs['r5t']=('r',r&(yy>236.5)&(xx<125))
        lab,_=ndimage.label(cs['r5w'][1]|0); big=np.argmax(np.bincount(lab.ravel())[1:])+1
        extra=(yy>236.5)&(xx>125)&r; cs['r5w']=('r',(lab==big)|extra)
    allm=np.zeros_like(cs['c0'][1])
    for part,i in rec:
        if part[0]!='p' : allm|=cs[i][1]
    rad={'sentado':30,'durmiendo':24,'laptop':22}.get(n,9)*k
    tails=np.zeros_like(allm)
    for part,i in rec:
        if part.startswith('tail'): tails|=cs[i][1]
    f=4 if n!='sentado' else 4
    sm=cv2.resize((allm&~tails).astype(np.uint8),None,fx=1/f,fy=1/f,interpolation=cv2.INTER_AREA)>0
    sm=close(sm,rad/f); hl,hn=ndimage.label(~sm); sz=np.bincount(hl.ravel()); sm|=np.isin(hl,[j for j in range(1,hn+1) if sz[j]<(900 if n!='sentado' else 9000)*k*k/f/f]) if n!='laptop' else False
    shade=cv2.resize(sm.astype(np.uint8),(allm.shape[1],allm.shape[0]),interpolation=cv2.INTER_LINEAR)>0
    head=[i for q,i in rec if q=='head'][0]; cx,cy,r=fitcircle(cs[head][1],k); 
    first=True
    for part,i in rec:
        col,m=cs[i]
        if first and not part.startswith('tail'):
            p.add('shade','k',shade,sm=1.2); first=False
        if part=='body2': continue
        if part=='head': p.add('head','c',m,d=circ(cx,cy,r)); continue
        if n=='laptop' and i=='c2': p.lay.append(dict(part='laptop',col='k',d='M254 190L420 190L374 322L210 322Z'))
        p.add(part,col,m,sm=.7 if part[0]!='p' else .5)
        if part=='wrap' and n in FOLD and i in ('r3','r2','r6','r5w','r8'): p.lay.append(dict(part='wrap',col='f',d=taper(FOLD[n],3.4 if n!='sentado' else 7)))
    p.headc=(cx,cy,r); P[n]=p; print(n,'cabeza',[round(v,1) for v in (cx,cy,r)],len(p.lay))

# ---------- poses nuevas ----------
cs,k0=raw['saludo']; k=k0; OX,OY,W,H=60,40,500,424     # lienzo ampliado: +60 izq, +40 arriba
def place(m):
    o=np.zeros((int(H*k),int(W*k)),bool); y,x=int(OY*k),int(OX*k); o[y:y+m.shape[0],x:x+m.shape[1]]=m[:o.shape[0]-y,:o.shape[1]-x]; return o
OFF[:]=[OX,OY]
yy,xx=np.mgrid[0:int(H*k),0:int(W*k)].astype(np.float32)/k; xx-=OX; yy-=OY
floor=yy<384
def limb(*pts):
    m=np.zeros(xx.shape,bool)
    for (x0,y0,r0),(x1,y1,r1) in zip(pts,pts[1:]):
        t=np.clip(((xx-x0)*(x1-x0)+(yy-y0)*(y1-y0))/((x1-x0)**2+(y1-y0)**2),0,1)
        m|=np.hypot(xx-x0-t*(x1-x0),yy-y0-t*(y1-y0))<r0+t*(r1-r0)
    return smooth(m,3*k)&floor
def poly(pts,s=2.5):
    m=np.zeros(xx.shape,np.uint8); cv2.fillPoly(m,[np.int32([((x+OX)*k,(y+OY)*k) for x,y in pts])],1); return smooth(m,s*k) if s else m>0
wrap=place(cs['r5w'][1]); tail=place(cs['r5t'][1]); c4=place(cs['c4'][1])
HX,HY,HR=P['saludo'].headc; headm=np.hypot(xx-HX,yy-HY)<HR
torsoL=c4&(xx<np.interp(yy,[0,262,384],[238,240,256]))          # con brazo izquierdo colgando
torso=poly([(118,232),(170,226),(240,232),(250,262),(268,392),(84,392),(100,280)],5)&floor
INK=5.6
class Paint:
    """Pintor por capas con tinta: cada pieza tapa a las de abajo y deja una línea que se afina en la unión (join)."""
    def __init__(s): s.l=[]
    def put(s,part,col,m,join=None):
        if part=='body' and join: m=smooth(m,4.5*k)&floor
        w=INK*np.ones_like(xx)
        if join: jx,jy,r0,r1=join; w*=np.clip((np.hypot(xx-jx,yy-jy)-r0)/(r1-r0),0,1)
        dist=ndimage.distance_transform_edt(~m)/k; cut=(dist<w)|m
        merged=False
        for L in s.l:
            L['m']=L['m']&~cut
        s.l.append(dict(part=part,col=col,m=m.copy(),join=join))
    def done(s,name,extra=()):
        # une piezas crema que quedaron pegadas por la unión
        p=Pose(W,H,k); body=[L for L in s.l if L['part']=='body']; 
        un=np.zeros(xx.shape,bool)
        for L in body: un|=L['m']
        un=smooth(un,.8*k); allm=headm|wrap|un
        for L in s.l: 
            if L['part'][0]!='p': allm|=L['m']
        sh=close(allm[::4,::4],9*k/4); sh=cv2.resize(sh.astype(np.uint8),(xx.shape[1],xx.shape[0]))>0
        done=False
        p.add('tail','r',tail); p.add('shade','k',sh,sm=1.2)
        for L in s.l:
            if L['part']=='body':
                if not done:
                    lab,q=ndimage.label(un)
                    for i in range(1,q+1):
                        c=lab==i
                        if c.sum()/k/k>30: p.add('body','c',c,sm=.6)
                    done=True
            elif L['part']=='head': p.add('head','c',headm,d=circ(HX+0,HY,HR))
            elif L['part']=='wrap':
                p.add('wrap','r',wrap&L['m'],sm=.7); p.lay.append(dict(part='wrap',col='f',d=taper(FOLD['saludo'],3.4)))
            else: p.add(L['part'],L['col'],L['m'],sm=.6)
        p.lay+=[dict(part=a,col=b,d=c) for a,b,c in extra]; p.off=(-OX,-OY); p.headc=(HX,HY,HR); P[name]=p; print(name,len(p.lay))
def base(t): 
    q=Paint(); q.put('body','c',t); return q
def finish(q,front=()):
    q.put('head','c',headm); q.put('wrap','r',wrap)
    return q
SPARK=lambda x,y,s=1:[('p1','c',poly2([(x-22*s,y-6*s),(x-10*s,y-9*s),(x-12*s,y-34*s),(x-24*s,y-32*s)])),('p2','c',poly2([(x,y-8*s),(x+8*s,y-1*s),(x+30*s,y-22*s),(x+20*s,y-32*s)])),('p3','c',poly2([(x+10*s,y+10*s),(x+11*s,y+20*s),(x+38*s,y+18*s),(x+37*s,y+8*s)]))]
def poly2(pts): return 'M'+'L'.join(f"{x:.1f} {y:.1f}" for x,y in pts)+'Z'
JR=(226,262,20,80); JL=(142,262,20,80)

q=base(torso); q.put('body','c',limb((224,266,24),(300,226,25),(338,132,27),(342,112,29))|limb((336,140,20),(310,112,9)),JR)
q.put('body','c',limb((144,266,24),(82,226,25),(50,132,27),(46,112,29))|limb((52,140,20),(78,112,9)),JL); finish(q)
q.done('celebrar',[('p1','c',poly2([(-14,60),(-4,55),(-18,28),(-28,34)])),('p2','c',poly2([(22,44),(33,42),(29,12),(18,14)])),('p3','c',poly2([(362,46),(373,48),(380,18),(369,16)])),('p1','c',poly2([(398,68),(407,74),(426,50),(417,42)]))])

q=base(torsoL); q.put('body','c',limb((222,268,25),(290,274,25),(352,240,24))|limb((352,238,20),(368,226,12),(404,208,9.5))|limb((338,236,15),(340,210,9)),JR); finish(q); q.done('senalar')

q=base(torsoL); q.put('body','c',limb((222,268,25),(300,284,27),(336,204,27))|limb((338,196,18),(346,138,10.5))|limb((324,204,18),(309,180,9)),JR); finish(q); q.done('idea',SPARK(362,104))

q=base(torsoL); q.put('body','c',limb((222,268,25),(290,318,28),(322,236,29))|limb((314,226,16),(306,188,11)),JR)
finish(q); q.done('pulgar',SPARK(350,190,.9))

q=base(torso); q.put('body','c',limb((146,266,24),(76,324,25),(20,268,23),(4,246,23))|limb((16,262,16),(38,238,9)),JL)
q.put('body','c',limb((222,266,24),(292,324,25),(348,268,23),(364,246,23))|limb((352,262,16),(330,238,9)),JR); finish(q)
q.done('encogido',[('p1','c',"M334 62C334 40 350 28 367 28C386 28 400 40 400 58C400 74 390 81 381 88C375 93 373 97 373 105L359 105C359 92 363 85 372 78C380 72 385 67 385 59C385 48 377 42 367 42C356 42 349 50 349 62Z"),('p1','c',circ(366,120,8.5))])

q=base(torso); q.put('body','c',limb((222,268,24),(276,330,28),(160,334,24)),JR)
q.put('body','c',limb((146,268,24),(98,326,29),(206,312,24),(246,300,22)),(140,262,20,70)); finish(q); q.done('cruzado')

heart=np.zeros(xx.shape,bool); u=(xx-185)/40; v=-(yy-312)/40; heart=(u*u+v*v-1)**3-u*u*v**3<0
q=base(torso); q.put('body','c',limb((224,268,24),(278,334,28)),JR); q.put('body','c',limb((144,268,24),(92,334,28)),JL); finish(q)
q.put('corazon','r',smooth(heart,2*k)); q.put('body','c',limb((278,336,28),(240,342,25)),(282,320,18,34)); q.put('body','c',limb((92,336,28),(130,342,25)),(88,320,18,34)); q.done('corazon')

mug=poly([(143,256),(229,256),(223,340),(149,340)],3); handle=(np.hypot((xx-150)/1.0,yy-292)<24)&~(np.hypot(xx-150,yy-292)<13)
q=base(torso); q.put('body','c',limb((224,268,24),(280,340,28)),JR); q.put('body','c',limb((144,268,24),(94,340,28)),JL); finish(q)
q.put('taza','r',mug); q.put('taza','c',poly([(138,248),(234,248),(232,263),(140,263)],2)); q.put('body','c',limb((280,342,28),(232,322,25)),(286,322,18,34)); q.put('body','c',limb((94,342,28),(142,330,25)),(88,322,18,34))
steam=lambda x,y:taper([(x,y),(x+16,y-20),(x-2,y-40)],7)
q.done('cafe',[('p1','c',steam(322,232)),('p2','c',steam(340,218))][:0])

# control de videojuego: placa con dos agarres
pad=smooth(limb((128,312,27),(242,312,27))|limb((122,316,25),(112,350,17))|limb((248,316,25),(258,350,17))|poly([(120,287),(250,287),(250,336),(120,336)],2),5*k)
q=base(torso); q.put('body','c',limb((224,268,24),(288,340,27)),JR); q.put('body','c',limb((144,268,24),(82,340,27)),JL); finish(q); q.put('control','n',pad)
q.put('body','c',limb((288,342,27),(258,336,23)),(292,324,18,34)); q.put('body','c',limb((82,342,27),(112,336,23)),(78,324,18,34))
q.done('gamer',[('control','c',poly2([(145,296),(153,296),(153,304),(161,304),(161,312),(153,312),(153,320),(145,320),(145,312),(137,312),(137,304),(145,304)])),
 ('control','r',poly2([(179,300),(191,300),(191,312),(179,312)])),('b1','g',circ(213,314,6.5)),('b2','r2',circ(228,301,6.5))])

ph=poly([(262,176),(318,192),(296,280),(240,264)],3)
q=base(torsoL); q.put('body','c',limb((222,268,25),(290,342,28)),JR); finish(q); q.put('telefono','n',ph)
q.put('body','c',limb((290,344,28),(300,276,26),(300,262,25)),(290,350,22,50)); q.put('body','c',limb((286,262,13),(262,248,9)),(296,262,12,22))
q.done('celular',[('telefono','r',poly2([(281,212),(295,216),(291,231),(277,227)]))])

# herramientas de los servicios: todas apuntan a la izquierda, donde va la pantalla de la escena
def tramo(a,b,w,t0,t1,w1=None):
    """Tramo t0-t1 de una barra de a hacia b (ancho w, o de w a w1)."""
    a,b=np.array(a,float),np.array(b,float); d=b-a; n=np.array([-d[1],d[0]])/np.hypot(*d)/2; w1=w if w1 is None else w1
    return poly([tuple(a+d*t0+n*w),tuple(a+d*t1+n*w1),tuple(a+d*t1-n*w1),tuple(a+d*t0-n*w)],1.2)
IZQ=limb((144,268,25),(84,336,27),(34,262,26))                      # brazo izquierdo con el puño arriba
PUNO=limb((34,262,26),(35,262,26))|limb((46,250,14),(62,232,9))
def con_herramienta(n,capas,extra=()):
    q=base(torso); q.put('body','c',limb((224,266,25),(286,332,27),(262,388,27)),JR); q.put('body','c',IZQ,JL); finish(q)
    for col,m in capas: q.put(n,col,m)
    q.put('body','c',PUNO,(52,286,26,50)); q.done(n,extra)
A_,B_=(78,372),(-34,92)
con_herramienta('lapiz',[('r2',tramo(A_,B_,40,0,.09)),('c',tramo(A_,B_,40,.09,.16)),('r',tramo(A_,B_,40,.16,.80)),('c',tramo(A_,B_,40,.80,1,3)),('g',tramo(A_,B_,15,.925,1,3))])
gx,gy=14,152
con_herramienta('lupa',[('r',tramo((52,340),(27,206),25,0,1)),('r',np.hypot(xx-gx,yy-gy)<62),('n',np.hypot(xx-gx,yy-gy)<44)],
 [('lupa','c',taper([(gx-31,gy+6),(gx-30,gy-26),(gx-2,gy-33)],8)),('lupa','g',circ(gx+15,gy+15,6))])
wx,wy=-2,132; boca=tramo((wx+14,wy+34),(wx-26,wy-62),33,.28,1.2)
con_herramienta('llave',[('m',(tramo((62,366),(wx+6,wy+22),31,0,1)|(np.hypot(xx-wx,yy-wy)<49)|(np.hypot(xx-62,yy-366)<24))&~boca)])
q=base(torso); q.put('body','c',limb((224,268,24),(292,338,28)),JR); q.put('body','c',limb((144,268,24),(78,338,28)),JL); finish(q)
q.put('carta','c',poly([(116,222),(254,222),(254,366),(116,366)],4)); q.put('body','c',limb((292,340,28),(254,334,24)),(296,320,18,34)); q.put('body','c',limb((78,340,28),(116,334,24)),(74,320,18,34))
QR=["1110111","1010101","1110011","0001100","1110101","1011010","1110111"]; s_=14.5
q.done('carta',[('carta','k',''.join(poly2([(134+i*s_,236+j*s_),(134+(i+1)*s_,236+j*s_),(134+(i+1)*s_,236+(j+1)*s_),(134+i*s_,236+(j+1)*s_)]) for j,r in enumerate(QR) for i,c in enumerate(r) if c=='1'))])

# ---------- niveles de poder (paquetes) ----------
# Mismo personaje de cuerpo completo en un lienzo común: cada nivel suma energía y símbolos de su paquete.
OX,OY,W,H=170,190,730,790; OFF[:]=[OX,OY]; HMAX=600
yy,xx=np.mgrid[0:int(H*k),0:int(W*k)].astype(np.float32)/k; xx-=OX; yy-=OY
floor=yy<HMAX; wrap=place(cs['r5w'][1]); headm=np.hypot(xx-HX,yy-HY)<HR
def ribbon(p0,p1,p2,w0,w1,notch=.12):
    """Cola de bufanda: curva que se ensancha y termina en punta sesgada, como en la hoja."""
    t=np.linspace(0,1,40)[:,None]; q=(1-t)**2*np.array(p0)+2*t*(1-t)*np.array(p1)+t*t*np.array(p2)
    d=np.gradient(q,axis=0); n=np.c_[-d[:,1],d[:,0]]/np.linalg.norm(d,axis=1)[:,None]; w=(w0+(w1-w0)*t)/2
    a,b=q+n*w,q-n*w; e=d[-1]/np.linalg.norm(d[-1])
    return poly([*map(tuple,a),tuple(b[-1]+e*w1*.55),*map(tuple,b[::-1])],2)
def cuerpo(pi,pd,cad=(112,252)):
    """Torso + dos piernas acampanadas. pi/pd: puntos (x,y) externos e internos del pie."""
    m=184; torso=poly([(118,232),(170,226),(240,232),(252,268),(cad[1],404),(cad[0],404),(104,276)],6)
    return smooth(torso|poly([(cad[0],380),(m-1,380),(m-2,404),pi[1],pi[0]],3)|poly([(m-1,380),(cad[1],380),pd[1],pd[0],(m+2,404)],3),2*k)
def llama(fig,R,alto,per,seed):
    """Aura: el contorno del personaje se agranda R unidades y se estira hacia arriba en lenguas de ancho `per`."""
    f_=2; F=fig[::f_,::f_]; D=(ndimage.distance_transform_edt(~F)*f_/k).astype(np.float32); X=xx[::f_,::f_]; Y=yy[::f_,::f_]
    rng=np.random.default_rng(seed); amp=rng.uniform(.62,1,60); m=np.zeros(F.shape,bool)
    for t in np.linspace(0,1,34):
        xs=X+R*.42*np.sin(t*3.6+X/per)*t                       # las lenguas ondulan al subir
        u=(xs-184)/per+30.5; i=np.clip(np.floor(u).astype(int),0,59); peine=(1-np.abs(2*(u-np.floor(u))-1))
        lado=1-.45*np.clip(np.abs(xs-184)/330,0,1); h=alto*amp[i]*lado*(.10+.90*peine**1.25)
        my=((Y+h*t+OY)*k/f_).astype(np.float32); mx=((xs+OX)*k/f_).astype(np.float32)
        m|=cv2.remap(D,mx,my,cv2.INTER_LINEAR,borderValue=999)<R*(1-t)**.85
    m=cv2.resize(m.astype(np.uint8),(fig.shape[1],fig.shape[0]),interpolation=cv2.INTER_LINEAR)>0
    return smooth(m,4.5*k)
def energia(x,y,s,rot=0):
    """≠ de energía (relleno), centrado en x,y."""
    R=lambda px_,py_:(x+s*(px_*np.cos(rot)-py_*np.sin(rot)),y+s*(px_*np.sin(rot)+py_*np.cos(rot)))
    return poly2([R(-1,-.42),R(.12,-.42),R(.34,-.9),R(.62,-.9),R(.40,-.42),R(1,-.42),R(1,-.1),R(.25,-.1),R(.16,.1),R(1,.1),R(1,.42),R(.02,.42),R(-.2,.9),R(-.48,.9),R(-.26,.42),R(-1,.42),R(-1,.1),R(-.12,.1),R(-.03,-.1),R(-1,-.1)])
rr=lambda x,y,w,h,r=6: f"M{x+r:.1f} {y:.1f}h{w-2*r:.1f}a{r} {r} 0 0 1 {r} {r}v{h-2*r:.1f}a{r} {r} 0 0 1 -{r} {r}h-{w-2*r:.1f}a{r} {r} 0 0 1 -{r} -{r}v-{h-2*r:.1f}a{r} {r} 0 0 1 {r} -{r}z"
rayo=lambda x,y,s: poly2([(x+.30*s,y-s),(x-.42*s,y+.12*s),(x-.04*s,y+.12*s),(x-.26*s,y+s),(x+.46*s,y-.18*s),(x+.08*s,y-.18*s)])
elipse=lambda x,y,a,b: f"M{x-a} {y}a{a} {b} 0 1 0 {2*a} 0a{a} {b} 0 1 0 -{2*a} 0z"
nivel={}
def armar(n,cuerpo_,brazos,colas,delante=(),detras=(),aura=(),sube=0):
    q=Paint(); q.put('body','c',cuerpo_)
    for m,j in brazos: q.put('body','c',m,j)
    q.put('head','c',headm); q.put('wrap','r',wrap)
    fig_=headm|wrap
    for L_ in q.l: fig_=fig_|L_['m']
    fig_=close(fig_[::4,::4],14*k/4).astype(np.uint8); fig_=cv2.resize(fig_,(xx.shape[1],xx.shape[0]))>0
    global tail; tail=np.zeros(xx.shape,bool); q.done(n)
    L=[dict(part=a,col=c,d=trace(llama(fig_,*m),1/k,tol=1.6)) for a,c,m in aura]+[dict(part=a,col=c,d=d) for a,c,d in detras]
    fig=[]
    for a,m in colas: fig.append(dict(part=a,col='r',d=trace(smooth(m,.7*k),1/k,tol=.9)))
    fig+=[l for l in P[n].lay if l['part']!='tail' and l['d']]
    P[n].lay=[l for l in L if l['part'] in('sombra','anillo')]+[dict(part='<fig>',col='',d='')]+[l for l in L if l['part'] not in('sombra','anillo')]+fig+[dict(part='</fig>',col='',d='')]+[dict(part=a,col=c,d=d) for a,c,d in delante]
    nivel[n]=sube
def mano(x,y,dx,r=23): return limb((x,y,r),(x+.1,y,r))|limb((x-dx*8,y,15),(x-dx*24,y-22,9))
BI,BD=(142,262,20,80),(226,262,20,80)

# 1 · Emprendedor: enciende la primera chispa
armar('nivel1',cuerpo(((84,590),(172,590)),((196,590),(284,590))),
 [(limb((142,268,24),(108,336,24),(98,398,22)),BI),(limb((226,268,24),(292,330,25),(352,296,23))|mano(352,296,1),BD)],
 [('tail2',ribbon((112,238),(84,290),(62,372),26,40)),('tail',ribbon((108,236),(66,278),(28,336),24,38))],
 delante=[('o1','e',energia(362,226,24,-.05))],detras=[('sombra','sh',elipse(184,592,150,11))])
# 2 · Impulso: carga energía y conecta redes
armar('nivel2',cuerpo(((44,590),(140,590)),((228,590),(326,590))),
 [(limb((144,266,25),(66,318,27),(88,388,28)),(142,258,20,80)),(limb((226,266,25),(304,318,27),(282,388,28)),(228,258,20,80))],
 [('tail2',ribbon((112,240),(40,262),(-34,330),26,46)),('tail',ribbon((110,234),(30,222),(-62,238),26,48))],
 aura=[('llama1','a1',(40,120,74,3)),('llama2','a2',(22,80,62,8))],
 detras=[('sombra','sh',elipse(184,592,190,13))],
 delante=[('o1','n',"M362 96h64a12 12 0 0 1 12 12v36a12 12 0 0 1-12 12h-34l-18 18v-18h-12a12 12 0 0 1-12-12v-36a12 12 0 0 1 12-12z"),('o1','c',circ(376,126,4.5)+circ(394,126,4.5)+circ(412,126,4.5)),
  ('o2','p',"M-26 128c-26-18-32-34-20-44c10-8 20 0 20 7c0-7 10-15 20-7c12 10 6 26-20 44z"),('o3','e',energia(398,262,21,.12))])
# 3 · Catálogo: levita y hace orbitar los productos
def ficha(cl,x,y,r,ic,col):
    c,s_=np.cos(r),np.sin(r); R=lambda a,b:(x+a*c-b*s_,y+a*s_+b*c); q=lambda *p:poly2([R(*i) for i in p])
    f=[(cl,'n',q((-33,-42),(33,-42),(33,42),(-33,42))),(cl,'x',q((-25,-34),(25,-34),(25,10),(-25,10))),(cl,'c',q((-25,18),(12,18),(12,23),(-25,23))+q((-25,29),(-2,29),(-2,34),(-25,34)))]
    ico={'planta':[q((-3,6),(3,6),(3,-10),(-3,-10)),q((-2,-8),(-18,-16),(-16,-28),(-2,-18)),q((2,-8),(18,-16),(16,-28),(2,-18))],'taza':[q((-14,-22),(10,-22),(7,4),(-11,4)),q((11,-18),(19,-18),(17,-5),(9,-5))],'bolso':[q((-17,-14),(17,-14),(14,5),(-14,5)),q((-9,-17),(-9,-28),(9,-28),(9,-17),(5,-17),(5,-24),(-5,-24),(-5,-17))]}[ic]
    return f+[(cl,col,d) for d in ico]
def qr(cl,x,y,s=7):
    g=["11101","10100","11011","00101","10111"]; return [(cl,'c',rr(x-3*s,y-3*s,6*s,6*s,5)),(cl,'K',''.join(poly2([(x+(i-2.5)*s,y+(j-2.5)*s),(x+(i-1.5)*s,y+(j-2.5)*s),(x+(i-1.5)*s,y+(j-1.5)*s),(x+(i-2.5)*s,y+(j-1.5)*s)]) for j,r in enumerate(g) for i,c in enumerate(r) if c=='1'))]
armar('nivel3',cuerpo(((102,576),(172,590)),((190,568),(262,548)),(114,250)),
 [(limb((144,266,24),(58,298,25),(-14,246,23))|mano(-14,246,-1),(142,258,20,80)),(limb((226,266,24),(312,298,25),(384,246,23))|mano(384,246,1),(228,258,20,80))],
 [('tail2',ribbon((114,242),(44,318),(-46,356),28,52)),('tail',ribbon((110,236),(20,280),(-88,262),28,54))],
 aura=[('llama1','a1',(58,150,84,5)),('llama2','a2',(34,104,70,12))],
 detras=[('sombra','sh',elipse(184,640-46,120,9)),('anillo','ri',elipse(184,470,300,62))],
 delante=ficha('o1',-82,150,-.18,'planta','e')+ficha('o2',452,140,.16,'taza','p')+ficha('o3',430,372,-.1,'bolso','e')+qr('o1b',-88,398)+[('anillo2','ri',"M-116 470a300 62 0 0 0 600 0")],sube=46)
# 4 · Web Completa: poder máximo, comanda un sitio entero
def ventana(cl,x,y,w,h,r):
    c,s_=np.cos(r),np.sin(r); R=lambda a,b:(x+a*c-b*s_,y+a*s_+b*c); q=lambda a,b,cc,d:poly2([R(a,b),R(cc,b),R(cc,d),R(a,d)]); a,b=w/2,h/2
    return [(cl,'n',q(-a,-b,a,b)),(cl,'p',q(-a+7,-b+7,-a+13,-b+13)),(cl,'e',q(-a+18,-b+7,-a+24,-b+13)),(cl,'x',q(-a+7,-b+20,a-7,-b+20+h*.34)),(cl,'c',q(-a+7,b-18,-a+w*.38,b-8)+q(-a+w*.45,b-18,a-7,b-8))]
halo=''.join(poly2([(HX+np.cos(t)*r1-np.sin(t)*wd,HY+np.sin(t)*r1+np.cos(t)*wd),(HX+np.cos(t)*r2,HY+np.sin(t)*r2),(HX+np.cos(t)*r1+np.sin(t)*wd,HY+np.sin(t)*r1-np.cos(t)*wd)]) for t in np.linspace(-np.pi*1.08,.08*np.pi,13) for r1,r2,wd in [(116,190 if round((t+np.pi*1.08)/(np.pi*1.16)*12)%2==0 else 158,13)])
armar('nivel4',cuerpo(((96,572),(164,592)),((196,556),(276,520)),(114,250)),
 [(limb((144,266,25),(60,326,26),(-22,344,24))|mano(-22,344,-1),(142,258,20,80)),(limb((226,266,25),(322,222,26),(366,112,26))|limb((362,120,17),(340,92,10)),(228,258,20,80))],
 [('tail3',ribbon((240,236),(372,330),(462,300),30,74)),('tail4',ribbon((240,244),(330,400),(452,440),28,66)),('tail2',ribbon((116,244),(24,392),(-78,430),30,70)),('tail',ribbon((110,234),(0,250),(-98,208),30,76))],
 aura=[('llama1','a1',(82,166,92,7)),('llama2','a2',(54,145,80,21)),('llama3','a3',(29,96,66,4))],
 detras=[('sombra','sh',elipse(184,594,110,8)),('halo','e',halo)],
 delante=[('nucleo','e',energia(382,16,46,-.08))]+ventana('o1',-92,62,122,88,-.14)+ventana('o2',478,196,112,82,.13)+ventana('o3',-84,512,104,76,.1)+[('b1','e',rayo(68,-62,42)),('b2','e',rayo(486,58,32)),('b1','p',rayo(452,520,40)),('b2','p',rayo(-128,290,28))],sube=54)

# ---------- exportar ----------
LABEL={'saludo':'Saludando','frente':'De frente','perfil':'De perfil','espalda':'De espalda','sentado':'Sentada','laptop':'En la laptop','pensando':'Pensando','relajado':'Relajada','leyendo':'Leyendo','durmiendo':'Durmiendo',
 'celebrar':'Celebrando','senalar':'Señalando','idea':'¡Idea!','pulgar':'Pulgar arriba','encogido':'¿Y ahora?','cruzado':'Brazos cruzados','corazon':'Con cariño','cafe':'Con café','celular':'En el celular','gamer':'Jugando','lapiz':'Diseñando','lupa':'Investigando','llave':'Reparando','carta':'Con el QR','nivel1':'Nivel 1 · Chispa','nivel2':'Nivel 2 · Impulso','nivel3':'Nivel 3 · Órbita','nivel4':'Nivel 4 · Poder total'}
FILL={'c':'#E6D8D1','r':'url(#g)','k':'#0B0B0B','n':'#0B0B0B','f':'#3F0910','g':'#B8F23B','r2':'#FF5A55','m':'#9A9A9A'}
RIGHT_TAIL={'perfil','espalda','relajado'}
CSS=("g{transform-box:fill-box}"
 ".f{transform-origin:50% 100%;animation:b 3.6s ease-in-out infinite}@keyframes b{50%{transform:scaleY(1.012)}}"
 ".head{transform-origin:50% 115%;animation:h 5s ease-in-out infinite}@keyframes h{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.4deg)}}"
 ".tail,.tail2{transform-origin:100% 0;animation:t 3.2s ease-in-out infinite}.tail2{animation-delay:-.7s}@keyframes t{0%,100%{transform:rotate(-1.2deg)}50%{transform:rotate(3deg)}}")
EXTRA={
 'saludo':".arm{transform-box:view-box;transform-origin:238px 252px;animation:w 1.5s ease-in-out infinite}@keyframes w{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(5deg)}}",
 'corazon':".corazon{transform-origin:50% 60%;animation:c 1.3s ease-in-out infinite}@keyframes c{0%,40%,100%{transform:none}15%{transform:scale(1.07)}28%{transform:scale(1.02)}}",
 'celebrar':".f{animation:j .9s ease-in-out infinite}@keyframes j{50%{transform:scaleY(1.035)}}",
 'durmiendo':".f{animation-duration:4.6s}@keyframes b{50%{transform:scaleY(1.025)}}.head{animation:none}.p1,.p2{animation:z 3.2s ease-in-out infinite!important}.p2{animation-delay:.35s!important}@keyframes z{0%{opacity:0;transform:translateY(10px)}35%,75%{opacity:1;transform:none}100%{opacity:0;transform:translateY(-6px)}}",
 'gamer':".b1,.b2{transform-origin:50% 50%;animation:k 1.1s steps(1) infinite}.b2{animation-delay:-.4s}@keyframes k{0%,100%{transform:none}30%{transform:scale(.7)}48%{transform:none}}",
 'pensando':"@keyframes p{0%,15%{opacity:.15}35%,80%{opacity:1}100%{opacity:.15}}.p2{animation-delay:.3s}.p3{animation-delay:.6s}",
}
PROPS=".p1,.p2,.p3{animation:p 1.9s ease-in-out infinite}@keyframes p{0%,100%{opacity:.35;transform:scale(.86)}50%{opacity:1;transform:none}}.p1,.p2,.p3{transform-origin:50% 100%}"
def bounds(p,sw):
    X=[];Y=[]
    for L in p.lay:
        if L['part']=='head': x,y,r=p.headc; X+=[x-r,x+r]; Y+=[y-r,y+r]; continue
        n=[float(v) for v in re.findall(r'-?\d+\.?\d*',re.sub(r'A[^A-Z]*','',L['d']))]; X+=n[::2]; Y+=n[1::2]
    m=sw/2+6; return min(X)-m,min(Y)-m-.03*(max(Y)-min(Y)),max(X)+m,max(Y)      # abajo sin margen: se apoya en el borde
TONO={'nivel1':('#A6A6A6','#D9D4CD','#8a8a8a'),'nivel2':('#C4252F','#FF5A55','#FFB3A6'),'nivel3':('#5E8A12','#B8F23B','#E6FF9E'),'nivel4':('#8E1220','#E0303C','#FF8A5C')}
def exportar_nivel(n,p):
    a,b,c3=TONO[n]; F={**FILL,'a1':'url(#a1)','a2':'url(#a2)','a3':'url(#a3)','e':'#B8F23B' if n!='nivel1' else '#E9E4DD','p':'#FF5A55','x':'#2b2b2b','K':'#0B0B0B','sh':'#000','ri':'none'}
    g=''; cur=None
    for L in p.lay:
        t=L['part']
        if t in('<fig>','</fig>'):
            g+='</g>' if cur else ''; cur=None; g+='<g class="lev">' if t=='<fig>' else '</g>'; continue
        if t!=cur: g+=('</g>' if cur else '')+f'<g class="{t}">'; cur=t
        c=L['col']; st=' stroke="#0B0B0B"'
        if c in('f','a1','a2','a3','sh','x','K') or t=='patch' or (c in 'cep' and t[0]=='o' and n!='nivel1' and not (n=='nivel2' and t in('o2','o3'))): st=''
        if c=='n': st=' stroke="#E6D8D1" stroke-width="5"'
        if c=='ri': st=f' stroke="{b}" stroke-width="4" opacity=".75"'
        if t=='halo': st=''
        g+=f'<path d="{L["d"]}" fill="{F[c]}"{st}/>'
    g+='</g>' if cur else ''; y=nivel[n]
    css=("g{transform-box:fill-box}.f{transform-origin:50% 100%;animation:b 3.4s ease-in-out infinite}@keyframes b{50%{transform:scaleY(1.012)}}"
     ".head{transform-origin:50% 115%;animation:h 5s ease-in-out infinite}@keyframes h{0%,100%{transform:rotate(-1deg)}50%{transform:rotate(1.2deg)}}"
     ".tail,.tail2{transform-origin:100% 30%;animation:t 2.6s ease-in-out infinite}.tail2{animation-delay:-.8s}.tail3,.tail4{transform-origin:0 30%;animation:t 2.6s ease-in-out -.4s infinite reverse}.tail4{animation-delay:-1.2s}@keyframes t{0%,100%{transform:rotate(-2.5deg)}50%{transform:rotate(3.5deg)}}"
     f".lev{{animation:v 3.8s ease-in-out infinite;transform:translateY(-{y}px)}}@keyframes v{{0%,100%{{transform:translateY(-{y}px)}}50%{{transform:translateY(-{y+(14 if y else 0)}px)}}}}"
     ".llama1,.llama2,.llama3{transform-origin:50% 100%;animation:l 1.9s ease-in-out infinite}.llama1{opacity:.42}.llama2{opacity:.5;animation-duration:1.5s;animation-delay:-.6s}.llama3{opacity:.5;animation-duration:1.2s}@keyframes l{0%,100%{transform:scale(1,1) skewX(0)}30%{transform:scale(1.025,.97) skewX(1.2deg)}65%{transform:scale(.98,1.045) skewX(-1.2deg)}}"
     ".sombra{opacity:.5}.o1,.o2,.o3,.o1b{animation:o 3.6s ease-in-out infinite}.o2{animation-delay:-1.2s}.o3{animation-delay:-2.4s}.o1b{animation-delay:-1.8s}@keyframes o{50%{transform:translateY(-14px) rotate(3deg)}}.o1,.o2,.o3,.o1b{transform-origin:50% 50%}"
     ".nucleo,.halo{transform-origin:50% 50%;animation:n 1.6s ease-in-out infinite}.halo{transform-origin:50% 100%;opacity:.95}@keyframes n{50%{transform:scale(1.07)}}.b1,.b2{animation:q 2.2s ease-in-out infinite}.b2{animation-delay:-1.1s}@keyframes q{0%,100%{opacity:.25}50%{opacity:1}}"
     "@media (prefers-reduced-motion:reduce){*{animation:none!important}}")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-165 -170 720 780" width="720" height="780"><title>K-01 — {LABEL[n]}</title><style>{css}</style>'
      '<defs><linearGradient id="g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#8A1723"/><stop offset="1" stop-color="#5A0D16"/></linearGradient>'
      +''.join(f'<linearGradient id="a{i+1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c}" stop-opacity=".95"/><stop offset=".55" stop-color="{c}" stop-opacity=".6"/><stop offset="1" stop-color="{c}" stop-opacity=".08"/></linearGradient>' for i,c in enumerate((a,b,c3)))+'</defs>'
      f'<g stroke-width="11" stroke-linejoin="round" style="paint-order:stroke">{g}</g></svg>')
out=REPO/'public/assets/mascota/k01'; out.mkdir(parents=True,exist_ok=True); size={}
for n,p in P.items():
    if n in nivel: (out/f'{n}.svg').write_text(exportar_nivel(n,p),encoding='utf-8'); size[n]=(720,780); print(n,'nivel'); continue
    sw=20 if n=='sentado' else 11
    x0,y0,x1,y1=bounds(p,sw); w,h=x1-x0,y1-y0; g=''; cur=None
    for L in p.lay:
        if L['part']!=cur: g+=('</g>' if cur else '')+f'<g class="{L["part"]}">'; cur=L['part']
        c=L['col']; plain=c in('f','g','r2') or L['part']=='patch'
        plain|=L['part']=='control' and c!='n'
        plain|=L['part']=='carta' and c=='k' or L['part']=='lupa' and c=='c'
        st='' if plain else ' stroke="#E6D8D1" stroke-width="5"' if c=='n' else ' stroke="#0B0B0B"'
        g+=f'<path d="{L["d"]}" fill="{FILL[c]}"{st}/>'
    css=CSS+PROPS+EXTRA.get(n,'')+('.tail{transform-origin:0 0}' if n in RIGHT_TAIL else '')+"@media (prefers-reduced-motion:reduce){*{animation:none!important}}"
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.0f} {y0:.0f} {w:.0f} {h:.0f}" width="{w:.0f}" height="{h:.0f}"><title>K-01 — {LABEL[n]}</title><style>{css}</style>'
      '<defs><linearGradient id="g" x1="0" y1="0" x2=".3" y2="1"><stop offset="0" stop-color="#7E1420"/><stop offset="1" stop-color="#5A0D16"/></linearGradient></defs>'
      f'<g class="f" stroke-width="{sw}" stroke-linejoin="round" style="paint-order:stroke">{g}</g></g></svg>')
    (out/f'{n}.svg').write_text(svg,encoding='utf-8'); size[n]=(round(w),round(h)); print(n,size[n],len(svg)//1024,'KB')
ts='/* Generado por brand/mascota/generador/construir_k01.py — no editar a mano. */\n\n/** Poses de la mascota K-01: nombre, texto y tamaño del SVG (public/assets/mascota/k01/<pose>.svg). */\nexport const K01_POSES = {\n'
ts+=''.join(f'  {n}: {{ label: "{LABEL[n]}", w: {size[n][0]}, h: {size[n][1]} }},\n' for n in LABEL)+'} as const;\n\nexport type MascotPose = keyof typeof K01_POSES;\n'
(REPO/'src/components/mascot/k01-data.ts').write_text(ts,encoding='utf-8')
