# -*- coding: utf-8 -*-
# 옵션 카드 도트 그림 (24x24). 요식업 15종
S=24
def hx(h): return (int(h[1:3],16),int(h[3:5],16),int(h[5:7],16))
def mul(c,f):
    c=hx(c) if isinstance(c,str) else c
    return tuple(max(0,min(255,int(v*f))) for v in c)
class C:
    def __init__(s): s.g={};s.top={};s.soft={}
    def P(s,x,y,c,layer='g'):
        c=hx(c) if isinstance(c,str) else c;x=int(round(x));y=int(round(y))
        if 0<=x<S and 0<=y<S: getattr(s,layer)[(x,y)]=c
    def R(s,x0,y0,x1,y1,c,layer='g'):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.P(x,y,c,layer)
    def E(s,cx,cy,rx,ry,c,layer='g'):
        for y in range(int(cy-ry)-1,int(cy+ry)+2):
            for x in range(int(cx-rx)-1,int(cx+rx)+2):
                if ((x-cx)/rx)**2+((y-cy)/ry)**2<=1.0: s.P(x,y,c,layer)
    def L(s,pts,c,layer='g'):
        for (x,y) in pts: s.P(x,y,c,layer)
    def done(s):
        INK=(28,37,64);o=dict(s.soft);o.update(s.g)
        for (x,y) in list(s.g):
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                k=(x+dx,y+dy)
                if k not in s.g and 0<=k[0]<S and 0<=k[1]<S: o[k]=INK
        o.update(s.top);return o
SH=(196,202,216)
def shadow(c,cx=11.5,y=21.5,rx=9): c.E(cx,y,rx,1.6,SH,'soft')
def steam(c,xs,y=3):
    for i,x in enumerate(xs):
        d=1 if i%2 else -1
        c.L([(x,y+1),(x+d,y),(x,y-1),(x-d,y-2)],(255,255,255),'top');c.P(x+d,y-1,(226,232,242),'top')
W='#FFFFFF'
def bowl(body,rimc,soup,fill,hot=True,spoon=False):
    """위에서 비스듬히 본 그릇: 입구가 넓게 보여 건더기가 잘 드러남"""
    c=C();shadow(c)
    # 몸통
    for y in range(11,20):
        ins=[0,0,0,1,1,2,3,4,6][y-11]
        c.R(2+ins,y,21-ins,y,body)
        c.P(2+ins,y,mul(body,1.25));c.P(3+ins,y,mul(body,1.12))
        c.R(19-ins,y,21-ins,y,mul(body,.78))
    c.R(8,20,15,20,mul(body,.7));c.R(9,21,14,21,mul(body,.58))
    # 입구
    c.E(11.5,10.5,10,4.6,rimc);c.E(11.5,10.5,8.8,3.7,mul(soup,.82));c.E(11.5,10.2,8.4,3.3,soup)
    c.L([(4,9),(5,8),(6,7)],mul(rimc,1.3))
    fill(c)
    if spoon: c.L([(18,5),(19,4),(20,3),(21,2)],'#C9CEDA');c.L([(17,6),(16,7)],'#E6EEF5');c.P(21,3,'#8C8F9C')
    if hot: steam(c,(7,12,16))
    return c.done()
def plate(col,food,rim=None):
    c=C();shadow(c,y=20.5,rx=10)
    c.E(11.5,15.5,11,5.2,col);c.E(11.5,15.2,9.2,4,mul(col,.93));c.E(11.5,15,8.6,3.5,col)
    c.L([(3,13),(4,12),(5,12)],W);c.R(6,20,17,20,mul(col,.78))
    if rim: 
        for x in range(2,22,3): c.P(x,16 if 4<x<19 else 15,rim)
    # 음식은 따로 그려 접시 위에서도 윤곽이 보이게 짙은 테두리를 두름
    f=C();food(f);edge=(70,62,74)
    for (x,y) in list(f.g):
        for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
            k=(x+dx,y+dy)
            if k not in f.g and k in c.g: c.g[k]=edge
    c.g.update(f.g);c.top.update(f.top);return c.done()
TT='#2A2F3F';TR='#565D78'
def seol():
    def f(c):
        c.L([(6,10),(7,9),(8,10),(9,9),(10,10),(7,11),(9,11)],'#FFFDF6')      # 소면
        for (x,y) in ((12,9),(14,10),(13,12)): c.R(x,y,x+2,y,'#C9A58A');c.P(x,y,'#E0C2A8')  # 고기
        for (x,y) in ((11,11),(16,9),(15,12),(8,12),(17,11)): c.P(x,y,'#3FA65A')
        c.P(12,11,'#7BD08A');c.P(16,10,'#7BD08A');c.L([(5,10),(18,10)],'#FFFFFF')
    return bowl(TT,TR,'#F4EFE2',f,spoon=True)
def sundaeguk():
    def f(c):
        for (x,y) in ((6,10),(10,9),(14,11),(9,12)):
            c.R(x,y,x+2,y+1,'#3A2A20');c.P(x+1,y,'#8C6A58');c.P(x+1,y+1,'#6B4A3A')
        for (x,y) in ((13,9),(17,10),(12,12)): c.P(x,y,'#3FA65A');c.P(x+1,y,'#2E8046')
        c.L([(8,9),(16,12),(5,11)],'#B5533C');c.L([(15,9),(7,12)],'#F4E3B5')
    return bowl(TT,TR,'#E3D2AE',f,spoon=True)
def haejang():
    def f(c):
        for (x,y) in ((6,10),(9,9),(13,11),(16,9)): c.L([(x,y),(x+1,y),(x+2,y+1)],'#FFF6D6');c.P(x,y,'#F5D36B')  # 콩나물
        for (x,y) in ((10,11),(14,9)): c.R(x,y,x+1,y+1,'#6B2A22');c.P(x,y,'#8A3A30')                              # 선지
        for (x,y) in ((8,12),(12,9),(17,11),(12,12)): c.P(x,y,'#3FA65A')
        c.L([(7,11),(15,12),(11,10)],'#FF9A6B')
    return bowl(TT,TR,'#D9482F',f,spoon=True)
def tteok():
    def f(c):
        c.E(11.5,14.2,8,3.3,'#C9361F');c.E(11.5,13.8,7.4,2.8,'#E0452F')
        for (x,y,d) in ((5,13,0),(8,11,1),(11,14,0),(14,12,1),(9,15,0),(15,15,0)):
            c.R(x,y,x+3,y+1,'#FFF4DE');c.R(x,y+1,x+3,y+1,'#EAD3A6');c.P(x,y,W);c.P(x+3,y,'#F6E4BF')
        for (x,y) in ((12,11),(17,13),(6,15)): c.L([(x,y),(x+1,y),(x+1,y+1)],'#F0B24A');c.P(x,y,'#F9D27A')   # 어묵
        c.E(4.5,15.5,1.6,1.3,'#FFFFFF');c.P(4,15,'#F5B400');c.P(5,16,'#F5B400')                                 # 달걀
        for (x,y) in ((10,12),(13,15),(16,11)): c.P(x,y,'#3FA65A')
        c.L([(7,12),(13,13)],'#FF8A6B')
    return plate('#EEF2F8',f)
def sundae():
    def f(c):
        for i,(x,y) in enumerate(((5,13),(8,11),(11,13),(14,11),(9,15),(13,15))):
            c.E(x+1.5,y+.5,2.2,1.9,'#2E211B');c.E(x+1.5,y+.5,1.3,1.0,'#7A5A4A');c.P(x+1,y,'#A8846E');c.P(x+2,y+1,'#4A342A')
        c.R(17,13,19,15,'#8A4B3A');c.R(17,13,19,13,'#A8624E');c.P(19,15,'#6B3528')                               # 간
        c.E(3.8,17,1.6,1.1,'#FFFFFF');c.P(3,17,'#E6EEF5');c.P(4,16,'#C9CEDA')                                   # 소금
        c.L([(7,16),(16,14)],'#3FA65A')
    return plate('#F4F1E4',f)
def twigim():
    def f(c):
        # 새우튀김 둘
        for (x,y) in ((4,12),(7,15)):
            c.R(x,y,x+7,y+1,'#E9A93D');c.R(x,y,x+7,y,'#F8D271');c.L([(x+1,y+1),(x+4,y+1),(x+6,y+1)],'#C5832B');c.L([(x+2,y-1),(x+5,y-1)],'#F8D271')
            c.R(x+8,y,x+9,y+1,'#E2574C');c.P(x+10,y-1,'#F28178');c.P(x+10,y+2,'#F28178')
        c.E(16.5,12,2.6,2,'#E9A93D');c.E(16.5,12,1.2,.9,'#F2C14E');c.P(16,11,'#F8D271');c.P(18,13,'#C5832B')    # 고구마
        c.E(15.5,16,2.2,1.6,'#F8D271');c.E(15.5,16,.9,.6,'#EEF2F8');c.P(17,17,'#C5832B')                        # 오징어링
        c.R(2,15,4,17,'#3A2A20');c.R(2,15,4,15,'#6B4A32')                                                        # 간장
    return plate('#F4F1E4',f)
def leg(c,x,y,pal,sesame=False,crisp=False):
    """닭다리: 오른쪽 위로 뼈가 나온 모양. (x,y)는 살 중심"""
    D,M,H=pal
    c.E(x,y,4.6,3.6,M);c.E(x+3,y-2.4,2.6,2.2,M)
    for (dx,dy) in ((-3,2),(-2,3),(-1,3),(0,3),(1,3),(2,2),(3,2),(4,1),(4,0)): c.P(x+dx,y+dy,D)
    for (dx,dy) in ((-3,-1),(-2,-2),(-1,-3),(0,-3),(-3,0)): c.P(x+dx,y+dy,H)
    c.P(x-2,y-1,H)
    for (dx,dy) in ((6,-5),(7,-6)): c.P(x+dx,y+dy,'#F4EFE2');c.P(x+dx+1,y+dy,'#DDD6C2')
    c.L([(x+8,y-8),(x+9,y-7),(x+9,y-8),(x+10,y-6),(x+8,y-7),(x+9,y-6)],'#FFFFFF');c.P(x+10,y-7,'#DDD6C2')
    if crisp: c.L([(x-1,y),(x+2,y-1),(x,y+1),(x+3,y-3),(x-3,y+1)],D);c.L([(x,y-1),(x+3,y-2),(x+1,y+1)],H)
    if sesame: c.L([(x-1,y-1),(x+1,y),(x+3,y-3),(x-2,y+1),(x+2,y+2)],'#FFF6D6')
GO=('#B96A1C','#E3972F','#F8D27A');RE=('#8F2A1A','#CF3F2B','#F47A60')
def yang():
    def f(c): leg(c,7,13,RE,sesame=True);leg(c,12,17,RE,sesame=True);c.L([(18,17),(19,16)],'#3FA65A')
    return plate('#EEF2F8',f)
def fried():
    def f(c): leg(c,7,13,GO,crisp=True);leg(c,12,17,GO,crisp=True);c.R(3,17,5,18,'#FFFFFF');c.R(3,17,5,17,'#F5B400')
    return plate('#EEF2F8',f)
def half():
    def f(c): leg(c,7,13,GO,crisp=True);leg(c,12,17,RE,sesame=True)
    return plate('#EEF2F8',f)
def americano():
    c=C();shadow(c,y=21.5,rx=6)
    for y in range(6,21):
        ins=0 if y<14 else 1
        c.R(6+ins,y,17-ins,y,'#E3F4FB')
    c.R(7,8,16,19,'#3E2619');c.R(7,8,16,9,'#6A4630');c.R(15,8,16,19,'#2E1A11');c.R(7,8,7,19,'#553626')
    for (x,y) in ((8,10),(12,11),(9,14),(13,15),(11,17)): c.R(x,y,x+2,y+1,'#9BD6F2');c.P(x,y,'#F2FBFF');c.P(x+2,y+1,'#6FB6DE')
    c.R(5,5,18,6,'#F4F6FA');c.R(5,5,18,5,'#FFFFFF');c.R(17,5,18,6,'#C9CEDA')
    c.R(13,0,13,5,'#E2574C');c.L([(14,0),(15,0)],'#E2574C');c.L([(13,2),(13,4)],W)
    c.L([(8,16),(8,17),(8,18)],'#7A5A48');c.R(8,20,15,20,'#B7DDEE')
    return c.done()
def latte():
    c=C();shadow(c,y=21.5,rx=9)
    for y in range(10,20):
        ins=[0,0,0,0,1,1,2,2,3,4][y-10];c.R(3+ins,y,18-ins,y,'#FFFFFF');c.R(16-ins,y,18-ins,y,'#DDE2EC');c.P(3+ins,y,'#FFFFFF')
    c.R(8,20,13,20,'#C9CEDA')
    c.E(10.5,9.5,8,3.6,'#FFFFFF');c.E(10.5,9.5,6.8,2.8,'#B8844F');c.E(10.5,9.3,6.2,2.3,'#CFA070')
    for (x,y) in ((9,8),(10,9),(11,8),(12,9),(8,9),(9,10),(10,10),(11,10),(10,11)): c.P(x,y,'#FFF6E4')   # 하트
    c.P(10,8,'#CFA070');c.L([(6,9),(14,10)],'#E8C79A')
    c.R(19,12,21,12,W);c.R(21,13,21,16,W);c.R(19,17,21,17,W);c.P(20,13,'#DDE2EC')
    steam(c,(7,13),y=3);return c.done()
def espresso():
    c=C();shadow(c,y=21.5,rx=9)
    c.E(11.5,19.5,9.5,2.4,'#F4F6FA');c.E(11.5,19.2,7.5,1.6,'#DDE2EC');c.R(4,21,19,21,'#C9CEDA')
    for y in range(11,19):
        ins=[0,0,0,0,1,1,2,3][y-11];c.R(6+ins,y,15-ins,y,'#FFFFFF');c.R(14-ins,y,15-ins,y,'#DDE2EC')
    c.E(10.5,10.8,5,2,'#FFFFFF');c.E(10.5,10.8,3.9,1.3,'#3A2318');c.L([(8,10),(9,10),(10,10),(11,11)],'#C98A4B');c.P(12,10,'#E0A765')
    c.R(16,12,18,12,W);c.R(18,13,18,15,W);c.R(16,16,18,16,W)
    c.E(19.5,19,1.5,1.1,'#5B3A2A');c.P(19,19,'#8A5A33');c.P(20,19,'#3A2318')   # 원두
    c.R(3,18,5,18,'#B9C1D3');c.L([(2,17),(1,16)],'#DDE2EC')                     # 스푼
    steam(c,(9,13),y=5);return c.done()
CB='#FFFFFF';CR='#E8ECF4'
def jjajang():
    def f(c):
        c.E(11.5,10.2,8.4,3.3,'#F3D98B')
        for (x,y) in ((4,10),(6,12),(17,11),(18,9),(15,12)): c.L([(x,y),(x+1,y)],'#E5C36A')
        c.E(11,10,5.6,2.4,'#2B1D15');c.L([(8,9),(9,9),(12,8),(13,9)],'#5B3A2A');c.L([(7,10),(14,11),(10,11)],'#120C08')
        c.L([(10,8),(11,8),(12,9),(11,9)],'#8FD98F');c.L([(10,9),(13,8)],'#3FA65A')        # 오이채
        c.L([(8,11),(14,10)],'#7BD08A');c.P(15,9,'#F5B400')
    return bowl(CB,CR,'#F3D98B',f,hot=False)
def jjamppong():
    def f(c):
        c.L([(5,10),(6,9),(7,10),(8,9),(9,10),(6,11),(8,11)],'#F6E2A4')                     # 면
        c.R(12,9,14,10,'#2A2F3F');c.R(12,9,14,9,'#565D78');c.P(13,10,'#F0A24B')              # 홍합
        c.E(16,11,1.6,1.1,'#FFF1E4');c.P(16,11,'#E0452F')                                     # 오징어
        for (x,y) in ((10,12),(15,9),(11,9),(18,10)): c.P(x,y,'#3FA65A')
        c.L([(9,12),(13,12),(17,12)],'#FF9A6B');c.L([(10,10),(14,12)],'#A8321E')
        c.R(7,12,8,12,'#FF7A5C')                                                              # 새우
    return bowl(CB,CR,'#E0452F',f)
def tangsu():
    def f(c):
        for (x,y) in ((5,13),(9,11),(13,13),(8,15),(12,16),(16,11),(16,15)):
            c.E(x+1,y+.4,2.3,1.7,'#E3972F');c.E(x+.6,y,1.3,.8,'#F6C665');c.P(x+2,y+1,'#B96A1C')
        for (x,y) in ((6,12),(11,13),(15,14),(10,17)): c.L([(x,y),(x+1,y)],'#F0A24B')        # 소스
        for (x,y,col) in ((8,13,'#E2574C'),(12,11,'#3FA65A'),(14,16,'#F5B400'),(7,16,'#3FA65A'),(17,13,'#E2574C'),(11,15,'#F5B400')): c.P(x,y,col)
    return plate('#FFFFFF',f)
ART={(0,1,0):seol,(0,1,1):sundaeguk,(0,1,2):haejang,(0,0,0):tteok,(0,0,1):sundae,(0,0,2):twigim,
     (0,2,0):yang,(0,2,1):fried,(0,2,2):half,(0,3,0):americano,(0,3,1):latte,(0,3,2):espresso,(0,4,0):jjajang,(0,4,1):jjamppong,(0,4,2):tangsu}
if __name__=='__main__':
    from PIL import Image
    ks=sorted(ART);im=Image.new('RGB',(5*27+3,3*27+3),(238,240,246))
    for n,k in enumerate(ks):
        g=ART[k]();col=n//3;row=n%3
        for (x,y),c in g.items(): im.putpixel((3+x+col*27,3+y+row*27),tuple(c))
    im.resize((im.width*8,im.height*8),Image.NEAREST).save('preview_opt.png');print('ok')
