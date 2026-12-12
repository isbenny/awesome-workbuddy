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
    if i>=32:
        r(13,26,6,4,d);r(14,27,4,2,light)
        for x in (9,20):r(x,20,3,1,c)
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
    # Sunset over a riverside city. Leave quiet sky on the left for search.
    stops=[(0,(71,67,148)),(23,(141,115,203)),(42,(239,153,174)),(62,(255,193,127)),(76,(255,224,147))]
    for (y0,c0),(y1,c1) in zip(stops,stops[1:]):
        for y in range(y0,y1):
            t=(y-y0)/(y1-y0)
            box(0,y,540,1,tuple(round(a+(b-a)*t) for a,b in zip(c0,c1)))
    for _ in range(75):
        x=rng.randrange(540);y=rng.randrange(33)
        dot(x,y,'#ffecdc')
        if rng.random()<.2:box(x-1,y,3,1,'#fff9c5');box(x,y-2,1,5,'#fff9c5')
    for radius,col in [(26,'#ffba84'),(23,'#ffdf91'),(21,'#fff4b3')]:
        p.ellipse((377-radius,46-radius,377+radius,46+radius),fill=col)
    for x,y,w in [(287,26,38),(323,17,12),(497,27,23),(403,12,13),(361,46,14),(530,15,15),(262,42,37)]:
        for i in range(10):
            dx=rng.randrange(-w,w);h=rng.randint(2,6)
            box(x+dx,y-h,rng.randrange(5,14),h,'#ffa899')
        box(x-w-7,y,w*2+19,2,'#ffd492');box(x-w+4,y+3,w,1,'#ffe09d')
    # Distant ridges, then towers and their reflections
    for x in range(540):
        y=int(55+7*math.sin(x*.043)+3*math.sin(x*.13)+rng.random()*2)
        box(x,y,1,78-y,'#b7709e')
    for depth,(base,edge,window) in enumerate([('#805898','#cf84ab','#ffb691'),('#483e82','#6851a0','#ffcc75')]):
        x=0
        while x<540:
            w=rng.randrange(6,18)
            y=rng.randrange(38,63)+depth*10+int(15*math.exp(-((x-377)/32)**2))
            if y<74:
                box(x,y,w,76-y,base);box(x,y,2,76-y,edge)
                if rng.random()<.45:
                    box(x+2,y-3,w-4,3,base);box(x+3,y-8,1,6,base);dot(x+3,y-8,'#ffdf75')
                for yy in range(y+3,74,4):
                    for xx in range(x+3,x+w-1,4):
                        if rng.random()<.4:box(xx,yy,2,2,window)
            x+=w+rng.randrange(3)
    box(0,76,540,36,'#6954a2')
    for y in range(76,112):
        for _ in range(15):
            box(rng.randrange(240,540),y,rng.randint(2,15),1,rng.choice(['#4d4596','#9781cd','#d47aa5']))
        box(372+rng.randint(-12,8),y,rng.randint(4,20),1,rng.choice(['#ffc67f','#ff9793','#ffe6aa']))
    # Suspension bridge
    for x in [318,396]:
        box(x,35,3,47,'#393569');box(x+1,32,1,4,'#393569');dot(x+1,31,'#ffef8d')
    for x in range(222,453):
        y=round(37+24*abs(math.sin((x-319)*math.pi/78)))
        box(x,y,1,1,'#373568')
        if (x-318)%6==0:box(x,y,1,69-y,'#473771')
    box(222,68,232,3,'#373568')
    for x in range(244,450,6):box(x,68,3,1,'#ffca7e')
    # Roof terrace, rail and illuminated edge
    for x in range(404,540,14):box(x,73,2,19,'#27264e')
    box(404,73,136,2,'#302653');box(404,72,136,1,'#ffb377')
    for x,y in [(0,103),(290,100),(325,105),(402,91),(481,86),(515,83)]:
        box(x,y,540-x,112-y,'#242344');box(x,y,540-x,2,'#9e669b')
        box(x,y+2,540-x,2,'#493a70')
    for x in range(410,540,7):
        box(x,98,4,2,rng.choice(['#ffbd79','#d8778e','#483a77']))
    for x,y in [(330,34),(338,30),(349,36),(386,18)]:
        for dx,dy in [(0,0),(1,0),(2,1),(3,2),(4,1),(5,0),(6,0)]:dot(x+dx,y+dy,'#534176')
    # a tiny explorer looking out over the water
    dark='#27244c';white='#fffbe7';green='#8078ed';shade='#bdbaf1'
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
    shape(423,42,29,18,dark);shape(425,44,24,13,'#323565')
    shape(454,44,10,14,dark);shape(456,46,6,10,green);box(457,48,2,5,white)
    for x in [429,441]:box(x,48,3,7,'#8df7ff');box(x,48,3,2,white)
    box(426,56,4,1,'#ffa579');box(445,56,4,1,'#ffa579')
    for x,y in [(413,42),(469,34),(479,51),(418,30)]:
        box(x-2,y,5,1,'#fffdd4');box(x,y-2,1,5,'#fffdd4')
    return im
