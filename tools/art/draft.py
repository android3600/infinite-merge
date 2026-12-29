# -*- coding: utf-8 -*-
# 사장님 그림과 지도 초안을 한 장의 확인용 시트로 만듭니다.  실행: python tools/art/draft.py -> out/draft.html
import os,io,json,base64,sys
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import boss,cmap
from PIL import Image
def uri(im):
    b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
def spr(i):
    g=boss.render(i);im=Image.new('RGBA',(32,40),(0,0,0,0))
    for y in range(40):
        for x in range(32):
            if g[y][x]: im.putpixel((x,y),tuple(g[y][x])+(255,))
    return uri(im)
SP=[spr(i) for i in range(15)]
STY={'rush':'속공형','craft':'품질형','block':'견제형'}
INFO=[('rush','서산 육쪽마늘 모자','우리 마늘은 여섯 쪽, 내 가게는 다섯 칸!'),('block','태안 꽃게를 머리에','나는 옆으로 가도 매출은 위로 갑니다.'),('craft','당진 제철소 안전모와 망치','두드릴수록 단단해지는 게 쇠랑 내 장사요.'),
 ('rush','광천김 한 장, 머리띠','눅눅한 장사는 안 합니다.'),('block','예산 사과를 머리에','먼저 사과드립니다. 그 칸은 제 겁니다.'),('craft','온천 양머리 수건','장사는 뜨끈할 때 해야지요.'),
 ('rush','호두 껍데기 모자, 나비넥타이','단단한 건 껍데기만이 아닙니다.'),('craft','알밤 모자, 통통한 볼','가시는 밖에, 실속은 안에.'),('block','청양고추 모자, 매서운 눈썹','울어도 소용없습니다.'),
 ('block','머드 축제 진흙 범벅','진흙탕 싸움이라면 자신 있습니다.'),('craft','백제 금관과 보라 옷','칠백 년 장사한 집안입니다.'),('rush','갓, 붉은 볼, 소곡주 병','딱 한 잔만 하고 가게 하나 더 엽시다.'),
 ('rush','훈련소 조교 모자와 선글라스','매출, 앞으로 가!'),('block','장군 모자, 별 셋, 훈장','작전은 이미 끝났습니다.'),('craft','인삼 열매와 뿌리 수염','장사는 6년은 묵어야 맛이 납니다.')]
# 지도
g=cmap.grid()
def fix(g):
    # 외딴 점(4칸 미만 조각)은 이웃 도시에 붙이거나 지움
    H,W=len(g),len(g[0]);seen=[[False]*W for _ in range(H)]
    for r in range(H):
        for c in range(W):
            if seen[r][c] or g[r][c]<0: continue
            v=g[r][c];st=[(r,c)];comp=[];seen[r][c]=True
            while st:
                a,b=st.pop();comp.append((a,b))
                for da,db in ((1,0),(-1,0),(0,1),(0,-1)):
                    x,y=a+da,b+db
                    if 0<=x<H and 0<=y<W and not seen[x][y] and g[x][y]==v: seen[x][y]=True;st.append((x,y))
            if len(comp)<4:
                nb=[g[a+da][b+db] for a,b in comp for da,db in ((1,0),(-1,0),(0,1),(0,-1)) if 0<=a+da<H and 0<=b+db<W and g[a+da][b+db]>=0 and g[a+da][b+db]!=v]
                for a,b in comp: g[a][b]=max(set(nb),key=nb.count) if nb else -1
    return g
g=fix(g);GW,GH=cmap.GW,cmap.GH
COL={0:((221,224,233),(176,182,198)),1:((255,229,160),(222,166,44)),2:((176,166,244),(91,75,214))}
def mapimg(state,sel=None,S=6):
    im=Image.new('RGBA',(GW*S,GH*S),(0,0,0,0))
    for r in range(GH):
        for c in range(GW):
            v=g[r][c]
            if v==-1: continue
            if v<-1: col=(238,240,245) if (r+c)%2 else (229,232,239)
            else:
                base,edge=COL[state[v]];col=base
                if (r+1<GH and g[r+1][c]!=v) or (c+1<GW and g[r][c+1]!=v): col=edge
                elif r==0 or g[r-1][c]!=v or c==0 or g[r][c-1]!=v: col=tuple(min(255,int(k*1.07)) for k in base)
                if sel==v and ((r+1<GH and g[r+1][c]!=v) or (c+1<GW and g[r][c+1]!=v) or r==0 or g[r-1][c]!=v or c==0 or g[r][c-1]!=v): col=(21,26,45)
            for dy in range(S):
                for dx in range(S): im.putpixel((c*S+dx,r*S+dy),col+(255,))
    return uri(im)
def cen(v):
    P=[(c,r) for r in range(GH) for c in range(GW) if g[r][c]==v];return (sum(p[0] for p in P)/len(P)+.5)/GW*100,(sum(p[1] for p in P)/len(P)+.5)/GH*100
CEN=[cen(i) for i in range(15)];GC=[cen(-2),cen(-3)]
PL,(MW,MH)=cmap.polys()
PC=[cmap.centroid(p) for p in PL]
FILL={0:'#E1E4EC',1:'#FFE39A',2:'#A99EF2'}
def mapH(state,stars,sel=None,w=414):
    path=lambda P:'M'+' L'.join('%.1f %.1f'%p for p in P)+'Z'
    sv='<svg viewBox="-4 -4 %.0f %.0f" xmlns="http://www.w3.org/2000/svg">'%(MW+8,MH+8)
    sv+=''.join('<path d="%s" fill="#F1F2F6" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'%path(PL[15+k]) for k in range(2))
    sv+=''.join('<path d="%s" fill="%s" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>'%(path(PL[i]),FILL[state[i]]) for i in range(15))
    if sel is not None: sv+='<path d="%s" fill="none" stroke="#151A2D" stroke-width="4" stroke-linejoin="round"/>'%path(PL[sel])
    sv+='</svg>'
    lab=''.join('<i class="ml s%d" style="left:%.1f%%;top:%.1f%%">%s<u>%s</u></i>'%(state[i],(PC[i][0]+4)/(MW+8)*100,(PC[i][1]+4)/(MH+8)*100,boss.BOSS[i][0][:2],('잠김' if state[i]==0 else ''.join('<s class="%s">★</s>'%('on' if k<stars[i] else '') for k in range(3)))) for i in range(15))
    lab+=''.join('<i class="ml gap" style="left:%.1f%%;top:%.1f%%">%s</i>'%((PC[15+k][0]+4)/(MW+8)*100,(PC[15+k][1]+4)/(MH+8)*100,n) for k,n in enumerate(('세종','대전')))
    return '<div class="map" style="width:%dpx">%s%s</div>'%(w,sv,lab)
TILE=[-1,2,5,6,-1, 1,0,4,-1,-1, -1,3,8,7,13, -1,9,10,12,14, -1,11,-1,-1,-1]
def tileH(state,stars,sel=None):
    return '<div class="tmap">'+''.join('<i></i>' if i<0 else '<b class="s%d%s">%s<u>%s</u></b>'%(state[i],' sel' if sel==i else '',boss.BOSS[i][0][:2],('잠김' if state[i]==0 else ''.join('<s class="%s">★</s>'%('on' if k<stars[i] else '') for k in range(3)))) for i in TILE)+'</div>'
S1=[2,1,1,1,1]+[0]*10;T1=[1]+[0]*14
S2=[2,2,2,2,2,1,0,1,2,1,1,0,0,0,0];T2=[3,1,2,1,2,0,0,0,1,0,0,0,0,0,0]
S3=[2]*15;T3=[3,3,2,3,2,2,1,2,3,2,1,1,2,1,1]
face=lambda i,sz=56:'<span class="face" style="width:%dpx;height:%dpx"><img src="%s" style="width:%dpx;left:%dpx;top:%dpx" alt=""></span>'%(sz,sz,SP[i],int(sz*1.6),int(-sz*.3),int(-sz*.02))
cards=''.join('<div class="bc"><div class="pic"><img src="%s" alt=""></div><b>\'%s\' %s 사장</b><span class="ct">%s · %s</span><small>%s</small></div>'%(SP[i],b[1],b[2],b[0],STY[INFO[i][0]],INFO[i][1]) for i,b in enumerate(boss.BOSS))
html='''<!doctype html><html lang="ko"><meta charset="utf-8"><title>대전 모드 그림 초안</title><style>
*{box-sizing:border-box;margin:0}body{font-family:'Pretendard','Noto Sans KR','Noto Sans CJK KR',system-ui,sans-serif;background:#F4F5FA;color:#151A2D;width:1000px;padding:36px 36px 44px}
img{image-rendering:pixelated}h1{font-size:30px;line-height:38px}h1 small{font-size:14px;font-weight:600;color:#6B7286;margin-left:8px}
h2{font-size:20px;line-height:28px;margin:34px 0 4px}h2 em{font-style:normal;color:#5B4BD6}p.d{font-size:14px;line-height:22px;color:#4A5166;margin-bottom:14px}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:12px}
.bc{background:#fff;border-radius:18px;padding:12px 10px 12px;display:flex;flex-direction:column;align-items:center;text-align:center;box-shadow:0 1px 0 #E3E6EF}
.bc .pic{width:100%;height:176px;border-radius:12px;background:linear-gradient(#FDEDE3,#FBDCCB);display:flex;align-items:flex-end;justify-content:center;padding-bottom:8px}.bc .pic img{width:128px;height:160px}
.bc b{font-size:15px;line-height:21px;margin-top:9px}.bc .ct{font-size:12px;line-height:17px;font-weight:700;color:#E0672A}.bc small{font-size:12px;line-height:17px;color:#6B7286;margin-top:3px}
.row{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;align-items:start}.mock{background:#fff;border-radius:18px;padding:14px;box-shadow:0 1px 0 #E3E6EF}.mock h3{font-size:13px;line-height:18px;color:#6B7286;margin-bottom:10px}
.face{display:inline-block;position:relative;overflow:hidden;border-radius:50%;background:#FDEDE3;box-shadow:0 0 0 3px #E0672A;flex:none}.face img{position:absolute}
.cc{background:#FFF8EA;border-radius:14px;padding:12px;display:flex;gap:12px;align-items:center}.cc b{font-size:16px;line-height:22px}.cc p{font-size:13px;line-height:19px;color:#4A5166}.cc small{color:#E0672A;font-weight:700;font-size:12px}
.vs{background:#151A2D;border-radius:14px;height:210px;display:flex;align-items:center;justify-content:space-around;color:#fff;position:relative;overflow:hidden}.vs:before{content:"";position:absolute;inset:0;background:linear-gradient(105deg,#5B4BD6 0 46%,transparent 46%),linear-gradient(105deg,transparent 0 54%,#E0672A 54%);opacity:.9}
.vs>*{position:relative}.vs .side{display:flex;flex-direction:column;align-items:center;font-size:13px;font-weight:800;gap:4px}.vs .side img{width:96px;height:120px}.vs .v{font-size:34px;font-weight:900;font-style:italic;text-shadow:0 2px 0 #151A2D}
.me{width:96px;height:120px;border-radius:12px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:30px}
.bub{display:flex;gap:10px;align-items:flex-end}.bub p{background:#fff;border:2px solid #E0672A;border-radius:14px 14px 14px 4px;padding:8px 12px;font-size:14px;line-height:20px;font-weight:700}.bub p small{display:block;color:#E0672A;font-size:11px}
.maps{display:grid;grid-template-columns:repeat(2,1fr);gap:14px}.mapbox{background:#fff;border-radius:18px;padding:14px;box-shadow:0 1px 0 #E3E6EF}.mapbox h3{font-size:14px;line-height:20px;margin-bottom:10px}.mapbox h3 small{color:#6B7286;font-weight:600;margin-left:6px}
.map{position:relative;margin:0 auto}.map svg{width:100%;display:block}.ml{position:absolute;transform:translate(-50%,-50%);font-style:normal;font-size:12px;line-height:14px;font-weight:800;text-align:center;white-space:nowrap;display:flex;flex-direction:column;align-items:center}
.ml u{text-decoration:none;font-size:9px;line-height:11px;font-weight:700}.ml s{text-decoration:none;color:rgba(255,255,255,.55);font-size:10px;letter-spacing:-1px}.ml s.on{color:#FFD23F;text-shadow:0 1px 0 rgba(0,0,0,.25)}
.ml.s0{color:#8A90A3}.ml.s1{color:#6B4700}.ml.s1 s{color:#E3C98A}.ml.s2{color:#fff;text-shadow:0 1px 0 #5B4BD6}.ml.gap{color:#B3B8C7;font-size:10px;font-weight:700}
.tmap{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;width:414px;margin:0 auto}.tmap b,.tmap i{height:56px;border-radius:12px;font-size:13px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:16px}
.tmap u{text-decoration:none;font-size:9px;font-weight:700}.tmap s{text-decoration:none;font-size:11px;letter-spacing:-1px}.tmap .s0{background:#EEF0F6;color:#9AA0B2}.tmap .s1{background:#FFF3D6;color:#7A5200;box-shadow:inset 0 0 0 2px #F5B400}.tmap .s1 s{color:#E3D3A4}
.tmap .s2{background:#ECE9FF;color:#5B4BD6;box-shadow:inset 0 0 0 2px #5B4BD6}.tmap .s2 s{color:#B9B2E8}.tmap .s2 s.on,.tmap .s1 s.on{color:#F5B400}.tmap .sel{outline:3px solid #151A2D;outline-offset:1px}
.three{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:14px}.three .mapbox{padding:12px}
.leg{display:flex;gap:14px;font-size:12px;color:#4A5166;margin-top:10px;justify-content:center}.leg i{font-style:normal;display:flex;align-items:center;gap:5px}.leg i:before{content:"";width:12px;height:12px;border-radius:3px;background:var(--c)}
ol{font-size:14px;line-height:24px;color:#2A3046;padding-left:22px}.note{background:#fff;border-radius:18px;padding:16px 18px;box-shadow:0 1px 0 #E3E6EF}
</style>
<h1>대전 모드 그림 초안 <small>사장님 15명 · 충남 지도 · 2026-12-29 · 확인용(게임에는 아직 넣지 않았습니다)</small></h1>
<h2><em>1.</em> 사장님 15명</h2><p class="d">주민 그림과 같은 틀(32×40 도트, 같은 테두리와 그림자)로 그렸습니다. 사장님마다 고장 특산물이나 명물을 모자와 소품으로 얹어, 작게 줄여도 누구인지 알아볼 수 있게 했습니다.</p>
<div class="grid">'''+cards+'''</div>
<h2><em>2.</em> 게임 안에서 쓰이는 모습</h2><p class="d">같은 그림 한 장을 전신과 얼굴(동그라미로 잘라 냄) 두 가지로 씁니다.</p>
<div class="row"><div class="mock"><h3>지도에서 도시를 골랐을 때</h3><div class="cc">'''+face(4,64)+'''<div><b>예산군 <small>견제형</small></b><p>“먼저 사과드립니다. 그 칸은 제 겁니다.”</p><small>— '새콤달콤' 사과연 사장</small></div></div></div>
<div class="mock"><h3>대결을 시작할 때</h3><div class="vs"><div class="side"><span class="me">나</span>내 회사</div><span class="v">VS</span><div class="side"><img src="'''+SP[10]+'''" alt="">'왕년의' 백제왕 사장</div></div></div>
<div class="mock"><h3>판을 하는 중의 한마디</h3><div class="bub">'''+face(1,52)+'''<p><small>게장수 사장</small>어이쿠, 거긴 내가 보던 자린데.</p></div><div class="bub" style="margin-top:14px">'''+face(12,52)+'''<p><small>조교관 사장</small>매출, 앞으로 가!</p></div><div class="bub" style="margin-top:14px">'''+face(14,52)+'''<p><small>인삼근 사장</small>허허, 손이 빠르시네.</p></div></div></div>
<h2><em>3.</em> 충남 지도</h2><p class="d">지금은 네모 타일을 대략의 위치에 놓았습니다. 초안은 시·군의 실제 위치를 본뜬 매끈한 지도입니다(도트가 아닌 선과 면). 태안반도와 천수만, 서해안 선이 보이고, 충남이 아닌 세종과 대전은 빈 자리로 두었습니다. 색의 뜻은 지금과 같습니다.</p>
<div class="maps"><div class="mapbox"><h3>지금 <small>네모 타일</small></h3>'''+tileH(S2,T2,7)+'''</div><div class="mapbox"><h3>초안 <small>실제 위치를 본뜬 지도 (공주를 고른 상태)</small></h3>'''+mapH(S2,T2,7)+'''</div></div>
<div class="three"><div class="mapbox"><h3>처음 <small>서산만 열림</small></h3>'''+mapH([1]+[0]*14,[0]*15,0,280)+'''</div><div class="mapbox"><h3>중반</h3>'''+mapH(S2,T2,None,280)+'''</div><div class="mapbox"><h3>충남 정복 <small>15곳 모두</small></h3>'''+mapH(S3,T3,None,280)+'''</div></div>
<div class="leg"><i style="--c:#DDE0E9">잠김</i><i style="--c:#FFE5A0">열림(도전할 수 있음)</i><i style="--c:#B0A6F4">이김(별 1~3개)</i><i style="--c:#151A2D">고른 도시는 진한 테두리</i></div>
<h2><em>4.</em> 확인받고 싶은 것</h2><div class="note"><ol><li>사장님: 특산물 모자를 이 정도로 크게 써도 되는지, 아니면 옷과 소품 위주로 얌전하게 갈지</li><li>사장님: 전신 한 장을 얼굴로 잘라 쓰는 방식이 괜찮은지, 얼굴 전용 그림을 따로 그릴지</li><li>지도: 경계선의 굵기와 색 세 가지가 괜찮은지</li><li>지도: 좁은 계룡을 누르기 어려우면 글자 딱지를 따로 띄울지</li><li>고치고 싶은 사장님이 있으면 번호나 이름으로 알려 주세요</li></ol></div></html>'''
os.makedirs(os.path.join(HERE,'out'),exist_ok=True);open(os.path.join(HERE,'out','draft.html'),'w',encoding='utf-8').write(html)
json.dump({'w':GW,'h':GH,'rows':[''.join('.' if v==-1 else '_' if v<-1 else chr(97+v) for v in row) for row in g]},open(os.path.join(HERE,'out','cmap.json'),'w'));print('ok')
