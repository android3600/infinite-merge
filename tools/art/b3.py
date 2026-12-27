# -*- coding: utf-8 -*-
from bk import *
def mill():  # 방앗간: 기와지붕, 굴뚝 김, 쌀 포대, 떡시루
    c=Cv();ground(c)
    wall(c,8,17,39,34,'#F3E9D2',base='#B9A98A');tileroof(c,13,34,9,7)
    chimney(c,33,3,10,col='#B5694A')
    sign(c,14,18,33,21,'#6B4A32',fg='#FFE9A8')
    wdoor(c,19,24,27,34,'#8A5A33');win(c,10,24,16,30,sill='#8A5A33')
    c.R(30,24,36,31,'#8C8F9C');c.R(30,24,36,24,'#B9C1D3');c.R(32,26,34,29,'#3A3F55');c.P(33,27,'#F5B400');c.R(31,32,35,33,'#6B7286')
    for x0,y0 in ((41,30),(44,31),(42,26)): c.R(x0,y0,x0+3,y0+3,'#F4E3B5');c.R(x0,y0,x0+3,y0,'#FFFFFF');c.P(x0+3,y0+3,'#C9B98A');c.P(x0+1,y0+2,'#C8473D')
    c.R(1,29,5,34,'#C98A4B');c.R(1,29,5,29,'#E0A765');c.R(2,27,4,28,'#FFFFFF');c.P(3,26,'#FFFFFF')
    o=c.done();smoke(o,[(34,1),(35,0),(36,1),(33,0),(2,24),(3,23),(4,24)]);return o
def wood():  # 목공소: 통나무 더미, 톱 간판, 작업대
    c=Cv();ground(c)
    wall(c,7,14,38,34,'#C98A4B',base='#8A5A33')
    for y in range(16,33,3): c.R(7,y,38,y,'#A56C35')
    gable(c,6,39,5,13,'#6B4A32')
    c.R(18,7,27,11,'#F4E3B5');c.R(19,9,26,9,'#8C8F9C');
    for x in range(19,27,2): c.P(x,10,'#8C8F9C')
    c.R(17,8,18,10,'#8A5A33')
    c.R(9,19,22,34,'#3A2A20');c.R(10,20,21,34,'#5B3A2A');c.R(11,27,20,28,'#E0A765');c.R(12,29,12,34,'#8A5A33');c.R(19,29,19,34,'#8A5A33');c.R(13,25,17,26,'#F4E3B5');c.P(18,26,'#8C8F9C');c.P(16,24,'#E2574C')
    win(c,26,19,34,26,frame='#6B4A32',glass='#FFE9A8',hi='#FFF6D6')
    c.R(26,29,34,29,'#6B4A32');c.R(27,30,33,33,'#E0A765');c.R(27,31,33,31,'#C98A4B')
    # 통나무 더미
    for x0,y0 in ((40,31),(44,31),(42,27)):
        c.R(x0,y0,x0+3,y0+3,'#A56C35');c.R(x0+1,y0+1,x0+2,y0+2,'#F4E3B5');c.P(x0+1,y0+1,'#E0A765')
    c.R(1,31,5,34,'#F4E3B5');c.R(1,31,5,31,'#FFFFFF');c.R(1,33,5,33,'#E0C98A')
    return c.done()
def brewery():  # 양조장: 벽돌 굴뚝, 큰 술통, 항아리 줄
    c=Cv();ground(c)
    wall(c,6,15,37,34,'#EFE3C6',base='#B9A27A');tileroof(c,11,32,8,6,c1='#7A4632',c2='#5B3A2A',dot='#3A2A20',eave='#3A2A20')
    chimney(c,8,2,9,col='#B5694A',w=4);c.R(8,5,11,5,'#9A5338')
    sign(c,12,16,31,19,'#2A2F3F',fg='#F5B400')
    # 술통
    c.R(9,22,19,33,'#A56C35');c.R(9,22,19,22,'#E0A765');c.R(9,25,19,25,'#3A3F55');c.R(9,30,19,30,'#3A3F55');c.R(18,22,19,33,'#8A5A33');c.R(13,27,15,28,'#3A2A20');c.P(14,29,'#F5B400')
    wdoor(c,23,22,30,34,'#6B4A32')
    c.R(32,23,35,27,'#FFFFFF');c.R(32,23,35,23,'#C8473D');c.P(33,25,'#3A3F55');c.P(34,26,'#3A3F55')
    # 항아리
    for x0,s in ((39,0),(43,1)):
        y0=27+s;c.R(x0,y0,x0+3,34,'#7A4632');c.R(x0-1,y0+2,x0+4,32,'#7A4632');c.R(x0,y0-1,x0+3,y0-1,'#5B3A2A');c.P(x0,y0+2,'#9A5338');c.P(x0,y0+3,'#9A5338')
    c.R(1,30,4,34,'#3FA65A');c.R(1,30,4,30,'#7BD08A');c.P(2,29,'#F5B400');c.P(3,28,'#F5B400')
    o=c.done();smoke(o,[(9,0),(10,0),(12,1)]);return o
def bakery():  # 제과 공장: 톱니 지붕, 굴뚝 둘, 쿠키 간판, 배송 상자
    c=Cv();ground(c)
    wall(c,4,16,43,34,'#FFE9C7',base='#C9A45E')
    for x0 in (4,17,30):
        for i in range(6): c.R(x0+i*2,15-i,x0+12,15-i,'#E88FA8' if i%2 else '#F2A7BB')
        c.R(x0+12,10,x0+13,15,'#D9719A')
    chimney(c,38,2,10,col='#F4F1E4');c.R(38,5,40,5,'#E2574C')
    # 쿠키 간판
    c.R(8,18,16,25,'#C98A4B');c.R(9,17,15,26,'#C98A4B');c.R(9,18,15,18,'#E0A765')
    for (x,y) in ((10,20),(13,19),(14,22),(11,23),(12,21),(13,24)): c.P(x,y,'#5B3A2A')
    for x in (20,21,23,25,26,28,30,31,33,35,36): c.P(x,20 if x%2 else 21,'#B5533C');c.P(x,21,'#B5533C')
    c.R(19,23,37,23,'#F2A7BB')
    for x0 in (19,26,33): win(c,x0,25,x0+4,29,frame='#B5533C',glass='#FFF6D6',cross=False)
    c.R(6,28,16,34,'#8C8F9C');
    for y in range(29,34,2): c.R(7,y,15,y,'#B9C1D3')
    gdoor(c,39,24,42,34,frame='#B5533C',glass='#FFF6D6')
    for x0,y0,col in ((20,31,'#E88FA8'),(25,31,'#FFFFFF'),(30,31,'#F5B400'),(22,28+4,'#FFFFFF')):
        c.R(x0,y0,x0+3,34,col);c.R(x0,y0,x0+3,y0,mul(col,.85));c.P(x0+1,y0+1,'#E2574C')
    o=c.done();smoke(o,[(39,0),(40,0),(41,1),(42,0)]);return o
def iron():  # 철공소: 어두운 벽, 모루와 불꽃, 철제 빔
    c=Cv();ground(c)
    wall(c,6,13,39,34,'#6B7286',base='#3A3F55')
    for x in range(8,38,4): c.R(x,14,x,32,'#5C6384')
    flatroof(c,6,39,11,'#2A2F3F');chimney(c,31,4,10,col='#4A5068')
    c.R(9,14,29,18,'#F0873A');c.R(9,14,29,14,'#FFB56B');c.R(9,18,29,18,'#B5533C')
    c.R(11,15,13,17,'#2A2F3F');c.R(12,16,16,16,'#2A2F3F')
    for x in (18,19,21,23,24,26): c.P(x,16,'#2A2F3F');c.P(x,15 if x%2 else 17,'#2A2F3F')
    c.R(8,20,24,34,'#15192B');c.R(9,21,23,34,'#2A2F3F')
    # 화덕과 모루
    c.R(10,27,14,33,'#4A5068');c.R(11,28,13,30,'#F0673A');c.P(12,29,'#FFE27A');c.P(12,28,'#FFC83D')
    c.R(17,29,22,30,'#8C8F9C');c.R(18,31,20,32,'#6B7286');c.R(17,33,22,33,'#8C8F9C');c.P(23,29,'#B9C1D3');c.P(16,29,'#B9C1D3')
    win(c,28,21,36,27,frame='#2A2F3F',glass='#FFB56B',hi='#FFE27A')
    c.R(28,30,36,30,'#F5B400');c.R(28,31,36,31,'#2A2F3F')
    for x0,y0 in ((41,32),(41,29),(42,26)): c.R(x0,y0,x0+5,y0+1,'#B5533C');c.R(x0,y0,x0+5,y0,'#D9825A')
    c.R(1,28,4,34,'#3A3F55');c.R(1,28,4,28,'#6B7286');c.P(2,30,'#F5B400');c.P(3,30,'#F5B400')
    o=c.done()
    for (x,y) in ((19,26),(21,25),(18,24),(22,27),(20,23)): o[(x,y)]=hx('#FFE27A')
    smoke(o,[(32,2),(33,1),(34,2)],a=(140,143,156),b=(107,114,134));return o
def minbak():  # 민박: 낮은 한옥, 평상, 장독, 감나무
    c=Cv();ground(c,col='#E0C98A',dark='#C9A45E')
    wall(c,9,20,36,34,'#F3E9D2',base='#8A8478');tileroof(c,14,31,11,8)
    for x in (9,18,27,36): c.R(x,20,x,34,'#6B4A32')
    c.R(9,20,36,20,'#6B4A32')
    for x0 in (11,20,29):
        c.R(x0,23,x0+5,31,'#FFF6D6');c.R(x0+2,23,x0+3,31,'#C9A45E')
        for y in (25,27,29): c.R(x0,y,x0+5,y,'#C9A45E')
    c.R(8,32,37,33,'#A56C35');c.R(8,32,37,32,'#C98A4B')
    # 평상, 장독
    c.R(38,30,46,31,'#C98A4B');c.R(38,30,46,30,'#E0A765');c.R(39,32,39,34,'#8A5A33');c.R(45,32,45,34,'#8A5A33');c.P(41,29,'#E2574C');c.P(43,29,'#3FA65A')
    for x0 in (1,5): c.R(x0,30,x0+2,34,'#7A4632');c.R(x0,29,x0+2,29,'#5B3A2A');c.P(x0,31,'#9A5338')
    tree(c,42,14,r=4,th=14,g1='#4F9A5A')
    for (x,y) in ((40,12),(44,14),(42,16)): c.P(x,y,'#F0873A')
    return c.done()
def guest():  # 게스트하우스: 알록달록 2층, 발코니, 자전거, 깃발 줄
    c=Cv();ground(c)
    wall(c,8,10,38,34,'#FFD98A',base='#C99A3C');flatroof(c,8,38,8,'#2F8C9A')
    c.R(8,21,38,22,'#2F8C9A');c.R(8,21,38,21,'#4FB3C0')
    for x0,col in ((10,'#E2574C'),(19,'#3B82F6'),(28,'#3FA65A')):
        win(c,x0,12,x0+6,18,frame=col,glass='#FFF6D6',hi='#FFFFFF');c.R(x0-1,19,x0+7,19,'#FFFFFF');c.R(x0,20,x0+6,20,'#C9CEDA')
    sign(c,10,24,22,27,'#2F8C9A',fg='#FFFFFF')
    wdoor(c,25,24,32,34,'#E2574C',pane='#FFF6D6')
    win(c,11,29,20,33,frame='#2F8C9A',glass='#FFF6D6',cross=False);c.P(13,31,'#E2574C');c.P(16,31,'#3B82F6');c.P(18,32,'#F5B400')
    c.R(34,25,36,29,'#FFFFFF');c.P(35,26,'#E2574C');c.P(35,28,'#3B82F6')
    # 깃발 줄
    for i,x in enumerate(range(9,38,4)): c.P(x,6,['#E2574C','#F5B400','#3FA65A','#3B82F6','#E88FA8'][i%5],True);c.P(x+1,6,['#E2574C','#F5B400','#3FA65A','#3B82F6','#E88FA8'][i%5],True);c.P(x,7,['#E2574C','#F5B400','#3FA65A','#3B82F6','#E88FA8'][i%5],True)
    # 자전거
    for x0 in (40,45): c.R(x0,31,x0+2,33,'#2A2F3F');c.P(x0+1,32,'#DDE2EC')
    c.R(41,29,46,29,'#E2574C');c.P(42,30,'#E2574C');c.P(45,30,'#E2574C');c.P(46,28,'#3A3F55');c.P(41,28,'#3A3F55');c.R(40,28,41,28,'#3A3F55')
    pot(c,2,32,flower='#E88FA8');pot(c,5,32,flower='#F5B400')
    return c.done()
def motel():  # 모텔: 3층, 세로 네온 간판, 주차장 가림막
    c=Cv();ground(c)
    wall(c,8,6,37,34,'#E4D9F2',base='#8F7FB5');flatroof(c,8,37,4,'#5B4BD6')
    for r,y0 in enumerate((8,15)):
        for x0 in (10,17,24,31):
            lit=(r+x0)%3!=0;win(c,x0,y0,x0+4,y0+4,frame='#5B4BD6',glass='#FFE9A8' if lit else '#6B7CB5',hi='#FFF6D6' if lit else '#8F9CCF',cross=False)
        c.R(8,y0+6,37,y0+6,'#C9BCE6')
    # 세로 간판
    c.R(39,5,44,24,'#2A2F3F');c.R(40,6,43,23,'#E2574C');c.R(40,6,43,6,'#F28178')
    for y in (8,11,14,17,20): c.R(41,y,42,y+1,'#FFE27A')
    c.R(41,25,42,34,'#6B7286')
    # 1층: 입구와 주차 가림막
    c.R(10,23,21,34,'#2A2F3F')
    for x in range(10,22,2): c.R(x,24,x,33,'#E2574C' if (x//2)%2 else '#FFFFFF')
    c.R(10,23,21,23,'#F5B400')
    gdoor(c,25,24,33,34,frame='#5B4BD6',glass='#FFE9A8')
    c.R(24,22,34,23,'#E2574C');c.R(24,22,34,22,'#F28178')
    bush(c,1,31,w=5);lamp(c,46,24,h=10)
    o=c.done();o[(38,4)]=hx('#FFE27A');o[(45,5)]=hx('#FFE27A');return o
def pension():  # 펜션: 통나무 삼각 지붕, 나무 덱, 바비큐, 침엽수
    c=Cv()
    c.R(1,31,46,37,'#7BD08A',True);c.R(3,38,44,38,'#3FA65A',True);c.R(1,31,46,31,'#A6E3A1',True)
    wall(c,11,19,35,32,'#C98A4B',base='#8A5A33')
    for y in range(21,31,3): c.R(11,y,35,y,'#A56C35')
    gable(c,8,38,4,18,'#B5533C',edge='#7A2E1E')
    c.R(20,9,26,15,'#6B4A32');c.R(21,10,25,14,'#FFE9A8');c.R(23,10,23,14,'#6B4A32');c.R(21,12,25,12,'#6B4A32');c.P(21,10,'#FFF6D6')
    chimney(c,30,5,11,col='#8C8F9C')
    wdoor(c,20,22,26,32,'#6B4A32');win(c,13,22,17,27,glass='#FFE9A8',hi='#FFF6D6');win(c,29,22,33,27,glass='#FFE9A8',hi='#FFF6D6')
    c.R(8,33,39,34,'#E0A765');c.R(8,33,39,33,'#F4E3B5');
    for x in range(9,39,4): c.R(x,29,x,32,'#F4E3B5') if x<12 or x>35 else None
    # 바비큐
    c.R(41,28,45,29,'#2A2F3F');c.R(42,27,44,27,'#4A5068');c.P(42,30,'#6B7286');c.P(44,30,'#6B7286');c.R(42,31,42,33,'#6B7286');c.R(44,31,44,33,'#6B7286');c.P(43,26,'#F0673A')
    # 침엽수
    for x0,b in ((3,30),(44,20)):
        for i in range(7): c.R(x0-i//2,b-12+i*1+ (i//3),x0+1+i//2,b-12+i+(i//3),'#2E8046' if i%2 else '#3FA65A')
        c.R(x0,b-3,x0+1,b,'#6B4A32')
    o=c.done();smoke(o,[(31,3),(32,2),(33,3),(43,24),(44,23)]);return o
def hotel():  # 호텔: 높은 건물, 창문 줄, 금색 현관 차양, 깃발
    c=Cv();ground(c)
    wall(c,10,4,37,34,'#F4F1E4',base='#B9A98A');flatroof(c,10,37,2,'#2F3E66')
    c.R(18,0,29,2,'#2F3E66');c.R(19,0,28,0,'#4A5C8F')
    for x in (20,22,24,26): c.P(x,1,'#F5B400')
    for r,y0 in enumerate(range(6,24,5)):
        for q,x0 in enumerate((12,18,24,30)):
            lit=(r*2+q)%3!=1;win(c,x0,y0,x0+3,y0+3,frame='#8A8478',glass='#FFE9A8' if lit else '#8FB9CC',hi='#FFF6D6' if lit else '#BFE6F7',cross=False)
        c.R(10,y0+4,37,y0+4,'#DDD6C2')
    # 현관
    c.R(15,25,32,27,'#C8473D');c.R(15,25,32,25,'#E2574C');c.R(15,27,32,27,'#F5B400')
    gdoor(c,19,28,28,34,frame='#F5B400',glass='#FFE9A8')
    for x0 in (16,31): c.R(x0,28,x0,34,'#F5B400')
    c.R(12,29,14,33,'#FFE9A8');c.R(33,29,35,33,'#FFE9A8')
    # 깃대, 화단, 가로등
    c.R(40,8,40,34,'#8C8F9C');c.R(41,8,45,11,'#3B82F6');c.R(41,8,45,8,'#6FA5FA');c.P(45,10,None) if False else None
    c.R(4,10,4,34,'#8C8F9C');c.R(5,10,8,13,'#E2574C');c.R(5,10,8,10,'#F28178')
    bush(c,41,31,w=5);bush(c,1,31,w=3)
    c.R(22,35,25,36,'#C8473D',True)
    return c.done()
def study():  # 독서실: 조용한 회색 3층, 불 켜진 작은 창, 책 간판
    c=Cv();ground(c)
    wall(c,9,7,38,34,'#DDE2EC',base='#8C8F9C');flatroof(c,9,38,5,'#3A4A6B')
    for r,y0 in enumerate((9,15)):
        for q,x0 in enumerate((11,16,21,26,31)):
            lit=(r+q)%2==0;win(c,x0,y0,x0+3,y0+3,frame='#6B7286',glass='#FFE9A8' if lit else '#4A5C8F',hi='#FFF6D6' if lit else '#6B7CB5',cross=False)
            if lit: c.P(x0+2,y0+2,'#3A3F55')
    c.R(10,21,37,25,'#3A4A6B');c.R(10,21,37,21,'#5B6FA0')
    # 책 모양
    c.R(12,22,14,24,'#FFFFFF');c.R(15,22,17,24,'#FFFFFF');c.R(14,22,15,24,'#C9CEDA');c.P(13,23,'#3A4A6B');c.P(16,23,'#3A4A6B')
    for x in (21,22,24,26,27,29,31,32,34): c.P(x,23,'#FFFFFF');c.P(x,22 if x%2 else 24,'#FFFFFF')
    gdoor(c,20,27,27,34,frame='#3A4A6B')
    win(c,11,28,17,32,frame='#6B7286',glass='#FFE9A8',cross=False);c.R(12,31,16,31,'#8A5A33');c.P(13,30,'#3B82F6');c.P(15,30,'#E2574C')
    c.R(30,28,35,33,'#FFFFFF');c.R(30,28,35,28,'#3A4A6B');c.R(31,30,34,30,'#9AA3B8');c.R(31,32,33,32,'#9AA3B8')
    lamp(c,42,23,h=11);c.R(2,29,6,34,'#3FA65A');c.R(2,29,6,29,'#7BD08A');c.R(3,27,5,28,'#3FA65A')
    return c.done()
def taekwon():  # 태권도장: 흰 건물, 띠 색 줄, 발차기 그림 간판, 송판
    c=Cv();ground(c)
    wall(c,7,10,39,34,'#FFFFFF',base='#B9C1D3');flatroof(c,7,39,8,'#2B5FA8')
    c.R(8,11,38,17,'#2B5FA8');c.R(8,11,38,11,'#4F86D0');c.R(8,17,38,17,'#E2574C')
    # 발차기 사람
    c.R(11,12,12,13,'#F1D5B8');c.R(11,14,13,15,'#FFFFFF');c.R(14,14,16,14,'#FFFFFF');c.P(12,16,'#FFFFFF');c.R(11,15,13,15,'#2A2F3F');c.P(17,13,'#F1D5B8')
    for x in (21,22,24,26,27,29,31,32,34): c.P(x,14,'#FFFFFF');c.P(x,13 if x%2 else 15,'#FFFFFF')
    win(c,9,20,23,30,frame='#2B5FA8',glass='#EAF6FA',cross=False)
    # 창 안: 도복 입은 아이 둘
    for x0,belt in ((11,'#F5B400'),(17,'#3FA65A')):
        c.R(x0+1,22,x0+2,23,'#F1D5B8');c.R(x0,24,x0+3,27,'#FFFFFF');c.R(x0,26,x0+3,26,belt);c.R(x0,28,x0,29,'#FFFFFF');c.R(x0+3,28,x0+3,29,'#FFFFFF');c.P(x0+1,22,'#3A2A20');c.P(x0+2,22,'#3A2A20')
    gdoor(c,27,20,35,34,frame='#2B5FA8')
    for i,col in enumerate(['#FFFFFF','#F5B400','#3FA65A','#3B82F6','#E2574C','#2A2F3F']): c.R(9+i*3,32,11+i*3,32,col)
    # 노란 승합차
    c.R(40,28,47,32,'#F5B400');c.R(41,26,46,27,'#F5B400');c.R(42,27,45,28,'#BFE6F7');c.R(40,28,47,28,'#FFD54A');c.P(47,30,'#FFFFFF')
    for x0 in (41,45): c.R(x0,33,x0+1,34,'#2A2F3F')
    c.R(1,30,4,34,'#E0A765');c.R(1,30,4,30,'#F4E3B5');c.R(1,32,4,32,'#C98A4B')
    return c.done()
def kinder():  # 유치원: 알록달록 지붕, 해 간판, 미끄럼틀과 모래 놀이
    c=Cv();ground(c,col='#F4E3B5',dark='#E0C98A')
    wall(c,6,16,34,34,'#FFF6D6',base='#E0C98A')
    for i in range(8):
        y=8+i
        for x in range(8-i,33+i):
            c.P(x,y,['#E2574C','#F5B400','#3FA65A','#3B82F6'][((x+8)//7)%4])
    c.R(4,16,36,16,'#7A2E1E')
    c.R(17,3,23,9,'#FFD54A');c.R(18,2,22,10,'#FFD54A');c.P(19,5,'#3A3F55');c.P(21,5,'#3A3F55');c.R(19,7,21,7,'#E2574C')
    for x0,col in ((8,'#3B82F6'),(26,'#E2574C')): win(c,x0,20,x0+5,26,frame=col,glass='#D8F1FC')
    c.R(15,21,23,34,'#3FA65A');c.R(16,22,22,34,'#7BD08A');c.R(17,23,21,27,'#D8F1FC');c.P(21,29,'#F5B400');c.R(16,20,22,20,'#F5B400')
    for i,col in enumerate(['#E2574C','#F5B400','#3FA65A','#3B82F6','#E88FA8']): c.R(8+i*2,30,8+i*2,33,col)
    c.R(8,31,16,31,'#FFFFFF') if False else None
    # 미끄럼틀
    c.R(38,20,40,34,'#3B82F6');c.R(37,19,41,19,'#E2574C');c.R(38,22,40,22,'#6FA5FA');c.R(38,26,40,26,'#6FA5FA');c.R(38,30,40,30,'#6FA5FA')
    for i in range(7): c.R(41+i,21+i*2,42+i,22+i*2,'#F5B400')
    # 모래 놀이
    c.R(26,31,33,34,'#E0C98A');c.R(26,31,33,31,'#C98A4B');c.P(28,30,'#E2574C');c.P(31,30,'#3B82F6');c.P(29,32,'#F4E3B5')
    tree(c,2,27,r=3,th=7)
    return c.done()
def piano():  # 피아노 학원: 건반 무늬 차양, 음표, 창 안 피아노
    c=Cv();ground(c)
    wall(c,7,12,39,34,'#F4F1F8',base='#B9B2C8');flatroof(c,7,39,10,'#2A2F3F')
    c.R(8,13,38,17,'#FFFFFF');c.R(8,17,38,17,'#C9CEDA')
    for x in range(8,39,3): c.R(x,13,x,17,'#C9CEDA')
    for i,x in enumerate(range(10,38,3)):
        if i%7 not in (2,6): c.R(x-1,13,x,15,'#2A2F3F')
    win(c,9,20,24,31,frame='#7C6CF2',glass='#FFF6D6',hi='#FFFFFF',cross=False)
    # 그랜드 피아노
    c.R(11,24,20,27,'#2A2F3F');c.R(11,22,14,23,'#2A2F3F');c.R(11,27,20,27,'#FFFFFF');c.P(13,27,'#2A2F3F');c.P(16,27,'#2A2F3F');c.P(19,27,'#2A2F3F');c.R(12,28,12,30,'#2A2F3F');c.R(19,28,19,30,'#2A2F3F');c.R(21,28,23,28,'#7A2E1E');c.R(22,29,22,30,'#3A2A20')
    wdoor(c,27,20,34,34,'#7C6CF2',pane='#FFF6D6')
    c.R(36,22,37,22,'#F5B400');c.P(36,23,'#F5B400')
    # 음표 간판
    c.R(41,26,46,33,'#FFFFFF');c.R(41,26,46,26,'#7C6CF2');c.R(44,28,44,31,'#2A2F3F');c.R(42,31,43,32,'#2A2F3F');c.R(44,28,45,28,'#2A2F3F');c.P(42,34,'#6B7286');c.P(46,34,'#6B7286')
    pot(c,2,32,flower='#7C6CF2')
    o=c.done()
    for (x,y,col) in ((14,6,'#7C6CF2'),(22,4,'#E88FA8'),(30,6,'#3B82F6')):
        o[(x+1,y-2)]=hx(col);o[(x+1,y-1)]=hx(col);o[(x+1,y)]=hx(col);o[(x,y)]=hx(col);o[(x,y+1)]=hx(col);o[(x+2,y-2)]=hx(col)
    return o
def cram():  # 보습학원: 4층, 층마다 현수막, 노란 통학 버스
    c=Cv();ground(c)
    wall(c,8,3,36,34,'#F4F6FA',base='#9AA3B8');flatroof(c,8,36,1,'#6B7286')
    for r,(y0,col) in enumerate(((5,'#E2574C'),(12,'#3B82F6'),(19,'#3FA65A'))):
        c.R(9,y0,35,y0+2,col);c.R(9,y0,35,y0,mul(col,1.2))
        for x in range(11,34,3): c.P(x,y0+1,'#FFFFFF');c.P(x+1,y0+1,'#FFE27A' if (x+r)%2 else '#FFFFFF')
        for q,x0 in enumerate((10,17,24,31)):
            if x0+4<=35: win(c,x0,y0+3,x0+4,y0+5,frame='#9AA3B8',glass='#FFE9A8' if (q+r)%3 else '#BFE6F7',cross=False)
    gdoor(c,18,27,26,34,frame='#6B7286')
    c.R(10,27,15,33,'#FFFFFF');c.R(10,27,15,27,'#E2574C');c.R(11,29,14,29,'#3A3F55');c.R(11,31,13,31,'#9AA3B8')
    c.R(29,27,34,33,'#F5B400');c.R(30,28,33,29,'#FFFFFF');c.R(30,31,33,31,'#7A2E1E')
    # 통학 버스
    c.R(38,26,47,32,'#F5B400');c.R(38,26,47,26,'#FFD54A');c.R(39,27,41,29,'#BFE6F7');c.R(43,27,46,29,'#BFE6F7');c.R(38,31,47,31,'#2A2F3F');c.P(47,30,'#FFFFFF');c.P(38,30,'#E2574C')
    for x0 in (39,44): c.R(x0,33,x0+2,34,'#2A2F3F');c.P(x0+1,33,'#8C8F9C')
    tree(c,3,28,r=3,th=6)
    return c.done()
ALL=[('방앗간',mill),('목공소',wood),('양조장',brewery),('제과 공장',bakery),('철공소',iron),('민박',minbak),('게스트하우스',guest),('모텔',motel),('펜션',pension),('호텔',hotel),('독서실',study),('태권도장',taekwon),('유치원',kinder),('피아노 학원',piano),('보습학원',cram)]
if __name__=='__main__': sheet(ALL,'preview_b3.png',cols=5,scale=5);print('ok')
