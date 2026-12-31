const G=require('../src/game.js');
let fails=0;const ok=(c,m)=>{if(!c){fails++;console.log('FAIL',m)}};
const near=(a,b)=>Math.abs(a-b)<1e-6;
G.newGame();let S=G.S;
ok(S.cash===100000&&G.goal()===0,'start');
const start=S.slots.findIndex(s=>s.b),sb=S.slots[start].b;ok(sb.staff.length===1&&G.chApt(sb.staff[0].c)===start&&!G.chTrait(sb.staff[0].c),'start staff plain');
const rev0=G.dayRev();ok(rev0>0,'rev');
const other=(start+1)%10;S.sel=other;G.openSlot();ok(S.slots[other].open&&S.cash===100000&&S.opened===2,'free slot');
S.sel=(start+2)%10;G.openSlot();ok(S.cash===95000&&S.opened===3,'paid slot');
const c0=S.cash;for(let i=0;i<3;i++)G.draw();ok(near(S.cash,c0-3000+rev0),'3 draws cash');ok(G.resTotal()===3,'3 residents');
// merge same apt keeps apt
S.rs=[];const A=[0,1,2].map(j=>G.addRes(4*15+j,0));A.forEach(x=>G.tap('r',x.id));ok(G.can().merge,'can merge');G.mergeRes();
ok(S.rs.length===1&&S.rs[0].g===1&&G.chApt(S.rs[0].c)===4,'merged same apt');
// mixed merge
S.rs=[];[0,20,40].map(c=>G.addRes(c,0)).forEach(x=>G.tap('r',x.id));ok(G.can().merge,'mixed ok');G.mergeRes();ok(S.rs.length===1&&S.rs[0].g===1,'mixed result');
// grades differ → no merge
S.rs=[];S.tray=[];const m=[G.addRes(0,0),G.addRes(1,0),G.addRes(2,1)];m.forEach(x=>G.tap('r',x.id));ok(!G.can().merge,'grade mismatch');
// build
S.rs=[];S.tray=[];[0,1,5,6,14].map(j=>G.addRes(4*15+j,0)).forEach(x=>G.tap('r',x.id));ok(G.can().build,'can build');G.build();ok(G.bldTotal()===1&&S.rs.length===0,'built');
const key=Object.keys(S.bh)[0];ok(key.startsWith('4-')&&key.endsWith('-0'),'bld key');
// place
ok(G.dropSlot('b',key,3)===false,'wrong slot');
if(!S.slots[4].open){ok(G.dropSlot('b',key,4)===false,'locked');S.cash=1e6;S.sel=4;G.openSlot()}
ok(G.dropSlot('b',key,4)===true&&S.slots[4].b&&G.bldTotal()===(start===4?1:0),'placed');
// assign rule
const b4=S.slots[4].b;b4.staff.forEach(x=>S.rs.push(x));b4.staff=[];S.rs=[];const hi=G.addRes(60,1),lo=G.addRes(61,0),lo2=G.addRes(62,0);
ok(G.dropSlot('r',hi.id,4)===false,'sawon cannot enter ilban');const stranger=G.addRes([...Array(150).keys()].find(c=>!G.canWork(c,4)),0);ok(G.dropSlot('r',stranger.id,4)===false,'wrong aptitude refused');S.rs=S.rs.filter(x=>x!==stranger);ok(G.dropSlot('r',lo.id,4)===true&&b4.staff.length===1&&S.rs.length===2,'intern ok');ok(G.dropSlot('r',lo2.id,4)===false,'full');
// tray survives drop
S.tray=[];G.tap('r',hi.id);G.tap('r',lo2.id);S.sel=4;G.unassign(0);ok(G.dropSlot('r',lo2.id,4)&&S.tray.length===1&&S.tray[0].id===hi.id,'tray fixed');
// traits
const B={i:0,k:2,g:4,staff:[]};
B.staff=[{c:0,g:0}];ok(near(G.ability(B.staff[0],B),1),'plain match');
const subOf0=[...Array(150).keys()].find(c=>G.chApt(c)!==0&&G.chSub(c)===0&&!G.chTrait(c)),noWork=[...Array(150).keys()].find(c=>!G.canWork(c,0)&&!G.chTrait(c));
B.staff=[{c:subOf0,g:0}];ok(near(G.ability(B.staff[0],B),.7),'sub apt 0.7');ok(G.canWork(subOf0,0)&&!G.canWork(noWork,0),'canWork');
ok([...Array(150).keys()].every(c=>G.chSub(c)!==G.chApt(c)),'sub differs from main');ok(G.chSub(13)===null&&G.chSub(14)===null,'one-well has no sub');
const anyW=[...Array(150).keys()].find(c=>c%15===9&&G.chApt(c)!==0&&G.chSub(c)!==0),anyS=[...Array(150).keys()].find(c=>c%15===10&&G.chApt(c)!==0&&G.chSub(c)!==0);
ok(!G.canWork(anyW,0),'no more work-anywhere');{const sb={i:0,k:4,g:2,staff:[{c:9,g:2},{c:0,g:1}]};ok(near(G.ability(sb.staff[1],sb),1.5*1.15)&&near(G.ability(sb.staff[0],sb),2.2),'senior lifts junior');sb.staff[1].g=2;ok(near(G.ability(sb.staff[1],sb),2.2),'same grade: no senior bonus');sb.staff[0].c=10;sb.staff[1].g=0;ok(near(G.ability(sb.staff[1],sb),1.3),'senior strong +30%')}
B.staff=[{c:13,g:0}];ok(near(G.ability(B.staff[0],B),1.15),'one-well match');ok(!G.canWork(15+14,0),'one-well cannot work elsewhere');
B.staff=[{c:12,g:0},{c:0,g:0}];ok(near(G.ability(B.staff[0],B),1.3),'pal strong with mate');B.staff=[{c:12,g:0}];ok(near(G.ability(B.staff[0],B),1),'pal alone');
B.staff=[{c:6,g:0}];ok(near(G.bRev(B),1875000*1*1*1.2),'seller strong');B.staff=[{c:7,g:0},{c:8,g:0}];ok(near(G.bUp(B),312500*(1-.55)),'saver stack');
ok(near(G.salary({c:0,g:0}),350)&&near(G.salary({c:5,g:0}),500)&&near(G.salary({c:6,g:1}),2100),'salary tiers');
// building merge
S.bh={'2-0-0':2,'2-3-0':1};S.tray=[];G.tap('b','2-0-0');G.tap('b','2-0-0');G.tap('b','2-3-0');ok(G.can().mergeB,'mergeB ok');G.mergeB();ok(G.bldTotal()===1&&Object.keys(S.bh)[0].endsWith('-1'),'mergeB result');
S.bh={'2-1-1':3};for(let i=0;i<3;i++)G.tap('b','2-1-1');G.mergeB();ok(S.bh['2-1-2']===1,'identical keeps kind');S.bh={'1-0-0':1,'4-2-0':1,'7-3-0':1};S.tray=[];G.tap('b','1-0-0');G.tap('b','4-2-0');G.tap('b','7-3-0');ok(G.can().mergeB,'mixed industries can merge');G.mergeB();ok(G.bldTotal()===1&&Object.keys(S.bh)[0].endsWith('-1'),'mixed merge gives one grade up');S.bh={'1-0-0':2,'1-0-1':1};S.tray=[];G.tap('b','1-0-0');G.tap('b','1-0-0');G.tap('b','1-0-1');ok(!G.can().mergeB,'different grades cannot merge');S.bh={};S.tray=[];
// swap returns invalid staff
S.rs=[];S.slots[2].open=true;S.slots[2].b={i:2,k:0,g:1,staff:[{id:999,c:30,g:1}]};S.bh={'2-4-0':1};ok(G.dropSlot('b','2-4-0',2),'swap');
ok(S.slots[2].b.g===0&&S.slots[2].b.staff.length===0&&S.rs.length===1&&S.rs[0].id===999&&S.bh['2-0-1']===1,'swap returns staff');
S.sel=2;G.recall();ok(!S.slots[2].b&&S.bh['2-4-0']===1,'recall');
// discard
S.rs=[];S.tray=[];const d1=G.addRes(0,0),d2=G.addRes(1,1);const c1=S.cash;G.tap('r',d1.id);G.tap('r',d2.id);G.discard();ok(S.cash===c1-2000&&G.resTotal()===0,'discard fee');
const d3=G.addRes(3,2);const c2=S.cash;G.tap('r',d3.id);G.discardCard('r',d3.id);ok(S.cash===c2-4500&&S.tray.length===0&&S.rs.length===0,'discardCard');
// limit
S.rs=[];for(let i=0;i<30;i++)G.addRes(i,0);const n0=S.n;ok(G.draw()===false&&S.n===n0,'limit blocks');
// month
G.newGame();S=G.S;let reports=0;const bill=G.monthBill(),rev=G.dayRev();let c=S.cash;
for(let i=0;i<84;i++){S.rs=[];if(G.draw()===false){fails++;console.log('draw blocked',i)};if(S.report){reports++;S.report=null}}
ok(reports===4,'4 reports');ok(near(S.cash,c-84000+28*rev-bill),'month cash');
// win
S.slots.forEach((s,i)=>{s.open=true;s.b={i,k:2,g:1,staff:[]}});S.slots[0].b=null;S.bh={'0-2-1':1};ok(G.dropSlot('b','0-2-1',0)&&S.won&&G.goal()===10,'win');
// 본사
G.newGame();S=G.S;S.rs=[];S.cash=100000;ok(G.draw(3)===false&&S.rs.length===0,'pick needs hq');
G.upgradeHQ();ok(S.hq===0&&S.cash===100000,'hq needs money');S.cash=600000;G.upgradeHQ();ok(S.hq===1&&S.cash===100000,'hq 1');
const cp=S.cash;ok(G.draw(3)===true&&G.chApt(S.rs[0].c)===3&&S.cash===cp-5000,'pick draw costs 5000');
S.cash=3000;const n1=S.n;ok(G.draw(3)===false&&S.n===n1&&S.cash===3000,'pick needs cash');
S.hq=2;S.cash=1e6;S.rs=[];S.tray=[];const t3=[G.addRes(6,0),G.addRes(20,0),G.addRes(40,0)];t3.forEach(x=>G.tap('r',x.id));G.trainMerge(t3[0].id);
ok(S.rs.length===1&&S.rs[0].c===6&&S.rs[0].g===1&&S.cash===1e6-50000,'train keeps character');
S.hq=3;S.rs=[];S.tray=[];[0,1,2,3,4].map(j=>G.addRes(75+j,0)).forEach(x=>G.tap('r',x.id));const cb=S.cash;S.bh={};G.build(4);ok(S.bh['5-4-0']===1&&S.cash===cb-30000,'planned build');
S.bh={'5-0-0':2,'5-1-0':1};S.tray=[];G.tap('b','5-0-0');G.tap('b','5-0-0');G.tap('b','5-1-0');const cm=S.cash;G.mergeB(5);ok(Object.keys(S.bh).length===1&&Object.keys(S.bh)[0].startsWith('5-')&&Object.keys(S.bh)[0].endsWith('-1')&&S.cash===cm-200000,'planned merge keeps the chosen industry');
S.bh={'1-0-0':1,'2-1-0':1,'3-2-0':1};S.tray=[];['1-0-0','2-1-0','3-2-0'].forEach(k=>G.tap('b',k));G.mergeB(7);ok(Object.keys(S.bh).length===3,'an industry that is not on the tray cannot be chosen');G.mergeB(2);ok(Object.keys(S.bh).length===1&&/^2-\d-1$/.test(Object.keys(S.bh)[0]),'mixed industries: the chosen one comes out, kind is random');
S.bh={'4-2-0':3};S.tray=[];for(let x=0;x<3;x++)G.tap('b','4-2-0');G.mergeB(4);ok(S.bh['4-2-1']===1,'three identical buildings keep their kind even when planned');
S.hq=4;S.cash=1e8;const Bq={i:0,k:2,g:0,staff:[{c:0,g:0}]};const r0=G.bRev(Bq);G.upgradeSales();ok(S.sales===1&&S.cash===0&&near(G.bRev(Bq),r0*1.03),'sales +3%');
S.hq=5;ok(near(G.bRev(Bq),r0*1.03*1.1),'hq5 +10%');S.hq=6;ok(near(G.bRev(Bq),r0*1.03*1.3),'hq6 +30%');
// 건물이 찾는 인재
const cnt=[0,0,0,0,0];for(let i=0;i<10;i++){const s=new Set();for(let k=0;k<5;k++){s.add(G.wantOf(i,k));cnt[G.wantOf(i,k)]++}ok(s.size===5,'5 distinct wants in industry '+i)}ok(cnt.every(x=>x===10),'each trait wanted by 10 buildings');
const Bw={i:0,k:0,g:0,staff:[{c:5,g:0}]};ok(G.wantOf(0,0)===0&&near(G.ability(Bw.staff[0],Bw),1.3),'wanted seller +30%');ok(near(G.salaryAt(Bw.staff[0],Bw),250),'best fit pay half');Bw.k=1;ok(near(G.ability(Bw.staff[0],Bw),1)&&near(G.salaryAt(Bw.staff[0],Bw),500),'not wanted');Bw.i=G.chSub(5);Bw.k=[0,1,2,3,4].find(k=>G.wantOf(Bw.i,k)===0);ok(near(G.ability(Bw.staff[0],Bw),.7)&&near(G.salaryAt(Bw.staff[0],Bw),500),'sub aptitude: no best-fit bonus');
G.newGame();S=G.S;S.rs=[];S.bh={'3-1-1':1};S.slots.forEach(s=>{s.open=false;s.b=null});S.slots[3]={open:true,b:{i:3,k:0,g:2,staff:[{id:998,c:45,g:2},{id:999,c:46,g:2}]}};for(let z=0;z<30;z++)S.rs.push({id:2000+z,c:z,g:0});
G.placeB('3-1-1');ok(S.slots[3].b.g===1&&S.slots[3].b.staff.length===0&&S.rs.length===32&&S.bh['3-0-2']===1,'2-seat to 1-seat, too senior: both return, overflow allowed');ok(G.draw()===false&&S.rs.length===32,'draw blocked while over limit');
S.rs=[];S.bh={'3-1-1':1};S.slots[3].b={i:3,k:0,g:2,staff:[{id:998,c:45,g:1},{id:999,c:46,g:0}]};G.placeB('3-1-1');ok(S.slots[3].b.staff.length===1&&S.slots[3].b.staff[0].id===998&&S.rs.length===1&&S.rs[0].id===999,'2-seat to 1-seat: senior stays, other returns');
S.rs=[];S.bh={'3-1-2':1};S.slots[3].b={i:3,k:0,g:1,staff:[{id:998,c:45,g:1}]};G.placeB('3-1-2');ok(S.slots[3].b.staff.length===1&&S.rs.length===0,'upgrade keeps staff');
// ---- 시·군
G.newGame();S=G.S;ok(S.cities.length===1&&S.ci===0&&S.cities[0].slots===S.slots,'one city at start');
S.slots.forEach((s,i)=>{s.open=true;s.b={i,k:0,g:1,staff:[]}});S.opened=10;G.checkWin();ok(S.won&&S.cities.length===2&&S.cities[0].won,'goal unlocks next city');
const rA=G.dayRev();G.goCity(1);ok(S.ci===1&&S.opened===0&&!S.won&&S.slots.every(s=>!s.open)&&G.goal()===0,'new city is empty');ok(G.slotCost()===0,'first slot free');
S.sel=2;const cA=S.cash;G.openSlot();ok(S.opened===1&&S.cash===cA&&G.slotCost()===10000,'second slot 5000x2');S.sel=3;G.openSlot();ok(S.cash===cA-10000&&G.slotCost()===10000,'third slot 5000x2');
S.bh={'2-0-0':1};G.placeB('2-0-0');S.rs=[{id:7001,c:30,g:0}];G.assignTo(7001,2);ok(G.dayRev()>rA||rA===0,'revenue counts all cities');ok(near(G.dayRev(),rA+3000*0.6*(1+G.CITY_REV*G.wonN())),'second city adds its revenue');
G.goCity(0);ok(S.ci===0&&S.won&&S.opened===10&&G.goal()===10,'back to first city intact');G.goCity(1);ok(S.slots[2].b&&S.slots[2].b.staff.length===1&&S.opened===2,'second city kept');
{const j=JSON.parse(JSON.stringify((G.syncCity(),S)));G.S=j;S=G.S;G.initCities();ok(S.slots===S.cities[1].slots&&S.opened===2&&S.cities.length===2,'reload relinks city')}
{G.newGame();S=G.S;delete S.cities;delete S.ci;G.initCities();ok(S.cities.length===1&&S.ci===0&&S.cities[0].slots===S.slots,'old save gets one city')}
// ---- 부 적성도 건물 재료
{G.newGame();S=G.S;const A=3,subs=[...Array(150).keys()].filter(c=>G.chApt(c)!==A&&G.chSub(c)===A).slice(0,2);ok(subs.length===2,'found sub-fit residents');
S.rs=[45,46,47].map((c,z)=>({id:8000+z,c,g:0})).concat(subs.map((c,z)=>({id:8100+z,c,g:0})));S.tray=[];S.bh={};S.rs.forEach(x=>G.tap('r',x.id));
const o=G.can();ok(o.build&&o.inds[0]===A,'main+sub residents can build');G.build();ok(Object.keys(S.bh).length===1&&Object.keys(S.bh)[0].startsWith(A+'-')&&S.rs.length===0,'built in that industry');
const B2=(A+5)%10,odd=[...Array(150).keys()].find(c=>!G.canWork(c,A));S.rs=[45,46,47,48].map((c,z)=>({id:8200+z,c,g:0})).concat([{id:8300,c:odd,g:0}]);S.tray=[];S.rs.forEach(x=>G.tap('r',x.id));ok(!G.can().build,'one misfit blocks build');}
// ---- 랜드마크
{G.newGame();S=G.S;S.slots.forEach((s,i)=>{s.open=true;s.b={i,k:2,g:4,staff:[{id:9000+i,c:i*15,g:4}]}});S.opened=10;const r=G.dayRev();ok(G.legends()===10&&!G.buildLM(),'landmark needs money');S.cash=2e10;ok(G.buildLM()&&S.cities[0].lm&&S.cash===1e10,'landmark built for 10 billion');ok(near(G.dayRev(),r*1.5),'landmark +50% city revenue');ok(!G.buildLM(),'only once');
S.slots[0].b.g=3;S.cities[0].lm=false;S.cash=2e10;ok(!G.buildLM(),'needs all legendary');}
// ---- 직원 교체와 미리 보기
{G.newGame();S=G.S;S.slots.forEach(s=>{s.open=false;s.b=null});S.slots[0]={open:true,b:{i:0,k:0,g:1,staff:[{id:1,c:0,g:0}]}};S.sel=0;S.rs=[{id:2,c:1,g:1},{id:3,c:150-1,g:0},{id:4,c:2,g:2}];const b=S.slots[0].b;
const d=G.previewStaff(b,S.rs[0],0);ok(near(d[0],15000*0.6*(1.5-1))&&near(d[1],0)&&near(d[2],1500*0.7-500*0.7)&&b.staff[0].id===1,'preview swap deltas, no change made');
ok(G.swapIn(2,0)&&b.staff[0].id===2&&S.rs.some(x=>x.id===1)&&S.rs.length===3,'swap in');ok(!G.swapIn(3,0),'cannot swap in a misfit');ok(!G.swapIn(4,0),'cannot swap in too senior');}
// ---- 옵션 카드
{G.newGame();S=G.S;ok(G.OPTN.length===10&&G.OPTN.every(r=>r.length===5&&r.every(c=>c.length===3))&&new Set(G.OPTN.flat(2)).size===150,'150 option names');
const cnt=[0,0,0,0,0,0];G.OPTE.forEach(r=>r.forEach(c=>{ok(c[0]===0,'first is sales');c.forEach(e=>cnt[e]++)}));ok(cnt[0]===50&&cnt.slice(1).every(n=>n===20),'effect counts 50/20x5');
S.slots.forEach(s=>{s.open=false;s.b=null});S.rs=[];S.bh={};S.oh={};
S.slots[0]={open:true,b:{i:0,k:1,g:1,staff:[{id:1,c:0,g:0}],opts:[]}};S.sel=0;const b=S.slots[0].b,r0=G.bRev(b),u0=G.bUp(b);
S.oh[G.okey(0,1,0,0)]=1;ok(G.equip(G.okey(0,1,0,0),0)&&b.opts.length===1&&G.optTotal()===0,'equip');ok(near(G.bRev(b),r0*1.10),'own sales card x2 fit: +10%');
S.oh[G.okey(0,0,0,0)]=1;ok(!G.equip(G.okey(0,0,0,0),0)&&G.optTotal()===1,'slot full on 고급 (1 slot)');
ok(G.unequip(0)&&b.opts.length===0&&S.oh[G.okey(0,1,0,0)]===1,'unequip');G.equip(G.okey(0,0,0,0),0);ok(near(G.bRev(b),r0*1.075),'same industry x1.5: +7.5%');G.unequip(0);
S.oh={};S.oh[G.okey(0,0,0,2)]=1;ok(!G.equip(G.okey(0,0,0,2),0)&&G.optTotal()===1&&b.opts.length===0,'an option above the building grade cannot be equipped');
b.g=3;b.opts=[{i:0,k:0,j:0,g:4},{i:5,k:0,j:0,g:1},{i:0,k:0,j:0,g:1}];S.oh={};ok(G.dropBadOpts()===2&&b.opts.length===1&&b.opts[0].i===0&&S.oh[G.okey(0,0,0,4)]===1&&S.oh[G.okey(5,0,0,1)]===1,'old saves: options of another industry or above the grade go back to the hand');b.opts=[];b.g=1;
S.oh={};S.oh[G.okey(5,0,0,1)]=1;ok(!G.equip(G.okey(5,0,0,1),0)&&b.opts.length===0&&S.oh[G.okey(5,0,0,1)]===1,'an option of another industry cannot be equipped');S.oh={};
const sv=G.okey(0,0,1,1);ok(G.OPTE[0][0][1]===1,'분식집 2nd is 절약');S.oh[sv]=1;G.equip(sv,0);ok(near(G.bUp(b),u0*(1-.10*1.5)),'saving card cuts upkeep');G.unequip(0);S.oh={};
// 합치기
const kk=G.okey(0,1,0,0);S.oh[kk]=3;S.tray=[];G.tap('o',kk);G.tap('o',kk);G.tap('o',kk);ok(G.can().mergeO,'3 identical options can merge');G.mergeO();ok(S.oh[G.okey(0,1,0,1)]===1&&G.optTotal()===1,'option merged up');
S.oh={};S.oh[kk]=2;S.oh[G.okey(0,1,1,0)]=1;S.tray=[];G.tap('o',kk);G.tap('o',kk);G.tap('o',G.okey(0,1,1,0));ok(G.can().mergeO&&G.can().oKind==='bld','same-grade options of one building can merge');G.mergeO();{const ks=Object.keys(S.oh).filter(k=>S.oh[k]>0);ok(ks.length===1&&ks[0].startsWith('0-1-')&&ks[0].endsWith('-1'),'result stays in that building, one grade up')}
S.oh={};S.oh[kk]=1;S.oh[G.okey(0,3,1,0)]=1;S.oh[G.okey(0,4,2,0)]=1;S.tray=[];Object.keys(S.oh).forEach(k=>G.tap('o',k));ok(G.can().oKind==='ind','same industry is recognised');G.mergeO();ok(Object.keys(S.oh).filter(k=>S.oh[k]>0)[0].startsWith('0-'),'result stays in that industry');
S.oh={};S.oh[kk]=1;S.oh[G.okey(5,3,1,0)]=1;S.oh[G.okey(8,4,2,0)]=1;S.tray=[];Object.keys(S.oh).forEach(k=>G.tap('o',k));ok(G.can().mergeO&&G.can().oKind==='mix','mixed options can merge');G.mergeO();ok(G.optTotal()===1&&Object.keys(S.oh).filter(k=>S.oh[k]>0)[0].endsWith('-1'),'mixed merge gives one card a grade up');
S.oh={};S.oh[kk]=2;S.oh[G.okey(0,1,0,1)]=1;S.tray=[];G.tap('o',kk);G.tap('o',kk);G.tap('o',G.okey(0,1,0,1));ok(!G.can().mergeO,'different grades cannot merge');S.tray=[];S.oh={};
// 같은 건물 3장 합치면 덤
S.bh={'2-1-0':3};S.tray=[];for(let z=0;z<3;z++)G.tap('b','2-1-0');G.mergeB();ok(S.bh['2-1-1']===1&&G.optTotal()===0,'identical merge keeps the kind but gives no option');S.oh={};S.bh={};
// 생산
{const R=Math.random,cash=S.cash;b.g=0;ok(G.optChance()===0,'no option draws before a building with an option slot is placed');
b.g=1;ok(near(G.optChance(),.10),'a placed 고급 building turns on the 10% option draw');
Math.random=()=>.05;const n0=S.n,r0=S.rs.length;S.report=null;ok(G.draw()&&G.optTotal()===1&&S.rs.length===r0&&S.n===n0+1,'an option draw gives an option instead of a resident and still counts as a draw');
ok(Object.keys(S.oh)[0].startsWith('0-1-')&&Object.keys(S.oh)[0].endsWith('-0')&&S.tab==='o','the option belongs to a placed building and is 일반 grade');
Math.random=()=>.5;S.report=null;const r1=S.rs.length;G.draw();ok(S.rs.length===r1+1&&G.optTotal()===1,'the other 90% of draws give a resident');
S.oh={'9-9-9-9':30};Math.random=()=>.05;S.report=null;const r2=S.rs.length;G.draw();ok(G.optTotal()===30&&S.rs.length===r2+1,'with 30 options stored a draw gives a resident');
S.oh={};b.g=4;b.opts=[0,1,2].map(j=>({i:b.i,k:b.k,j,g:4})).filter(o=>G.OPTE[o.i][o.k][o.j]===4);ok(b.opts.length?G.optChance()>.10&&G.optChance()<=.20:true,'the option-rate effect raises the chance, capped at 20%');b.opts=[];b.g=2;
Math.random=R;S.report=null;S.oh={};S.cash=cash}
// 세트
b.g=4;b.opts=[{i:0,k:1,j:0,g:1},{i:0,k:1,j:1,g:0},{i:0,k:1,j:2,g:2}];ok(near(G.setBonus(b),.10),'set bonus by lowest grade');b.opts.pop();ok(G.setBonus(b)===0,'partial set gives nothing');
// 건물을 회수하면 옵션도 돌아옴
b.opts=[{i:0,k:1,j:0,g:0}];S.sel=0;G.recall();ok(S.oh[G.okey(0,1,0,0)]===1,'recall returns options');}
// 옵션 바꿔 꽂기와 비교
{G.newGame(0);const S=G.S,i=S.slots.findIndex(s=>s.b),b=S.slots[i].b;b.g=2;b.opts=[{i:b.i,k:b.k,j:0,g:0}];const k1=G.okey(b.i,b.k,0,2),k9=G.okey(b.i,b.k,0,4);S.oh={[k1]:1,[k9]:1};
const r=G.bRev(b),p=G.previewOpt(b,{i:b.i,k:b.k,j:0,g:2},0);ok(b.opts[0].g===0&&near(G.bRev(b),r),'previewing an option swap changes nothing');
ok(!G.swapO(k9,i,0)&&b.opts[0].g===0,'swap refuses an option above the building grade');
{const kx=G.okey((b.i+1)%10,0,0,0);S.oh[kx]=1;ok(!G.swapO(kx,i,0)&&S.oh[kx]===1,'swap refuses an option of another industry');delete S.oh[kx]}
ok(G.swapO(k1,i,0)&&b.opts.length===1&&b.opts[0].g===2&&S.oh[G.okey(b.i,b.k,0,0)]===1&&!S.oh[k1],'swap puts the new option in and returns the old one');ok(near(G.bRev(b)-r,p[0]),'the preview equals the real change')}
// 옵션 도감과 공개 연출
{G.newGame(0);const S=G.S;const sb=S.slots.find(s=>s.b).b;sb.g=2;S.fx=[];const k=G.drawOpt(),p=k.split('-');ok(S.dexO[p[0]+'-'+p[1]+'-'+p[2]]===0,'drawn option is recorded in the dex');ok(S.fx.some(f=>f.t==='card'&&f.k==='o'&&f.key===k),'drawn option is revealed');
S.oh={[k]:3};S.tray=[];for(let z=0;z<3;z++)G.tap('o',k,z);S.fx=[];G.mergeO();ok(S.dexO[p[0]+'-'+p[1]+'-'+p[2]]===1,'merged option raises the dex grade');ok(S.fx.some(f=>f.t==='card'&&f.k==='o'&&f.big),'merged option is revealed')}
ok(G.josa('떡볶이이(가) 나왔고 설렁탕을(를) 꽂았습니다')==='떡볶이가 나왔고 설렁탕을 꽂았습니다','particles follow the final consonant');
// 세금
{G.newGame(0);const S=G.S;S.yr={rev:5000000,bill:1000000};ok(G.taxDue()===400000,'tax is 10% of revenue minus bills');S.yr={rev:100,bill:900};ok(G.taxDue()===0,'no tax in a losing year');
S.yr={rev:5000000,bill:1000000};S.n=G.YEAR-1;S.cash=10000000;S.rs=[];const before=S.cash;G.draw();const r=S.report;ok(r&&r.yearEnd&&r.tax>0&&r.tax===Math.floor(r.earned*G.TAX)&&S.taxPaid===r.tax+r.ptax,'year end charges the tax and reports it');ok(S.yr.rev===0&&S.yr.bill===0,'the yearly tally resets');ok(S.cash<before-r.tax+1,'cash went down by the tax')}
ok(G.josa('옥탑 사무실(으)로, 소형 사옥(으)로, 그룹 타워(으)로')==='옥탑 사무실로, 소형 사옥으로, 그룹 타워로','(으)로 follows the final consonant');
// 재산세
{G.newGame(0);const S=G.S;const sb=S.slots.find(s=>s.b).b;sb.g=3;ok(G.propTax(0)===G.PTAX[3]&&G.propTaxAll()===G.PTAX[3],'property tax follows building grade');
S.yr={rev:0,bill:0};S.n=G.YEAR-1;S.cash=1e9;S.rs=[];G.draw();ok(S.report.ptax===G.PTAX[3],'year end charges property tax');
S.cities[0].lm=true;ok(G.propTax(0)===0&&G.propTaxAll()===0,'a city with its landmark is exempt')}
// 합치기 비용
{G.newGame(0);const S=G.S;S.rs=[{id:901,c:0,g:0},{id:902,c:1,g:0},{id:903,c:2,g:0}];S.tray=[];[901,902,903].forEach(i=>G.tap('r',i));S.cash=5000;
ok(G.can().mfee===G.MFEE_R[1],'merge fee follows the result grade');G.mergeRes();ok(S.cash===4000&&S.rs.length===1&&S.rs[0].g===1&&S.week.mfee===1000,'resident merge charges the fee');
S.rs=[{id:911,c:0,g:1},{id:912,c:1,g:1},{id:913,c:2,g:1}];S.tray=[];[911,912,913].forEach(i=>G.tap('r',i));S.cash=4999;G.mergeRes();ok(S.rs.length===3&&S.cash===4999,'no merge without enough money');
S.bh={'2-1-0':3};S.tray=[];for(let z=0;z<3;z++)G.tap('b','2-1-0');S.cash=5000;G.mergeB();ok(S.cash===0&&S.bh['2-1-1']===1,'building merge charges the fee');
const kk=G.okey(0,1,0,0);S.oh={[kk]:3};S.tray=[];for(let z=0;z<3;z++)G.tap('o',kk,z);S.cash=999;G.mergeO();ok(S.oh[kk]===3,'option merge needs the fee');S.cash=1000;G.mergeO();ok(S.cash===0&&S.oh[G.okey(0,1,0,1)]===1,'option merge charges the fee')}
// 같은 직급 5명으로 짓기: 건물 등급은 재료 직급을 따름
{G.newGame(0);const S=G.S;const mk=(g,mix)=>{S.rs=[0,1,2,3,4].map(j=>({id:950+j,c:j,g:mix&&j===4?g-1:g}));S.tray=[];S.rs.forEach(x=>G.tap('r',x.id));S.bh={}};
mk(1);ok(G.can().build&&G.can().bg===1,'five of one rank can build');G.build(undefined,0);ok(Object.keys(S.bh).length===1&&Object.keys(S.bh)[0].endsWith('-1')&&Object.keys(S.bh)[0].startsWith('0-')&&S.rs.length===0,'five 사원 make a 고급 building');
mk(4);G.build(undefined,0);ok(Object.keys(S.bh)[0].endsWith('-4'),'five 사장 make a 전설 building');
mk(0);G.build(undefined,0);ok(Object.keys(S.bh)[0].endsWith('-0'),'five 인턴 make a 일반 building');
mk(1,true);ok(!G.can().build&&!G.can().sameG,'mixed ranks cannot build');G.build(undefined,0);ok(Object.keys(S.bh).length===0&&S.rs.length===5,'nothing happens with mixed ranks')}
// 시·군을 넓히는 보상
{G.newGame(0);const S=G.S;const sb=S.slots.find(s=>s.b).b;ok(G.rmax()===30&&G.bmax()===20&&G.wonN()===0,'limits start at 30 and 20');const r0=G.bRev(sb);
S.slots.forEach((s,i)=>{s.open=true;s.b=s.b||{i,k:0,g:1,staff:[],opts:[]};s.b.g=Math.max(1,s.b.g)});S.opened=10;const r1=G.bRev(sb);G.checkWin();
ok(S.won&&S.cities.length===2&&G.wonN()===1,'reaching the goal opens the next city');ok(G.rmax()===33&&G.bmax()===22,'each opened city adds 3 hand and 2 building slots');
ok(Math.abs(G.bRev(sb)/r1-1.1)<1e-9,'each achieved city adds 10% revenue everywhere');G.goCity(1);ok(G.wonN()===1&&G.rmax()===33,'bonus holds while in another city')}
ok(G.josa('민박집(숙박업 인턴)이(가) 나왔고 공부해(교육 인턴)을(를) 배치')==='민박집(숙박업 인턴)이 나왔고 공부해(교육 인턴)를 배치','particles look past a bracket');
// 카드 잠금
{G.newGame(0);const S=G.S;S.rs=[0,1,2,3].map(j=>({id:800+j,c:j,g:0}));S.tray=[];S.cash=1e6;
ok(G.toggleLock('r',800)===true&&G.isLocked('r',800),'a resident can be locked');G.tap('r',800);ok(S.tray.length===0,'a locked resident does not go on the tray');
[801,802,803].forEach(id=>G.tap('r',id));ok(G.can().merge,'three unlocked residents can merge');G.toggleLock('r',801);ok(S.tray.length===2,'locking takes the card off the tray');
G.discardCard('r',800);ok(S.rs.some(x=>x.id===800),'a locked resident cannot be discarded');G.toggleLock('r',800);ok(!G.isLocked('r',800),'unlock works');
S.tray=[];S.bh={'0-1-0':4};ok(G.toggleLock('b','0-1-0',2)===true&&G.lockN('b','0-1-0')===1&&G.isLocked('b','0-1-0',0)&&!G.isLocked('b','0-1-0',1),'one of four buildings is locked');
G.tap('b','0-1-0',0);ok(S.tray.length===0,'the locked copy does not go on the tray');for(let x=0;x<4;x++)G.tap('b','0-1-0');ok(S.tray.length===3&&S.tray.every(x=>x.n>=1),'only the unlocked three go on the tray');
G.mergeB();ok(S.bh['0-1-0']===1&&G.lockN('b','0-1-0')===1,'the locked copy survives the merge');G.discardCard('b','0-1-0',0);ok(S.bh['0-1-0']===1,'a locked building cannot be discarded');
S.tray=[];S.slots[0]={open:true,b:null};G.placeB('0-1-0');ok(!S.bh['0-1-0']&&G.lockN('b','0-1-0')===0&&!(S.lk.b['0-1-0']),'placing a locked building is allowed and clears its lock');
S.oh={'0-0-0-1':3};G.toggleLock('o','0-0-0-1',0);S.tray=[];for(let x=0;x<3;x++)G.tap('o','0-0-0-1');ok(S.tray.length===2&&!G.can().mergeO,'a locked option is kept out of a merge')}
// 달성 기록
{G.newGame(0);const S=G.S;ok(G.checkAch()===0&&S.achQ.length===0,'a new game has nothing to celebrate');
const before=S.rs.length+Object.values(S.bh).reduce((x,y)=>x+y,0);S.cash=1.5e9;ok(G.checkAch()===2&&S.ach.cash0!=null&&S.ach.cash1!=null&&S.ach.cash2==null,'passing two asset steps at once records both');
ok(S.rs.length+Object.values(S.bh).reduce((x,y)=>x+y,0)===before+2,'each step gives one reward card');ok(S.achQ[0].title==='자산 1억 원 달성'&&S.achQ[1].title==='자산 10억 원 달성','titles read naturally');
ok(S.achQ.every(q=>(q.r.t==='r'?q.r.g:+q.r.key.split('-').pop())===0),'the first two steps give common cards');S.cash=0;ok(G.checkAch()===0&&S.ach.cash0!=null,'a step stays achieved after the value drops');
S.slots.forEach((s,i)=>{s.open=true;s.b=s.b||{i,k:0,g:0,staff:[],opts:[]}});const n=G.checkAch();ok(S.ach.biz0!=null&&S.ach.biz1!=null&&S.ach.biz2!=null&&S.ach.biz3==null&&n>=3,'ten buildings pass three business steps');
S.slots[0].b.g=4;G.checkAch();const q=S.achQ.find(x=>x.key==='b4');ok(S.ach.b2!=null&&S.ach.b3!=null&&q&&(q.r.t==='r'?q.r.g:+q.r.key.split('-').pop())===3,'the first legendary building gives a heroic card');
ok(G.achG(0)===0&&G.achG(3)===1&&G.achG(4)===2&&G.achG(6)===3&&G.bigN(1e12)==='1조'&&G.bigN(1e9)==='10억'&&G.bigN(1e6)==='100만','reward grades and number labels')}
console.log(fails?fails+' FAILED':'ALL PASS');
