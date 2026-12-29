# -*- coding: utf-8 -*-
# 대전 모드 사장님 15명의 도트 그림 초안. 주민과 같은 틀(spr2)에 사장님마다 고장 특산물 모자와 소품을 얹습니다.
# 실행: python tools/art/boss.py  -> tools/art/out/boss_preview.png (확인용), 확정되면 gamespr.py 에서 sprites.js 로 묶습니다.
import os,sys
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
import spr2
from spr2 import hexc,mul,WHITE,W,H
def dome(s,c,ymax=8,part='hat',rx=10.6,ry=10.2):
    for y in range(H):
        for x in range(W):
            if ((x-15.5)/rx)**2+((y-12.5)/ry)**2<=1.0 and y<=ymax: s.put(x,y,c,part)
def px(s,pts,c,part='hat'):
    for x,y in pts: s.put(x,y,c,part)
def garlic(s,o):
    c=(246,240,226);d=(204,190,204);v=(176,140,190)
    s.ell(15.5,6.2,10.4,5.4,c,'hat',lambda x,y:y<=9 and y>=2);s.rect(13,1,18,2,c,'hat');s.rect(15,0,16,0,(206,182,132),'hat');s.rect(14,1,17,1,(226,208,168),'hat')
    for pts in ([(14,2),(13,3),(12,4),(11,5),(10,6),(10,7),(9,8),(9,9)],[(17,2),(18,3),(19,4),(20,5),(21,6),(21,7),(22,8),(22,9)],[(15,2),(15,3),(15,4),(15,5),(15,6),(15,7),(15,8),(15,9)]):
        px(s,pts,d)
    px(s,[(7,8),(7,9),(8,9),(12,8),(12,9),(13,9),(18,9),(18,8),(19,9),(24,8),(24,9),(23,9)],v)
    px(s,[(8,5),(9,4),(10,4)],(255,255,255));s.shade('hat',.9,lambda x,y:x>=24)
def crab(s,o):
    r=(216,70,48);d=mul(r,.78)
    s.ell(15.5,5.6,8.6,3.9,r,'hat');px(s,[(11,6),(15,7),(16,7),(20,6)],d)
    for x in (12,19): s.rect(x,0,x,1,r,'hat');s.put(x,0,(255,255,255),'hat')
    for x0,sg in ((3,1),(28,-1)):
        s.rect(min(x0,x0+2*sg),3,max(x0,x0+2*sg),6,r,'claw');s.put(x0-sg,2,r,'claw');s.put(x0-sg,1,r,'claw');s.put(x0+sg,2,r,'claw');s.put(x0,4,d,'claw')
        s.put(x0+3*sg,6,r,'claw')
    px(s,[(6,8),(7,9),(25,8),(24,9)],r,'claw')
def hardhat(s,o):
    c=(244,198,44);dome(s,c,7);s.rect(4,8,27,9,mul(c,.78),'hat');s.rect(14,1,17,7,mul(c,1.18),'hat');s.shade('hat',.86,lambda x,y:x>=22 and y<8)
    m=(176,182,194);s.rect(26,20,26,31,(122,86,56),'prop');s.rect(23,16,29,19,m,'prop');s.rect(23,16,29,16,mul(m,1.2),'prop')
def gim(s,o):
    for y in (8,9):
        for x in range(6,26):
            v=s.get(x,y)
            if v and v[1]=='head': s.put(x,y,WHITE,'band')
    s.rect(26,8,28,9,WHITE,'band');s.put(27,10,mul(WHITE,.86),'band');px(s,[(15,8),(16,8)],(214,60,52),'band')
    g=(26,46,40);s.rect(21,23,29,33,g,'prop')
    px(s,[(22,24),(25,25),(28,24),(23,27),(27,28),(22,30),(25,31),(28,32),(24,29),(26,26)],(70,104,82),'prop');s.rect(21,23,29,23,(46,74,60),'prop')
def apple(s,o):
    r=(216,56,48);s.ell(15.5,4.2,4.6,3.6,r,'hat');px(s,[(13,2),(13,3),(12,3)],(248,140,120));px(s,[(18,6),(19,5),(19,4)],mul(r,.76))
    s.put(15,0,(110,74,44),'hat');px(s,[(16,0),(17,0),(18,1),(17,1)],(86,168,84),'leaf')
def towel(s,o):
    c=(250,248,240);dome(s,c,8)
    for cx in (4.5,26.5):
        s.ell(cx,6.5,3.4,3.4,c,'bun');px(s,[(int(cx),6),(int(cx)+1,6),(int(cx)+1,7),(int(cx),5)],(206,208,214),'bun')
    s.rect(6,8,25,8,(214,216,222),'hat');px(s,[(10,3),(11,2),(20,3),(21,2),(15,4),(16,4)],(226,228,232))
    px(s,[(13,0),(14,1),(18,0),(19,1)],(176,214,236),'steam')
def walnut(s,o):
    c=(172,124,76);d=(124,84,48);dome(s,c,8)
    px(s,[(15,y) for y in range(0,9)]+[(16,y) for y in range(1,9)],d)
    px(s,[(9,4),(10,5),(11,4),(12,6),(8,7),(10,7),(20,4),(21,5),(22,4),(19,6),(23,7),(21,7),(12,2),(19,2)],d)
    px(s,[(10,3),(11,3),(20,3)],mul(c,1.25));s.shade('hat',.86,lambda x,y:x>=23)
    s.rect(11,17,20,17,(70,50,40),'head');px(s,[(10,18),(21,18)],(70,50,40),'head')
    s.rect(14,23,17,24,(196,52,52),'tie');px(s,[(13,22),(18,22),(13,25),(18,25)],(196,52,52),'tie')
def chestnut(s,o):
    c=(126,70,38);dome(s,c,8);s.rect(14,1,17,1,c,'hat');s.rect(15,0,16,0,c,'hat')
    for x in range(5,27):
        for y in (7,8):
            v=s.get(x,y)
            if v and v[1]=='hat': s.put(x,y,(218,184,134),'hat')
    px(s,[(9,3),(10,3),(10,2),(11,2)],(184,112,70));s.shade('hat',.84,lambda x,y:x>=22 and y<7)
    s.rect(7,16,10,18,(244,150,140),'head');s.rect(21,16,24,18,(244,150,140),'head')
def pepper(s,o):
    r=(212,42,40);dome(s,r,8);s.rect(24,3,27,5,r,'hat');s.rect(27,1,28,3,r,'hat');s.put(29,0,r,'hat');s.put(29,1,r,'hat')
    g=(64,152,72);s.rect(13,0,18,1,g,'stem');s.rect(15,0,16,0,mul(g,.7),'stem');px(s,[(12,2),(19,2)],g,'stem')
    px(s,[(9,4),(10,3),(11,3)],(250,130,120));s.shade('hat',.84,lambda x,y:x>=22 and y>=5)
    k=(60,30,30);px(s,[(8,9),(9,10),(10,10),(11,11),(12,11),(23,9),(22,10),(21,10),(20,11),(19,11)],k,'head')
def mud(s,o):
    m=(128,100,74);d=mul(m,.8)
    s.ell(15.5,3.2,5.6,2.4,m,'mud');px(s,[(10,5),(10,6),(21,5),(21,6),(21,7),(14,6)],m,'mud')
    px(s,[(8,15),(9,16),(8,16),(22,11),(23,12),(17,20),(18,20),(12,19)],m,'head')
    px(s,[(11,24),(12,25),(11,25),(19,27),(20,28),(13,30),(8,26),(23,24),(18,23)],d,'body2');px(s,[(12,33),(18,35),(19,34)],d,'legs')
def crown(s,o):
    g=(244,200,62);d=mul(g,.74)
    s.rect(7,6,24,8,g,'hat');s.rect(7,8,24,8,d,'hat')
    s.rect(15,1,16,5,g,'hat');px(s,[(14,2),(17,2),(13,3),(18,3),(14,4),(17,4),(15,0),(16,0)],g)
    for x0 in (9,21): s.rect(x0,3,x0+1,5,g,'hat');px(s,[(x0-1,4),(x0+2,4),(x0,2),(x0+1,2)],g)
    px(s,[(15,7),(16,7)],(214,52,60));px(s,[(10,7),(21,7)],(70,150,210))
    s.rect(15,23,16,34,g,'trim');s.rect(10,23,11,23,g,'trim');s.rect(20,23,21,23,g,'trim')
    s.rect(13,19,18,21,(52,40,36),'beard');s.rect(14,22,17,23,(52,40,36),'beard')
def gat(s,o):
    k=(34,34,42);s.rect(10,1,21,7,k,'hat');s.rect(11,0,20,0,k,'hat');s.rect(1,8,30,9,k,'hat');s.rect(10,7,21,7,(70,70,84),'hat')
    px(s,[(12,2),(12,3),(13,2)],(84,84,100));px(s,[(7,10),(7,11),(24,10),(24,11)],(60,60,72),'strap')
    b=(244,120,110);s.rect(7,16,10,18,b,'head');s.rect(21,16,24,18,b,'head');px(s,[(15,16),(16,16)],(236,110,100),'head')
    c=(238,234,214);s.rect(23,25,27,32,c,'prop');s.rect(24,21,26,24,c,'prop');s.rect(24,20,26,20,(150,110,70),'prop');s.rect(23,27,27,29,(196,52,52),'prop');px(s,[(25,28)],WHITE,'prop')
def drill(s,o):
    r=(204,40,46);dome(s,r,7);s.rect(4,8,27,9,(40,36,40),'hat');px(s,[(15,3),(16,3),(15,4),(16,4),(14,4),(17,4)],(246,206,70));s.shade('hat',.84,lambda x,y:x>=22 and y<8)
    k=(30,30,38)
    for x0 in (8,18): s.rect(x0,12,x0+5,15,k,'head');px(s,[(x0+1,13)],(120,130,150),'head')
    s.rect(14,13,17,13,k,'head')
    px(s,[(13,22),(18,22),(14,23),(17,23)],(60,60,70),'cord');s.rect(15,24,16,25,(206,212,222),'whistle')
    px(s,[(11,25),(12,26),(18,27),(19,28),(13,29),(20,24),(8,25),(23,27),(12,33),(18,34),(19,33)],mul(hexc(o['top']),.7),'camo')
    px(s,[(13,24),(17,29),(11,29),(8,28),(23,24),(13,34)],(120,104,70),'camo2')
def general(s,o):
    g=(66,92,58);s.rect(6,2,25,4,g,'hat');s.rect(7,1,24,1,g,'hat');s.rect(7,5,24,6,g,'hat');s.rect(7,7,24,7,(36,48,34),'hat');s.rect(8,8,23,9,(28,28,34),'hat')
    y=(248,208,70);px(s,[(15,2),(16,2),(15,3),(16,3),(14,3),(17,3)],y);px(s,[(11,6),(15,6),(16,6),(20,6)],y);s.shade('hat',.84,lambda x,y_:x>=22 and y_<7)
    s.rect(7,22,9,23,y,'epL');s.rect(22,22,24,23,y,'epR')
    px(s,[(15,24),(15,27),(15,30)],y,'btn');px(s,[(12,25),(13,25)],(214,52,60),'medal');px(s,[(12,26),(13,26)],(70,150,210),'medal');px(s,[(12,27)],y,'medal')
def ginseng(s,o):
    b=(238,222,184);d=mul(b,.82)
    s.rect(11,19,20,23,b,'beard');s.rect(12,24,19,25,b,'beard');px(s,[(11,24),(12,26),(13,27),(15,26),(16,26),(16,27),(16,28),(19,26),(20,24),(20,25)],b,'beard')
    px(s,[(13,20),(16,21),(18,20),(14,23),(17,24)],d,'beard');s.rect(14,18,17,18,(170,70,70),'head')
    px(s,[(9,10),(10,10),(11,10),(12,11),(22,10),(21,10),(20,10),(19,11)],(236,232,224),'head')
    g=(74,160,84);s.rect(15,3,16,6,mul(g,.8),'stem');px(s,[(11,4),(12,3),(13,3),(14,4),(17,4),(18,3),(19,3),(20,4),(10,5),(21,5),(12,5),(19,5)],g,'leaf')
    r=(220,48,52);s.ell(15.5,1.4,2.6,1.6,r,'berry');px(s,[(14,0),(16,1)],(250,140,130),'berry')
# (도시, 별명, 이름, 그림 설정, 덧그리기)
BOSS=[
 ('서산시','알싸한','마육쪽',dict(skin='light',hair='#2A2420',style='short',side=13,top='#4FA36B',cloth='apron',pants='#3A4A6B',mouth='smile',brow='#2A2420'),garlic),
 ('태안군','옆걸음','게장수',dict(skin='tan',hair='#8C8C8C',style='short',side=13,top='#2F4B7A',cloth='gapron',pants='#3A3F4A',shoe='#2B2B2B',stubble=1,mouth='open',brow='#8C8C8C'),crab),
 ('당진시','무쇠팔','철강한',dict(skin='mid',hair='#2B2B2B',style='short',side=13,top='#8C9AA8',cloth='overall',pants='#3A4A6B',shoe='#3B2A2A',stubble=1,brow='#2B2B2B',mouth='small',glasses=1),hardhat),
 ('홍성군','광천','김바삭',dict(skin='light',hair='#3A2A20',style='messy',side=14,top='#E0A030',cloth='apron',pants='#2B2B33',mouth='smile'),gim),
 ('예산군','새콤달콤','사과연',dict(skin='light',hair='#7A4A2A',style='bangs',side=17,back=18,top='#E88FA8',cloth='cardigan',skirt='#7A2E3A',shoe='#3B2A2A',mouth='smile'),apple),
 ('아산시','뜨끈뜨끈','온천수',dict(skin='light',hair='#8C8C8C',style='short',side=12,top='#8FCBDD',coat=1,cloth='coat',pants='#8FCBDD',shoe='#C98A4B',mouth='smile',wrinkle=1,eye=2),towel),
 ('천안시','삼거리','호두알',dict(skin='mid',hair='#5A3220',style='short',side=13,top='#F4F1E4',cloth='coat',pants='#5B4636',shoe='#3B2A2A',glasses=1,mouth='none'),walnut),
 ('공주시','토실토실','방알밤',dict(skin='light',hair='#5A3220',style='short',side=14,top='#B5533C',cloth='hoodie',pants='#5B4636',mouth='smile'),chestnut),
 ('청양군','눈물 쏙','고매운',dict(skin='tan',hair='#2A2420',style='short',side=13,top='#2B2B33',cloth='apron',pants='#7A2E2E',mouth='small'),pepper),
 ('보령시','미끌미끌','진흙탕',dict(skin='mid',hair='#7A4A2A',style='messy',side=14,top='#3F7FBF',cloth='hoodie',pants='#5B6573',shoe='#F4F1E4',mouth='open'),mud),
 ('부여군','왕년의','백제왕',dict(skin='light',hair='#2A2420',style='part',side=13,long=22,top='#6A3FA0',coat=1,cloth='coat',pants='#3A2A5A',shoe='#3B2A2A',brow='#2A2420',mouth='small'),crown),
 ('서천군','한 잔만','소곡주',dict(skin='light',hair='#2A2420',style='short',side=13,top='#F4F1E4',coat=1,cloth='coat',pants='#C9CFDA',shoe='#2B2B2B',mouth='open',eye=2),gat),
 ('논산시','각 잡힌','조교관',dict(skin='tan',hair='#2A2420',style='short',side=12,top='#56743F',pants='#4A6338',shoe='#2B2B2B',mouth='small'),drill),
 ('계룡시','별 셋','장군감',dict(skin='light',hair='#8C8C8C',style='short',side=13,top='#3F5A3A',coat=1,cloth='coat',pants='#34492F',shoe='#2B2B2B',brow='#8C8C8C',mouth='small',wrinkle=1),general),
 ('금산군','6년근','인삼근',dict(skin='light',hair='#E8E4DC',style='thin',side=12,top='#C9A45A',coat=1,cloth='coat',pants='#EDE6D2',shoe='#3B2A2A',wrinkle=1,eye=2,mouth='none'),ginseng),
]
def render(i):
    o=BOSS[i][3];s=spr2.Spr();spr2.base(s,o);spr2.cloth(s,o);spr2.head(s,o);spr2.hair(s,o);spr2.hat(s,o);spr2.prop(s,o);BOSS[i][4](s,o);return s.finish()
if __name__=='__main__':
    from PIL import Image
    S=7;os.makedirs(os.path.join(HERE,'out'),exist_ok=True)
    im=Image.new('RGB',(5*(W*S+18)+18,3*(H*S+18)+18),(238,241,244))
    for i in range(15):
        img=render(i);ox=18+(i%5)*(W*S+18);oy=18+(i//5)*(H*S+18)
        for y in range(H):
            for x in range(W):
                if img[y][x]:
                    for dy in range(S):
                        for dx in range(S): im.putpixel((ox+x*S+dx,oy+y*S+dy),img[y][x])
    im.save(os.path.join(HERE,'out','boss_preview.png'));print('saved')
