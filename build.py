# -*- coding: utf-8 -*-
"""src/ 의 파일을 묶어 dist/index.html(무한 모드)과 dist/battle.html(대전 모드)을 만듭니다.  실행: python build.py"""
import os,shutil
R=os.path.dirname(os.path.abspath(__file__))
rd=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
head=rd('src/head.html');ui=rd('src/ui.js')
game=rd('src/game.js').split("if(typeof module!=='undefined')")[0]   # node 검사용 내보내기 줄은 뺌
os.makedirs(os.path.join(R,'dist'),exist_ok=True)
open(os.path.join(R,'dist/index.html'),'w',encoding='utf-8').write(
    head+'<script src="sprites.js"></script>\n<script>\n'+game+'</script>\n<script>\n'+ui+'</script>\n</body>\n</html>\n')
# 대전 모드 체험판: 규칙 데이터(game.js)는 같이 쓰고, 화면은 따로 둔 한 장
cut=lambda t:t.split("if(typeof module!=='undefined')")[0]
open(os.path.join(R,'dist/battle.html'),'w',encoding='utf-8').write(
    rd('src/battle_head.html')+'<script src="sprites.js"></script>\n<script>\n'+game+cut(rd('src/battle.js'))+'</script>\n<script>\n'+rd('src/battle_ui.js')+'</script>\n</body>\n</html>\n')
for f in ('sprites.js','favicon.png','apple-touch-icon.png','icon-192.png','icon-512.png','manifest.webmanifest'):
    shutil.copy(os.path.join(R,'assets',f),os.path.join(R,'dist',f))
for f in ('index.html','battle.html'):print('dist/'+f, os.path.getsize(os.path.join(R,'dist',f)),'bytes')
