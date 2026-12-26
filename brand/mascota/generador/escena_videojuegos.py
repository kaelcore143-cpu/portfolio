"""Mini juego 2D animado (SVG + CSS) para la tarjeta "Videojuegos Web" de /servicios/.

Uso: python3 brand/mascota/generador/escena_videojuegos.py
Escribe public/assets/servicios/mini-juego.svg. Decorativo, sin JS ni texto real:
todo es pixel art en una cuadrícula de 5 unidades.
"""
from pathlib import Path
REPO=Path(__file__).resolve().parents[3]
P=5; W,H=400,240; GY=195                      # píxel, pantalla y altura del suelo
COL={'c':'#E6D8D1','s':'#C42A3A','d':'#7E1420','g':'#B8F23B','G':'#6F9A1C','r':'#FF5A55','k':'#0B0B0B','m':'#303030','w':'#F2F0EA'}
def px(rows,x=0,y=0,p=P):
    o=''
    for j,row in enumerate(rows):
        i=0
        while i<len(row):
            c=row[i]; n=i
            while n<len(row) and row[n]==c: n+=1
            if c in COL: o+=f'<rect x="{x+i*p:g}" y="{y+j*p:g}" width="{(n-i)*p:g}" height="{p:g}" fill="{COL[c]}"/>'
            i=n
    return o
CABEZA=["...cccc.","..cccccc","..cccccc","..cccccc","...cccc."]
BUFANDA=(["..ssssss","ssdsss..","ss......"],["..ssssss",".sdsss..","sss....."])
CUERPO=["..cccc..","..cccccc","..cccc.."]
PIERNAS=(["..cccc..",".cc..cc.",".c....c."],["...ccc..","...cc...","...cc..."])
def jugador():
    y=GY-14*P; f=px(CABEZA,0,y)
    for k in (0,1):
        f+=f'<g class="p{k}">{px(BUFANDA[k],-P,y+5*P)}{px(CUERPO,0,y+7*P-P+5)}{px(PIERNAS[k],0,y+11*P)}</g>'
    return f
PINCHO=["..r..","..r..",".rrr.",".rrr.","rrrrr","rdddr"]
MONEDA=[".....g.","ggggggg","...g...","ggggggg",".g....."]     # el ≠ de la marca
CORAZON=[".r.r.","rrrrr","rrrrr",".rrr.","..r.."]
NUM={'N':["1..1","11.1","1.11","1..1","1..1"],'I':["1","1","1","1","1"],'V':["1.1","1.1","1.1","1.1",".1."],'E':["111","1..","11.","1..","111"],'L':["1..","1..","1..","1..","111"],'0':["111","1.1","1.1","1.1","111"],'7':["111","..1","..1",".1.",".1."],' ':[".."]*5}
def letras(t,x,y,p,c):
    o=''
    for ch in t: g=NUM[ch]; o+=px([r.replace('1',c) for r in g],x,y,p); x+=(len(g[0])+1)*p
    return o
def cerros(alto,paso,col,n):
    pts=[]; x=0; hs=[2,3,5,6,6,4,3,1]
    d=f'M0 {GY}'
    for i in range(n*len(hs)): h=hs[i%len(hs)]*alto; d+=f'V{GY-h}H{(i+1)*paso}'
    return f'<path d="{d}V{GY}Z" fill="{col}"/>'
A=250; LOOP=320                                # el obstáculo pasa por x=90 justo a mitad del ciclo
suelo=''.join(f'<rect x="{x}" y="{GY}" width="38" height="8" fill="{COL["G"]}"/><rect x="{x}" y="{GY}" width="38" height="3" fill="{COL["g"]}"/><rect x="{x+8}" y="{GY+18}" width="12" height="5" fill="#2a2a2a"/><rect x="{x+26}" y="{GY+30}" width="8" height="5" fill="#2a2a2a"/>' for x in range(0,W+LOOP+40,40))
mundo=suelo
for k,x in enumerate((A,A+LOOP)):
    mundo+=px(PINCHO,x-12,GY-6*P)+f'<g class="{"m" if k==0 else "mm"}">{px(MONEDA,x-17,GY-150+28)}</g>'
CSS=("@keyframes mundo{to{transform:translateX(-320px)}}.mundo{animation:mundo 4s linear infinite}"
 "@keyframes c1{to{transform:translateX(-160px)}}.c1{animation:c1 16s linear infinite}.c2{animation:c1 9s linear infinite}"
 ".p1{opacity:0}.p0{animation:a .32s steps(1) infinite}.p1{animation:b .32s steps(1) infinite}@keyframes a{0%{opacity:1}50%,100%{opacity:0}}@keyframes b{0%{opacity:0}50%,100%{opacity:1}}"
 "@keyframes salto{0%,35%{transform:none;animation-timing-function:cubic-bezier(.33,.67,.67,1)}50%{transform:translateY(-82px);animation-timing-function:cubic-bezier(.33,0,.67,.33)}65%,100%{transform:none}}.salto{animation:salto 4s infinite}"
 "@keyframes toma{0%,48%{opacity:1;transform:none}56%,100%{opacity:0;transform:translateY(-26px)}}.m{animation:toma 4s infinite}"
 "@keyframes mas{0%,49%{transform:none}53%{transform:scale(1.35)}60%,100%{transform:none}}.hud{transform-box:fill-box;transform-origin:50% 50%;animation:mas 4s infinite}"
 "@media (prefers-reduced-motion:reduce){*{animation:none!important}}")
estrellas=''.join(f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="#E6D8D1" opacity="{o}"/>' for x,y,s,o in [(40,58,3,.5),(96,44,2,.4),(150,70,3,.35),(205,36,2,.5),(258,52,3,.4),(352,60,3,.5),(380,92,2,.4),(20,100,2,.4),(120,102,2,.3)])
sol=''.join(f'<rect x="{305-w/2:g}" y="{y}" width="{w}" height="{h}" fill="url(#s)"/>' for y,w,h in [(66,50,10),(76,80,10),(86,100,10),(96,110,12),(111,120,9),(123,120,7),(133,120,5),(141,110,4)])
svg=f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 424 292" width="424" height="292" shape-rendering="crispEdges"><title>Mini juego de Kael Core</title><style>{CSS}</style>
<defs><clipPath id="v"><rect width="{W}" height="{H}" rx="7"/></clipPath><linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0d0f"/><stop offset="1" stop-color="#2a0a10"/></linearGradient><linearGradient id="s" gradientUnits="userSpaceOnUse" x1="0" y1="66" x2="0" y2="145"><stop offset="0" stop-color="#FF5A55"/><stop offset="1" stop-color="#A51F28"/></linearGradient><pattern id="l" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#000" opacity=".22"/></pattern></defs>
<g shape-rendering="auto"><path d="M176 262h72l8 22h-88z" fill="#0B0B0B" stroke="#E6D8D1" stroke-width="4" stroke-linejoin="round"/><path d="M136 288h152" stroke="#E6D8D1" stroke-width="5" stroke-linecap="round"/><rect x="3" y="3" width="418" height="258" rx="14" fill="#0B0B0B" stroke="#E6D8D1" stroke-width="5"/></g>
<g transform="translate(12 12)" clip-path="url(#v)"><rect width="{W}" height="{H}" fill="url(#n)"/>{estrellas}{sol}
<g class="c1">{cerros(12,20,"#3a0d15",4)}</g><g class="c2">{cerros(7,20,"#1c0a0d",4)}</g>
<rect y="{GY}" width="{W}" height="60" fill="#171717"/><g class="mundo">{mundo}</g>
<g transform="translate(70 0)"><g class="salto">{jugador()}</g></g>
{''.join(px(CORAZON,14+i*24,14,4) for i in range(3))}{letras("NIVEL 07",150,14,3.5,"w")}<g class="hud">{px(MONEDA,352,12,4)}</g>
<rect width="{W}" height="{H}" fill="url(#l)"/></g></svg>'''
out=REPO/'public/assets/servicios'; out.mkdir(parents=True,exist_ok=True); (out/'mini-juego.svg').write_text(svg,encoding='utf-8'); print(len(svg)//1024,'KB')
