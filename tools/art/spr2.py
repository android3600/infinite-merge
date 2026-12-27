# -*- coding: utf-8 -*-
import math
W,H=32,40
INKC=(11,15,26)
def hexc(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def mul(c,f): return tuple(max(0,min(255,int(round(v*f)))) for v in c)
class Spr:
    def __init__(s): s.g=[[None]*W for _ in range(H)]
    def put(s,x,y,c,p):
        if 0<=x<W and 0<=y<H: s.g[y][x]=(c,p)
    def rect(s,x0,y0,x1,y1,c,p):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.put(x,y,c,p)
    def ell(s,cx,cy,rx,ry,c,p,cond=None):
        for y in range(H):
            for x in range(W):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1.0 and (cond is None or cond(x,y)): s.put(x,y,c,p)
    def get(s,x,y): return s.g[y][x] if 0<=x<W and 0<=y<H else None
    def shade(s,p,f,cond):
        for y in range(H):
            for x in range(W):
                v=s.g[y][x]
                if v and v[1]==p and cond(x,y): s.g[y][x]=(mul(v[0],f),p)
    def finish(s):
        g=s.g;out=[[None]*W for _ in range(H)]
        for y in range(H):
            for x in range(W):
                v=g[y][x]
                if v:
                    c=v[0]
                    for dx,dy in ((1,0),(0,1)):
                        n=s.get(x+dx,y+dy)
                        if n and n[1]!=v[1] and not (v[1]=='line' or n[1]=='line'): c=mul(v[0],0.6);break
                    out[y][x]=c
                else:
                    nb=[s.get(x+dx,y+dy) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1))]
                    nb=[n for n in nb if n]
                    if nb:
                        c=mul(nb[0][0],0.38);out[y][x]=tuple(int(c[i]*0.6+(24,28,52)[i]*0.4) for i in range(3))
        return out
SK={'light':hexc('#F6D2B0'),'mid':hexc('#EDBE94'),'tan':hexc('#D9A074')}
WHITE=(250,248,240);GRAY=(150,156,166)
def base(s,o):
    skin=SK[o.get('skin','light')];top=hexc(o['top']);pants=hexc(o.get('pants','#3A4A6B'));shoe=hexc(o.get('shoe','#4A3426'))
    # back hair
    hc=hexc(o['hair'])
    bh=o.get('back',0)
    if bh: s.ell(15.5,14,10.8,10,hc,'head',lambda x,y:y>=10 and y<=bh)
    if o.get('long'):
        s.rect(5,14,8,o['long'],hc,'head');s.rect(23,14,26,o['long'],hc,'head')
    if o.get('pony'): s.ell(27.5,17,2.6,5.2,hc,'head')
    # legs / shoes
    if o.get('skirt'):
        sk=hexc(o['skirt']);s.rect(10,31,21,34,sk,'legs');s.rect(9,33,22,34,sk,'legs')
        s.rect(12,35,14,36,skin,'legs');s.rect(17,35,19,36,skin,'legs')
    else:
        s.rect(11,31,14,36,pants,'legs');s.rect(17,31,20,36,pants,'legs');s.rect(15,31,16,32,pants,'legs')
    s.shade('legs',0.8,lambda x,y:x in (14,20,21) )
    s.rect(10,37,14,38,shoe,'shoe');s.rect(17,37,21,38,shoe,'shoe')
    s.shade('shoe',0.75,lambda x,y:y==38)
    # arms
    s.rect(7,23,9,29,top,'armL');s.rect(22,23,24,29,top,'armR');s.put(8,22,top,'armL');s.put(9,22,top,'armL');s.put(22,22,top,'armR');s.put(23,22,top,'armR')
    s.rect(7,30,9,31,skin,'armL');s.rect(22,30,24,31,skin,'armR')
    s.shade('armR',0.82,lambda x,y:True);s.shade('armL',0.9,lambda x,y:x==9)
    # torso
    s.rect(11,22,20,22,top,'body');s.rect(10,23,21,31,top,'body')
    if o.get('coat'): s.rect(10,32,21,34,top,'body')
    s.shade('body',0.84,lambda x,y:x>=19)
    s.rect(14,21,17,22,mul(skin,0.88),'neck')
    for x in (10,11,12):
        v=s.get(x,23)
        if v: s.put(x,23,mul(v[0],1.12),v[1])
    for x in (7,8,9,22,23,24):
        v=s.get(x,29)
        if v: s.put(x,29,mul(v[0],0.8),v[1])
    s.put(11,37,mul(shoe,1.3),'shoe');s.put(18,37,mul(shoe,1.3),'shoe')
def head(s,o):
    skin=SK[o.get('skin','light')]
    s.ell(15.5,13,9.6,8.6,skin,'head')
    s.rect(5,13,5,15,skin,'head');s.rect(26,13,26,15,skin,'head')
    s.shade('head',0.9,lambda x,y:(y>=19 or x>=24) and s.g[y][x][0]==skin)
    # face
    dark=(40,30,34)
    ey=o.get('eye',3)
    for ex in (10,20):
        s.rect(ex,13,ex+1,13+ey-1,dark,'head');s.put(ex,13,(255,255,255),'head')
        if ey>=3: s.put(ex+1,15,(110,74,58),'head')
    bl=(240,150,140)
    s.rect(8,17,9,17,bl,'head');s.rect(22,17,23,17,bl,'head')
    m=o.get('mouth','smile')
    if m=='smile': s.rect(14,18,17,18,(170,70,70),'head');s.put(13,17,(170,70,70),'head');s.put(18,17,(170,70,70),'head')
    elif m=='small': s.rect(15,18,16,18,(170,70,70),'head')
    elif m=='open': s.rect(14,18,17,19,(150,50,55),'head');s.rect(15,19,16,19,(235,130,130),'head')
    if o.get('brow'):
        b=hexc(o['brow']);s.rect(9,11,12,11,b,'head');s.rect(19,11,22,11,b,'head')
    if o.get('stubble'):
        st=(150,150,150)
        for y in (19,20,21):
            for x in range(9,23):
                v=s.get(x,y)
                if v and v[1]=='head' and (x+y)%2==0: s.put(x,y,st,'head')
    if o.get('wrinkle'):
        s.put(8,15,mul(skin,0.8),'head');s.put(23,15,mul(skin,0.8),'head')
def hair(s,o):
    hc=hexc(o['hair']);hl=mul(hc,1.5) if sum(hc)<200 else mul(hc,1.2)
    st=o.get('style','short')
    def fr(x):
        if st=='perm': return 9+(1 if x%4 in (0,1) else 0)
        if st=='bangs': return 10 if x%5 else 9
        if st=='part': return 10 if x<14 else 8
        if st=='messy': return 9+((x*7)%3)-1
        if st=='thin': return 6
        return 9
    for y in range(H):
        for x in range(W):
            inside=((x-15.5)/10.4)**2+((y-12.5)/9.6)**2<=1.0
            if inside and y<=fr(x): s.put(x,y,hc,'head')
            if inside and (x<=6 or x>=25) and y<=o.get('side',14): s.put(x,y,hc,'head')
    if st=='perm':
        for y in range(1,12):
            for x in range(3,29):
                if ((x-15.5)/12.2)**2+((y-11.5)/10.6)**2<=1.0 and not s.get(x,y) and (x+y)%2==0: s.put(x,y,hc,'head')
        for (x,y) in ((9,6),(13,5),(18,5),(22,7),(11,8),(20,8)): s.put(x,y,hl,'head')
    if st=='messy':
        for (x,y) in ((8,2),(12,1),(17,1),(21,2),(24,4),(6,5)): s.put(x,y,hc,'head');s.put(x,y+1,hc,'head')
    if o.get('bun'): s.ell(15.5,2.6,3.2,2.4,hc,'head')
    for y in range(H):
        for x in range(21,W):
            v=s.get(x,y)
            if v and v[0]==hc: s.put(x,y,mul(hc,0.82),'head')
    for (x,y) in ((10,5),(11,5),(12,5),(13,5),(9,6),(10,6)):
        v=s.get(x,y)
        if v and v[0]==hc: s.put(x,y,hl,'head')
def hat(s,o):
    h=o.get('hat')
    if h=='scarf':
        for y in range(H):
            for x in range(W):
                if ((x-15.5)/10.6)**2+((y-12.5)/9.9)**2<=1.0 and y<=7: s.put(x,y,WHITE,'hat')
        s.shade('hat',0.86,lambda x,y:y==7 or x>=22)
        s.rect(26,8,28,9,WHITE,'hat');s.put(27,10,mul(WHITE,0.86),'hat')
    if h=='beanie':
        c=hexc(o['hatc'])
        for y in range(H):
            for x in range(W):
                if ((x-15.5)/10.6)**2+((y-12.5)/10.2)**2<=1.0 and y<=8: s.put(x,y,c,'hat')
        s.rect(6,8,25,9,mul(c,1.35),'hat');s.rect(14,1,17,2,mul(c,1.35),'hat')
        for x in range(7,25,3): s.put(x,8,c,'hat');s.put(x,9,c,'hat')
        s.shade('hat',0.82,lambda x,y:x>=22 and y<8)
    if h=='straw':
        c=hexc('#E3C36A');d=hexc('#B58A3C')
        s.rect(10,2,21,7,c,'hat');s.rect(9,4,22,7,c,'hat');s.rect(9,7,22,7,hexc('#A6452F'),'hat')
        s.rect(2,8,29,9,c,'hat');s.rect(3,10,28,10,d,'hat')
        for x in range(4,28,3): s.put(x,9,d,'hat')
        s.shade('hat',0.85,lambda x,y:x>=19 and y<7)
    if h=='phones':
        c=hexc(o['hatc']);k=(45,45,55)
        for y in range(0,8):
            for x in range(W):
                d=((x-15.5)/11.4)**2+((y-12.5)/11.2)**2
                if 0.86<=d<=1.06: s.put(x,y,k,'hat')
        s.rect(3,10,6,16,c,'hat');s.rect(25,10,28,16,c,'hat');s.rect(4,11,5,15,mul(c,1.25),'hat');s.rect(26,11,27,15,mul(c,0.8),'hat')
    if o.get('glasses'):
        k=(45,45,55)
        for (x0,x1) in ((8,13),(18,23)):
            for x in range(x0,x1+1): s.put(x,11,k,'head');s.put(x,16,k,'head')
            for y in range(12,16): s.put(x0,y,k,'head');s.put(x1,y,k,'head')
        s.rect(14,13,17,13,k,'head')
def cloth(s,o):
    c=o.get('cloth');top=hexc(o['top'])
    if c in ('apron','gapron'):
        a=WHITE if c=='apron' else hexc('#2E8C9A')
        s.rect(12,24,19,33,a,'apron');s.put(12,22,a,'apron');s.put(12,23,a,'apron');s.put(19,22,a,'apron');s.put(19,23,a,'apron')
        s.rect(14,28,17,28,mul(a,0.8),'apron');s.shade('apron',0.88,lambda x,y:x==19)
    if c=='coat':
        k=mul(top,0.55)
        for y in (24,27,30,33): s.put(15,y,k,'body')
        s.rect(16,23,16,34,mul(top,0.8),'body');s.rect(12,22,13,23,mul(top,1.12),'body');s.rect(18,22,19,23,mul(top,1.12),'body')
    if c=='cardigan':
        s.rect(14,22,17,31,WHITE,'body');s.put(15,24,(120,120,130),'body');s.put(15,27,(120,120,130),'body');s.put(15,30,(120,120,130),'body')
        s.put(13,22,mul(top,0.75),'body');s.put(18,22,mul(top,0.75),'body')
    if c=='hoodie':
        s.rect(12,28,19,30,mul(top,0.82),'body');s.rect(14,23,14,25,WHITE,'body');s.rect(17,23,17,25,WHITE,'body')
        s.rect(12,21,19,22,mul(top,0.8),'body')
    if c=='overall':
        ov=hexc(o['pants']);s.rect(11,25,20,31,ov,'apron');s.rect(12,22,12,24,ov,'apron');s.rect(19,22,19,24,ov,'apron')
        s.put(12,25,(230,200,90),'apron');s.put(19,25,(230,200,90),'apron');s.rect(14,27,17,29,mul(ov,0.82),'apron');s.shade('apron',0.85,lambda x,y:x>=19)
        s.rect(13,21,18,22,WHITE,'neck')
def prop(s,o):
    p=o.get('prop')
    if p=='ladle':
        m=(190,196,206);s.rect(25,19,25,30,m,'prop');s.rect(24,15,27,18,m,'prop');s.rect(25,16,26,17,(120,90,70),'prop');s.put(25,30,mul(m,0.7),'prop')
    if p=='fish':
        f=(120,170,210);s.rect(8,31,8,32,(90,130,170),'prop');s.put(7,32,(90,130,170),'prop');s.put(9,32,(90,130,170),'prop')
        s.ell(8,35.5,2.2,3.2,f,'prop');s.rect(7,34,7,36,mul(f,1.25),'prop');s.put(8,37,(30,30,40),'prop')
    if p=='sheet':
        s.rect(21,25,27,32,WHITE,'prop')
        for y in (27,29,31): s.rect(22,y,26,y,(120,120,130),'prop')
        s.put(23,28,(30,30,40),'prop');s.put(25,30,(30,30,40),'prop');s.put(24,26,(30,30,40),'prop')
    if p=='radish':
        s.rect(23,31,26,33,WHITE,'prop');s.rect(24,34,25,36,WHITE,'prop');s.put(24,37,mul(WHITE,0.85),'prop')
        g=(70,160,80);s.rect(23,27,26,30,g,'prop');s.put(22,28,g,'prop');s.put(27,28,g,'prop');s.put(24,26,g,'prop');s.put(25,27,mul(g,0.75),'prop');s.put(23,30,mul(g,0.75),'prop')
    if p=='game':
        k=(50,52,64);s.rect(11,27,20,31,k,'prop');s.rect(13,28,18,30,(140,210,150),'prop');s.put(12,29,(230,90,80),'prop');s.put(19,29,(240,200,80),'prop')
        s.rect(9,29,10,31,SK[o.get('skin','light')],'armL');s.rect(21,29,22,31,SK[o.get('skin','light')],'armR')
    if p=='cat':
        c=(232,150,70);d=mul(c,0.78)
        s.ell(6.5,22.5,3.4,2.8,c,'prop');s.put(4,19,c,'prop');s.put(4,20,c,'prop');s.put(5,20,c,'prop');s.put(9,19,c,'prop');s.put(9,20,c,'prop');s.put(8,20,c,'prop')
        s.put(5,22,(30,30,40),'prop');s.put(8,22,(30,30,40),'prop');s.put(6,23,(240,150,150),'prop');s.put(7,23,(240,150,150),'prop');s.rect(5,25,8,26,c,'prop');s.put(9,26,d,'prop');s.put(10,27,d,'prop');s.put(6,21,d,'prop');s.put(7,21,d,'prop')
PEOPLE=[
 ('요식업','국밥집 사장님',dict(skin='light',hair='#2A2420',style='perm',side=15,back=17,top='#C9453C',pants='#3A4A6B',cloth='apron',hat='scarf',prop='ladle',mouth='smile')),
 ('어업','고깃배 선장',dict(skin='tan',hair='#8C8C8C',style='short',side=13,top='#F0C030',coat=1,cloth='coat',pants='#2F4B7A',shoe='#2B2B2B',hat='beanie',hatc='#2F5FB0',prop='fish',stubble=1,brow='#8C8C8C',eye=2,mouth='smile',wrinkle=1)),
 ('교육','피아노 선생님',dict(skin='light',hair='#7A4A2A',style='part',side=12,pony=1,top='#D9C39A',cloth='cardigan',skirt='#2F3E66',shoe='#3B2A2A',glasses=1,prop='sheet',mouth='small')),
 ('농업','채소밭 아저씨',dict(skin='tan',hair='#2B2B2B',style='short',side=13,top='#F4F1E4',pants='#3F7A4A',cloth='overall',shoe='#5B3A29',hat='straw',prop='radish',mouth='open',brow='#2B2B2B')),
 ('오락','오락실 단골',dict(skin='light',hair='#3A2A4A',style='messy',side=14,top='#D94B4B',cloth='hoodie',pants='#2B2B33',shoe='#F4F1E4',hat='phones',hatc='#3FB0C0',prop='game',mouth='small')),
 ('소매업','펫샵 사장님',dict(skin='mid',hair='#5A3220',style='bangs',side=18,back=19,top='#F2E2C4',cloth='gapron',pants='#5B6573',shoe='#4A3426',prop='cat',mouth='smile')),
]
def render(o):
    s=Spr();base(s,o);cloth(s,o);head(s,o);hair(s,o);hat(s,o);prop(s,o);return s.finish()
def svg(px,img,label):
    out='<svg role="img" aria-label="%s" width="%d" height="%d" viewBox="0 0 %d %d" shape-rendering="crispEdges" style="display: block">'%(label,W*px,H*px,W,H)
    for y,row in enumerate(img):
        x=0
        while x<W:
            c=row[x]
            if c is None: x+=1;continue
            x2=x
            while x2<W and row[x2]==c: x2+=1
            out+='<rect x="%d" y="%d" width="%d" height="1" fill="#%02x%02x%02x"/>'%((x,y,x2-x)+c);x=x2
    return out+'</svg>'
if __name__=='__main__':
    from PIL import Image
    S=8;im=Image.new('RGB',(W*S*6+7*16,H*S+32),(238,241,244))
    for i,(a,n,o) in enumerate(PEOPLE):
        img=render(o)
        for y in range(H):
            for x in range(W):
                if img[y][x]:
                    for dy in range(S):
                        for dx in range(S): im.putpixel((16+i*(W*S+16)+x*S+dx,16+y*S+dy),img[y][x])
    im.save('preview_spr_preview.png');print('saved')
