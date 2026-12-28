// 대전 모드 밸런스 계산: 양쪽 모두 컴퓨터가 굴려 여러 판을 돌립니다.
// 실행 예: RUNS=500 DAYS=20 ME=1 AI=1 SCORE=profit node tools/sim/battle.js
//   ME / AI = 실력 (0 쉬움, 1 보통, 2 어려움), SCORE = profit(이익) 또는 rev(매출만), REBUILD = 다시 지을 때 필요한 인원 (5 또는 3)
const fs=require('fs'),path=require('path');
const rd=f=>fs.readFileSync(path.join(__dirname,'../../src/'+f),'utf8').split("if(typeof module!=='undefined')")[0];
const body=`{
const E=process.env,RUNS=+(E.RUNS||300),DAYS=+(E.DAYS||20),ME=+(E.ME??1),AI=+(E.AI??1),SCORE=E.SCORE||'profit',REBUILD=+(E.REBUILD||5);
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length/2)]},avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
let win=0,draw=0;const ratio=[],fullDay=[],sm=[],sa=[],grade=[],slots=[];
for(let r=0;r<RUNS;r++){
  let full=null;const b=BT.newBattle({days:DAYS,score:SCORE,level:AI,first:r%2?'me':'ai',rebuild:REBUILD});
  while(!b.over){BT.aiTurn('me',ME);b.picked=true;BT.endTurn();if(full==null&&BT.mine('me').length>=5&&BT.mine('ai').length>=5)full=Math.ceil(b.n/3)}
  const m=BT.score('me'),a=BT.score('ai');if(m>a)win++;else if(m===a)draw++;
  ratio.push(Math.max(m,a)/Math.max(1,Math.min(m,a)));sm.push(m);sa.push(a);fullDay.push(full==null?DAYS+1:full);
  grade.push(b.slots.filter(s=>s&&s.g>0).length);slots.push(b.slots.filter(Boolean).length)}
ratio.sort((x,y)=>x-y);
console.log(JSON.stringify({RUNS,DAYS,ME,AI,SCORE,REBUILD,meWinRate:+(win/RUNS).toFixed(3),draws:draw,scoreMe:Math.round(avg(sm)),scoreAi:Math.round(avg(sa)),
  gapMedian:+med(ratio).toFixed(3),gapP90:+ratio[Math.floor(RUNS*.9)].toFixed(3),gapMax:+ratio[RUNS-1].toFixed(3),
  dayBothFullMedian:med(fullDay),slotsFilledAvg:+avg(slots).toFixed(2),upgradedBuildingsAvg:+avg(grade).toFixed(2)}));
}`;
new Function('process',rd('game.js')+'\n'+rd('battle.js')+'\n'+body)(process);
