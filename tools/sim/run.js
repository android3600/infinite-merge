// 자동 플레이 밸런스 계산: 실제 규칙(src/game.js) 위에서 자동 플레이어를 여러 판 돌립니다.
// 실행 예: RUNS=30 YEARS=5 node tools/sim/run.js   (HQ=0 이면 본사를 쓰지 않음)
// 결과는 판별 원본 값(JSON)으로 나옵니다. 자동 플레이어는 서산시 한 곳만 플레이합니다.
const fs=require('fs'),path=require('path');
const game=fs.readFileSync(path.join(__dirname,'../../src/game.js'),'utf8').split("if(typeof module!=='undefined')")[0];
const player=fs.readFileSync(path.join(__dirname,'player.js'),'utf8');
new Function('process',game+'\n'+player)(process);
