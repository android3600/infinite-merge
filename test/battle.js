// 대전 모드 규칙 검사. 실행: node test/battle.js  (마지막 줄이 ALL PASS 여야 합니다)
const fs=require('fs'),path=require('path');
const rd=f=>fs.readFileSync(path.join(__dirname,'../src/'+f),'utf8').split("if(typeof module!=='undefined')")[0];
const body=`{
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}};
const C=BT.C;let b=BT.newBattle({days:2,first:'me'});
ok(b.P.me.rs.length===C.start&&b.P.ai.rs.length===C.start,'both sides start with the same number of interns');
ok(b.market.first==='me'&&b.market.cards.every(c=>!c.by),'player picks first in the first market');
ok(!BT.endTurn()&&b.msg,'cannot pass before picking');
ok(BT.pick(0)&&b.P.me.rs.length===C.start+1&&!BT.pick(1),'one pick per market');
ok(BT.endTurn()&&b.n===1&&b.market.first==='ai'&&b.market.cards.filter(c=>c.by==='ai').length===1,'first pick alternates and the rival has already picked');
ok(b.news.length>=2,'rival actions since my turn are reported');
// 짓기: 같은 직급 5명, 업종마다 한 칸, 2장 중 1장
b=BT.newBattle({days:3,first:'me',hot:8,cold:9});b.P.me.rs=[];const mk=(c,g)=>{const x={id:b.nid++,c,g:g||0};b.P.me.rs.push(x);return x};
const five=[0,1,2,3,4].map(j=>mk(j));const ids=five.map(x=>x.id);
ok(BT.buildInds('me',ids).includes(0),'five restaurant interns can build a restaurant');
ok(BT.buildInds('me',ids.slice(0,4)).length===0,'four are not enough');
const ks=BT.offer('me',0,0);ok(ks.length===2&&ks[0]!==ks[1]&&BT.offer('me',0,0)===ks,'two different buildings are offered and stay the same within a turn');
ok(BT.build('me',ids,0,[0,1,2,3,4].find(k=>!ks.includes(k)))===null,'a building outside the offer is refused');
const bd=BT.build('me',ids,0,ks[0]);ok(bd&&b.slots[0].o==='me'&&b.P.me.rs.length===0,'building claims the slot and uses up the five');
// 상대 칸에는 못 짓고, 같은 등급으로는 내 칸을 다시 못 지음
const again=[0,1,2,3,4].map(j=>mk(j)).map(x=>x.id);ok(!BT.buildInds('me',again).includes(0),'my own slot cannot be built again');
b.slots[1]={o:'ai',i:1,k:2,g:0,staff:[]};const r5=[15,16,17,18,19].map(c=>mk(c)).map(x=>x.id);ok(!BT.buildInds('me',r5).includes(1),'a slot taken by the rival is closed');
b.P.me.rs=[];
// 직원과 돈
const st=mk(5*0+0);ok(BT.assign('me',st.id,0)&&b.slots[0].staff.length===1,'staff goes in');
ok(Math.abs(BT.bRev(b.slots[0])-C.base*C.TR[ks[0]])<1e-6,'a main-aptitude intern earns base × type');
const sub=mk([...Array(150).keys()].find(c=>chSub(c)===0));ok(!BT.assign('me',sub.id,0),'no free seat in a common building');
b.slots[0].staff=[sub];ok(Math.abs(BT.bRev(b.slots[0])-C.base*C.TR[ks[0]]*C.SUB)<1e-6,'sub aptitude earns 0.9×');
const w=[...Array(15).keys()].find(c=>wanted(c,b.slots[0]));b.slots[0].staff=[{id:99,c:w,g:0}];
ok(Math.abs(BT.bRev(b.slots[0])-C.base*C.TR[ks[0]]*(1+C.STAR))<1e-6&&Math.abs(BT.pay(b.slots[0].staff[0],b.slots[0])-C.SALB*SM[chTier(w)]*C.STARPAY)<1e-6,'a wanted trait gives +10% and half pay');
b.slots[0].staff=[];ok(BT.seatOk('me',{c:0,g:3},0),'any rank can enter any building');const hi={id:98,c:w,g:1};b.slots[0].staff=[hi];ok(Math.abs(BT.bRev(b.slots[0])-C.base*C.TR[ks[0]]*(1+C.STAR)*C.RK[1])<1e-6&&Math.abs(BT.pay(hi,b.slots[0])-C.SALB*C.SALR*SM[chTier(w)]*C.STARPAY)<1e-6,'one rank up earns 1.2x and is paid 1.5x');
// 합치기
b.P.me.rs=[];const tri=[mk(0),mk(1),mk(2)].map(x=>x.id);const up=BT.merge('me',tri);ok(up&&up.g===1&&chApt(up.c)===0&&b.P.me.rs.length===1,'three of one aptitude merge into the same aptitude one rank up');
b.P.me.rs=[];const s5=[0,1,2,3,4].map(j=>mk(j,1)).map(x=>x.id);ok(!BT.buildInds('me',s5).includes(0),'higher ranks cannot rebuild my slot');
b.slots[0]=null;const nb=BT.build('me',s5,0,BT.offer('me',0,1)[0]);ok(nb&&nb.g===0,'buildings are always common grade in battle');
// 5칸 제한
for(let i=2;i<6;i++)b.slots[i]={o:'me',i,k:2,g:0,staff:[]};b.P.me.rs=[];const far=[90,91,92,93,94].map(c=>mk(c)).map(x=>x.id);ok(BT.mine('me').length===5&&!BT.buildInds('me',far).includes(6),'no sixth slot');
// 보관 한도와 정산
b=BT.newBattle({days:1,first:'me'});while(b.P.me.rs.length<C.cap)b.P.me.rs.push({id:b.nid++,c:140,g:0});
ok(!BT.pick(0)&&BT.endTurn(),'a full hand cannot pick but may pass');
b=BT.newBattle({days:1,first:'me',score:'profit',hot:8,cold:9});b.slots[0]={o:'me',i:0,k:2,g:0,staff:[{id:500,c:0,g:0}]};const d0=BT.dayOf('me');
for(let t=0;t<3;t++){BT.pick(b.market.cards.findIndex(c=>!c.by));BT.endTurn()}
ok(b.over&&Math.abs(b.P.me.rev-d0.rev)<1e-6&&Math.abs(BT.score('me')-(d0.rev-d0.cost))<1e-6&&BT.score('me','rev')===b.P.me.rev,'one day settles once; profit and revenue scores differ by costs');
// 칸 효과: 잘되는 칸 +10%, 안되는 칸 −10%. 칸의 위치(위아래)는 뜻이 없음
b=BT.newBattle({days:1,first:'me',hot:3,cold:7});ok(b.hot===3&&b.cold===7,'hot and cold slots can be fixed');
{const r=BT.newBattle({days:1});ok(r.hot!==r.cold&&r.hot>=0&&r.hot<10&&r.cold>=0&&r.cold<10,'a match has one hot and one cold slot');b=BT.newBattle({days:1,first:'me',hot:3,cold:7})}
const one=(i,o)=>(b.slots[i]={o,i,k:2,g:0,staff:[{id:900+i,c:i*15,g:0}]});
const base1=i=>C.base*BT.abil(b.slots[i].staff[0],b.slots[i]);
one(3,'me');ok(Math.abs(BT.bRev(b.slots[3])/base1(3)-1.1)<1e-6,'the hot slot earns +10%');
one(7,'ai');ok(Math.abs(BT.bRev(b.slots[7])/base1(7)-0.9)<1e-6,'the cold slot earns -10%');
one(0,'me');ok(Math.abs(BT.bRev(b.slots[0])/base1(0)-1)<1e-6,'a plain slot has no bonus');
one(5,'me');ok(Math.abs(BT.bRev(b.slots[0])/base1(0)-1)<1e-6&&Math.abs(BT.bRev(b.slots[5])/base1(5)-1)<1e-6,'owning two slots that used to be a vertical pair gives no bonus');
{const g=BT.newBattle({days:3,first:'me'});g.P.me.rs=[0,1,2,3,4].map(z=>({id:800+z,c:[...Array(150).keys()].filter(c=>canWork(c,6))[z],g:0}));const x=BT.build('me',[800,801,802,803,804],6,BT.offer('me',6,0)[0]);g.P.me.rs=[0,1,2,3,4].map(z=>({id:810+z,c:[...Array(150).keys()].filter(c=>canWork(c,1))[z],g:0}));const y=BT.build('me',[810,811,812,813,814],1,BT.offer('me',1,0)[0]);ok(x&&y&&x.t===0&&y.t===1,'buildings remember the order they were built in')}
// 한 우물(부 적성 없음)은 주 적성 건물에서 +5%, 합치기 결과는 같은 차례 안에서 다시 해도 같음
{const solo=[...Array(150).keys()].find(c=>chSub(c)==null),duo=[...Array(150).keys()].find(c=>chSub(c)!=null&&chApt(c)===chApt(solo)),bb={o:'me',i:chApt(solo),k:2,g:0,staff:[]};
 ok(Math.abs(BT.abil({c:solo,g:0},bb)/BT.abil({c:duo,g:0},bb)-(1+C.SOLO)*(wanted(solo,bb)?1+C.STAR:1)/(wanted(duo,bb)?1+C.STAR:1))<1e-6,'a single-aptitude resident gets +5% in the main industry');
 b=BT.newBattle({days:5,first:'me'});b.P.me.rs=[{id:701,c:20,g:0},{id:702,c:40,g:0},{id:703,c:60,g:0}];const s0=JSON.stringify(b),r1=BT.merge('me',[701,702,703]).c,keep=b.offers;
 const again=JSON.parse(s0);again.offers=Object.assign(again.offers,keep);BT.B=again;ok(BT.merge('me',[703,701,702]).c===r1,'the same merge in the same turn gives the same resident')}
// 재고용: 쉬움 2번·보통 1번·어려움 0번, 아직 데려가지 않은 주민만 새로 뽑힘. 정복전 도시는 칸 효과가 고정
{b=BT.newBattle({days:3,first:'me',level:0});ok(b.rr===2,'easy gets two rehires');const before=b.market.cards.map(c=>c.c);ok(BT.rehire()&&b.rr===1&&b.market.cards.every(c=>!before.includes(c.c)),'rehire replaces every untaken card');
 BT.pick(0);ok(!BT.rehire(),'no rehire after picking');
 ok(BT.newBattle({level:1}).rr===1&&BT.newBattle({level:2}).rr===0&&!BT.rehire(),'normal gets one, hard gets none');
 // 매우 어려움(3): 실력은 어려움과 같고 사장님 특기가 붙음. 그 아래 난이도에는 특기가 없음
 {const g=BT.newBattle({level:3,aiStyle:'rush'});ok(g.rr===0&&g.opt.perk===true&&BT.PERK_ON&&g.P.ai.rs.length===C.start+1&&g.P.me.rs.length===C.start,'very hard: a rush boss starts with one more resident');
  ok(BT.newBattle({level:2,aiStyle:'rush'}).P.ai.rs.length===C.start&&!BT.PERK_ON,'hard has no boss specialty');
  const c=[...Array(150).keys()].find(x=>wanted(x,{o:'ai',i:chApt(x),k:2,g:0,staff:[]})),mk=o=>({o,i:chApt(c),k:2,g:0,staff:[]});BT.newBattle({level:3,aiStyle:'craft'});
  ok(Math.abs(BT.abil({c,g:0},mk('ai'))/BT.abil({c,g:0},mk('me'))-(1+C.STAR+C.PSTAR)/(1+C.STAR))<1e-9,'very hard: a craft boss gets a bigger bonus from well-matched staff');
  const h=BT.newBattle({level:3,aiStyle:'block',days:6,first:'me'});const firsts=[];while(!h.over){if(h.n%C.perDay===0)firsts.push(h.market.first);if(!h.picked)BT.pick(h.market.cards.findIndex(x=>!x.by));BT.endTurn()}
  ok(firsts.slice(1).join()==='ai,me,ai,ai,me','very hard: a block boss picks first on two days out of three (got '+firsts.join()+')')}
 b=BT.newBattle({days:3,first:'ai',level:0});const taken=b.market.cards.find(c=>c.by==='ai').c;BT.rehire();ok(b.market.cards.find(c=>c.by==='ai').c===taken,'a card the rival already took stays');
 b=BT.newBattle({city:1,level:2});ok(b.hot===BT.BOSSES[1].hot&&b.cold===BT.BOSSES[1].cold&&b.opt.level===2&&BT.CITY==='태안군'&&BT.AI_NAME==='게장수 사장','a campaign city fixes its slots and boss, the level is chosen');
 ok(BT.BOSSES.every((c,i)=>c.hot!==c.cold&&c.next.every(j=>BT.BOSSES[j].next.includes(i))),'city neighbours are mutual');
 const seen=new Set([0]);for(let k=0;k<15;k++)for(const i of [...seen])BT.BOSSES[i].next.forEach(j=>seen.add(j));ok(seen.size===15,'every city can be reached from Seosan')}
// 같은 주민은 두 번 나오지 않음
b=BT.newBattle({days:20,first:'me'});
for(let t=0;t<40&&!b.over;t++){const used=new Set();for(const w of['me','ai'])for(const x of b.P[w].rs)used.add(x.c);for(const s of b.slots)if(s)for(const x of s.staff)used.add(x.c);
  const free=b.market.cards.filter(c=>!c.by);ok(free.every(c=>!used.has(c.c))&&new Set(b.market.cards.map(c=>c.c)).size===3,'market never offers a resident who is already in play');
  BT.aiTurn('me',2);b.picked=true;BT.endTurn()}
// 자동 대전: 끝까지 가고 규칙을 어기지 않음
for(let r=0;r<40;r++){const g=BT.simGame({days:20,level:r%3,first:r%2?'me':'ai'},2);
  const me=BT.mine('me'),ai=BT.mine('ai');
  ok(g.over&&g.n===60,'a simulated match ends on time');
  ok(me.length<=5&&ai.length<=5&&g.slots.every((s,i)=>!s||s.i===i),'no side holds more than five slots');
  ok(g.slots.every(s=>!s||(s.staff.length<=STAFF[s.g]&&s.staff.every(x=>canWork(x.c,s.i)))),'staff obey seat and aptitude limits');
  ok(g.P.me.rs.length<=C.cap&&g.P.ai.rs.length<=C.cap,'hands stay within the limit')}
console.log(fails?fails+' FAILED':'ALL PASS');
}`;
new Function(rd('game.js')+'\n'+rd('battle.js')+'\n'+body)();
