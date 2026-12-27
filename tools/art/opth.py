# -*- coding: utf-8 -*-
# 옵션 그림 공용 도구
import math
from opt import C as C0,hx,mul,shadow,steam,S
W='#FFFFFF';INKC='#28304A'
class K(C0):
    def R(s,x0,y0,x1,y1,c,layer='g'):
        for y in range(int(round(y0)),int(round(y1))+1):
            for x in range(int(round(x0)),int(round(x1))+1): s.P(x,y,c,layer)
    def ln(s,x0,y0,x1,y1,c,layer='g'):
        n=int(max(abs(x1-x0),abs(y1-y0)))or 1
        for i in range(n+1): s.P(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,layer)
    def SE(s,cx,cy,rx,ry,c,hl=1.16,sd=.8):
        for y in range(int(cy-ry)-1,int(cy+ry)+2):
            for x in range(int(cx-rx)-1,int(cx+rx)+2):
                u=(x-cx)/rx;v=(y-cy)/ry
                if u*u+v*v<=1.0:
                    t=u*.7+v*.8
                    s.P(x,y,mul(c,sd) if t>.55 else (mul(c,hl) if t<-.6 else c))
    def SR(s,x0,y0,x1,y1,c,hl=1.14,sd=.8):
        s.R(x0,y0,x1,y1,c);s.R(x0,y0,x1,y0,mul(c,hl));s.R(x0,y0,x0,y1,mul(c,hl))
        s.R(x1,y0,x1,y1,mul(c,sd));s.R(x0,y1,x1,y1,mul(c,sd))
    def poly(s,pts,c,layer='g'):
        ys=[p[1] for p in pts];xs=[p[0] for p in pts];n=len(pts)
        for y in range(int(min(ys))-1,int(max(ys))+2):
            for x in range(int(min(xs))-1,int(max(xs))+2):
                ins=False;j=n-1
                for i in range(n):
                    xi,yi=pts[i];xj,yj=pts[j]
                    if (yi>y)!=(yj>y) and x<(xj-xi)*(y-yi)/(yj-yi+1e-9)+xi: ins=not ins
                    j=i
                if ins or (x,y) in [(int(round(a)),int(round(b))) for a,b in pts]: s.P(x,y,c,layer)
    def X(s,x0,y0,x1,y1):
        for y in range(y0,y1+1):
            for x in range(x0,x1+1): s.g.pop((x,y),None)
    def spark(s,x,y,c=W):
        s.L([(x,y-1),(x-1,y),(x,y),(x+1,y),(x,y+1)],c,'top')
def sheet(arts,path,cols=15,sc=6):
    from PIL import Image
    ks=sorted(arts);rows=(len(ks)+cols-1)//cols
    im=Image.new('RGB',(cols*27+3,rows*27+3),(238,240,246))
    for n,k in enumerate(ks):
        g=arts[k]()
        for (x,y),c in g.items(): im.putpixel((3+x+(n%cols)*27,3+y+(n//cols)*27),tuple(c))
    im.resize((im.width*sc,im.height*sc),Image.NEAREST).save(path)
