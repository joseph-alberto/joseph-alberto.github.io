import sketch as k
from sketch import *
W=1600
k.F,k.CX,k.HY=800,1000,318
P=k.P
def wide(pen):
    def clip(q,*a):
        q=smooth(q,7) if len(q)>2 else [(q[0][0]+(q[1][0]-q[0][0])*i/120,q[0][1]+(q[1][1]-q[0][1])*i/120) for i in range(121)]
        v=[z for z in q if -12<z[0]<W+12]
        if len(v)>3:pen.line(v[::5]+[v[-1]],*a)
    # far bank
    clip([(-10,320),(150,317),(380,322),(620,318),(900,321),(1200,318),(1420,321),(1610,317)],1.5,INK,1,.5)
    R=random.Random(12);x=-6
    while x<W:
        w=R.uniform(12,30);h=R.uniform(6,20)
        if R.random()<.7:pen.line([(x,319),(x+1,319-h),(x+w/2,319-h-R.uniform(2,7)),(x+w,319-h),(x+w,319)],1.1,INK,.5,.36)
        else:pen.line([(x,318),(x+w*.2,306-h*.6),(x+w*.6,304-h*.7),(x+w,318)],1.1,INK,1.2,.36)
        x+=w+R.uniform(0,14)
    # approach piers, then deck, arches and towers
    us=[-94-i*9 for i in range(3)]+[168+i*16*(1.17**i) for i in range(11)]
    for u in us:
        for s in(16,2):
            a,b=P(u,0,s),P(u,12,s)
            if -5<a[0]<W+5:pen.line([a,b],2 if s==2 else 1.3,RED,.5,.8 if s==2 else .5)
    U=[-112,-90,-60,-30,0,30,60,90,120,160,210,280,360,460,600]
    for s,o in((18,.55),(0,1)):
        clip([P(u,13,s) for u in U],3,RED,.9,o)
        if not s:clip([P(u,10.4,s) for u in U],1.7,RED,.9,o)
        for a,b in((-88,-3),(77,162)):
            arc=lambda u:13+13*max(0,math.sin(math.pi*(u-a)/(b-a)))**.9
            clip([P(a+(b-a)*i/10,arc(a+(b-a)*i/10),s) for i in range(11)],2.8,RED,.9,o)
            for i in range(1,11):
                u=a+(b-a)*i/11;pen.line([P(u,13,s),P(u,arc(u),s)],1.3,RED,.4,o)
    for u in(74,0):
        for s in(18,0):
            for e in(-2.6,2.6):pen.line([P(u+e,1,s),P(u+e,64,s)],3 if s==0 else 2,RED,1)
            for i in range(24):
                h=3+i*2.5;pen.line([P(u-2.2,h,s),P(u+2.2,h+2.6,s)],1.1,RED,.3,.75)
            pen.line([P(u-6,1,s),P(u+6,1,s)],3.2,INK,.8,.6);pen.line([P(u-6,-1.5,s),P(u+6,-1.5,s)],1.7,INK,.8,.5)
        for h in(63,59,47,44):pen.line([P(u-2.6,h,-1.5),P(u-2.6,h,19.5)],2.3,RED,.7)
        pen.line([P(u+2.6,64,-1),P(u+2.6,64,19)],1.8,RED,.6)
    # river
    for i in range(92):
        t=R.random();y=336+t**1.25*222;x=R.uniform(-10,W-30);w=R.uniform(16,38)*(1+t*1.3)
        c,o=(RED,.6) if y<400 and(690<x<790 or 960<x<1060) else (INK,.4)
        pen.line([(x,y),(x+w*.3,y-2.4),(x+w*.65,y+1.7),(x+w,y-.5)],1.4,c,.8,o)
    for q in([(1230,92),(1290,76),(1350,88),(1420,74)],[(1290,106),(1350,98),(1400,104)],[(420,110),(480,98),(540,108)]):pen.line(q,1.3,INK,1.6,.35)
    for x,y in((600,128),(632,112),(660,134),(1160,150),(1186,140)):pen.line([(x-10,y-4),(x-4,y-7),(x,y),(x+5,y-8),(x+11,y-4)],1.5,INK,.2,.7)
def pier(p):
    p.fill([(-330,452),(232,450),(234,466),(222,470),(222,575),(-330,575)])
    p.line([(-330,453),(-200,450),(-60,453),(90,450),(236,451)],2.8,INK,.9);p.line([(-330,467),(-150,468),(40,466),(234,466)],2,INK,.9);p.line([(236,450),(234,467)],2.2)
    for x in range(-318,220,44):p.line([(x,453),(x-2,465)],1.2,INK,.5,.7)
    for x in(-268,-114,42,196):
        p.line([(x,467),(x+1,562)],2.4);p.line([(x+13,467),(x+12,558)],2.2)
        for y in range(474,550,8):p.line([(x+7,y),(x+12,y+5)],1,INK,.4,.6)
        p.line([(x-8,561),(x+8,557),(x+28,562)],1.3,INK,.8,.6)
    p.line([(56,526),(195,484)],1.8,INK,1,.7);p.line([(-100,484),(40,526)],1.8,INK,1,.7);p.line([(-254,526),(-116,484)],1.8,INK,1,.7)
svg='<svg class="art wide" viewBox="0 36 1600 536" role="img" aria-label="Pen sketch of Joseph sitting on a jetty by the Musi River with a laptop and a glass of coffee, looking at the Ampera Bridge">'
svg+=layer(wide)+'<g class="boat2"><g transform="scale(.62)">'+layer(k.boat)+'</g></g><g class="boat"><g transform="scale(1.25)">'+layer(k.boat)+'</g></g><g transform="translate(300 4)">'+layer(pier)+layer(k.tea)+layer(k.steam,"steam")+layer(k.legs,"legs")+layer(k.body)+layer(k.head,"head")+'</g></svg>'
open(HERE+"/saved/river.svg","w").write(svg);print(len(svg)//1024,"KB")
