# -*- coding: utf-8 -*-
# 도트 그림을 모두 그려 assets/sprites.js 로 묶습니다.  실행: python tools/art/gamespr.py
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
OUT=os.path.join(HERE,'..','..','assets','sprites.js')
import json,spr2,bld
P={p[0]:p for p in spr2.PEOPLE}
EXTRA=[
 ('서비스업','미용실 원장님',dict(skin='light',hair='#B5533C',style='bangs',side=17,back=18,bun=1,top='#E88FA8',cloth='gapron',pants='#3A4A6B',shoe='#4A3426',mouth='smile')),
 ('제조업','목공소 아저씨',dict(skin='tan',hair='#3A2A20',style='short',side=13,top='#8C9AA8',cloth='overall',pants='#8A5A33',shoe='#3B2A2A',hat='beanie',hatc='#C98A4B',stubble=1,brow='#3A2A20',mouth='small')),
 ('숙박업','민박집 할머니',dict(skin='light',hair='#CFCFCF',style='perm',side=15,back=16,bun=1,top='#7FA08A',cloth='cardigan',skirt='#5B3A4A',shoe='#3B2A2A',glasses=1,wrinkle=1,mouth='smile')),
 ('문화예술','공방 작가',dict(skin='mid',hair='#2A2420',style='part',side=13,long=24,top='#2F3E66',cloth='apron',pants='#2B2B33',shoe='#F4F1E4',mouth='small')),
]
for e in EXTRA: P[e[0]]=e
IND=['요식업','소매업','서비스업','농업','어업','제조업','숙박업','교육','오락','문화예술']
def enc(get,w,h):
    pal=[];rows=''
    for y in range(h):
        for x in range(w):
            c=get(x,y)
            if c is None: rows+='..';continue
            hx='#%02x%02x%02x'%tuple(c)
            if hx not in pal: pal.append(hx)
            rows+='%02x'%pal.index(hx)
    assert len(pal)<256
    return {'w':w,'h':h,'p':pal,'d':rows}
out={'r':[],'n':[],'b':{},'o':{}}
imgs=[]
TOPS=['#C9453C','#3F7FBF','#4FA36B','#E0A030','#8A5CC2','#D9719A','#2F8C9A','#6B7C8C','#B5533C','#5B6FB5','#7FA08A','#C98A4B','#3A4A6B','#E88FA8','#9AA83C']
HAIRS=['#2A2420','#5A3220','#7A4A2A','#3A2A4A','#8C8C8C','#B5533C']
SKINS=['light','mid','tan']
for ai,n in enumerate(IND):
    base=P[n][2];out['n'].append(P[n][1])
    for j in range(15):
        o=dict(base)
        if j:
            o['top']=TOPS[(ai*3+j)%15];o['hair']=HAIRS[(ai+j)%6];o['skin']=SKINS[(ai+j)%3]
            if 'brow' in o: o['brow']=o['hair']
            if o.get('hatc'): o['hatc']=TOPS[(ai*5+j*2+7)%15]
        img=spr2.render(o);imgs.append(img)
        out['r'].append(enc(lambda x,y:img[y][x],32,40))
import b1,b2,b3,b4
BF={'국밥집':bld.gukbap,'편의점':bld.store,'채소밭':bld.field,'고깃배':bld.boat.build}
for m in (b1,b2,b3,b4):
    for n,fn in m.ALL: BF[n]=fn
BLD=[['분식집','국밥집','치킨집','카페','중국집'],['꽃집','편의점','펫샵','옷가게','마트'],['세탁소','미용실','사진관','카센터','부동산'],['논','채소밭','과수원','양봉장','목장'],['염전','건어물 가게','고깃배','양식장','수산시장'],['방앗간','목공소','양조장','제과 공장','철공소'],['민박','게스트하우스','모텔','펜션','호텔'],['독서실','태권도장','유치원','피아노 학원','보습학원'],['오락실','당구장','노래방','PC방','볼링장'],['서점','공방','소극장','미술관','영화관']]
for i in range(10):
    for k in range(5):
        g=BF[BLD[i][k]]();out['b']['%d-%d'%(i,k)]=enc(lambda x,y:g.get((x,y)),48,40)
assert len(out['b'])==50
import optall,boss
# 대전 모드 사장님 15명 (BOSSES 순서)
out['k']=[]
for i in range(15):
    kimg=boss.render(i);out['k'].append(enc(lambda x,y:kimg[y][x],32,40))
out['o']={}
for (i,k,j),fn in optall.ART.items():
    g=fn();out['o']['%d-%d-%d'%(i,k,j)]=enc(lambda x,y:g.get((x,y)),24,24)
open(OUT,'w',encoding='utf-8').write('// 도트 그림 데이터: 색 목록(p)과 한 점당 두 글자(d). 주민은 업종 순서, 건물은 "업종-종류" 키.\nconst SPRD='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
from PIL import Image
im=Image.new('RGB',(15*33,40*2+2),(226,229,236))
for r,ai in enumerate((0,4)):
    for jj in range(15):
        g=imgs[ai*15+jj]
        for y in range(40):
            for x in range(32):
                c=g[y][x]
                if c: im.putpixel((x+jj*33,y+r*42),tuple(c))
im.resize((im.width*3,im.height*3),Image.NEAREST).save('preview_extra.png')
import os;print(os.path.getsize(OUT))
