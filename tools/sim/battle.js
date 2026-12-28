// 대전 모드 밸런스 계산: 양쪽 모두 컴퓨터가 굴려 여러 판을 돌립니다.
// 실행 예: RUNS=500 DAYS=20 ME=1 AI=1 node tools/sim/battle.js
//   STYLE = rush · craft · block: 상대(AI)의 성격. 비우면 성격 없음
//   TYPE_ME / TYPE_AI = low 또는 high: 그쪽이 건물 2장 중 늘 낮은(높은) 유형만 고르게 해서 유형이 한쪽으로 쏠리는지 잼
//   ME / AI = 실력 (0 쉬움, 1 보통, 2 어려움), SCORE = profit(이익) 또는 rev(매출만)
const fs=require('fs'),path=require('path');
const rd=f=>fs.readFileSync(path.join(__dirname,'../../src/'+f),'utf8').split("if(typeof module!=='undefined')")[0];
const body=`{
const E=process.env,RUNS=+(E.RUNS||300),DAYS=+(E.DAYS||20),ME=+(E.ME??1),AI=+(E.AI??1),SCORE=E.SCORE||'profit',TP={me:E.TYPE_ME||'',ai:E.TYPE_AI||''},STYLE=E.STYLE||'',REHIRE=+(E.REHIRE||0);
const med=a=>{a=a.slice().sort((x,y)=>x-y);return a[Math.floor(a.length/2)]},avg=a=>a.reduce((x,y)=>x+y,0)/a.length;
let win=0,draw=0;const ratio=[],fullDay=[],sm=[],sa=[],grade=[],slots=[],pairs=[];let hotMe=0,coldMe=0,hotWin=0,coldWin=0,pairLead=0,pairLeadWin=0,split=0,kWin=0,kLose=0,kN=0;
for(let r=0;r<RUNS;r++){
  let full=null;const b=BT.newBattle({days:DAYS,score:SCORE,level:AI,first:r%2?'me':'ai',typePol:TP,aiStyle:STYLE});
  while(!b.over){BT.aiTurn('me',ME);b.picked=true;BT.endTurn();if(full==null&&BT.mine('me').length>=5&&BT.mine('ai').length>=5)full=Math.ceil(b.n/3)}
  const m=BT.score('me'),a=BT.score('ai');if(m>a)win++;else if(m===a)draw++;
  ratio.push(Math.max(m,a)/Math.max(1,Math.min(m,a)));sm.push(m);sa.push(a);fullDay.push(full==null?DAYS+1:full);
  grade.push(b.slots.reduce((n,s)=>n+(s?s.staff.filter(x=>x.g>0).length:0),0));slots.push(b.slots.filter(Boolean).length);
  pairs.push([0,1,2,3,4].filter(i=>b.slots[i]&&b.slots[i+5]&&b.slots[i].o===b.slots[i+5].o).length);if(b.slots[b.hot]&&b.slots[b.hot].o==='me')hotMe++;if(b.slots[b.cold]&&b.slots[b.cold].o==='me')coldMe++;
  if(m!==a){const win=m>a?'me':'ai',lose=m>a?'ai':'me',pc=w=>[0,1,2,3,4].filter(i=>b.slots[i]&&b.slots[i+5]&&b.slots[i].o===w&&b.slots[i+5].o===w).length,ak=w=>avg(BT.mine(w).map(x=>x.k));
    if(b.slots[b.hot]&&b.slots[b.hot].o===win)hotWin++;if(b.slots[b.cold]&&b.slots[b.cold].o===win)coldWin++;
    if(pc(win)!==pc(lose)){pairLead++;if(pc(win)>pc(lose))pairLeadWin++}
    if(BT.mine(win).length&&BT.mine(lose).length){kWin+=ak(win);kLose+=ak(lose);kN++}}
  split+=[0,1,2,3,4].filter(i=>b.slots[i]&&b.slots[i+5]&&b.slots[i].o!==b.slots[i+5].o).length}
ratio.sort((x,y)=>x-y);
console.log(JSON.stringify({RUNS,DAYS,ME,AI,STYLE,meWinRate:+(win/RUNS).toFixed(3),draws:draw,scoreMe:Math.round(avg(sm)),scoreAi:Math.round(avg(sa)),
  gapMedian:+med(ratio).toFixed(3),gapP90:+ratio[Math.floor(RUNS*.9)].toFixed(3),gapMax:+ratio[RUNS-1].toFixed(3),
  dayBothFullMedian:med(fullDay),slotsFilledAvg:+avg(slots).toFixed(2),promotedStaffAvg:+avg(grade).toFixed(2),pairsAvg:+avg(pairs).toFixed(2),meGotHot:+(hotMe/RUNS).toFixed(2),meGotCold:+(coldMe/RUNS).toFixed(2),
  winnerHasHot:+(hotWin/RUNS).toFixed(2),winnerHasCold:+(coldWin/RUNS).toFixed(2),morePairsWins:+(pairLeadWin/Math.max(1,pairLead)).toFixed(2),splitColumnsAvg:+(split/RUNS).toFixed(2),avgTypeWinner:+(kWin/Math.max(1,kN)).toFixed(2),avgTypeLoser:+(kLose/Math.max(1,kN)).toFixed(2),typePol:TP}));
}`;
new Function('process',rd('game.js')+'\n'+rd('battle.js')+'\n'+body)(process);
