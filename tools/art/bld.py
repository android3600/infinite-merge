# -*- coding: utf-8 -*-
import boat
W,H=48,40
def hx(h): return (int(h[1:3],16),int(h[3:5],16),int(h[5:7],16))
def mul(c,f):
    c=hx(c) if isinstance(c,str) else c
    return tuple(max(0,min(255,int(v*f))) for v in c)
class Cv:
    def __init__(s): s.g={};s.soft={}
    def P(s,x,y,c,soft=False):
        c=hx(c) if isinstance(c,str) else c
        if 0<=x<W and 0<=y<H: (s.soft if soft else s.g)[(x,y)]=c
    def R(s,x0,y0,x1,y1,c,soft=False):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.P(x,y,c,soft)
    def done(s):
        INK=(28,37,64);out=dict(s.soft)
        for k,v in s.g.items(): out[k]=v
        for (x,y) in list(s.g):
            for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)):
                k=(x+dx,y+dy)
                if k not in s.g and 0<=k[0]<W and 0<=k[1]<H: out[k]=INK
        return out
def ground(c,col='#C9CEDA',dark='#AEB5C4'):
    c.R(3,35,44,37,col,True);c.R(5,38,42,38,dark,True);c.R(3,35,44,35,mul(col,1.08),True)
def gukbap():
    c=Cv();ground(c)
    wall='#F3E9D2'
    c.R(8,17,40,34,wall);c.R(37,17,40,34,mul(wall,0.86));c.R(8,33,40,34,'#B9A98A');c.R(37,33,40,34,mul('#B9A98A',0.86))
    # roof
    for i,y in enumerate(range(8,16)):
        x0,x1=12-i,36+i
        c.R(x0,y,x1,y,'#4A5878' if i%2 else '#5C6B8E')
        for x in range(x0+(i%2)*2,x1,4): c.P(x,y,'#3A4763')
    c.R(13,7,35,7,'#36415E');c.R(12,6,13,7,'#36415E');c.R(35,6,36,7,'#36415E')
    c.R(4,16,44,16,'#2E374F');c.R(5,15,43,15,'#6F7FA3')
    # sign
    c.R(14,18,34,21,'#8A5A33');c.R(15,19,33,20,'#C8473D')
    for x in (18,19,22,24,25,28,30,31): c.P(x,19 if x%2 else 20,'#FFFFFF')
    for x in (18,22,25,30): c.P(x,20 if x%2 else 19,'#FFE27A')
    # lantern
    c.R(10,18,12,21,'#E2574C');c.P(11,19,'#FFE27A');c.P(11,20,'#FFC83D');c.R(10,17,12,17,'#3A3F55');c.P(11,22,'#FFC83D')
    # door
    c.R(19,23,30,34,'#6B4A32');c.R(20,24,23,29,'#FFE9A8');c.R(26,24,29,29,'#FFE9A8');c.R(20,30,23,33,'#A56C35');c.R(26,30,29,33,'#A56C35')
    c.P(20,24,'#FFF6D6');c.P(26,24,'#FFF6D6');c.R(20,27,23,27,'#C9A45E');c.R(26,27,29,27,'#C9A45E')
    c.R(19,23,30,25,'#2B4C8C');c.R(19,26,30,26,'#1F3A6E')
    for x in (22,25,28): c.P(x,25,'#F3E9D2');c.P(x,26,'#F3E9D2')
    c.P(21,24,'#FFFFFF');c.P(24,24,'#FFFFFF');c.P(27,24,'#FFFFFF')
    # window
    c.R(9,24,16,30,'#6B4A32');c.R(10,25,15,29,'#FFE9A8');c.R(12,25,13,29,'#6B4A32');c.R(10,27,15,27,'#6B4A32');c.P(10,25,'#FFF6D6');c.R(9,31,16,31,'#8A5A33')
    # menu board
    c.R(32,26,36,31,'#33503F');c.R(32,26,36,26,'#8A5A33');c.R(32,31,36,31,'#8A5A33')
    for (x,y) in ((33,27),(34,27),(35,28),(33,29),(34,29),(35,29)): c.P(x,y,'#E6EEF5')
    c.P(32,32,'#6B4A32');c.P(36,32,'#6B4A32');c.P(32,33,'#6B4A32');c.P(36,33,'#6B4A32')
    # pot + stove
    c.R(39,31,45,34,'#8C8F9C');c.R(39,34,45,34,'#6D7080');c.R(41,32,43,33,'#F0673A');c.P(42,32,'#FFE27A')
    c.R(38,27,46,30,'#2A2F3F');c.R(39,26,45,26,'#4A5068');c.R(38,27,46,27,'#4A5068');c.R(41,25,43,25,'#2A2F3F');c.P(39,28,'#5C6384')
    o=c.done()
    for (x,y) in ((41,22),(42,21),(43,22),(42,19),(44,20),(41,17),(43,16)): o[(x,y)]=(255,255,255)
    for (x,y) in ((42,22),(43,20),(42,17)): o[(x,y)]=(226,232,242)
    return o
def store():
    c=Cv();ground(c)
    c.R(5,12,43,34,'#F4F6FA');c.R(40,12,43,34,'#DDE2EC');c.R(4,10,44,11,'#9AA3B8');c.R(4,10,44,10,'#B9C1D3')
    # sign band
    c.R(5,12,43,17,'#1FA59B');c.R(5,16,43,17,'#F5B400');c.R(5,12,43,12,'#3CC4B9');c.R(40,12,43,15,'#178A82');c.R(40,16,43,17,'#D49B00')
    for x in (14,15,17,19,20,22,24,25,27,29,30,32): c.P(x,13 if x%3 else 14,'#FFFFFF');c.P(x,14,'#FFFFFF')
    c.R(8,13,10,15,'#FFFFFF');c.P(9,14,'#F0673A')
    # glass
    c.R(6,19,42,33,'#DDE2EC')
    for x0,x1 in ((7,18),(30,41)):
        c.R(x0,20,x1,32,'#BFE6F7');c.R(x0,20,x1,20,'#DDF3FC')
        for i,col in enumerate(['#F0673A','#3FA65A','#F5B400','#7C6CF2','#E2574C','#3B82F6']):
            x=x0+1+i*2
            if x<x1: c.R(x,24,x,25,col);c.R(x,28,x,29,['#3B82F6','#F5B400','#E2574C','#3FA65A','#F0673A','#7C6CF2'][i])
        c.R(x0,26,x1,26,'#8FB9CC');c.R(x0,30,x1,30,'#8FB9CC')
        for i in range(4): c.P(x0+2+i,23-i if 23-i>=20 else 20,'#FFFFFF')
    # door
    c.R(20,19,28,34,'#9AA3B8');c.R(21,20,24,33,'#D8F1FC');c.R(25,20,27,33,'#D8F1FC');c.R(24,20,24,33,'#9AA3B8');c.P(23,27,'#3A3F55');c.P(25,27,'#3A3F55');c.P(21,20,'#FFFFFF');c.P(22,21,'#FFFFFF')
    c.R(20,18,28,18,'#F5B400')
    c.R(6,33,42,34,'#9AA3B8')
    # parasol + table
    c.R(40,22,46,22,'#E2574C');c.R(41,21,45,21,'#E2574C');c.R(42,20,44,20,'#FFFFFF');c.P(42,22,'#FFFFFF');c.P(44,22,'#FFFFFF');c.P(41,21,'#FFFFFF');c.P(45,21,'#FFFFFF')
    c.R(43,23,43,33,'#6B7286');c.R(40,29,46,29,'#F4F6FA');c.R(40,30,46,30,'#C9CEDA');c.P(41,34,'#6B7286');c.P(45,34,'#6B7286');c.P(41,31,'#6B7286');c.P(45,31,'#6B7286');c.P(41,32,'#6B7286');c.P(45,32,'#6B7286');c.P(41,33,'#6B7286');c.P(45,33,'#6B7286')
    # bin
    c.R(1,29,4,34,'#3FA65A');c.R(1,29,4,29,'#2E8046');c.P(2,31,'#FFFFFF');c.P(3,31,'#FFFFFF')
    return c.done()
def field():
    c=Cv()
    c.R(2,22,45,37,'#8A5A33',True);c.R(4,38,43,38,'#6B4A32',True)
    for y in range(23,37,3): c.R(2,y,45,y,'#6F4526',True);c.R(2,y+1,45,y+1,'#A56C35',True)
    c.R(2,21,45,21,'#7BD08A',True);c.R(2,20,45,20,'#3FA65A',True)
    # greenhouse
    for i,(x0,x1) in enumerate([(11,21),(9,23),(8,24),(7,25)]): c.R(x0,7+i,x1,7+i,'#EAF6FA')
    c.R(6,11,26,20,'#DDEFF5');c.R(11,7,21,7,'#FFFFFF');c.R(8,9,10,10,'#FFFFFF')
    for x in (10,14,18,22): c.R(x,8 if 10<x<22 else 10,x,20,'#A9C6D3')
    c.R(6,15,26,15,'#A9C6D3');c.R(14,13,18,20,'#7FA6B8');c.R(15,14,17,20,'#5E8496');c.P(17,17,'#FFE27A')
    c.R(23,11,26,20,'#C5DEE8')
    # scarecrow
    c.R(37,9,37,24,'#6B4A32');c.R(32,13,42,13,'#6B4A32')
    c.R(35,5,39,5,'#B8863A');c.R(34,6,40,6,'#D9A94E');c.R(35,7,39,10,'#F1D58A');c.P(36,8,'#3A3F55');c.P(38,8,'#3A3F55');c.P(37,9,'#C8473D')
    c.R(34,12,40,18,'#E2574C');c.R(34,12,40,12,'#F28178');c.R(39,13,40,18,'#B23E36');c.R(36,14,38,15,'#FFFFFF')
    c.P(31,13,'#E8C56A');c.P(31,14,'#E8C56A');c.P(43,13,'#E8C56A');c.P(43,14,'#E8C56A');c.R(35,19,36,20,'#E8C56A');c.R(38,19,39,20,'#E8C56A')
    o=c.done()
    # crops
    kinds=[('#3FA65A','#7BD08A',None),('#3FA65A','#7BD08A','#FFFFFF'),('#2E8046','#5DBB6E','#F0873A'),('#3FA65A','#A6E3A1',None),('#2E8046','#7BD08A','#E2574C')]
    for r,y in enumerate(range(24,37,3)):
        g1,g2,root=kinds[r]
        for x in range(4+(r%2)*2,43,5):
            if 30<=x<=42 and y<=24: continue
            o[(x,y-2)]=hx(g2);o[(x+1,y-2)]=hx(g1);o[(x-1,y-1)]=hx(g1);o[(x,y-1)]=hx(g2);o[(x+1,y-1)]=hx(g1);o[(x+2,y-1)]=hx(g1)
            if root: o[(x,y)]=hx(root);o[(x+1,y)]=hx(root)
    # basket
    for y in range(31,36):
        for x in range(39,45): o[(x,y)]=hx('#C98A4B') if (x+y)%2 else hx('#A56C35')
    for x in range(38,46): o[(x,30)]=hx('#E0A765')
    for (x,y,col) in ((39,29,'#E2574C'),(40,29,'#E2574C'),(41,28,'#3FA65A'),(42,29,'#F0873A'),(43,29,'#F0873A'),(44,28,'#7BD08A'),(40,28,'#B23E36'),(43,28,'#FFFFFF')): o[(x,y)]=hx(col)
    return o
ALL=[('국밥집','요식업',gukbap),('편의점','소매업',store),('채소밭','농업',field),('고깃배','어업',boat.build)]
def svg(fn,w,h,label):
    g=fn();o=f'<svg role="img" aria-label="{label}" width="{w}" height="{h}" viewBox="0 0 {W} {H}" shape-rendering="crispEdges" style="display: block">'
    for y in range(H):
        x=0
        while x<W:
            c=g.get((x,y))
            if c is None: x+=1;continue
            x2=x
            while x2<W and g.get((x2,y))==c: x2+=1
            o+='<rect x="%d" y="%d" width="%d" height="1" fill="#%02x%02x%02x"/>'%((x,y,x2-x)+tuple(c));x=x2
    return o+'</svg>'
if __name__=='__main__':
    from PIL import Image
    im=Image.new('RGB',(W*4+10,H),(226,229,236))
    for i,(n,k,fn) in enumerate(ALL):
        for (x,y),c in fn().items(): im.putpixel((x+i*(W+3),y),tuple(c))
    im.resize((im.width*6,im.height*6),Image.NEAREST).save('preview_bld.png');print('saved')
