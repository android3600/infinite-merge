// ===== 대전 모드 규칙 (화면 코드 없음. game.js 의 주민·건물 데이터를 그대로 씁니다) =====
// 한 도시 10칸을 컴퓨터 경쟁사와 나눠 갖고, 정해진 날까지 더 많이 번 쪽이 이깁니다.
// 숫자는 BT.C 한곳에 모여 있습니다. 무한 모드의 수치(game.js)는 건드리지 않습니다.
const BT=(()=>{
const C={
  perDay:3,     // 하루 = 시장 3번
  cap:12,       // 주민 보관 한도
  maxSlots:5,   // 한 회사가 차지할 수 있는 칸
  start:5,      // 시작할 때 받는 인턴
  base:1000,    // 일반 건물 · 표준형 · 주 적성 인턴 한 명의 하루 매출
  GM:[1,1.5,2.25,3.375,5.0625],   // 건물 등급 한 단계 1.5배
  RK:[1,1.2,1.44,1.728,2.0736],   // 직급 한 단계 1.2배
  // 건물 유형: 알뜰형은 누가 일해도 무난하고, 대박형은 좋은 직원이 있어야 이득입니다.
  // 한 단계마다 매출 +0.1배(직원 능력 1 기준 +100원)에 유지비 +105원이라, 직원 능력이 1.05를 넘어야 윗단계가 남습니다.
  // (자동 대전에서 '늘 낮은 유형' 대 '늘 높은 유형'의 승률이 반반이 되는 값으로 맞춤)
  TR:[.8,.9,1,1.1,1.2],           // 건물 유형 매출 (알뜰형~대박형)
  UP:[0,105,210,315,420],         // 건물 유형 하루 유지비
  SUB:.9,       // 부 적성
  STAR:.1,      // 잘 맞는 주민(★) 능력 +10%
  STARPAY:.5,   // ★ 급여 절반
  HOT:.1,       // 잘되는 칸 매출 +10%, 안되는 칸 −10% (판마다 한 칸씩)
  SALB:100,     // 인턴 하루 급여 (특기에 따라 0.7 / 1 / 1.4배)
  SALR:1.3,     // 직급 한 단계마다 급여 1.3배
  PSTAR:.05,    // 품질형 사장님 특기: ★ 직원 매출 보너스에 더하는 값
  SOLO:.05      // 한 우물(부 적성 없음)은 주 적성 건물에서 능력 +5%
};
// 충남 15개 시·군의 경쟁사 사장님. tier 0 초반 · 1 중반 · 2 후반(서산에서 먼 정도. 지금은 쓰지 않음), style 은 성격(안): rush 속공형 · craft 품질형 · block 견제형
// hot·cold = 그 도시에서 잘되는 칸·안되는 칸(업종 번호), next = 이웃 도시(이기면 열림). 지도상 이웃은 대략 맞춘 것입니다
// 자유 대전은 BOSSES[0](서산시)과 겨루고, 정복전은 도시마다 이 표를 씁니다
const BOSSES=[
  {city:'서산시',hot:3,cold:8,next:[1,2,3,4],tag:'알싸한',name:'마육쪽',tier:0,style:'rush',line:'우리 마늘은 여섯 쪽, 내 가게는 다섯 칸!'},
  {city:'태안군',hot:4,cold:5,next:[0],tag:'옆걸음',name:'게장수',tier:0,style:'block',line:'나는 옆으로 가도 매출은 위로 갑니다.'},
  {city:'당진시',hot:5,cold:9,next:[0,4,5],tag:'무쇠팔',name:'철강한',tier:0,style:'craft',line:'두드릴수록 단단해지는 게 쇠랑 내 장사요.'},
  {city:'홍성군',hot:1,cold:6,next:[0,4,8,9],tag:'광천',name:'김바삭',tier:0,style:'rush',line:'눅눅한 장사는 안 합니다.'},
  {city:'예산군',hot:0,cold:4,next:[0,2,3,5,7,8],tag:'새콤달콤',name:'사과연',tier:0,style:'block',line:'먼저 사과드립니다. 그 칸은 제 겁니다.'},
  {city:'아산시',hot:6,cold:3,next:[2,4,6,7],tag:'뜨끈뜨끈',name:'온천수',tier:1,style:'craft',line:'장사는 뜨끈할 때 해야지요.'},
  {city:'천안시',hot:0,cold:4,next:[5,7],tag:'삼거리',name:'호두알',tier:1,style:'rush',line:'단단한 건 껍데기만이 아닙니다.'},
  {city:'공주시',hot:7,cold:4,next:[4,5,6,8,10,12,13],tag:'토실토실',name:'방알밤',tier:1,style:'craft',line:'가시는 밖에, 실속은 안에.'},
  {city:'청양군',hot:3,cold:8,next:[3,4,7,9,10],tag:'눈물 쏙',name:'고매운',tier:1,style:'block',line:'울어도 소용없습니다.'},
  {city:'보령시',hot:8,cold:7,next:[3,8,10,11],tag:'미끌미끌',name:'진흙탕',tier:1,style:'block',line:'진흙탕 싸움이라면 자신 있습니다.'},
  {city:'부여군',hot:9,cold:5,next:[7,8,9,11,12],tag:'왕년의',name:'백제왕',tier:2,style:'craft',line:'칠백 년 장사한 집안입니다.'},
  {city:'서천군',hot:4,cold:7,next:[9,10],tag:'한 잔만',name:'소곡주',tier:2,style:'rush',line:'딱 한 잔만 하고 가게 하나 더 엽시다.'},
  {city:'논산시',hot:2,cold:9,next:[7,10,13,14],tag:'각 잡힌',name:'조교관',tier:2,style:'rush',line:'매출, 앞으로 가!'},
  {city:'계룡시',hot:2,cold:4,next:[7,12],tag:'별 셋',name:'장군감',tier:2,style:'block',line:'작전은 이미 끝났습니다.'},
  {city:'금산군',hot:1,cold:4,next:[12],tag:'6년근',name:'인삼근',tier:2,style:'craft',line:'장사는 6년은 묵어야 맛이 납니다.'}
];
const REHIRE=[2,1,0,0]; // 재고용(시장의 주민을 새로 뽑기) 횟수: 쉬움 2번, 보통 1번, 어려움·매우 어려움 없음
// 난이도 3(매우 어려움)은 어려움과 같은 실력에 사장님 특기가 붙습니다
const PERK={rush:'주민 1명을 더 데리고 시작합니다',craft:'잘 맞는 직원(★)의 매출이 5%p 더 붙습니다',block:'사흘 중 이틀은 하루의 첫 시장을 먼저 고릅니다'};
const bossOf=i=>BOSSES[i]||BOSSES[0],boss=()=>bossOf(B&&B.opt.city!=null?B.opt.city:0);
const nameOf2=b=>b.name+' 사장',fullOf=b=>`'${b.tag}' ${b.name} 사장`;
let B=null;
const other=w=>w==='me'?'ai':'me';
const P=w=>B.P[w];
const mine=w=>B.slots.filter(s=>s&&s.o===w);
const fail=t=>{B.msg=josa(t);return false};
// 상대가 한 일을 차례대로 남깁니다. s = 보여 줄 글, t = 종류(pick·build·staff·merge·out), 그 밖에 화면 연출에 쓸 값
const say=(w,t,ev)=>{if(w==='ai')B.news.push(Object.assign({s:josa(t)},ev))};
const nameOf=c=>`${chName(c)}(${IND[chApt(c)]})`;
// ----- 돈 계산 -----
const abil=(x,b)=>{let v=chApt(x.c)===b.i?C.RK[x.g]*(chSub(x.c)==null?1+C.SOLO:1):chSub(x.c)===b.i?C.RK[x.g]*C.SUB:0;if(v&&wanted(x.c,b))v*=1+C.STAR+(b.o==='ai'&&perk('craft')?C.PSTAR:0);return v};
const pay=(x,b)=>C.SALB*Math.pow(C.SALR,x.g)*SM[chTier(x.c)]*(b&&wanted(x.c,b)?C.STARPAY:1);
// 칸 효과: 잘되는 칸 +10%, 안되는 칸 −10% (칸의 위치는 뜻이 없습니다. 화면은 내 건물·빈 칸·상대 건물 세 줄로 보여 줍니다)
const slotMul=b=>1+(b.i===B.hot?C.HOT:0)-(b.i===B.cold?C.HOT:0);
const bRev=b=>C.base*C.GM[b.g]*C.TR[b.k]*slotMul(b)*b.staff.reduce((s,x)=>s+abil(x,b),0);
const bCost=b=>C.UP[b.k]*C.GM[b.g]+b.staff.reduce((s,x)=>s+pay(x,b),0);
const dayOf=w=>{const m=mine(w);return{rev:m.reduce((s,b)=>s+bRev(b),0),cost:m.reduce((s,b)=>s+bCost(b),0)}};
// 점수: 'profit' = 매출 − 급여·유지비, 'rev' = 매출만
const score=(w,mode)=>{const p=P(w);return (mode||B.opt.score)==='rev'?p.rev:p.rev-p.cost};
const dayScore=w=>{const d=dayOf(w);return B.opt.score==='rev'?d.rev:d.rev-d.cost};
// 그 업종 건물을 지을 수 있는 같은 직급 주민이 가장 많은 묶음의 인원수 (상대에게 숫자만 공개)
const cnt=(w,i)=>Math.max(0,...[0,1,2,3,4].map(g=>P(w).rs.filter(x=>x.g===g&&canWork(x.c,i)).length));
// ----- 판 -----
// 대전에서는 같은 주민이 두 번 나오지 않습니다: 두 회사의 대기실과 건물에 있는 주민은 시장과 합치기 결과에서 빠집니다
const ALL=[...Array(150).keys()];
const inPlay=()=>{const u=new Set();for(const w of['me','ai'])for(const x of P(w).rs)u.add(x.c);for(const b of B.slots)if(b)for(const x of b.staff)u.add(x.c);
  if(B.market)for(const c of B.market.cards)if(!c.by)u.add(c.c); // 시장에 깔려 있는 주민도 합치기 결과로 나오지 않게
  return u};
const freshOf=(pool,skip)=>{const u=inPlay(),c=pool.filter(v=>!u.has(v)&&!(skip&&skip.includes(v)));return c.length?c[rnd(c.length)]:pool[rnd(pool.length)]};
const give=(w,c,g)=>{const x={id:B.nid++,c,g};P(w).rs.push(x);return x};
const take=(w,id)=>{const r=P(w).rs,i=r.findIndex(x=>x.id===id);return i<0?null:r.splice(i,1)[0]};
function newBattle(opt){
  opt=Object.assign({days:20,score:'profit',level:1,first:'me'},opt||{});
  // 정복전: 도시가 정해지면 잘되는 칸·안되는 칸이 그 도시 것으로 고정됩니다. 난이도(쉬움·보통·어려움)는 도전할 때 고릅니다
  if(opt.city!=null){const c=bossOf(opt.city);opt.hot=c.hot;opt.cold=c.cold}
  if(opt.level>=3&&opt.perk==null)opt.perk=true;
  B={v:1,opt,n:0,nid:1,first:opt.first,slots:IND.map(()=>null),P:{me:{rs:[],rev:0,cost:0},ai:{rs:[],rev:0,cost:0}},market:null,picked:false,offers:{},news:[],hist:[],over:false,last:null,msg:''};
  // 잘되는 칸과 안되는 칸을 한 칸씩 정합니다 (정복전에서는 도시마다 고정해 넘겨줄 수 있음)
  B.hot=opt.hot!=null?opt.hot:rnd(10);B.cold=opt.cold!=null?opt.cold:(B.hot+1+rnd(9))%10;B.rr=REHIRE[opt.level]||0;
  for(const w of['me','ai'])for(let j=0;j<C.start+(w==='ai'&&perk('rush')?1:0);j++)give(w,freshOf(ALL),0);
  openMarket();return B}
function openMarket(){
  const cs=[];while(cs.length<3)cs.push(freshOf(ALL,cs));
  B.market={first:B.first,cards:cs.map(c=>({c,by:null}))};B.picked=false;B.offers={};
  B.news.push({t:'market',first:B.first});
  if(B.first==='ai')aiTurn('ai')}
// 시장에서 한 명 데려오기 (플레이어)
// 재고용: 아직 아무도 데려가지 않은 시장의 주민을 모두 새로 뽑습니다 (내가 고르기 전에만, 남은 횟수 안에서)
function rehire(){
  if(B.over||!B.market)return false;if(B.picked)return fail('이미 한 명을 데려왔습니다.');if(!(B.rr>0))return fail('재고용을 모두 썼습니다.');
  const old=B.market.cards.filter(c=>!c.by).map(c=>c.c),got=[];
  for(const c of B.market.cards)if(!c.by){c.c=freshOf(ALL,old.concat(got));got.push(c.c)}
  B.rr--;return true}
function pick(j){
  const cd=B.market&&B.market.cards[j];if(B.over||!cd)return false;
  if(B.picked)return fail('이번 시장에서는 이미 한 명을 데려왔습니다.');
  if(cd.by)return fail('이미 데려간 주민입니다.');
  if(P('me').rs.length>=C.cap)return fail(`주민이 ${C.cap}명입니다. 합치거나, 건물을 짓거나, 내보낸 뒤에 데려올 수 있습니다.`);
  cd.by='me';B.last=give('me',cd.c,0).id;B.picked=true;return true}
// 차례 넘기기: 내가 먼저였으면 상대가 고르고 행동한 뒤 시장이 닫힙니다
function endTurn(){
  if(B.over)return false;
  if(!B.picked&&P('me').rs.length<C.cap&&B.market.cards.some(c=>!c.by))return fail('시장에서 한 명을 먼저 데려오세요.');
  B.news=[];
  if(B.market.first==='me')aiTurn('ai');
  closeMarket();return true}
function closeMarket(){
  B.n++;B.dayNote=null;
  if(B.n%C.perDay===0){const d={day:B.n/C.perDay};for(const w of['me','ai']){const r=dayOf(w);P(w).rev+=r.rev;P(w).cost+=r.cost;d[w]=r}B.dayNote=d;B.news.push({t:'day',day:d.day,me:d.me,ai:d.ai});B.hist.push([score('me'),score('ai')])}
  if(B.n>=B.opt.days*C.perDay){B.over=true;B.market=null;return}
  B.first=other(B.first);if(perk('block')&&B.n%C.perDay===0&&Math.floor(B.n/C.perDay)%3!==2)B.first='ai';openMarket()}
// ----- 행동 (w = 'me' 또는 'ai') -----
const sel=(w,ids)=>ids.map(id=>P(w).rs.find(x=>x.id===id)).filter(Boolean);
function canMerge(w,ids){const R=sel(w,ids);return ids.length===3&&R.length===3&&R.every(x=>x.g===R[0].g)&&R[0].g<4}
// 같은 직급 3명 → 한 직급 위 1명. 적성이 모두 같으면 그 적성에서, 아니면 150명 중 무작위
function merge(w,ids){
  if(!canMerge(w,ids))return null;const R=ids.map(id=>take(w,id)),a=chApt(R[0].c),same=R.every(x=>chApt(x.c)===a);
  const key='m'+w+ids.slice().sort((p,q)=>p-q).join('-');if(B.offers[key]==null)B.offers[key]=freshOf(same?ALL.slice(a*15,a*15+15):ALL);
  const x=give(w,B.offers[key],R[0].g+1);if(w==='me')B.last=x.id;return x}
// 그 칸에 건물을 놓을 수 있는가: 빈 칸이고 내 칸이 5칸 미만일 때. 지은 건물은 다시 짓거나 등급을 올릴 수 없습니다
const slotOk=(w,i)=>!B.slots[i]&&mine(w).length<C.maxSlots;
// 지을 때 필요한 인원
const need=()=>5;
function buildInds(w,ids){
  const R=sel(w,ids);if(R.length!==ids.length||!R.length||!R.every(x=>x.g===R[0].g))return[];
  return[...Array(10).keys()].filter(i=>need(w,i)===R.length&&R.every(x=>canWork(x.c,i))&&slotOk(w,i,R[0].g))}
// 지을 때 나오는 건물 2장. 같은 차례 안에서는 다시 열어도 바뀌지 않습니다
function offer(w,i,g){const key=w+i+'-'+g;if(!B.offers[key]){const a=rnd(5);let b=rnd(4);if(b>=a)b++;B.offers[key]=[a,b].sort((x,y)=>x-y)}return B.offers[key]}
function build(w,ids,i,k){
  if(!buildInds(w,ids).includes(i))return null;const g=sel(w,ids)[0].g;if(!offer(w,i,g).includes(k))return null;
  ids.forEach(id=>take(w,id));const b={o:w,i,k,g:0,staff:[],t:B.slots.filter(Boolean).length};B.slots[i]=b; // t = 지은 순서(화면에서 줄 안의 자리) // 대전의 건물은 모두 일반 등급
  delete B.offers[w+i+'-'+g];return b}
// 직급이 높아도 어느 건물에나 들어갑니다 (직급 한 단계마다 능력 1.2배, 급여 1.5배)
const seatOk=(w,x,i)=>{const b=B.slots[i];return !!b&&!!x&&b.o===w&&b.staff.length<STAFF[b.g]&&canWork(x.c,i)};
function assign(w,id,i){const x=P(w).rs.find(y=>y.id===id);if(!seatOk(w,x,i))return false;take(w,id);B.slots[i].staff.push(x);return true}
function unassign(w,i,j){const b=B.slots[i];if(!b||b.o!==w||!b.staff[j])return false;P(w).rs.push(b.staff.splice(j,1)[0]);return true}
function dismiss(w,id){return !!take(w,id)}
// ----- 컴퓨터 경쟁사 (level 0 쉬움: 절반은 아무나 데려감, 1 보통: 다섯 번에 한 번, 2 어려움: 늘 따져서 고름). 밸런스 계산에서는 'me' 쪽도 이 코드로 굴립니다 -----
function aiTurn(w,L){if(L==null)L=Math.min(2,B.opt.level);aiPick(w,L);aiAct(w,L)}
// 그 빈 칸이 얼마나 탐나는가 (쉬움은 칸 효과를 따지지 않음)
function slotW(w,i,L){
  if(L<1)return 0;return (i===B.hot?.8:0)-(i===B.cold?.8:0)}
// 시장의 주민이 얼마나 쓸모 있는가
// 성격: rush 속공형(칸부터 빨리 채우고 무난한 건물), craft 품질형(★ 직원과 직급, 좋은 직원이 있으면 큰 건물),
// block 견제형(상대가 모으는 업종의 주민과 칸을 먼저 잡음). 자동 대전의 'me' 쪽은 성격 없이 둡니다
// 사장님 특기(opt.perk 가 켜진 판에서만): 속공형은 주민 한 명을 더 데리고 시작, 품질형은 ★ 직원 매출 +5%p, 견제형은 사흘 중 이틀 하루의 첫 시장을 먼저 고름(차례는 원래 번갈아 돌아가므로, 이틀에 한 번은 아무 효과가 없음)
const perk=s=>!!(B&&B.opt.perk&&styleOf('ai')===s);
const styleOf=w=>w==='ai'?(B.opt.aiStyle!=null?B.opt.aiStyle:boss().style):(B.opt.meStyle||'');
const oppCnt=(w,i)=>P(other(w)).rs.filter(y=>y.g===0&&canWork(y.c,i)).length;
function aiVal(w,c,L){
  let v=0;const rs=P(w).rs,own=mine(w);
  const st=styleOf(w);
  for(const b of own)if(b.staff.length<STAFF[b.g]&&canWork(c,b.i))v=Math.max(v,6+(chApt(c)===b.i?1:0)+(wanted(c,b)?2:0));
  // 품질형: 자리가 차 있어도 ★이 될 주민이면 데려와 바꿔 넣으려 함
  if(st==='craft')for(const b of own)if(wanted(c,b)&&!b.staff.some(x=>wanted(x.c,b)))v=Math.max(v,5);
  if(own.length<C.maxSlots){
    for(let i=0;i<10;i++)if(!B.slots[i]&&canWork(c,i)){const n=rs.filter(y=>y.g===0&&canWork(y.c,i)).length;v=Math.max(v,Math.min(n,5)+1+(chApt(c)===i?.5:0)+slotW(w,i,L)+(st==='rush'?.6:0)+(st==='block'?oppCnt(w,i)*.25:0))}
  }else{const a=chApt(c);v=Math.max(v,own.some(b=>b.i===a)?3+rs.filter(y=>y.g===0&&chApt(y.c)===a).length:1)}
  // 어려움: 내게 별 쓸모가 없는 차례라면, 상대가 4명을 모은 빈 칸의 5번째가 될 주민을 먼저 데려감 (보이는 것은 업종별 인원수뿐)
  // 견제형: 상대가 3명 넘게 모은 빈 칸의 주민을 먼저 채 감
  if(st==='block'&&mine(other(w)).length<C.maxSlots)for(let i=0;i<10;i++)if(!B.slots[i]&&canWork(c,i)){const n=oppCnt(w,i);if(n>=3)v=Math.max(v,2.4+n*.55)}
  if(L>=2){const o=other(w);if(mine(o).length<C.maxSlots)for(let i=0;i<10;i++)if(!B.slots[i]&&canWork(c,i)&&P(o).rs.filter(y=>y.g===0&&canWork(y.c,i)).length===4)v=Math.max(v,3.2)}
  return v}
function aiPick(w,L){
  const free=B.market.cards.filter(c=>!c.by);if(!free.length)return;
  if(P(w).rs.length>=C.cap)aiTrim(w);
  let cd=free[rnd(free.length)];
  if(Math.random()>=[.5,.2,0][L]){let best=-1;for(const c of free){const v=aiVal(w,c.c,L)+Math.random()*.01;if(v>best){best=v;cd=c}}}
  cd.by=w;give(w,cd.c,0);say(w,`시장에서 ${nameOf(cd.c)}을(를) 데려갔습니다.`,{t:'pick',c:cd.c})}
function aiAct(w,L){for(let z=0;z<40;z++){if(aiStaff(w)||aiBuild(w,L)||aiMerge(w))continue;break}aiTrim(w)}
const net=(x,b)=>C.base*C.GM[b.g]*C.TR[b.k]*slotMul(b)*abil(x,b)-pay(x,b);
// 빈자리를 채우고, 더 나은 사람이 있으면 바꿔 넣음
function aiStaff(w){
  const rs=P(w).rs;
  for(const b of mine(w)){
    const cs=rs.filter(x=>canWork(x.c,b.i));if(!cs.length)continue;
    const top=cs.reduce((a,x)=>net(x,b)>net(a,b)?x:a);
    if(b.staff.length<STAFF[b.g]){if(net(top,b)>0){assign(w,top.id,b.i);say(w,`${BLD[b.i][b.k]}에 ${chName(top.c)}을(를) 앉혔습니다.`,{t:'staff',i:b.i,c:top.c});return true}continue}
    const j=b.staff.reduce((m,x,z)=>net(x,b)<net(b.staff[m],b)?z:m,0);
    if(net(top,b)>net(b.staff[j],b)+1){unassign(w,b.i,j);assign(w,top.id,b.i);say(w,`${BLD[b.i][b.k]}의 직원을 ${chName(top.c)}(으)로 바꿨습니다.`,{t:'staff',i:b.i,c:top.c});return true}
  }
  return false}
const keep=(x,i)=>(chApt(x.c)===i?2:0)+(chTrait(x.c)?1:0); // 직원으로 남기고 싶은 정도
function aiBuild(w,L){
  const rs=P(w).rs;let best=null;
  for(let g=4;g>=0;g--)for(let i=0;i<10;i++){
    if(!slotOk(w,i,g))continue;const ws=rs.filter(x=>x.g===g&&canWork(x.c,i)),nd=need(w,i);if(ws.length<nd)continue;
    const sc=g*100+(B.slots[i]?0:50)+ws.length+slotW(w,i,L)*3+(styleOf(w)==='block'?oppCnt(w,i)*1.5:0);if(!best||sc>best.sc)best={sc,g,i,ws,nd}}
  if(!best)return false;
  // 재료는 부 적성·특기 없는 사람부터 쓰고, 잘 맞을 사람은 직원으로 남깁니다
  const mat=best.ws.slice().sort((a,b)=>keep(a,best.i)-keep(b,best.i)).slice(0,best.nd).map(x=>x.id);
  const ks=offer(w,best.i,best.g);let k=ks[rnd(2)];
  if(L>0){
    const old=B.slots[best.i],pool=rs.filter(x=>!mat.includes(x.id)).concat(old?old.staff:[]).filter(x=>canWork(x.c,best.i));
    const val=z=>{const b={o:w,i:best.i,k:z,g:0,staff:[]};return -C.UP[z]*C.GM[b.g]+Math.max(net({c:best.i*15,g:0},b)*.5,...pool.map(x=>net(x,b)))};
    // 속공형은 늘 무난한 쪽. 품질형은 그 건물에 잘 맞는(★) 주민이 있으면 큰 쪽, 없으면 따져서. 그 밖에는 따져서 고름
    const sty=styleOf(w),fitHi=pool.some(x=>wanted(x.c,{i:best.i,k:ks[1]})&&chApt(x.c)===best.i);
    k=sty==='rush'?ks[0]:sty==='craft'&&fitHi?ks[1]:val(ks[0])>=val(ks[1])?ks[0]:ks[1]}
  const pol=B.opt.typePol&&B.opt.typePol[w];if(pol)k=pol==='low'?ks[0]:ks[1]; // 밸런스 측정용: 늘 낮은/높은 유형만 고름
  const re=!!B.slots[best.i];build(w,mat,best.i,k);
  say(w,re?`${IND[best.i]} 칸을 ${GN[best.g]} ${BLD[best.i][k]}(${TYPE[k]})(으)로 다시 지었습니다.`:`${IND[best.i]} 칸에 ${BLD[best.i][k]}(${TYPE[k]})을(를) 지어 차지했습니다.`,{t:'build',i:best.i,k,g:best.g,re});
  return true}
// 5칸을 다 채운 뒤에만 합칩니다. 내 업종 적성 3명을 먼저, 없고 자리가 모자라면 아무 3명
function aiMerge(w){
  const rs=P(w).rs,own=mine(w);if(own.length<C.maxSlots)return false;
  for(let g=0;g<4;g++){
    const G=rs.filter(x=>x.g===g);if(G.length<3)continue;
    const by={};for(const x of G)(by[chApt(x.c)]=by[chApt(x.c)]||[]).push(x);
    let tri=null;for(const a in by)if(by[a].length>=3&&(!tri||own.some(b=>b.i===+a)))tri=by[a].slice(0,3);
    if(!tri&&rs.length>=C.cap-1&&own.length>=C.maxSlots)tri=G.slice().sort((a,b)=>use(w,a)-use(w,b)).slice(0,3);
    if(tri){const x=merge(w,tri.map(y=>y.id));say(w,`${RN[g]} 3명을 합쳐 ${RN[g+1]} ${chName(x.c)}을(를) 얻었습니다.`,{t:'merge',c:x.c});return true}}
  return false}
// 그 주민이 앞으로 쓸모 있는 정도 (낮은 사람부터 내보냄)
function use(w,x){
  const rs=P(w).rs,own=mine(w);let v=x.g*20;
  if(own.length<C.maxSlots){for(let i=0;i<10;i++)if(!B.slots[i]&&canWork(x.c,i))v=Math.max(v,x.g*20+rs.filter(y=>y.g===x.g&&canWork(y.c,i)).length)}
  else if(own.some(b=>b.i===chApt(x.c)))v+=3+rs.filter(y=>y.g===x.g&&chApt(y.c)===chApt(x.c)).length;
  for(const b of own)if(b.staff.length<STAFF[b.g]&&canWork(x.c,b.i))v+=5;
  return v}
function aiTrim(w){const rs=P(w).rs;while(rs.length>=C.cap){const x=rs.reduce((a,y)=>use(w,y)<use(w,a)?y:a);dismiss(w,x.id);say(w,`${chName(x.c)}을(를) 내보냈습니다.`,{t:'out',c:x.c})}}
// 밸런스 계산용: 양쪽 모두 컴퓨터가 굴리는 한 판. meLevel 은 'me' 쪽 실력
function simGame(opt,meLevel){
  newBattle(opt);if(meLevel==null)meLevel=B.opt.level;
  while(!B.over){aiPick('me',meLevel);aiAct('me',meLevel);B.picked=true;endTurn()}
  return B}
const STYLE={rush:['속공형','칸부터 빨리 채웁니다'],craft:['품질형','잘 맞는 직원과 직급을 챙깁니다'],block:['견제형','내가 모으는 업종을 먼저 채 갑니다']};
return{C,STYLE,get AI_STYLE(){return styleOf('ai')},get AI_NAME(){return nameOf2(boss())},get AI_FULL(){return fullOf(boss())},get AI_LINE(){return boss().line},get CITY(){return boss().city},BOSSES,REHIRE,PERK,get PERK_ON(){return !!(B&&B.opt.perk)},bossOf,fullOf,rehire,need,slotMul,get B(){return B},set B(v){B=v},newBattle,pick,endTurn,canMerge,merge,slotOk,buildInds,offer,build,seatOk,assign,unassign,dismiss,mine,cnt,abil,pay,bRev,bCost,dayOf,score,dayScore,net,aiTurn,simGame,other};
})();
if(typeof module!=='undefined')module.exports=BT;
