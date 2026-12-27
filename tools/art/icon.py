# -*- coding: utf-8 -*-
# 파비콘과 앱 아이콘: 16칸 도트 그림 하나를 정수배로 키워 만듭니다.  실행: python tools/art/icon.py
import os
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'..','..','assets')
P=(91,75,214);D=(62,49,168);L=(150,138,240);M=(205,198,250);W=(255,255,255);S=(226,229,240);G=(245,180,0);H=(255,224,138);K=(201,134,26);I=(40,48,74)
ROWS=[
"PPPPPPPPPPPPPPPP",
"PPPPPPPPPPPPPPPP",
"PPPPMMMMMMMPPPPP",
"PPLLMMMMMMMPPPPP",
"PPLLMMWWWWWWWWPP",
"PPLLMMWWWWWWWWPP",
"PPLLMMWWWGGWWWPP",
"PPLLMMWWGHGGWWPP",
"PPLLMMWWGGGKWWPP",
"PPLLMMWWWGKWWWPP",
"PPLLMMWWWWWWWWPP",
"PPLLLLWWSSSSWWPP",
"PPPPPPWWWWWWWWPP",
"PPPPPPWWWWWWWSPP",
"PPPPPPDDDDDDDDPP",
"PPPPPPPPPPPPPPPP"]
C={'P':P,'D':D,'L':L,'M':M,'W':W,'S':S,'G':G,'H':H,'K':K,'I':I}
def art(): 
    im=Image.new('RGBA',(16,16));
    for y,r in enumerate(ROWS):
        for x,ch in enumerate(r): im.putpixel((x,y),C[ch]+(255,))
    return im
def rounded(im):  # 브라우저 탭용: 모서리 한 칸을 투명하게
    for (x,y) in ((0,0),(15,0),(0,15),(15,15)): im.putpixel((x,y),(0,0,0,0))
    return im
a=art()
rounded(a.copy()).resize((32,32),Image.NEAREST).save(os.path.join(OUT,'favicon.png'))
a.resize((192,192),Image.NEAREST).convert('RGB').save(os.path.join(OUT,'icon-192.png'))
a.resize((512,512),Image.NEAREST).convert('RGB').save(os.path.join(OUT,'icon-512.png'))
ap=Image.new('RGB',(180,180),P);ap.paste(a.resize((160,160),Image.NEAREST).convert('RGB'),(10,10));ap.save(os.path.join(OUT,'apple-touch-icon.png'))
a.resize((256,256),Image.NEAREST).save(os.path.join(HERE,'preview_icon.png'))
print('ok')
