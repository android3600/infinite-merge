# -*- coding: utf-8 -*-
from bk import *
def neonsign(c,x0,y0,x1,y1,bg,cols):
    c.R(x0-1,y0-1,x1+1,y1+1,'#15192B');c.R(x0,y0,x1,y1,bg)
    for i,x in enumerate(range(x0+2,x1-1,2)): c.P(x,(y0+y1)//2+(i%2),cols[i%len(cols)]);c.P(x,(y0+y1)//2-(i%2)+1,cols[i%len(cols)])
def arcade():  # 오락실: 어두운 벽, 네온 간판, 창 안 게임기 셋, 뽑기 기계
    c=Cv();ground(c)
    wall(c,7,12,39,34,'#3A2F6B',base='#1F1A40');flatroof(c,7,39,10,'#E2574C')
    neonsign(c,10,14,36,18,'#15192B',['#FFE27A','#7BD08A','#8FD0F0','#E88FA8'])
    win(c,9,21,25,32,frame='#7C6CF2',glass='#15192B',hi='#2A2F3F',cross=False)
    for x0,col in ((10,'#E2574C'),(15,'#3FA65A'),(20,'#3B82F6')):
        c.R(x0,23,x0+3,31,col);c.R(x0,23,x0+3,23,mul(col,1.25));c.R(x0+1,24,x0+2,26,'#8FD0F0');c.P(x0+1,24,'#FFFFFF');c.P(x0+1,28,'#FFE27A');c.P(x0+2,28,'#FFFFFF');c.R(x0,29,x0+3,29,mul(col,.7))
    gdoor(c,28,21,36,34,frame='#7C6CF2',glass='#FFE9A8')
    # 인형 뽑기
    c.R(41,22,46,34,'#E88FA8');c.R(41,22,46,22,'#FFB8CC');c.R(42,23,45,28,'#D8F1FC');c.P(43,24,'#6B7286');c.P(43,25,'#6B7286');c.P(42,27,'#F5B400');c.P(44,27,'#7C6CF2');c.P(45,27,'#3FA65A');c.R(42,30,45,31,'#2A2F3F');c.P(43,32,'#FFE27A')
    c.R(1,28,4,34,'#F5B400');c.R(1,28,4,28,'#FFD54A');c.R(2,30,3,31,'#E2574C')
    o=c.done()
    for (x,y,col) in ((6,9,'#FFE27A'),(40,9,'#FFE27A'),(23,8,'#E88FA8'),(15,8,'#8FD0F0'),(31,8,'#7BD08A')): o[(x,y)]=hx(col)
    return o
def billiard():  # 당구장: 2층 건물, 초록 간판에 공 셋, 큐대, 계단
    c=Cv();ground(c)
    wall(c,8,7,38,34,'#EFE7D2',base='#A89F86');flatroof(c,8,38,5,'#2E8046')
    c.R(9,8,37,14,'#2E8046');c.R(9,8,37,8,'#4FB36A');c.R(9,14,37,14,'#1F5E33')
    for x0,col in ((12,'#FFFFFF'),(17,'#E2574C'),(22,'#F5B400')): c.R(x0,10,x0+2,12,col);c.P(x0,10,mul(col,1.2) if col!='#FFFFFF' else '#FFFFFF');c.P(x0+2,12,mul(col,.75))
    for i in range(9): c.P(27+i,13-i//2,'#E0A765')
    c.P(36,9,'#3B82F6')
    win(c,10,16,23,22,frame='#2E8046',glass='#FFE9A8',hi='#FFF6D6',cross=False)
    c.R(12,19,21,21,'#2E8046');c.R(12,19,21,19,'#4FB36A');c.P(14,20,'#FFFFFF');c.P(17,20,'#E2574C');c.P(19,20,'#F5B400');c.R(11,21,22,21,'#6B4A32')
    win(c,26,16,36,22,frame='#2E8046',glass='#FFE9A8',hi='#FFF6D6')
    c.R(8,24,38,24,'#A89F86')
    # 1층: 계단 입구와 셔터
    c.R(10,26,22,34,'#8C8F9C')
    for y in range(27,34,2): c.R(11,y,21,y,'#B9C1D3')
    c.R(25,25,35,34,'#3A2A20');
    for i in range(5): c.R(26+i,33-i*2,34,34-i*2,'#C9B98A');c.R(26+i,33-i*2,34,33-i*2,'#EFE7D2')
    c.R(25,25,35,25,'#F5B400')
    c.R(41,24,44,32,'#FFFFFF');c.R(41,24,44,24,'#2E8046');c.R(42,26,43,27,'#E2574C');c.R(42,29,43,30,'#F5B400');c.P(41,33,'#6B7286');c.P(44,33,'#6B7286');c.P(41,34,'#6B7286');c.P(44,34,'#6B7286')
    bush(c,1,31,w=4)
    return c.done()
def karaoke():  # 노래방: 보라 벽, 큰 마이크 간판, 음표 네온
    c=Cv();ground(c)
    wall(c,7,13,39,34,'#5B3A8C',base='#2F1F50');flatroof(c,7,39,11,'#E88FA8')
    # 마이크
    c.R(20,2,25,7,'#B9C1D3');c.R(21,1,24,8,'#B9C1D3');c.R(21,2,22,3,'#FFFFFF');c.P(24,6,'#8C8F9C');c.R(22,9,23,12,'#2A2F3F');c.R(21,8,24,8,'#F5B400')
    neonsign(c,10,15,36,19,'#15192B',['#E88FA8','#FFE27A','#8FD0F0'])
    for x0,col in ((9,'#E88FA8'),(16,'#8FD0F0'),(33,'#FFE27A')):
        win(c,x0,22,x0+4,27,frame='#2F1F50',glass=col,hi='#FFFFFF',cross=False)
    gdoor(c,23,22,31,34,frame='#E88FA8',glass='#FFE9A8')
    c.R(9,30,20,33,'#2F1F50')
    for i,x in enumerate(range(10,20,2)): c.P(x,31+(i%2),['#E88FA8','#FFE27A','#8FD0F0','#7BD08A'][i%4])
    c.R(33,30,37,33,'#FFFFFF');c.R(33,30,37,30,'#E88FA8');c.P(34,32,'#3A3F55');c.P(36,32,'#3A3F55')
    # 입간판 스피커
    c.R(41,26,46,34,'#2A2F3F');c.R(41,26,46,26,'#4A5068');c.R(42,28,45,29,'#6B7286');c.R(42,31,45,33,'#6B7286');c.P(43,32,'#15192B');c.P(44,32,'#15192B')
    lamp(c,3,24,h=10)
    o=c.done()
    for (x,y,col) in ((12,6,'#E88FA8'),(32,5,'#8FD0F0'),(38,8,'#FFE27A'),(8,9,'#7BD08A')):
        o[(x+1,y-2)]=hx(col);o[(x+1,y-1)]=hx(col);o[(x+1,y)]=hx(col);o[(x,y)]=hx(col);o[(x+2,y-2)]=hx(col)
    return o
def pcroom():  # PC방: 남색 벽, 창 안 모니터 줄, 24시 표지, 음료 자판기
    c=Cv();ground(c)
    wall(c,6,12,40,34,'#22305A',base='#141C38');flatroof(c,6,40,10,'#3B82F6')
    c.R(7,13,39,17,'#15192B');c.R(8,14,38,16,'#3B82F6');c.R(8,14,38,14,'#6FA5FA')
    c.R(10,14,13,16,'#FFFFFF');c.R(11,15,12,15,'#3B82F6')
    for x in (17,18,20,22,23,25,27,28,30,32,33,35): c.P(x,15,'#FFFFFF');c.P(x,14 if x%3==0 else 16,'#FFFFFF')
    win(c,8,20,26,32,frame='#3B82F6',glass='#0F1530',hi='#1C2550',cross=False)
    for x0 in (10,16,22):
        c.R(x0,22,x0+3,25,'#2A2F3F');c.R(x0,22,x0+3,24,['#8FD0F0','#7BD08A','#E88FA8'][(x0//6)%3]);c.P(x0,22,'#FFFFFF');c.R(x0+1,26,x0+2,26,'#6B7286');c.R(x0-1,27,x0+4,27,'#4A5068')
        c.R(x0,28,x0+3,31,'#2A2F3F');c.R(x0+1,28,x0+2,29,'#F1D5B8');c.P(x0+1,28,'#3A2A20');c.P(x0+2,28,'#3A2A20');c.P(x0,28,'#E2574C');c.P(x0+3,28,'#E2574C')
    gdoor(c,29,20,37,34,frame='#3B82F6',glass='#BFE6F7')
    c.R(30,18,36,19,'#F5B400');c.P(32,18,'#2A2F3F');c.P(34,19,'#2A2F3F')
    # 자판기
    c.R(42,22,46,34,'#E2574C');c.R(42,22,46,22,'#F28178');c.R(43,24,45,28,'#FFFFFF');c.P(43,25,'#3B82F6');c.P(44,26,'#F5B400');c.P(45,25,'#3FA65A');c.R(43,30,45,31,'#2A2F3F');c.P(46,33,'#B23E36')
    c.R(1,29,4,34,'#3A3F55');c.R(1,29,4,29,'#6B7286');c.P(2,31,'#8FD0F0')
    return c.done()
def bowling():  # 볼링장: 지붕 위 큰 핀과 공, 줄무늬 벽
    c=Cv();ground(c)
    wall(c,4,16,43,34,'#F4F6FA',base='#9AA3B8');flatroof(c,4,43,14,'#E2574C')
    c.R(5,17,42,19,'#3B82F6');c.R(5,17,42,17,'#6FA5FA')
    # 큰 핀
    c.R(14,2,17,5,'#FFFFFF');c.R(13,6,18,13,'#FFFFFF');c.R(14,5,17,5,'#E2574C');c.R(14,7,17,7,'#E2574C');c.P(17,3,'#DDE2EC');c.R(18,8,18,12,'#DDE2EC')
    c.R(21,4,24,5,'#FFFFFF');c.R(20,6,25,13,'#FFFFFF');c.R(21,6,24,6,'#E2574C');c.R(25,8,25,12,'#DDE2EC')
    # 큰 공
    for dy in range(-4,5):
        hw=int((18-dy*dy)**.5)
        c.R(33-hw,9+dy,33+hw,9+dy,'#2B5FA8' if dy<2 else '#1F4480')
    c.P(31,7,'#6FA5FA');c.P(32,6,'#6FA5FA');c.P(33,8,'#15192B');c.P(35,8,'#15192B');c.P(34,10,'#15192B')
    for x0 in (6,31):
        win(c,x0,22,x0+11,31,frame='#E2574C',glass='#FFE9A8',hi='#FFF6D6',cross=False)
        for i in range(3): c.R(x0+2+i*3,24,x0+3+i*3,29,'#C98A4B');c.P(x0+2+i*3,24,'#FFFFFF');c.P(x0+3+i*3,24,'#FFFFFF')
        c.R(x0+1,30,x0+10,30,'#8A5A33')
    gdoor(c,20,22,28,34,frame='#3B82F6')
    c.R(19,20,29,21,'#F5B400');c.R(19,20,29,20,'#FFD54A')
    return c.done()
def bookstore():  # 서점: 나무 진열창에 책등, 책 수레, 고양이
    c=Cv();ground(c)
    wall(c,7,13,39,34,'#E8D9B8',base='#A8956A');gable(c,6,40,5,12,'#33503F')
    c.R(19,7,27,10,'#F4E3B5');c.R(20,8,22,9,'#FFFFFF');c.R(24,8,26,9,'#FFFFFF');c.P(23,8,'#8A5A33');c.P(23,9,'#8A5A33')
    sign(c,11,14,35,17,'#33503F',fg='#F4E3B5')
    for x0 in (9,29):
        win(c,x0,20,x0+9,32,frame='#6B4A32',glass='#FFF6D6',hi='#FFFFFF',cross=False)
        for r,y in enumerate((21,25,29)):
            for i,x in enumerate(range(x0+1,x0+9)): col=['#E2574C','#3B82F6','#F5B400','#3FA65A','#7C6CF2','#F0873A','#2F8C9A','#B5533C'][(i+r*3)%8];c.R(x,y+(i%3==0),x,y+2,col)
            c.R(x0+1,y+3,x0+8,y+3,'#8A5A33')
    wdoor(c,21,21,27,34,'#33503F',pane='#FFF6D6')
    # 책 수레
    c.R(41,29,46,30,'#C98A4B');c.R(41,31,46,31,'#8A5A33');c.P(42,33,'#2A2F3F');c.P(45,33,'#2A2F3F');c.R(42,32,45,32,'#8A5A33')
    for i,x in enumerate(range(41,47)): c.R(x,26+(i%2),x,28,['#E2574C','#F5B400','#3B82F6','#3FA65A','#7C6CF2','#F0873A'][i])
    # 고양이
    c.R(1,31,4,34,'#F0873A');c.R(1,29,3,30,'#F0873A');c.P(1,28,'#F0873A');c.P(3,28,'#F0873A');c.P(2,30,'#3A3F55');c.P(5,33,'#F0873A');c.P(5,32,'#F0873A');c.R(2,32,3,33,'#FFE0C2')
    return c.done()
def workshop():  # 공방: 도자기 진열, 가마 굴뚝, 물레
    c=Cv();ground(c)
    wall(c,8,15,38,34,'#F1EEE4',base='#B9B2A0');gable(c,7,39,7,14,'#7FA08A')
    chimney(c,32,3,10,col='#B5694A')
    sign(c,12,16,30,19,'#B5694A',fg='#FFFFFF')
    win(c,10,22,22,32,frame='#7FA08A',glass='#FFF6D6',hi='#FFFFFF',cross=False)
    c.R(11,27,21,27,'#8A5A33')
    for x0,col,h in ((12,'#8FD0F0',3),(15,'#E0A765',2),(18,'#FFFFFF',3)): c.R(x0,27-h,x0+1,26,col);c.P(x0,27-h,mul(col,.85))
    for x0,col,h in ((12,'#B5694A',3),(16,'#7FA08A',2),(19,'#2F3E66',3)): c.R(x0,32-h,x0+1,31,col)
    wdoor(c,25,22,32,34,'#7FA08A',pane='#FFF6D6')
    c.P(34,24,'#F5B400');c.R(34,25,36,28,'#FFFFFF');c.R(34,25,36,25,'#7FA08A')
    # 가마와 물레
    c.R(40,26,46,34,'#B5694A');c.R(41,25,45,25,'#B5694A');c.R(42,29,44,33,'#2A2F3F');c.R(42,30,44,32,'#F0673A');c.P(43,31,'#FFE27A');c.R(40,26,46,26,'#D9825A')
    c.R(1,31,5,31,'#8C8F9C');c.R(3,32,3,34,'#6B7286');c.R(2,28,4,30,'#C98A4B');c.P(2,27,'#C98A4B');c.P(4,27,'#C98A4B');c.P(3,29,'#E0A765')
    o=c.done();smoke(o,[(33,1),(34,0),(35,1),(43,23),(44,22)]);return o
def theater():  # 소극장: 붉은 커튼 입구, 전구 달린 간판, 가면 둘
    c=Cv();ground(c)
    wall(c,7,10,39,34,'#2A2F3F',base='#15192B');flatroof(c,7,39,8,'#C8473D')
    c.R(10,11,36,17,'#F4E3B5');c.R(10,11,36,11,'#FFFFFF')
    for x in range(10,37,2): c.P(x,11,'#FFE27A');c.P(x,17,'#FFE27A')
    for y in (13,15): c.P(10,y,'#FFE27A');c.P(36,y,'#FFE27A')
    # 가면 둘
    c.R(13,13,16,15,'#FFFFFF');c.P(13,13,'#3A3F55');c.P(16,13,'#3A3F55');c.R(14,15,15,15,'#E2574C')
    c.R(18,13,21,15,'#F5B400');c.P(18,13,'#3A3F55');c.P(21,13,'#3A3F55');c.R(19,14,20,14,'#3A3F55')
    for x in (25,26,28,30,31,33): c.P(x,14,'#7A2E1E');c.P(x,13 if x%2 else 15,'#7A2E1E')
    # 커튼 입구
    c.R(15,20,31,34,'#15192B');
    for x in range(16,31):
        col='#C8473D' if (x//2)%2 else '#E2574C'
        if x<21 or x>25: c.R(x,21,x,33,col)
        else: c.R(x,21,x,24-(abs(x-23)),col)
    c.R(15,20,31,20,'#F5B400');c.P(20,28,'#F5B400');c.P(26,28,'#F5B400');c.R(21,30,25,33,'#FFE9A8')
    for x0 in (9,34): c.R(x0,21,x0+3,29,'#F4E3B5');c.R(x0,21,x0+3,21,'#F5B400');c.R(x0+1,23,x0+2,25,['#7C6CF2','#3FA65A'][x0>20]);c.R(x0+1,27,x0+2,27,'#3A3F55')
    # 매표 안내판, 밧줄 기둥
    for x0 in (42,46): c.R(x0,28,x0,34,'#F5B400');c.P(x0,27,'#FFD54A')
    c.R(43,30,45,30,'#C8473D');c.P(44,31,'#C8473D')
    c.R(1,27,4,33,'#FFFFFF');c.R(1,27,4,27,'#C8473D');c.R(2,29,3,29,'#3A3F55');c.R(2,31,3,31,'#3A3F55');c.P(2,34,'#6B7286')
    return c.done()
def gallery():  # 미술관: 흰 현대식, 기둥, 색색 그림, 조각상
    c=Cv();ground(c)
    wall(c,5,12,42,34,'#FFFFFF',base='#C9CEDA')
    c.R(3,9,44,11,'#DDE2EC');c.R(3,9,44,9,'#FFFFFF');c.R(3,11,44,11,'#B9C1D3')
    for i in range(5): c.R(14+i*2,8-i,33-i*2,8-i,'#F4F6FA' if i%2 else '#DDE2EC')
    c.P(23,5,'#F5B400');c.P(24,5,'#F5B400')
    for x in (7,13,34,40): c.R(x,13,x+1,33,'#EAF0F7');c.R(x+1,13,x+1,33,'#C9CEDA');c.R(x-1,13,x+2,13,'#B9C1D3');c.R(x-1,32,x+2,33,'#B9C1D3')
    gdoor(c,19,20,28,34,frame='#3A3F55',glass='#EAF6FA')
    # 그림들
    for x0,y0,w,cols in ((16,14,4,('#E2574C','#F5B400')),(22,14,4,('#3B82F6','#8FD0F0')),(28,14,4,('#3FA65A','#7C6CF2'))):
        c.R(x0-1,y0-1,x0+w,y0+4,'#F5B400');c.R(x0,y0,x0+w-1,y0+3,cols[0]);c.R(x0,y0+2,x0+w-1,y0+3,cols[1]);c.P(x0+1,y0,'#FFFFFF')
    for x0,cols in ((9,('#E88FA8','#2F3E66')),(36,('#F0873A','#2E8046'))):
        c.R(x0,21,x0+3,27,'#3A3F55');c.R(x0+1,22,x0+2,26,cols[0]);c.R(x0+1,24,x0+2,25,cols[1])
    # 조각상
    c.R(44,29,47,34,'#B9C1D3');c.R(44,29,47,29,'#DDE2EC');c.R(45,22,46,28,'#F0873A');c.R(44,24,47,25,'#F0873A');c.P(45,21,'#F0873A');c.P(46,21,'#FFB56B')
    bush(c,0,31,w=3)
    return c.done()
def cinema():  # 영화관: 전구 테 두른 간판, 포스터, 필름 릴, 팝콘
    c=Cv();ground(c)
    wall(c,5,14,42,34,'#3A2F6B',base='#1F1A40');flatroof(c,5,42,12,'#F5B400')
    c.R(8,3,39,11,'#C8473D');c.R(8,3,39,3,'#E2574C');c.R(9,4,38,10,'#FFF6D6')
    for x in range(8,40,2): c.P(x,3,'#FFE27A');c.P(x,11,'#FFE27A')
    for y in (5,7,9): c.P(8,y,'#FFE27A');c.P(39,y,'#FFE27A')
    # 필름 릴
    c.R(11,5,15,9,'#2A2F3F');c.P(11,5,'#FFF6D6');c.P(15,5,'#FFF6D6');c.P(11,9,'#FFF6D6');c.P(15,9,'#FFF6D6');c.P(13,7,'#FFF6D6');c.P(12,6,'#8C8F9C');c.P(14,6,'#8C8F9C');c.P(12,8,'#8C8F9C');c.P(14,8,'#8C8F9C')
    for x in (19,20,22,24,25,27,29,30,32,34,35): c.P(x,7,'#C8473D');c.P(x,6 if x%2 else 8,'#C8473D')
    c.R(6,15,41,17,'#F5B400');c.R(6,15,41,15,'#FFD54A')
    for i,x in enumerate(range(7,41,3)): c.P(x,16,'#FFFFFF')
    # 포스터
    for x0,cols in ((7,('#E2574C','#F5B400')),(13,('#3B82F6','#8FD0F0')),(31,('#3FA65A','#FFE27A')),(37,('#7C6CF2','#E88FA8'))):
        c.R(x0,20,x0+4,29,'#F4E3B5');c.R(x0+1,21,x0+3,26,cols[0]);c.R(x0+1,24,x0+3,26,cols[1]);c.P(x0+2,22,'#FFFFFF');c.R(x0+1,28,x0+3,28,'#3A3F55')
    gdoor(c,20,20,28,34,frame='#F5B400',glass='#FFE9A8')
    c.R(19,18,29,19,'#C8473D')
    # 팝콘
    c.R(44,29,47,34,'#FFFFFF');c.R(44,29,44,34,'#E2574C');c.R(46,29,46,34,'#E2574C');c.R(44,27,47,28,'#FFE27A');c.P(45,26,'#FFF6D6');c.P(46,27,'#FFF6D6')
    c.R(1,30,3,34,'#C8473D');c.R(1,30,3,30,'#E2574C');c.P(2,29,'#F5B400')
    return c.done()
ALL=[('오락실',arcade),('당구장',billiard),('노래방',karaoke),('PC방',pcroom),('볼링장',bowling),('서점',bookstore),('공방',workshop),('소극장',theater),('미술관',gallery),('영화관',cinema)]
if __name__=='__main__': sheet(ALL,'preview_b4.png',cols=5,scale=5);print('ok')
