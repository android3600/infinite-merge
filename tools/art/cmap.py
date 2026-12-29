# -*- coding: utf-8 -*-
# 충남 15개 시·군 지도 초안: 실제 위치를 본뜬 도트 지도. 테두리 안의 점을 가장 가까운 시·군에 나눠 줍니다.
# 대전과 세종은 충남이 아니라서 빈 자리로 둡니다.  실행: python tools/art/cmap.py -> out/cmap.json, out/cmap_*.png
import os,json,math
HERE=os.path.dirname(os.path.abspath(__file__))
# 대전 모드 BOSSES 순서와 같은 번호. (경도, 위도)는 시·군청 근처의 대략 값
CITY=[('서산',126.47,36.76),('태안',126.27,36.70),('당진',126.66,36.90),('홍성',126.64,36.57),('예산',126.83,36.69),('아산',127.00,36.80),('천안',127.20,36.82),
      ('공주',127.10,36.46),('청양',126.82,36.43),('보령',126.60,36.32),('부여',126.89,36.25),('서천',126.68,36.08),('논산',127.12,36.17),('계룡',127.24,36.27),('금산',127.48,36.11)]
GAP=[('세종',127.28,36.57),('대전',127.39,36.35)]
OUT=[(126.25,36.97),(126.38,37.01),(126.55,37.05),(126.80,37.03),(126.90,36.92),(127.05,36.94),(127.20,36.97),(127.36,36.90),(127.46,36.78),(127.40,36.66),
     (127.44,36.52),(127.56,36.40),(127.58,36.26),(127.66,36.16),(127.68,36.05),(127.58,35.97),(127.42,35.99),(127.30,36.05),(127.15,36.07),(127.02,36.05),
     (126.90,36.09),(126.76,36.00),(126.56,36.00),(126.50,36.10),(126.49,36.25),(126.45,36.40),(126.48,36.54),(126.44,36.68),(126.39,36.62),(126.38,36.41),
     (126.31,36.44),(126.28,36.56),(126.14,36.68),(126.13,36.80),(126.18,36.90)]
GW,GH=46,40;X0,X1,Y0,Y1=126.08,127.72,35.93,37.09
def inside(x,y):
    c=False;n=len(OUT)
    for i in range(n):
        x1,y1=OUT[i];x2,y2=OUT[(i+1)%n]
        if (y1>y)!=(y2>y) and x<(x2-x1)*(y-y1)/(y2-y1)+x1: c=not c
    return c
K=math.cos(math.radians(36.5))
def grid():
    g=[[-1]*GW for _ in range(GH)];seeds=CITY+GAP
    for r in range(GH):
        for c in range(GW):
            x=X0+(c+.5)*(X1-X0)/GW;y=Y1-(r+.5)*(Y1-Y0)/GH
            if not inside(x,y): continue
            d=[((x-s[1])*K)**2+(y-s[2])**2 for s in seeds];w=d.index(min(d))
            # 계룡은 실제로 아주 작은 시라서 가까운 점만 가짐
            if w==13 and min(d)>0.075**2: d[13]=9;w=d.index(min(d))
            g[r][c]=w if w<len(CITY) else -2-(w-len(CITY))
    return g
def center(g,i):
    P=[(c,r) for r in range(GH) for c in range(GW) if g[r][c]==i];return (sum(p[0] for p in P)/len(P)+.5,sum(p[1] for p in P)/len(P)+.5,len(P))
# ----- 매끈한 지도: 테두리를 둥글린 뒤, 시·군마다 "다른 곳보다 내 쪽이 가까운 땅"을 잘라 다각형으로 만듭니다 -----
WGT={13:-0.005}  # 계룡은 실제로 아주 작은 시라서 몫을 줄임
def smooth(P,n=2):
    for _ in range(n):
        Q=[]
        for i in range(len(P)):
            a,b=P[i],P[(i+1)%len(P)];Q.append((a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25));Q.append((a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75))
        P=Q
    return P
def clip(P,f):
    # f(p) >= 0 인 쪽만 남김
    out=[]
    for i in range(len(P)):
        a,b=P[i],P[(i+1)%len(P)];fa,fb=f(a),f(b)
        if fa>=0: out.append(a)
        if (fa>=0)!=(fb>=0):
            t=fa/(fa-fb);out.append((a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))
    return out
def despike(P):
    # 갔다가 그대로 되돌아오는 실 같은 꼭짓점을 지움
    ch=True
    while ch and len(P)>3:
        ch=False
        for i in range(len(P)):
            a,b,c=P[i-1],P[i],P[(i+1)%len(P)];ux,uy,vx,vy=a[0]-b[0],a[1]-b[1],c[0]-b[0],c[1]-b[1]
            lu,lv=(ux*ux+uy*uy)**.5,(vx*vx+vy*vy)**.5
            if lu<.5 or lv<.5 or (ux*vx+uy*vy)/(lu*lv)>.985: P=P[:i]+P[i+1:];ch=True;break
    return P
def polys(scale=330):
    xy=lambda lon,lat:((lon-X0)*K*scale,(Y1-lat)*scale)
    seeds=[xy(c[1],c[2]) for c in CITY+GAP];out=smooth([xy(*p) for p in OUT])
    w=[WGT.get(i,0)*scale*scale for i in range(len(seeds))];res=[]
    for i,s in enumerate(seeds):
        P=out
        for j,t in enumerate(seeds):
            if i==j or not P: continue
            P=clip(P,lambda p,s=s,t=t,i=i,j=j:((p[0]-t[0])**2+(p[1]-t[1])**2-w[j])-((p[0]-s[0])**2+(p[1]-s[1])**2-w[i]))
        # 홍성과 보령은 천수만 동쪽 땅만 가짐 (만 건너 안면도 끝이 실처럼 붙어 나오는 것을 막음)
        if i in (3,9) and P: xm=xy(126.43,0)[0];P=clip(P,lambda p:p[0]-xm)
        res.append(despike(P))
    return res,((X1-X0)*K*scale,(Y1-Y0)*scale)
def centroid(P):
    A=cx=cy=0
    for i in range(len(P)):
        x1,y1=P[i];x2,y2=P[(i+1)%len(P)];c=x1*y2-x2*y1;A+=c;cx+=(x1+x2)*c;cy+=(y1+y2)*c
    return cx/(3*A),cy/(3*A)
def js(scale=330):
    # 게임에 넣을 자료: 시·군 15곳과 빈 자리 2곳의 경로, 글자 놓을 자리(%)
    PL,(mw,mh)=polys(scale);pth=lambda P:'M'+'L'.join('%.0f %.0f'%p for p in P)+'Z'
    pc=[centroid(p) for p in PL]
    return 'const CMAPV='+json.dumps({'w':round(mw),'h':round(mh),'p':[pth(p) for p in PL[:15]],'g':[pth(p) for p in PL[15:]],'c':[[round(x/mw*100,1),round(y/mh*100,1)] for x,y in pc[:15]],'gc':[[round(x/mw*100,1),round(y/mh*100,1)] for x,y in pc[15:]]},separators=(',',':'))+';'
if __name__=='__main__':
    from PIL import Image
    print(len(js()),'bytes of map data');open(os.path.join(HERE,'out','cmapv.js'),'w').write(js()) if os.path.isdir(os.path.join(HERE,'out')) else None
    g=grid();os.makedirs(os.path.join(HERE,'out'),exist_ok=True)
    cs=[center(g,i) for i in range(15)];gs=[center(g,-2-i) for i in range(2)]
    json.dump({'w':GW,'h':GH,'rows':[''.join('.' if v==-1 else '_' if v<-1 else chr(97+v) for v in row) for row in g],'c':[[round(a,1),round(b,1)] for a,b,_ in cs],'gap':[[round(a,1),round(b,1)] for a,b,_ in gs]},open(os.path.join(HERE,'out','cmap.json'),'w'))
    print('cells',[c[2] for c in cs])
    # 상태별 색: 0 잠김, 1 열림, 2 이김, 3 고른 도시
    COL={0:(214,218,228),1:(255,226,150),2:(160,148,238)};EDGE={0:(170,176,192),1:(214,160,40),2:(91,75,214)}
    def draw(state,S,name):
        im=Image.new('RGBA',(GW*S,GH*S),(0,0,0,0))
        for r in range(GH):
            for c in range(GW):
                v=g[r][c]
                if v==-1: continue
                if v<-1: col=(236,238,243) if (r+c)%2 else (226,229,236)
                else:
                    st=state[v];col=COL[st]
                    nb=[(r+1,c),(r,c+1)];edge=False
                    for rr,cc in nb:
                        if rr<GH and cc<GW and g[rr][cc]!=v: edge=True
                    up=r==0 or g[r-1][c]!=v
                    if edge: col=EDGE[st]
                    elif up: col=tuple(min(255,int(k*1.08)) for k in col)
                for dy in range(S):
                    for dx in range(S): im.putpixel((c*S+dx,r*S+dy),col+(255,))
        im.save(os.path.join(HERE,'out',name))
    draw([2,1,1,1,1]+[0]*10,8,'cmap_start.png')
    draw([2,2,2,2,2,1,0,1,2,1,1,0,0,0,0],8,'cmap_mid.png')
    draw([2]*15,8,'cmap_all.png')
