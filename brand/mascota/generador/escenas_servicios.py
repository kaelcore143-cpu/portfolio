"""Escenas animadas (SVG + CSS) de las tarjetas de /servicios/. La de videojuegos está en escena_videojuegos.py.

Uso:  pip install fonttools brotli
      python3 brand/mascota/generador/escenas_servicios.py
Escribe public/assets/servicios/<nombre>.svg (424 x 292). Los textos van como trazos de las
fuentes del sitio. Sin animación (prefers-reduced-motion) cada escena queda completa y quieta.
"""
from pathlib import Path
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
REPO=Path(__file__).resolve().parents[3]; F=REPO/'src/app/fonts'; OUT=REPO/'public/assets/servicios'
FT={'t':instantiateVariableFont(TTFont(F/'space-grotesk-latin-wght-normal.woff2'),{'wght':700}),'m':TTFont(F/'ibm-plex-mono-latin-500-normal.woff2')}
C,K,R,CO,V,G,B='#E6D8D1','#0B0B0B','#A51F28','#FF5A55','#B8F23B','#8C8C8C','#F2F0EA'      # crema, negro, carmesí, coral, verde, gris, hueso
W,H=400,240
def T(s,x,y,size,fill,f='t',anchor='s',sp=0):
    """Texto como trazo. anchor: s(inicio) m(centro) e(fin)."""
    ft=FT[f]; gs=ft.getGlyphSet(); cm=ft.getBestCmap(); k=size/ft['head'].unitsPerEm; adv=[gs[cm[ord(c)]].width*k+sp for c in s]
    x-={'s':0,'m':sum(adv)/2,'e':sum(adv)}[anchor]; d=''
    for c,a in zip(s,adv):
        p=SVGPathPen(gs,lambda v:f'{v:.1f}'.rstrip('0').rstrip('.')); gs[cm[ord(c)]].draw(TransformPen(p,(k,0,0,-k,x,y))); d+=p.getCommands(); x+=a
    return f'<path d="{d}" fill="{fill}"/>'
def Q(x,y,w,h,fill,r=0,extra=''): return f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}"'+(f' rx="{r}"' if r else '')+f' fill="{fill}" {extra}/>'
def O(x,y,r,fill,extra=''): return f'<circle cx="{x:g}" cy="{y:g}" r="{r:g}" fill="{fill}" {extra}/>'
def L(d,c,w=3,extra=''): return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {extra}/>'
def g(cls,*x,t=''): return f'<g'+(f' class="{cls}"' if cls else '')+(f' transform="{t}"' if t else '')+'>'+''.join(x)+'</g>'
CURSOR=f'<path d="M0 0V21L5.500 16.500 9 24.500 13.500 22.500 10 14.800H17Z" fill="{K}" stroke="{B}" stroke-width="2" stroke-linejoin="round"/>'
MARCO=f'<path d="M176 262h72l8 22h-88z" fill="{K}" stroke="{C}" stroke-width="4" stroke-linejoin="round"/>'+L('M136 288h152',C,5)+f'<rect x="3" y="3" width="418" height="258" rx="14" fill="{K}" stroke="{C}" stroke-width="5"/>'
def barra(url,bg='#1c1c1c'): return Q(0,0,W,20,bg)+O(12,10,3.2,CO)+O(23,10,3.2,'#555')+O(34,10,3.2,V)+Q(52,4,150,12,'#0d0d0d',6)+T(url,61,12.8,7.5,'#a5a5a5','m')
# iconos 24x24 en su origen
I={'taza':lambda c:f'<path d="M4 8h13v8a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" fill="{c}"/>'+L('M17 10h2a2.500 2.500 0 0 1 0 6h-2',c,2)+L('M8 2.500v2.500M12.500 2.500v2.500',c,2),
 'planta':lambda c:f'<path d="M7 15h10l-1.500 7h-7z" fill="{c}"/><path d="M12 14C12 8 8 5 3 5c0 6 4 9 9 9zM12 12c0-5 4-8 9-9 0 6-4 9-9 9z" fill="{c}"/>',
 'bolso':lambda c:f'<path d="M4 9h16l1.500 13h-19z" fill="{c}"/>'+L('M8 12V7a4 4 0 0 1 8 0v5',c,2.2),
 'torta':lambda c:f'<path d="M3 13h18v9H3z" fill="{c}"/><path d="M5 12c0-4 3-6 7-6s7 2 7 6z" fill="{c}"/><circle cx="12" cy="4" r="2.200" fill="{c}"/>',
 'chat':lambda c:f'<path d="M3 21l1.500-5A9 9 0 1 1 8 19.500z" fill="{c}"/>'}
def ic(n,x,y,s,c): return f'<g transform="translate({x:g} {y:g}) scale({s:g})">{I[n](c)}</g>'
MOV="*{animation-timing-function:cubic-bezier(.6,0,.3,1)}[class]{transform-box:fill-box}"
def guardar(nombre,titulo,css,cuerpo,marco=True,defs=''):
    pant=f'<g transform="translate(12 12)" clip-path="url(#v)">{cuerpo}</g>' if marco else cuerpo
    svg=(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 292" width="424" height="292"><title>{titulo}</title><style>{MOV}{css}@media (prefers-reduced-motion:reduce){{*{{animation:none!important}}}}</style>'
     f'<defs><clipPath id="v"><rect width="{W}" height="{H}" rx="7"/></clipPath><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121214"/><stop offset="1" stop-color="#2a0a10"/></linearGradient><linearGradient id="r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C42A3A"/><stop offset="1" stop-color="#6F1420"/></linearGradient>{defs}</defs>'
     +(MARCO if marco else '')+pant+'</svg>'); OUT.mkdir(parents=True,exist_ok=True); (OUT/f'{nombre}.svg').write_text(svg,encoding='utf-8'); print(nombre,len(svg)//1024,'KB')

# 01 · Landing: la página se arma, el visitante toca "Cotizar" y llega el mensaje
def entra(c,a,dy=16): return f".{c}{{animation:{c} 9s infinite}}@keyframes {c}{{0%,{a}%{{opacity:0;transform:translateY({dy}px)}}{a+6}%,94%{{opacity:1;transform:none}}99%,100%{{opacity:0;transform:none}}}}"
css=''.join(entra(f'e{i}',a) for i,a in enumerate((2,5,8,11,14,18)))
css+=("@keyframes cu{0%,26%{transform:translate(150px,70px)}42%,94%{transform:none}100%{transform:translate(150px,70px)}}.cu{animation:cu 9s infinite}"
 "@keyframes bt{0%,43%,50%,100%{transform:none}46%{transform:scale(.92)}}.bt{transform-origin:50% 50%;animation:bt 9s infinite}"
 "@keyframes on{0%,45%{opacity:0;transform:scale(.6)}47%{opacity:.8}60%,100%{opacity:0;transform:scale(1.7)}}.on{opacity:0;transform-origin:50% 50%;animation:on 9s infinite}"
 "@keyframes ms{0%,50%{opacity:0;transform:translate(-60px,50px) scale(.4)}58%,92%{opacity:1;transform:none}98%,100%{opacity:0;transform:translateY(-14px)}}.ms{transform-origin:50% 50%;animation:ms 9s infinite}")
tienda=g('',Q(236,44,140,108,'url(#r)',10),Q(262,92,88,46,B),Q(272,104,22,34,K),Q(304,104,36,20,V),''.join(f'<path d="M{258+i*16} 72h16v18a8 8 0 0 1-16 0z" fill="{B if i%2 else K}"/>' for i in range(6)))
body=Q(0,0,W,H,B)+g('e0',g('',tienda,t='translate(0 22)'))+g('e1',T('TU NEGOCIO',24,74,30,K,sp=-.8))+g('e2',T('EN UNA PÁGINA',24,98,21.5,R,sp=-.4))+g('e3',Q(24,112,168,6,'#c9c4bd',3),Q(24,124,132,6,'#c9c4bd',3))
body+=g('e4',g('on',Q(24,142,104,28,R,5)),g('bt',Q(24,142,104,28,R,5),T('COTIZAR',76,160.5,12,B,'m','m',.8)))
body+=g('e5',''.join(Q(24+i*120,188,110,70,'#ffffff',7)+O(44+i*120,208,10,[R,K,V][i])+Q(62+i*120,200,56,6,'#1d1d1d',3)+Q(62+i*120,212,40,5,'#c9c4bd',2.5) for i in range(3)))
body+=barra('Tu negocio')+g('ms',Q(258,27,132,46,K,12),ic('chat',268,37,1.05,V),T('Hola, quiero',300,47,10.5,B,'m'),T('cotizar',300,62,10.5,V,'m'))+f'<g transform="translate(104 158)">{g("cu",CURSOR)}</g>'
guardar('landing','Landing page que recibe una cotización',css,body)

# 02 · Web profesional: navegación por varias páginas
P4=('Inicio','Servicios','Proyectos','Contacto'); X4=[178,228,288,350]; A4=[(178,25),(228,38),(288,38),(350,34)]
pasos=lambda f:''.join(f"{a}%,{b}%{{{f(i)}}}" for i,(a,b) in enumerate(((0,20),(25,45),(50,70),(75,95))))+f"100%{{{f(0)}}}"
css=(".tira{animation:ti 14s infinite}@keyframes ti{"+pasos(lambda i:f"transform:translateX({-W*i}px)")+"}"
 ".sub{transform-origin:0 50%;animation:su 14s infinite}@keyframes su{"+pasos(lambda i:f"transform:translateX({A4[i][0]-A4[0][0]}px) scaleX({A4[i][1]/A4[0][1]:.3f})")+"}"
 ".cu{animation:cu 14s infinite}@keyframes cu{"+''.join(f"{a}%,{b}%{{transform:translate({x}px,0)}}" for x,a,b in ((0,0,14),(50,20,38),(112,45,63),(172,70,88)))+"100%{transform:none}}")
nav=Q(0,20,W,32,'#101010')+T('Altiplano',20,41,14,B)+''.join(T(n,x,40,8.6,B,'m') for n,x in zip(P4,X4))+f'<g class="sub">{Q(178,46,A4[0][1],2.6,V)}</g>'
casa=f'<path d="M0 120l60-46 44 30 60-52 76 60 40-20 40 28v70H0z" fill="#3a0d15"/><path d="M70 92h150v12H70z" fill="{K}"/>'+Q(80,104,70,50,B)+Q(150,104,62,50,'#5b5b5b')+Q(158,112,22,42,V)+Q(186,112,18,42,V)+Q(214,72,46,82,R)+Q(224,84,24,20,B)+Q(0,154,330,30,'#0e0e0e')
pg1=T('CASAS QUE',20,96,32,B,sp=-1)+T('RESPIRAN',20,126,32,CO,sp=-1)+Q(20,140,112,6,'#6b6b6b',3)+Q(20,152,84,6,'#6b6b6b',3)+Q(20,172,82,24,R,4)+T('Conócenos',61,187,9,B,'m','m')+f'<g transform="translate(212 78) scale(.569 .9)">{casa}</g>'
pg2=T('SERVICIOS',W+20,90,24,B,sp=-.6)+''.join(Q(W+20+i*124,106,112,104,['#242424',R,'#242424'][i],7)+f'<g transform="translate({W+34+i*124} 118)">'+[L('M0 24L14 4l14 20zM8 24v-8h12v8',V,3),L('M2 4h22v22H2zM2 13h22M12 13v13',B,3),L('M2 24h26M5 24V8h20v16M11 14h8',V,3)][i]+'</g>'+T(['Diseño','Obra','Licencias'][i],W+34+i*124,168,12,B)+Q(W+34+i*124,178,78,5,'#8a8a8a',2.5)+Q(W+34+i*124,188,54,5,'#8a8a8a',2.5) for i in range(3))
def foto(x,y,w,h,k): return f'<svg x="{x}" y="{y}" width="{w}" height="{h}" viewBox="0 0 120 60" preserveAspectRatio="xMidYMax slice">'+Q(0,0,120,60,[V,R,C,'#444'][k])+[f'<path d="M20 60V24L60 4l40 20v36z" fill="{K}"/>'+Q(48,34,24,26,V),Q(34,6,24,54,K)+Q(58,20,34,40,B)+Q(40,14,12,6,CO)+Q(40,26,12,6,CO)+Q(40,38,12,6,CO),f'<path d="M10 60L60 8l50 52z" fill="{R}"/><path d="M42 60l18-26 18 26z" fill="{K}"/>',Q(14,26,92,34,C)+''.join(f'<path d="M{22+i*27} 60V42a8 8 0 0 1 16 0v18z" fill="{K}"/>' for i in range(3))][k]+'</svg>'
pg3=T('PROYECTOS',2*W+20,90,24,B,sp=-.6)+foto(2*W+20,104,206,62,0)+foto(2*W+234,104,146,62,1)+foto(2*W+20,174,146,60,2)+foto(2*W+174,174,206,60,3)
pg4=T('HABLEMOS',3*W+20,106,30,B,sp=-1)+Q(3*W+20,122,120,6,'#6b6b6b',3)+Q(3*W+20,134,92,6,'#6b6b6b',3)+''.join(Q(3*W+196,y,184,h,'#101010',4,'stroke="#777" stroke-width="1.500"')+T(t,3*W+206,y+15,8.5,'#a5a5a5','m') for y,h,t in ((70,24,'Nombre'),(102,24,'Correo'),(134,46,'Mensaje')))+Q(3*W+196,190,84,26,V,4)+T('Enviar',3*W+238,206.5,10,K,'m','m')
guardar('web-profesional','Sitio web con varias páginas',css,Q(0,0,W,H,'#171717')+g('tira',pg1,pg2,pg3,pg4)+nav+barra('Altiplano')+f'<g transform="translate(188 44)">{g("cu",CURSOR)}</g>')

# 03 · UI/UX: el boceto se convierte en la interfaz final
AW,AH=212,150; AX,AY=68,46
css=("@keyframes wa{0%,8%{transform:translateX(-212px)}46%,64%{transform:none}100%{transform:translateX(-212px)}}@keyframes wb{0%,8%{transform:translateX(212px)}46%,64%{transform:none}100%{transform:translateX(212px)}}"
 ".wa,.wl{animation:wa 9s infinite}.wb{animation:wb 9s infinite}.wa,.wb,.wl{transform-box:view-box}"
 "@keyframes sw{0%,16%,100%{transform:none}8%{transform:scale(1.22)}}.s{transform-origin:50% 50%;animation:sw 5s infinite}"+''.join(f".s{i}{{animation-delay:{i*.5}s}}" for i in range(5)))
alam=Q(0,0,AW,AH,'#181818')+''.join(L(d,'#8f8a86',1.6) for d in ('M12 14h34M150 14h12M172 14h12M194 14h8','M12 44h84M12 58h64M12 76h70M12 84h52','M12 98h50v18H12z','M116 32h84v86h-84zM116 32l84 86M200 32l-84 86','M12 128h56v30H12zM78 128h56v30H78zM144 128h56v30h-56z'))
fin=Q(0,0,AW,AH,B)+O(17,14,5,R)+Q(26,11,24,6,K,3)+Q(148,12,14,4,'#777',2)+Q(168,12,14,4,'#777',2)+Q(188,12,14,4,'#777',2)+T('Café de',12,50,20,K,sp=-.6)+T('barrio',12,69,20,R,sp=-.6)+Q(12,78,74,4,'#b8b2ab',2)+Q(12,86,52,4,'#b8b2ab',2)+Q(12,98,50,18,R,9)+T('Ver menú',37,110,7,B,'m','m')+Q(116,32,84,86,'url(#r)',10)+ic('taza',134,48,2.1,B)+''.join(Q(12+i*66,128,56,30,[V,C,K][i],6) for i in range(3))
colores=(R,CO,V,C,'#6b6b6b')
puntos=''.join(O(x,y,1,'#3b3b3b') for x in range(14,400,16) for y in range(32,240,16))
herr=Q(10,40,34,140,'#101010',8)+f'<g transform="translate(20 51)">'+f'<path d="M0 0V15L4 11.500 9.500 11z" fill="{V}"/>'+L('M1 31h12v12H1z',B,2)+f'<circle cx="7" cy="65" r="6.500" fill="none" stroke="{B}" stroke-width="2"/>'+T('T',1.5,101,17,B)+L('M1 124L10 112l4 3-9 12-5 1z',B,2)+'</g>'
panel=Q(302,40,88,182,'#101010',8)+T('Color',312,58,9,'#a5a5a5','m')+''.join(f'<g class="s s{i}">{O(320+(i%3)*25,76+(i//3)*25,9,c)}</g>' for i,c in enumerate(colores))+T('Texto',312,132,9,'#a5a5a5','m')+T('Aa',311,164,31,B,sp=-1)+T('Aa',354,164,22,'#a5a5a5','m')+Q(312,180,68,5,'#4a4a4a',2.5)+Q(312,180,44,5,V,2.5)+O(356,182.5,5,B)+Q(312,200,68,5,'#4a4a4a',2.5)+Q(312,200,24,5,CO,2.5)+O(336,202.5,5,B)
esq=''.join(Q(x-3.5,y-3.5,7,7,B,0,f'stroke="{V}" stroke-width="2"') for x in (AX,AX+AW) for y in (AY,AY+AH))
lienzo=f'<g transform="translate({AX} {AY})"><g clip-path="url(#a)">{alam}<g class="wa"><g clip-path="url(#a)"><g class="wb">{fin}</g></g></g></g>'+f'<g class="wl">'+L(f'M{AW} -12V{AH+12}',V,2.5)+O(AW,AH/2,9,V)+L(f'M{AW-2.5} {AH/2-3.5}l-3 3.500 3 3.500M{AW+2.5} {AH/2-3.5}l3 3.500-3 3.500',K,1.8)+'</g></g>'
guardar('diseno-ui','Boceto que se convierte en interfaz',css,Q(0,0,W,H,'#1e1e1e')+puntos+f'<rect x="{AX}" y="{AY}" width="{AW}" height="{AH}" fill="none" stroke="{V}" stroke-width="2"/>'+lienzo+esq+T('Inicio',AX,AY-8,8.5,V,'m')+Q(AX,212,60,14,'#101010',4)+T('Boceto',AX+30,222,8,'#a5a5a5','m','m')+Q(AX+AW-60,212,60,14,V,4)+T('Final',AX+AW-30,222,8,K,'m','m')+herr+panel+barra('Pantalla de inicio'),defs=f'<clipPath id="a"><rect width="{AW}" height="{AH}"/></clipPath>')

# 04 · SEO: la búsqueda encuentra la web y el medidor de carga sube
css=("@keyframes es{0%,4%{transform:translateX(0)}22%,100%{transform:translateX(118px)}}.es{animation:es 9s steps(14) infinite;transform:translateX(118px)}"
 "@keyframes su{0%,30%{transform:translateY(92px)}48%,94%{transform:none}100%{transform:translateY(92px)}}.su{animation:su 9s infinite}"
 "@keyframes ba{0%,30%{transform:translateY(-46px)}48%,94%{transform:none}100%{transform:translateY(-46px)}}.b1,.b2{animation:ba 9s infinite}.b2{animation-delay:.12s}"
 "@keyframes ag{0%,26%{transform:rotate(-150deg)}50%{transform:rotate(6deg)}56%,94%{transform:none}100%{transform:rotate(-150deg)}}.ag{transform-box:view-box;transform-origin:322px 150px;animation:ag 9s infinite}"
 "@keyframes ok{0%,52%{transform:scale(0)}58%{transform:scale(1.2)}62%,94%{transform:none}100%{transform:scale(0)}}.ok{transform-origin:50% 50%;animation:ok 9s infinite}")
def fila(y,c,w,mio=False): return Q(18,y,218,38,B if not mio else '#ffffff',6,f'stroke="{R}" stroke-width="2.500"' if mio else '')+(O(36,y+19,9,R)+T('Tu web',52,y+17,12,K)+Q(52,y+23,150,5,'#b8b2ab',2.5) if mio else O(36,y+19,9,'#cfc9c2')+Q(52,y+10,w,6,'#a9a39d',3)+Q(52,y+22,w+40,5,'#d6d1ca',2.5))
import math
def arco(a,b,c):
    p=lambda t:(322+50*math.cos(math.radians(t)),150+50*math.sin(math.radians(t))); (x0,y0),(x1,y1)=p(a),p(b); return f'<path d="M{x0:.1f} {y0:.1f}A50 50 0 0 1 {x1:.1f} {y1:.1f}" fill="none" stroke="{c}" stroke-width="13"/>'
an=math.radians(-24); ax,ay=322+36*math.cos(an),150+36*math.sin(an); nx,ny=-math.sin(an)*5,math.cos(an)*5
medidor=Q(252,74,140,150,K,12)+T('Carga',322,88,9,'#a5a5a5','m','m')+arco(178,238,R)+arco(242,298,'#6b6b6b')+arco(302,362,V)+g('ag',f'<path d="M{322+nx:.1f} {150+ny:.1f}L{ax:.1f} {ay:.1f}L{322-nx:.1f} {150-ny:.1f}Z" fill="{B}"/>')+O(322,150,8,B)+T('Rápida',322,186,17,V,'t','m')
checks=g('ok',O(300,206,7,V),L('M296.500 206l2.500 2.700 4.500-5',K,2))+T('Móvil',312,209.5,9,B,'m')
buscar=Q(18,34,374,30,'#ffffff',15,f'stroke="{K}" stroke-width="2.500"')+f'<circle cx="36" cy="48" r="5.500" fill="none" stroke="{R}" stroke-width="2.500"/>'+L('M40.200 52.200l4.500 4.500',R,2.5)+T('panadería cerca de mí',54,53,11.5,K,'m')+f'<g class="es">{Q(54,38,180,22,"#ffffff")}{Q(54,41,2,16,R)}</g>'
guardar('seo','Búsqueda que encuentra la web',css.replace('118px','150px').replace('steps(14)','steps(21)'),Q(0,0,W,H,'#E9E4DE')+g('b2',fila(166+0,0,86))+g('b1',fila(120,0,110))+g('su',fila(74,0,0,True))+Q(18,212,218,40,B,6)+O(36,231,9,'#cfc9c2')+Q(52,222,70,6,'#a9a39d',3)+buscar+medidor+checks+barra('Buscador'))

# 05 · Catálogo: tableta con categorías y menú en el celular
prod=[('taza',R,B),('planta',V,K),('torta',C,R),('bolso','#4a4a4a',V),('planta',CO,K),('taza',V,K)]
css=("@keyframes lista{0%,8%{transform:none}30%,42%{transform:translateY(-58px)}64%,76%{transform:translateY(-116px)}98%,100%{transform:none}}.li{animation:lista 10s infinite}"
 "@keyframes pil{0%,22%{transform:none}28%,55%{transform:translateX(52px)}61%,92%{transform:translateX(104px)}100%{transform:none}}.pi{animation:pil 10s infinite}"
 "@keyframes po{0%,18%,100%{transform:none}8%{transform:translateY(-6px)}}.t{animation:po 5s infinite}"+''.join(f".t{i}{{animation-delay:{i*.35:g}s}}" for i in range(6))+
 "@keyframes nu{0%,40%{transform:none}44%{transform:scale(1.4)}50%,100%{transform:none}}.nu{transform-origin:50% 50%;animation:nu 5s infinite}")
tab=f'<rect x="6" y="30" width="318" height="226" rx="16" fill="{K}" stroke="{C}" stroke-width="5"/>'+Q(20,44,290,198,'#1b1b1b',5)+T('CATÁLOGO',34,68,16,B,sp=-.2)+g('nu',O(292,62,9,R),T('2',292,65.5,10,B,'t','m'))+Q(34,78,212,18,'#0f0f0f',9)+g('pi',Q(35,79,48,16,'#33440f',8,f'stroke="{V}" stroke-width="1.500"'))+''.join(T(n,58+i*52,90,8,'#cfcac4','m','m') for i,n in enumerate(('Todo','Café','Hogar','Regalos')))
tab+=''.join(g(f't t{i}',Q(34+(i%3)*68,104+(i//3)*68,60,60,'#282828',7),Q(38+(i%3)*68,108+(i//3)*68,52,34,bg,5),ic(n,53+(i%3)*68,112+(i//3)*68,1,fg),Q(39+(i%3)*68,147+(i//3)*68,28,4,'#cfcac4',2),Q(39+(i%3)*68,155+(i//3)*68,18,4,V,2)) for i,(n,bg,fg) in enumerate(prod))
def renglon(y,n,bg,fg,w): return Q(262,y,120,50,'#ffffff',8)+Q(267,y+5,40,40,bg,6)+ic(n,275,y+12,1,fg)+Q(314,y+11,w,5,K,2.5)+Q(314,y+21,w*.7,4,'#b8b2ab',2)+Q(314,y+33,26,6,R,3)+O(369,y+35,8,V)+L(f'M365.500 {y+35}h7M369 {y+31.5}v7',K,2)
tel=f'<rect x="246" y="8" width="152" height="276" rx="24" fill="{K}" stroke="{C}" stroke-width="5"/><g clip-path="url(#c)">'+Q(254,16,136,260,B)+f'<g class="li">'+''.join(renglon(68+i*58,*r) for i,r in enumerate((('taza',R,B,42),('torta',C,R,34),('planta',V,K,40),('bolso',K,V,30),('taza',CO,K,38),('torta',V,K,42))))+'</g>'+Q(254,16,136,46,R)+T('Menú',266,48,19,B,sp=-.4)+L('M364 40h14M364 46h14M364 52h9',B,2.4)+'</g>'+Q(302,270,40,4,K,2)
guardar('catalogo','Catálogo en tableta y menú en el celular',css,tab+tel,marco=False,defs='<clipPath id="c"><rect x="254" y="16" width="136" height="260" rx="17"/></clipPath>')

# 06 · Mantenimiento: engranajes, tareas que se completan y monitoreo
def eng(r,n,c,ri):
    d=''
    for i in range(n):
        for a,q in ((-.30,r*.80),(-.19,r),(.19,r),(.30,r*.80)):
            t=(i+a)*2*math.pi/n; d+=('M' if not d else 'L')+f'{q*math.cos(t):.1f} {q*math.sin(t):.1f}'
    return f'<path fill-rule="evenodd" d="{d}ZM{ri} 0A{ri} {ri} 0 1 0 {-ri} 0A{ri} {ri} 0 1 0 {ri} 0Z" fill="{c}"/>'
latido=lambda x:f'M{x} 0h34l6-9 7 9h10l5-26 9 40 7-14h12l6-7 7 7h17'
css=("@keyframes gi{to{transform:rotate(360deg)}}.gi{transform-box:view-box;animation:gi 16s linear infinite}.gr{transform-box:view-box;animation:gi 10.667s linear infinite reverse}"
 "@keyframes la{to{transform:translateX(-120px)}}.la{animation:la 2.4s linear infinite}@keyframes pu{50%{opacity:.35}}.pu{animation:pu 1.6s infinite}"
 +''.join(f"@keyframes k{i}{{0%,{8+i*18}%{{opacity:0;transform:scale(.3)}}{12+i*18}%{{opacity:1;transform:scale(1.18)}}{15+i*18}%,94%{{opacity:1;transform:none}}99%,100%{{opacity:0;transform:none}}}}.k{i}{{transform-origin:50% 50%;animation:k{i} 9s infinite}}@keyframes q{i}{{0%,{max(0,i*18-6)}%{{transform:scaleX(0)}}{10+i*18}%,94%{{transform:none}}99.900%{{transform:none;opacity:0}}100%{{transform:scaleX(0);opacity:0}}}}.q{i}{{transform-origin:0 50%;animation:q{i} 9s infinite}}" for i in range(4)))
tareas=T('Este mes',22,46,15,B)+''.join(Q(18,56+i*30,196,25,'#101010',6)+O(33,68.5+i*30,7,'none','stroke="#777" stroke-width="2"')+g(f'k{i}',O(33,68.5+i*30,8,V),L(f'M29 {68.7+i*30:.1f}l3 3.200 5.200-6',K,2.2))+T(n,48,68+i*30,9.5,B,'m')+Q(48,73+i*30,154,3,'#3a3a3a',1.5)+g(f'q{i}',Q(48,73+i*30,154,3,CO if i%2 else V,1.5)) for i,n in enumerate(('Copia de seguridad','Actualizaciones','Cambios de texto','Informe breve')))
motor=f'<g transform="translate(286 98)"><g class="gi">{eng(52,12,R,19)}</g>{O(0,0,9,B)}</g><g transform="translate(361.500 132)"><g class="gr"><g transform="rotate(8)">{eng(35,8,G,12)}</g></g>{O(0,0,5,B)}</g>'
mon=Q(18,184,364,42,K,8)+f'<g clip-path="url(#m)"><g transform="translate(30 210)"><g class="la">{L("".join(latido(i*120) for i in range(4)),V,2.6)}</g></g></g>'+f'<g class="pu">{O(316,205,5,V)}</g>'+T('En línea',327,208.5,9.5,B,'m')
guardar('mantenimiento','Mantenimiento mensual de una web',css,Q(0,0,W,H,'url(#n)')+motor+tareas+mon+barra('Panel de tu web'),defs='<clipPath id="m"><rect x="26" y="186" width="274" height="38"/></clipPath>')
