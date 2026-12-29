from sketch import *
MILK="var(--milk)"
def grove(p):
    R=random.Random(9)
    for x,w,b in((26,9,262),(62,6,250),(236,7,252),(284,11,266),(318,6,250)):
        p.line([(x,8),(x+R.uniform(-3,3),120),(x-1,b)],1.2,INK,1.6,.36);p.line([(x+w,8),(x+w+R.uniform(-2,2),130),(x+w+2,b)],1.1,INK,1.6,.32)
        p.line([(x+1,b*.55),(x+w,b*.55+w*.8)],1.2,INK,.3,.4);p.line([(x-9,b+1),(x+3,b-1),(x+w+12,b+2)],1,INK,.8,.35)
def trunk(p):
    L=[(112,-4),(110,70),(106,150),(107,232),(98,276),(76,300)];Q=[(196,-4),(197,80),(202,160),(200,236),(210,276),(236,298)]
    p.fill(L+Q[::-1]);p.line(L,3,INK,1.8);p.line(Q,2.8,INK,1.8)
    p.line([(120,262),(116,284),(104,302)],1.7,INK,1);p.line([(186,258),(190,284),(204,304)],1.7,INK,1);p.line([(150,274),(152,292),(146,306)],1.4,INK,1,.7)
    R=random.Random(3)
    for i in range(40):
        y=R.uniform(6,262);x=R.uniform(116,190)
        if 58<y<206 and 118<x<194:continue
        h=R.uniform(7,18);p.line([(x,y),(x+R.uniform(-2,2),y+h/2),(x+R.uniform(-1.5,1.5),y+h)],1.2,INK,.7,.5)
    for i in range(26):
        y=8+i*10;p.line([(199,y),(188-R.uniform(0,7),y+7)],1,INK,.4,.5)
    # tapping panel
    p.line([(122,66),(120,120),(122,166)],1.4,INK,.8,.7)
    for i in range(9):
        y=62+i*9.5;p.line([(122,y),(150,y+16),(184,y+38)],1.3,"var(--cut)",.7,.85)
    p.line([(121,148),(150,164),(184,187)],4.4,MILK,.5)
    p.line([(184,100),(185,140),(184,187)],1.4,INK,.8,.6);p.line([(184,186),(183,198),(181,206)],3.4,MILK,.4)
def spout(p):
    p.line([(174,205),(184,208),(193,216)],2.6);p.line([(175,201),(186,204),(194,214)],1.4)
def cup(p):
    p.line([(107,232),(130,240),(158,242)],1.3,INK,.6,.8);p.line([(200,229),(222,236),(226,240)],1.3,INK,.6,.8)
    p.fill([(158,242),(226,240),(222,258),(206,272),(178,272),(162,260)])
    p.fill([(162,243),(192,238),(222,242),(192,249)],MILK)
    p.line([(157,242),(161,258),(176,271),(206,271),(221,258),(227,240)],2.6,INK,.7)
    p.line([(157,242),(190,236),(227,240),(194,249),(157,242)],1.8,INK,.4)
    for i in range(5):p.line([(204+i*4,268-i*3.4),(212+i*2.6,252-i)],1,INK,.3,.65)
def ground(p):
    p.line([(8,302),(76,300),(130,307),(200,304),(262,300),(334,303)],1.7,INK,1,.7)
    R=random.Random(5)
    for i in range(15):
        x=R.uniform(14,320);y=R.uniform(306,326);p.line([(x,y),(x+7,y-2.5),(x+R.uniform(13,24),y)],1.1,INK,.6,.4)
    for x in(52,250,290):
        for d in(-6,0,6):p.line([(x,302),(x+d*.5,294),(x+d,287-abs(d)*-.5)],1.2,"var(--leaf)",.4,.9)
def leaf(p):
    G="var(--leaf)"
    p.line([(0,0),(6,8),(9,16)],1.3,G,.2)
    for q in([(9,16),(-5,20),(-13,33),(1,30),(9,16)],[(9,16),(4,32),(10,48),(16,32),(9,16)],[(9,16),(22,20),(31,31),(17,29),(9,16)]):p.line(q,1.5,G,.3)
def frame(p):
    for q,w in(([(-9,-7),(120,-11),(309,-8)],2.4),([(307,-13),(311,150),(307,384)],2.3),([(313,381),(160,386),(-11,382)],2.5),([(-8,388),(-12,200),(-7,-14)],2.3),([(-13,-3),(90,-6),(214,-4)],1.3),([(304,120),(305,260),(313,389)],1.3)):p.line(q,w,INK,2.2)
tree='<svg class="sk tree" viewBox="0 0 340 330" role="img" aria-label="Pen sketch of a tapped rubber tree, its latex dripping into a cup">'+layer(grove)+layer(trunk)+layer(ground)+layer(cup)+'<g class="drip"><path fill="'+MILK+'" d="M194 214q5 8 0 11q-5-3 0-11z"/></g>'+layer(spout)+'<g class="leaf">'+layer(leaf)+'</g></svg>'
open(HERE+"/saved/rubber-tree.svg","w").write(tree)
open(S+"/frame.svg","w").write('<svg class="sk frame" viewBox="0 0 300 375" aria-hidden="true">'+layer(frame)+'</svg>')
print(len(tree)//1024,"KB")
