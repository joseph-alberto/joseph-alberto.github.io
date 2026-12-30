import sketch as k
from sketch import *
LAMP,CYAN,TEAL,HAIR,MILK,CLAY="var(--lamp)","var(--c)","var(--tee)","var(--hair)","var(--milk)","var(--cut)"
def poly(p,q,c):p.out.append(f'<path fill="{c}" d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in q)+'z"/>')
def shape(p,q,c=BG,lw=2.4,col=INK,wob=.6):
    q=q+[q[0]]
    if c:p.fill(q,c)
    p.line(q,lw,col,wob)
def ell(x,y,a,b=None,n=14):b=b or a;return[(x+a*math.cos(i*2*math.pi/n),y+b*math.sin(i*2*math.pi/n)) for i in range(n)]
def seg(p,*q,w=2,c=INK,o=1,wob=.6):p.line(list(q),w,c,wob,o)
def group(x,y,s,sc=1,rot=0,cls=""):
    t=f'translate({x} {y})'+(f' rotate({rot})' if rot else '')+(f' scale({sc})' if sc!=1 else '')
    return f'<g transform="{t}">'+(f'<g class="{cls}">{s}</g>' if cls else s)+'</g>'
def stars(seed,n):
    def f(p):
        R=random.Random(seed)
        for i in range(n):
            x,y=R.uniform(10,1590),R.uniform(48,470)
            if i%5==0:seg(p,(x-6,y),(x+6,y),w=1.6,o=.85,wob=.1);seg(p,(x,y-6),(x,y+6),w=1.6,o=.85,wob=.1)
            else:seg(p,(x-1.8,y),(x+1.8,y+.4),w=2,o=.65,wob=.1)
    return f
def ringed(p):
    shape(p,ell(1130,180,72,72,18),CLAY,2.6);p.line([(1070,164),(1130,176),(1194,160)],2);p.line([(1062,196),(1130,206),(1196,190)],2)
    p.line([(1062,200),(1034,218),(1026,232),(1052,234),(1130,214),(1214,178),(1246,154),(1234,146),(1200,152)],3.4,LAMP,.5)
def small(p):
    shape(p,ell(326,136,40,40,14),TEAL,2.3);shape(p,ell(314,126,9,7,8),None,1.5);shape(p,ell(338,150,7,6,8),None,1.5);shape(p,ell(342,120,4,4,7),None,1.3)
def comet(p):seg(p,(0,0),(78,-29),w=2.6,c=LAMP,wob=.2)
def moon(p):
    q=[(-10,552),(300,520),(700,503),(1100,508),(1610,548)];poly(p,smooth(q)+[(1610,580),(-10,580)],BG);p.line(q,2.6,INK,1.1)
    for x,y,a in((150,556,42),(960,534,48),(1392,556,34),(742,548,28),(1130,560,22)):p.line(ell(x,y,a,a*.24)+[(x+a,y)],1.8,INK,.6,.7)
def shadow(p):
    for y,a,b in((520,452,560),(526,470,540)):seg(p,(a,y),((a+b)/2,y+1),(b,y-1),w=1.5,o=.45)
def rocket(p):
    shape(p,[(1330,508),(1322,400),(1340,310),(1372,254),(1404,310),(1422,400),(1414,508)],BG,2.8);shape(p,[(1343,310),(1372,254),(1401,310),(1372,316)],RED,2.4,wob=.3);shape(p,ell(1372,366,21),TEAL,2.4);p.line([(1362,360),(1370,354)],1.6,INK,.2)
    shape(p,[(1324,440),(1286,496),(1288,532),(1330,506)],RED,2.4,wob=.3);shape(p,[(1420,440),(1458,496),(1456,532),(1414,506)],RED,2.4,wob=.3);seg(p,(1328,474),(1417,474),w=1.8);shape(p,[(1352,508),(1392,508),(1400,526),(1344,526)],HAIR,2.2,wob=.2)
def pole(p):seg(p,(1240,520),(1240,440),w=2.6)
def flag(p):
    poly(p,[(1242,442),(1290,446),(1290,472),(1242,470)],CYAN)
    for a,b in(((1241,441),(1291,446)),((1291,446),(1290,473)),((1290,473),(1241,470))):seg(p,a,b)
def tether(p):p.line([(420,384),(470,440),(570,470),(690,430),(820,384),(950,420),(1090,372),(1220,404),(1326,420)],2,INK,.8,.8)
def pack(p):shape(p,[(116,366),(148,358),(152,440),(118,436)],TEAL,2.4);seg(p,(121,392),(150,388),w=1.5);seg(p,(121,414),(151,411),w=1.5)
def suit(p):
    seg(p,(150,440),(196,440),w=3,c=RED);seg(p,(216,488),(235,487),w=3,c=RED);seg(p,(199,409),(196,421),w=3,c=RED)
    shape(p,[(164,384),(176,381),(179,392),(167,395)],LAMP,1.5,wob=.2)
def helmet(p):
    q=ell(180,322,47,47,18);p.line(q+[q[0]],2.8,INK,.5);p.line([(211,296),(219,312),(218,330)],1.8,INK,.3,.7);shape(p,[(146,350),(180,362),(214,350),(216,360),(180,372),(146,360)],BG,2.2)
def mug(p):
    shape(p,[(0,0),(30,-3),(28,30),(3,31)],MILK,2.2,wob=.2);p.line([(30,4),(42,8),(40,20),(29,22)],2.2)
    for x,y,r in((8,-20,5),(22,-32,3.6),(12,-44,2.6)):shape(p,ell(x,y,r,r,8),TEA,1.4,wob=.1)
svg='<svg class="art wide" viewBox="0 36 1600 536" role="img" aria-label="Pen sketch of Joseph in a space helmet, floating above the moon with a laptop, a mug drifting nearby and a rocket waiting behind">'
svg+=layer(stars(8,62))+"".join(f'<g class="twinkle t{i}">'+layer(stars(20+i,14))+'</g>' for i in range(3))+group(1020,70,layer(comet),cls="comet")+layer(small)+layer(ringed)+layer(moon)+layer(shadow)+layer(tether)+layer(rocket)+layer(pole)+'<g class="flag">'+layer(flag)+'</g>'
svg+=group(730,230,layer(mug),1.15,16,"float slow")
svg+=group(300,-40,'<g transform="rotate(-9 190 420)">'+layer(pack)+layer(k.legs,"legs")+layer(k.body)+layer(suit)+layer(k.head)+layer(helmet)+'</g>',cls="float")+'</svg>'
open(S+"/space.svg","w").write(svg);print(len(svg)//1024,"KB")
