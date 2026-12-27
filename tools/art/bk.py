# -*- coding: utf-8 -*-
# 건물 도트 그림 공통 도구 (48x40)
from bld import Cv,hx,mul,ground,W,H
def wall(c,x0,y0,x1,y1,col,base=None,sh=3):
    c.R(x0,y0,x1,y1,col);c.R(x1-sh+1,y0,x1,y1,mul(col,.86))
    b=base or mul(col,.74);c.R(x0,y1-1,x1,y1,b);c.R(x1-sh+1,y1-1,x1,y1,mul(b,.86))
def flatroof(c,x0,x1,y,col,h=2):
    c.R(x0-1,y,x1+1,y+h-1,col);c.R(x0-1,y,x1+1,y,mul(col,1.2));c.R(x1-2,y+1,x1+1,y+h-1,mul(col,.85))
def tileroof(c,x0,x1,ytop,rows,c1='#5C6B8E',c2='#4A5878',dot='#3A4763',eave='#2E374F'):
    for i in range(rows):
        y=ytop+i;a,b=x0-i,x1+i
        c.R(a,y,b,y,c2 if i%2 else c1)
        for x in range(a+(i%2)*2,b,4): c.P(x,y,dot)
    c.R(x0+1,ytop-1,x1-1,ytop-1,mul(dot,.9));c.R(x0-rows-1,ytop+rows,x1+rows+1,ytop+rows,eave);c.R(x0-rows,ytop+rows-1,x1+rows,ytop+rows-1,mul(c1,1.18))
def gable(c,x0,x1,ytop,ybase,col,edge=None):
    n=ybase-ytop;mid=(x0+x1)/2
    for i in range(n+1):
        y=ytop+i;half=(x1-x0)/2*i/n+1
        a,b=int(round(mid-half)),int(round(mid+half))
        c.R(a,y,b,y,col if i%2 else mul(col,1.1));c.P(a,y,edge or mul(col,.7));c.P(b,y,edge or mul(col,.7))
    c.R(x0-1,ybase,x1+1,ybase,edge or mul(col,.7))
def awning(c,x0,x1,y,h,a,b='#FFFFFF',w=3):
    for x in range(x0,x1+1):
        col=a if ((x-x0)//w)%2==0 else b
        c.R(x,y,x,y+h-1,col);c.P(x,y,mul(col,1.12))
        c.P(x,y+h-1,mul(col,.8))
        if ((x-x0)%w)!=w-1 or True:
            if ((x-x0)//w)%2==0: c.P(x,y+h,mul(a,.8))
def sign(c,x0,y0,x1,y1,bg,fg='#FFFFFF',frame=None,pat=0,fg2=None):
    if frame: c.R(x0-1,y0-1,x1+1,y1+1,frame)
    c.R(x0,y0,x1,y1,bg);c.R(x0,y0,x1,y0,mul(bg,1.15))
    ym=(y0+y1)//2
    seq=[(0,0),(1,0),(1,1),(3,0),(3,1),(4,1),(6,0),(7,0),(7,1),(9,1),(10,0),(10,1),(12,0),(13,1),(13,0),(15,0),(15,1),(16,1)]
    wd=x1-x0-3
    for i,(dx,dy) in enumerate(seq):
        if dx<=wd: c.P(x0+2+dx,ym+dy-(1 if y1-y0>=3 else 0)+((pat+dx)%2 if y1-y0>=4 else 0),fg2 if (fg2 and i%3==0) else fg)
def win(c,x0,y0,x1,y1,frame='#6B4A32',glass='#BFE6F7',cross=True,sill=None,hi='#E6F6FD'):
    c.R(x0,y0,x1,y1,frame);c.R(x0+1,y0+1,x1-1,y1-1,glass);c.R(x0+1,y0+1,x1-1,y0+1,hi)
    c.P(x0+1,y0+2,hi)
    if cross:
        xm=(x0+x1)//2;c.R(xm,y0+1,xm,y1-1,frame)
        if y1-y0>=6: ym=(y0+y1)//2;c.R(x0+1,ym,x1-1,ym,frame)
    if sill: c.R(x0-1,y1+1,x1+1,y1+1,sill)
def gdoor(c,x0,y0,x1,y1,frame='#9AA3B8',glass='#D8F1FC'):
    c.R(x0,y0,x1,y1,frame);xm=(x0+x1)//2
    c.R(x0+1,y0+1,xm-1,y1-1,glass);c.R(xm+1,y0+1,x1-1,y1-1,glass)
    c.P(x0+1,y0+1,'#FFFFFF');c.P(x0+2,y0+2,'#FFFFFF');c.P(xm-1,(y0+y1)//2,'#3A3F55');c.P(xm+1,(y0+y1)//2,'#3A3F55')
def wdoor(c,x0,y0,x1,y1,col='#8A5A33',pane='#FFE9A8'):
    c.R(x0,y0,x1,y1,mul(col,.75));c.R(x0+1,y0+1,x1-1,y1,col)
    ym=y0+(y1-y0)//2
    c.R(x0+2,y0+2,x1-2,ym-1,pane);c.P(x0+2,y0+2,'#FFF6D6');c.R(x0+2,ym+1,x1-2,y1-1,mul(col,.85));c.P(x1-2,ym,'#FFE27A')
def tree(c,x,y,g1='#3FA65A',g2='#7BD08A',g3='#2E8046',r=4,trunk='#6B4A32',th=4):
    c.R(x,y,x+1,y+th,trunk);c.P(x+1,y+1,mul(trunk,.8))
    for dy in range(-r,r):
        hw=int((r*r-dy*dy)**.5+.3)
        for dx in range(-hw,hw+1):
            col=g2 if (dx<0 and dy<0) else (g3 if (dx>hw-2 or dy>r-3) else g1)
            c.P(x+dx,y-r+dy+1,col)
def bush(c,x,y,g1='#3FA65A',g2='#7BD08A',w=5):
    c.R(x,y,x+w,y+2,g1);c.R(x+1,y-1,x+w-1,y-1,g1);c.R(x+1,y-1,x+2,y,g2);c.R(x+w-1,y+1,x+w,y+2,mul(g1,.8))
def pot(c,x,y,flower='#E2574C',leaf='#3FA65A',potc='#C98A4B'):
    c.R(x,y,x+2,y+2,potc);c.R(x,y,x+2,y,mul(potc,1.2));c.P(x+2,y+2,mul(potc,.8));c.P(x+1,y-1,leaf);c.P(x,y-2,leaf);c.P(x+2,y-2,leaf);(c.P(x+1,y-3,flower),c.P(x,y-3,flower)) if flower else None
def lamp(c,x,y,h=9):
    c.R(x,y,x,y+h,'#3A3F55');c.R(x-1,y-2,x+1,y-1,'#FFE27A');c.R(x-1,y-3,x+1,y-3,'#3A3F55');c.P(x,y-1,'#FFC83D')
def chimney(c,x,y0,y1,col='#8C8F9C',w=3):
    c.R(x,y0,x+w-1,y1,col);c.R(x+w-1,y0,x+w-1,y1,mul(col,.8));c.R(x-1,y0,x+w,y0,mul(col,.7))
def smoke(o,pts,a=(255,255,255),b=(226,232,242)):
    for i,(x,y) in enumerate(pts):
        if 0<=x<W and 0<=y<H: o[(x,y)]=a if i%3 else b
def sheet(items,path,cols=5,scale=6):
    from PIL import Image
    rows=(len(items)+cols-1)//cols
    im=Image.new('RGB',(cols*(W+3)+3,rows*(H+3)+3),(226,229,236))
    for i,(n,fn) in enumerate(items):
        g=fn()
        for (x,y),col in g.items(): im.putpixel((3+x+(i%cols)*(W+3),3+y+(i//cols)*(H+3)),tuple(col))
    im.resize((im.width*scale,im.height*scale),Image.NEAREST).save(path)
