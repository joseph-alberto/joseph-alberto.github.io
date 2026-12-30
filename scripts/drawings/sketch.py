"""Pen-drawing helpers. Run space.py, river.py, apartment.py, notebook.py, cat.py or frame_and_tree.py to redraw a picture."""
import math,random,os
HERE=os.path.dirname(os.path.abspath(__file__))
S=os.path.join(HERE,"../../public/drawings")
INK,RED,TEA,BG="var(--pen)","var(--red)","var(--kopi)","var(--bg)"
def smooth(p,step=5):
    if len(p)==2:
        n=max(2,int(math.dist(*p)/9));return [(p[0][0]+(p[1][0]-p[0][0])*i/n,p[0][1]+(p[1][1]-p[0][1])*i/n) for i in range(n+1)]
    q=[p[0]]+list(p)+[p[-1]];o=[]
    for i in range(1,len(q)-2):
        a,b,c,d=q[i-1:i+3];n=max(2,int(math.dist(b,c)/step))
        for k in range(n):
            t=k/n;o.append(tuple(.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t**3) for j in(0,1)))
    return o+[p[-1]]
class Pen:
    def __init__(s,frame):s.f=frame;s.n=0;s.out=[]
    def line(s,p,w=2,c=INK,wob=1.1,o=1):
        s.n+=1;R=random.Random(s.n*7);B=random.Random(s.n*31+s.f*977)
        pts=smooth(p);L=len(pts);ph=[R.uniform(0,6.3) for _ in range(4)];bx,by=B.uniform(-.45,.45),B.uniform(-.45,.45);bp=B.uniform(0,6.3)
        l=[];r=[];d=0
        for i,(x,y) in enumerate(pts):
            a=pts[max(0,i-1)];b=pts[min(L-1,i+1)];h=math.hypot(b[0]-a[0],b[1]-a[1]) or 1;nx,ny=-(b[1]-a[1])/h,(b[0]-a[0])/h
            if i:d+=math.dist(pts[i],pts[i-1])
            off=wob*(.6*math.sin(d/23+ph[0])+.4*math.sin(d/9+ph[1]))+.35*math.sin(d/15+bp)
            t=i/(L-1);press=(.45+.55*math.sin(math.pi*min(1,max(0,t*.86+.1)))**.5)*(1+.22*math.sin(d/17+ph[2]))
            k=w*press/2;x+=nx*off+bx;y+=ny*off+by
            l.append((x+nx*k,y+ny*k));r.append((x-nx*k,y-ny*k))
        s.out.append(f'<path fill="{c}"'+(f' opacity="{o}"' if o<1 else '')+' d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in l+r[::-1])+'z"/>')
    def fill(s,p,c=BG):s.out.append(f'<path fill="{c}" d="M'+'L'.join(f'{x:.1f} {y:.1f}' for x,y in smooth(p))+'z"/>')
# real perspective for the bridge
F,CX,HY=600,448,318
def P(u,h,side=0):
    dx,dz=.80,.60;x=-52+u*dx-side*dz;z=176+u*dz+side*dx
    return (CX+F*x/z,HY-F*(h-5)/z)
def bridge(pen):
    class Clip:
        def line(s,pts,*a):
            q=smooth(pts) if len(pts)>2 else [(pts[0][0]+(pts[1][0]-pts[0][0])*i/40,pts[0][1]+(pts[1][1]-pts[0][1])*i/40) for i in range(41)]
            k=[v for v in q if 8<v[0]<634]
            if len(k)==len(q):pen.line(pts,*a)
            elif len(k)>3:pen.line(k[::6]+[k[-1]],*a)
    p=Clip()
    U=[0,74]
    for side in(18,0):
        o=.55 if side else 1
        p.line([P(-95,13,side),P(230,13,side)],2.6,RED,.8,o)
        if not side:p.line([P(-95,10.4,side),P(230,10.4,side)],1.5,RED,.8,o)
        for a,b in((-88,-3),(77,162)):
            arc=lambda u:13+13*math.sin(math.pi*(u-a)/(b-a))**.9
            p.line([P(a+(b-a)*i/10,arc(a+(b-a)*i/10),side) for i in range(11)],2.4,RED,.7,o)
            for i in range(1,9):
                u=a+(b-a)*i/9;p.line([P(u,13,side),P(u,arc(u),side)],1.1,RED,.4,o)
    for u in reversed(U):
        for side in(18,0):
            for e in(-2.6,2.6):p.line([P(u+e,1,side),P(u+e,64,side)],2.6 if side==0 else 1.7,RED,.9)
            for k in range(22):
                h=3+k*2.75;p.line([P(u-2.2,h,side),P(u+2.2,h+2.6,side)],1,RED,.3,.75)
            p.line([P(u-6,1,side),P(u+6,1,side)],3,INK,.8,.6);p.line([P(u-6,-1.5,side),P(u+6,-1.5,side)],1.6,INK,.8,.5)
        for h in(63,59,47,44):p.line([P(u-2.6,h,-1.5),P(u-2.6,h,19.5)],2,RED,.6)
        p.line([P(u+2.6,64,-1),P(u+2.6,64,19)],1.6,RED,.6)
def back(p):
    p.line([(20,322),(90,318),(150,321),(240,317),(330,321),(430,318),(520,321),(622,317)],1.4,INK,.8,.5)
    R=random.Random(4);x=24
    while x<612:
        w=R.uniform(10,24);h=R.uniform(5,15)
        if R.random()<.72:p.line([(x,319),(x+1,319-h),(x+w/2,319-h-R.uniform(2,6)),(x+w,319-h),(x+w,319)],1,INK,.5,.38)
        else:p.line([(x,318),(x+w*.2,308-h*.6),(x+w*.6,306-h*.7),(x+w,318)],1,INK,1.2,.38)
        x+=w+R.uniform(0,9)
    bridge(p)
    for i in range(34):
        y=334+(i/34)**1.35*190;x=R.uniform(30,560);w=R.uniform(14,34)*(1+i/22)
        c,o=(RED,.6) if (i<15 and (250<x<330 or 420<x<510)) else (INK,.42)
        p.line([(x,y),(x+w*.3,y-2),(x+w*.65,y+1.5),(x+w,y-.5)],1.3,c,.7,o)
    # loose sky strokes, birds
    for q in([(420,74),(460,62),(505,70),(548,60)],[(452,86),(500,80),(530,84)]):p.line(q,1.2,INK,1.5,.35)
    for x,y in((112,150),(140,136),(160,156)):p.line([(x-9,y-4),(x-4,y-6),(x,y),(x+5,y-7),(x+10,y-4)],1.4,INK,.2,.7)
def boat(p):
    p.fill([(0,18),(16,23),(60,23),(84,14),(76,32),(12,32)])
    p.line([(-2,16),(16,23),(58,23),(86,12)],2);p.line([(-2,16),(8,32),(70,33),(86,12)],2)
    p.line([(20,22),(22,6),(42,1),(58,7),(58,22)],1.8);p.line([(17,8),(40,1),(63,8)],2);p.line([(30,21),(31,6)],1.1);p.line([(46,21),(46,5)],1.1)
    p.line([(-12,38),(20,37),(58,39),(98,36)],1.2,INK,1,.5)
def jetty(p):
    p.fill([(0,452),(232,450),(234,466),(222,470),(222,560),(0,560)])
    p.line([(-4,452),(110,450),(236,451)],2.8);p.line([(-4,467),(120,466),(234,466)],2);p.line([(236,450),(234,467)],2.2)
    for x in(34,78,121,166,207):p.line([(x,453),(x-2,465)],1.2,INK,.5,.7)
    for x in(42,196):
        p.line([(x,467),(x+1,556)],2.4);p.line([(x+13,467),(x+12,552)],2.2)
        for y in range(474,546,8):p.line([(x+7,y),(x+12,y+5)],1,INK,.4,.6)
    p.line([(56,520),(195,482)],1.8,INK,1,.7)
    for x in(38,190):p.line([(x-8,554),(x+8,551),(x+28,555)],1.3,INK,.8,.6)
def legs(p):
    p.fill([(170,428),(226,428),(238,444),(236,512),(216,512),(214,458),(170,456)])
    p.line([(166,429),(196,425),(222,428),(235,438),(236,466),(233,504)],2.6)
    p.line([(182,451),(205,450),(213,458),(215,480),(214,505)],2.3)
    p.line([(225,440),(226,462),(224,490)],1.1,INK,.8,.6)
    p.line([(213,504),(222,507),(234,503)],1.8)
    p.line([(215,506),(215,517),(228,520),(250,521),(252,515),(240,511),(233,504)],2.4)
    p.line([(214,520),(232,524),(252,522)],1.6)
def body(p):
    p.fill([(150,452),(146,420),(147,384),(156,358),(172,349),(188,356),(196,384),(196,420),(200,452)])
    p.line([(170,350),(156,358),(148,380),(145,412),(148,452)],2.8)
    p.line([(183,354),(192,368),(195,392),(193,424)],2.2);p.line([(148,451),(166,453),(184,451)],2)
    for a,b in(((150,434),(160,424)),((149,424),(157,416)),((151,442),(166,430)),((150,412),(155,407))):p.line([a,b],1.1,INK,.5,.65)
    # laptop on the lap
    p.fill([(196,426),(238,424),(252,386),(256,387),(243,429),(198,431)])
    p.line([(194,428),(218,427),(241,426)],2.8);p.line([(241,426),(247,405),(255,384)],2.8)
    # arm
    p.fill([(162,370),(174,366),(182,392),(196,408),(222,416),(222,424),(192,421),(170,406)])
    p.line([(163,370),(164,390),(172,407),(190,418),(212,423)],2.4);p.line([(176,370),(181,391),(194,406),(214,414)],2.2)
    p.line([(212,414),(222,415),(228,420),(221,424),(211,423)],1.9);p.line([(207,413),(205,423)],1.3)
    p.line([(170,400),(177,396)],1.1,INK,.3,.6)
def head(p):
    p.fill([(166,350),(164,336),(158,322),(160,306),(172,296),(188,297),(198,308),(199,318),(204,326),(199,330),(198,340),(188,344),(184,354)])
    p.line([(167,337),(167,346),(164,353)],2.2);p.line([(185,344),(184,350),(187,357)],2)
    p.line([(197,309),(198,317),(204,325),(199,329),(200,334),(198,336),(197,342),(188,345),(180,341)],2.2)
    p.line([(192,318),(196,318)],1.9,INK,.1);p.line([(189,313),(196,311)],1.5,INK,.2);p.line([(194,336),(199,335)],1.3,INK,.1)
    p.line([(177,320),(173,317),(171,322),(174,328),(178,327)],1.7,INK,.2)
    p.line([(165,350),(174,356),(187,356)],1.9)
    p.fill([(200,309),(203,301),(196,295),(186,290),(172,292),(160,300),(154,316),(158,332),(167,341),(171,332),(170,319),(176,313),(181,316),(184,309),(192,311)],"var(--hair)")
    p.line([(198,310),(194,302),(184,297),(172,297),(161,304),(156,317),(159,331),(167,339)],2.3,INK,1.3)
    for h,w in (([(197,307),(203,301),(199,296)],1.6),([(182,297),(187,290),(194,290)],1.6),([(170,298),(170,291),(176,287)],1.5),([(176,302),(167,309),(164,319)],1.1),([(186,301),(178,302)],1),([(162,322),(163,331)],1.1)):p.line(h,w,INK,.4)
    p.line([(188,315),(198,314),(199,322),(196,326),(189,325),(187,320),(188,315)],1.4,INK,.2);p.line([(188,317),(181,317),(176,319)],1.2,INK,.2)
def tea(p):
    p.fill([(104,426),(124,426),(121,450),(107,450)]);p.fill([(106,433),(122,433),(120,448),(108,448)],TEA)
    p.line([(103,425),(107,450)],1.7);p.line([(125,425),(121,450)],1.7);p.line([(103,425),(114,423),(125,425),(114,428),(103,425)],1.4,INK,.2);p.line([(107,450),(121,450)],1.8)
def steam(p):p.line([(112,417),(108,409),(114,401),(110,392)],1.4,INK,.5,.7);p.line([(119,415),(116,407),(121,400)],1.2,INK,.5,.6)
def layer(fn,cls=""):
    import re
    A,B,C=(run(fn,i) for i in range(3));D=lambda x:re.search(r' d="([^"]*)"',x)[1]
    g="".join(a if D(a)==D(b) else a.replace("/>",f' data-b="{D(b)}" data-c="{D(c)}"/>') for a,b,c in zip(A,B,C))
    return f'<g class="{cls}">{g}</g>' if cls else g
def run(fn,i):
    p=Pen(i);fn(p);return p.out
