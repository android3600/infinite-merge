# -*- coding: utf-8 -*-
W,H=48,40
def hx(h): return (int(h[1:3],16),int(h[3:5],16),int(h[5:7],16))
def mul(c,f): return tuple(max(0,min(255,int(v*f))) for v in c)
def build():
    g={}
    def R(x0,y0,x1,y1,c):
        c=hx(c) if isinstance(c,str) else c
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): g[(x,y)]=c
    def P(x,y,c): g[(x,y)]=hx(c) if isinstance(c,str) else c
    # hull
    navy=hx('#2B5FA8');red=hx('#C8473D');rail=hx('#F4F6FA')
    for y in range(24,32):
        inset=max(0,(y-24)//2)
        x0=5+inset+ (1 if y>29 else 0); x1=43-(y-24)//3
        for x in range(x0,x1+1):
            c=rail if y<=25 else (navy if y<=29 else red)
            if y==26: c=mul(navy,1.18)
            if y==29: c=mul(navy,0.82)
            if y==31: c=mul(red,0.82)
            if y==25: c=mul(rail,0.86)
            g[(x,y)]=c
    # bow rising
    R(40,23,45,23,rail);R(42,22,46,22,rail);R(44,21,46,21,mul(rail,0.92))
    for x in range(40,46): P(x,24,rail)
    # stern block
    R(5,22,8,23,mul(rail,0.9))
    # hull details: portholes + life ring
    for x in (14,19,24): P(x,27,'#BFE3F7');P(x,28,'#7FB6DA')
    R(31,26,34,29,'#F0673A');R(32,27,33,28,navy);P(31,26,'#FFFFFF');P(34,29,'#FFFFFF');P(34,26,'#FFFFFF');P(31,29,'#FFFFFF')
    # cabin
    wall=hx('#F1EEE4')
    R(12,13,24,23,wall);R(22,13,24,23,mul(wall,0.84));R(12,22,24,23,mul(wall,0.9));R(22,22,24,23,mul(wall,0.76))
    R(11,10,26,12,'#D9534A');R(11,12,26,12,'#B23E36');R(12,10,25,10,'#EC6F63')
    R(14,15,20,19,'#2A3554');R(15,16,19,18,'#8FD0F0');P(15,16,'#D8F1FC');P(16,16,'#D8F1FC');P(15,17,'#D8F1FC');R(18,18,19,18,'#6FB6DE')
    R(14,21,20,21,'#C9C4B4')
    # mast + lamps + flag
    pole=hx('#6B4A32')
    R(18,2,18,9,pole);P(19,2,mul(pole,0.8));R(13,5,23,5,pole)
    for x in (13,16,20,23): P(x,6,'#3A3F55');P(x,7,'#FFE27A');P(x,8,'#FFC83D')
    R(19,1,23,3,'#E2574C');P(23,2,None);R(19,3,22,3,'#B23E36')
    # stay line to bow
    # deck cargo
    R(27,19,33,23,'#C98A4B');R(27,21,33,21,'#A56C35');R(30,19,30,23,'#A56C35');R(27,19,33,19,'#E0A765')
    for x in (28,29,31,32): P(x,18,'#C9D6E2')
    P(28,17,'#E6EEF5');P(32,17,'#E6EEF5');P(29,18,'#9FB3C6')
    R(36,20,38,23,'#F0673A');R(36,21,38,21,'#FFFFFF');P(37,19,'#3A3F55');P(36,20,'#FF8A5C')
    # net pole at stern
    R(7,14,7,21,pole);R(7,14,10,14,pole);P(10,15,'#3A3F55');P(10,16,'#3A3F55');R(9,17,11,19,'#7FA08A');P(10,18,'#A8C6B0')
    g={k:v for k,v in g.items() if v is not None}
    # outline
    INK=(28,37,64);out=dict(g)
    for (x,y) in list(g):
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            k=(x+dx,y+dy)
            if k not in g and 0<=k[0]<W and 0<=k[1]<H: out[k]=INK
    for i in range(1,25):
        x=19+i;y=3+int(i*0.75)
        if (x,y) not in out: out[(x,y)]=(96,104,128)
    # seagull
    for k in ((35,6),(36,7),(37,6),(38,7),(39,6)): out[k]=(255,255,255)
    out[(37,7)]=(210,216,228)
    # water
    w1=hx('#4FA3D9');w2=hx('#3B86BD');w3=hx('#8FD0F0');foam=(255,255,255)
    for y in range(31,38):
        ins=[0,0,1,1,2,4,7][y-31]
        for x in range(1+ins,W-1-ins):
            if (x,y) in g and y<=31: continue
            c=w1
            if y==32 and 6<=x<=42: c=w2
            if y==31: c=w3 if (x//3)%2==0 else w1
            if y in (34,36) and (x+y)%7<3: c=w3
            if y==37: c=w2
            out[(x,y)]=c
    for x in (4,5,44,45,46): out[(x,31)]=foam
    for x in (10,11,23,24,36,37): out[(x,33)]=foam
    return out
def svg(w,h,label):
    g=build();o=f'<svg role="img" aria-label="{label}" width="{w}" height="{h}" viewBox="0 0 {W} {H}" shape-rendering="crispEdges" style="display: block">'
    for y in range(H):
        x=0
        while x<W:
            c=g.get((x,y))
            if c is None: x+=1;continue
            x2=x
            while x2<W and g.get((x2,y))==c: x2+=1
            o+='<rect x="%d" y="%d" width="%d" height="1" fill="#%02x%02x%02x"/>'%((x,y,x2-x)+c);x=x2
    return o+'</svg>'
if __name__=='__main__':
    from PIL import Image
    g=build();im=Image.new('RGB',(W,H),(226,229,236))
    for (x,y),c in g.items(): im.putpixel((x,y),c)
    im.resize((W*8,H*8),Image.NEAREST).save('preview_boat.png');print('saved')
