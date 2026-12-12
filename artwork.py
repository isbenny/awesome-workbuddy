"""Original pixel-art theme. Pack identical artwork into the website and offline edition."""
import math, random, io, base64
from PIL import Image, ImageDraw

def png(im,size=None):
    out=io.BytesIO()
    if size: im=im.resize((size,size),Image.Resampling.NEAREST)
    im.save(out,'PNG',optimize=True)
    return out.getvalue()

def uri(data):
    return 'data:image/png;base64,'+base64.b64encode(data).decode()

palettes=[
 ('#e3f4ec','#199b87','#0c625e','#193846','#9df8d1'),
 ('#ffedd4','#ff9e46','#c1663f','#473244','#ffe475'),
 ('#e4edff','#618bfc','#3952ac','#192c58','#a9eaff'),
 ('#f3e5ff','#ad85e4','#6345aa','#3c2c5a','#ffd79e'),
 ('#ffe8e8','#f47879','#ba4659','#43253c','#ffdbb3'),
 ('#f3f4ca','#a2b854','#527c48','#203d3e','#ecff9f'),
 ('#def6fc','#3ebadc','#2e789c','#1a384d','#98fcfa'),
 ('#fcebff','#e577bc','#a84890','#412c51','#ffce7a')]

def avatar(i):
    bg,c,s,d,light=palettes[i%8]
    a=Image.new('RGB',(32,32),bg)
    p=ImageDraw.Draw(a)
    def r(x,y,w,h,col): p.rectangle((x,y,x+w-1,y+h-1),fill=col)
    def panel(x,y,w,h,col):
        r(x+2,y,w-4,h,col);r(x+1,y+1,w-2,h-2,col);r(x,y+2,w,h-4,col)
    white='#fffef1'
    # shoulders, shell and visor
    panel(7,24,18,12,d);panel(8,25,16,11,c);r(12,26,8,6,white);r(15,28,3,2,s)
    panel(3,14,26,8,d);panel(4,15,24,6,c)
    panel(5,8,22,18,d);panel(6,9,20,16,white);r(8,23,16,2,s);r(10,23,12,1,c)
    panel(7,12,18,11,d)
    for x in [11,19]:
        r(x,15,2,5,light);r(x,15,2,1,white)
        if i//8%2:r(x-1,16,4,2,light);r(x,18,2,2,d)
    if i%3==0:r(15,20,2,1,light)
    if i//8==2:
        for x in (8,17):p.rectangle((x,14,x+6,20),outline=c)
        r(15,16,2,1,c)
    if i//8==1:r(11,26,10,2,s);r(9,28,4,4,s)
    if i//8==3:r(9,26,3,5,s);r(20,26,3,5,s)
    hat=(i+i//8*3)%8
    if hat==0:
        r(15,4,2,5,d);panel(13,2,6,5,d);r(14,3,4,3,c);r(15,3,2,1,white)
        r(6,12,2,7,c);r(24,12,2,7,c)
    if hat==1:
        panel(7,4,18,7,d);panel(8,5,16,5,c);r(5,9,19,2,d);r(5,9,17,1,s);r(14,5,3,3,white)
    if hat==2:
        r(3,6,26,2,d);r(7,5,18,4,d);r(11,4,10,6,d);r(26,7,1,6,s);r(25,12,3,3,c);r(10,6,11,1,c)
    if hat==3:
        for x in (6,20): r(x,5,6,6,d);r(x+1,4,4,1,d);r(x+1,6,4,3,c)
        r(11,8,10,2,white)
    if hat==4:
        panel(6,4,20,8,d);panel(7,5,18,6,c);r(13,3,6,8,d);r(14,4,4,7,c);r(4,10,24,2,d);r(5,10,22,1,white)
    if hat==5:
        r(15,6,2,4,d);r(16,4,6,3,s);r(18,3,5,2,c);r(10,4,5,3,c);r(9,3,4,2,s)
    if hat==6:
        r(3,10,3,9,s);r(26,10,3,9,s);r(5,7,2,5,d);r(25,7,2,5,d);r(7,5,18,3,d);r(9,5,14,2,c)
        r(23,21,5,2,s);r(21,22,4,2,c)
    if hat==7:
        r(6,6,20,5,d);r(7,7,18,3,c)
        for x in (6,14,22):r(x,4,4,5,d);r(x+1,5,2,4,c)
        r(15,3,2,2,s)
    return a

def landscape():
    rng=random.Random(23)
    im=Image.new('RGB',(540,112));p=ImageDraw.Draw(im)
    def box(x,y,w,h,c):p.rectangle((x,y,x+w-1,y+h-1),fill=c)
    def dot(x,y,c):p.point((x,y),fill=c)
    for y in range(112):
        t=min(1,y/76)
        box(0,y,540,1,tuple(round(a+(b-a)*t) for a,b in zip((169,224,223),(255,249,204))))
    for radius,col in [(28,'#e8f3d6'),(24,'#f9f5c9'),(20,'#fffadb')]:
        p.ellipse((393-radius,41-radius,393+radius,41+radius),fill=col)
    for x,y,z in [(212,20,22),(302,32,22),(320,12,8),(338,44,10),(458,18,19),(505,28,20),(371,33,7),(241,44,12)]:
        for k in range(12):
            dx=rng.randint(-z,z)
            box(x+dx,y-int((z-abs(dx))*rng.random()*.47)-1,rng.randint(5,15),9,'#fffef0')
        box(x-z-5,y+5,z*2+23,3,'#fffef0');box(x-z-14,y+10,z,1,'#fffef0')
    def line(y,points):
        for (x0,y0),(x1,y1) in zip(points,points[1:]):
            if x0<=y<=x1:return round(y0+(y1-y0)*(y-x0)/(x1-x0))
    def hills(points,base,shine,tree=False):
        noise=0
        for x in range(540):
            if x%3==0: noise=max(-3,min(3,noise+rng.choice([-1,0,1])))
            y=line(x,points)+noise
            box(x,y,1,max(1,112-y),base)
            h=rng.randrange(1,5)
            if tree:h=rng.randrange(2,10)
            box(x,y-h,1,h+2,shine)
            if tree and x%3==0:box(x-1,y-h+2,3,h,shine)
    hills([(0,86),(217,84),(284,55),(300,59),(330,37),(346,51),(360,43),(392,63),(444,36),(462,45),(488,28),(539,60)],'#95cebf','#b1dfcb')
    hills([(0,109),(240,82),(280,55),(321,77),(353,60),(380,70),(426,57),(451,67),(501,48),(539,37)],'#5eac9f','#72baaa')
    for x,y in [(344,24),(352,20),(361,26),(406,34),(415,32),(310,46)]:
        for dx,dy in [(0,0),(1,0),(2,1),(3,2),(4,1),(5,0),(6,0)]:dot(x+dx,y+dy,'#33666a')
    # valley, lake and reflected sunlight
    box(181,71,359,41,'#82d1c2')
    for y in range(72,112):
        for j in range(10):
            box(rng.randrange(230,520),y,rng.randrange(1,12),1,rng.choice(['#c5edcd','#66b7b3','#9ce4d2']))
        if y%3:box(391+rng.randint(-16,10),y,rng.randint(7,21),1,'#fff7c0')
    hills([(0,100),(250,80),(295,71),(323,80),(357,86),(372,105),(397,110),(429,82),(469,77),(539,46)],'#348b82','#388f83',True)
    def pine(x,y,h,c):
        box(x-1,y-h,2,h,c)
        for j in range(3):
            t=y-h+h*j//5
            for dy in range(h//3):
                rad=int((dy//2+1)*(.58+j*.18))
                box(x-rad,t+dy,rad*2+1,1,c)
    for x,y,h in [(302,89,27),(315,93,21),(300,96,13),(468,87,34),(487,86,26),(512,89,56),(525,89,48),(537,90,76),(318,101,13),(282,92,37)]:
        pine(x,y,h,'#1f7168')
    hills([(0,110),(288,88),(310,91),(357,107),(385,98),(414,90),(442,88),(483,77),(539,69)],'#135a55','#2e8e63')
    for x,y,h,c in [(308,110,37,'#12514d'),(325,109,24,'#104b48'),(494,95,32,'#124f48'),(521,90,51,'#0e4844'),(535,92,62,'#0b433e')]:pine(x,y,h,c)
    for i in range(160):
        x=rng.randrange(298,540);y=rng.randrange(76,112)
        if im.getpixel((x,y))==(19,90,85):box(x,y,rng.randrange(1,4),1,rng.choice(['#0c4c46','#448d57','#8fca61','#ffcd66']))
    # a tiny explorer looking out over the water
    dark='#143d40';white='#fffdeb';green='#51bb94';shade='#a7dcc2'
    def shape(x,y,w,h,col):
        box(x+2,y,w-4,h,col);box(x+1,y+1,w-2,h-2,col);box(x,y+2,w,h-4,col)
    box(422,89,40,3,dark)
    for x in (430,446):
        shape(x,82,10,9,dark);box(x+2,84,6,4,white)
    shape(428,66,29,20,dark);shape(430,68,25,16,shade);box(431,69,17,13,white)
    shape(452,63,12,20,dark);box(454,65,8,16,green);box(454,71,8,2,dark);box(456,67,4,2,white)
    # scarf
    for k in range(22):
        y=66+round(2.4*math.sin(k/4))
        box(452+k,y,2,6,dark);box(452+k,y+1,2,4,'#fa8247')
    shape(426,62,30,10,dark);shape(428,63,26,7,'#f77538');box(429,65,23,2,'#ffb54b')
    shape(449,72,9,12,dark);shape(451,73,5,8,white)
    box(440,28,3,9,dark);shape(437,23,9,8,dark);shape(439,24,5,5,'#ffb441')
    shape(421,35,39,31,dark);shape(423,37,35,27,shade);shape(423,37,32,24,white)
    shape(423,42,29,18,dark);shape(425,44,24,13,'#1a4849')
    shape(454,44,10,14,dark);shape(456,46,6,10,green);box(457,48,2,5,white)
    for x in [429,441]:box(x,48,3,7,'#92ffca');box(x,48,3,2,white)
    box(426,56,4,1,'#ffa579');box(445,56,4,1,'#ffa579')
    for x,y in [(413,42),(469,34),(479,51),(418,30)]:
        box(x-2,y,5,1,'#fffdd4');box(x,y-2,1,5,'#fffdd4')
    return im
