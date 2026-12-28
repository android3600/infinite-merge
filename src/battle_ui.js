// ===== 대전 모드 화면 (규칙은 battle.js) =====
(()=>{
const $=id=>document.getElementById(id);
const GC=['#8A93A5','#22A565','#3B82F6','#9B5DE5','#F0A51E'];
const tint=(g,a)=>{const h=GC[g];return `rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};
const IS=['요식','소매','서비','농업','어업','제조','숙박','교육','오락','문화'];
// 도트 그림을 한 번만 그려 두고 주소로 씁니다
const SPR={r:[],b:{}};
function toUrl(s){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');
  for(let i=0;i<s.w*s.h;i++){const t=s.d.substr(i*2,2);if(t==='..')continue;x.fillStyle=s.p[parseInt(t,16)];x.fillRect(i%s.w,Math.floor(i/s.w),1,1)}
  return c.toDataURL()}
try{SPR.r=SPRD.r.map(toUrl);for(const k in SPRD.b)SPR.b[k]=toUrl(SPRD.b[k])}catch(e){}
const pimg=(c,w,h)=>SPR.r[c]?`<img class="px" draggable="false" src="${SPR.r[c]}" width="${w}" height="${h}" alt="">`:'';
const bimg=(i,k,w,h)=>SPR.b[i+'-'+k]?`<img class="px" draggable="false" src="${SPR.b[i+'-'+k]}" width="${w}" height="${h}" alt="">`:'';
const apts=c=>{const s=chSub(c);return IS[chApt(c)]+(s==null?'':' · '+IS[s])};
const tname=t=>TRAIT[t.t]+(t.s?'+':'');
const n0=v=>Math.round(v).toLocaleString('ko-KR');
const sg=v=>(v<0?'−':'+')+n0(Math.abs(v)); // 부호를 붙인 금액
const KEY='hapseong-battle-v1',OKEY='hapseong-battle-opt';
const U={sel:[],slot:null,modal:null,opt:{days:20,score:'profit',level:1,rebuild:5}};
const B=()=>BT.B,C=BT.C;
const save=()=>{try{if(BT.B)localStorage.setItem(KEY,JSON.stringify(BT.B));else localStorage.removeItem(KEY);localStorage.setItem(OKEY,JSON.stringify(U.opt))}catch(e){}};
try{const o=JSON.parse(localStorage.getItem(OKEY)||'null');if(o)Object.assign(U.opt,o);const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v===1&&s.slots&&s.P)BT.B=s}catch(e){}
const selRes=()=>U.sel.map(id=>B().P.me.rs.find(x=>x.id===id)).filter(Boolean);
const profit=()=>B().opt.score!=='rev';
let toastT=0;
function toast(t){const el=$('toast');el.textContent=josa(t);el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
// 내 건물 가운데 이 주민을 찾는(★) 곳이 있는가
const starFor=c=>BT.mine('me').some(b=>wanted(c,b));
function rcard(x,o){o=o||{};const t=chTrait(x.c);
  return `<button class="card${o.cls||''}${starFor(x.c)?' star':''}" style="--gc:${GC[x.g]};--tint:${tint(x.g,.16)}" ${o.attrs||''} aria-label="${chName(x.c)}, ${RN[x.g]}, 적성 ${apts(x.c)}${t?', 특기 '+tname(t):''}${o.label||''}"><span class="art">${pimg(x.c,64,80)}${x.g?`<i class="rk">${RN[x.g]}</i>`:''}${t?`<i class="tb${t.s?' s':''}">${tname(t)}</i>`:''}${o.tag||''}</span><span class="meta"><b>${chName(x.c)}</b><small>${apts(x.c)}</small></span></button>`}
// ----- 시작 화면 -----
function seg(k,list){return `<span class="seg" role="group">${list.map(([v,l])=>`<button data-a="opt" data-k="${k}" data-v="${v}" class="${U.opt[k]===v?'on':''}" aria-pressed="${U.opt[k]===v}">${l}</button>`).join('')}</span>`}
const RULES=`<ol>
<li>인재 시장에 주민 3명이 나옵니다. 두 회사가 <b>번갈아 먼저</b> 고르고, 한 명씩 데려갑니다.</li>
<li>같은 직급 5명으로 그 업종 건물을 짓습니다. 업종마다 칸은 하나이고 <b>먼저 지은 쪽이 차지</b>합니다. 각자 5칸까지입니다.</li>
<li>지을 때 건물 2장이 나오고 그중 1장을 고릅니다.</li>
<li>건물에 직원을 넣어야 돈을 법니다. 건물이 찾는 특기와 주 적성이 모두 맞으면 ★(능력 +10%, 급여 절반)입니다.</li>
<li>같은 직급 3명을 합치면 한 직급 위 1명이 됩니다. 더 높은 직급으로 내 칸을 다시 지으면 건물 등급이 오릅니다(매출 1.5배).</li>
<li>주민은 ${C.cap}명까지 둘 수 있습니다. 시장 3번이 하루이고, 하루가 끝날 때마다 정산합니다.</li>
<li>상대가 업종마다 몇 명을 모았는지 숫자로 보입니다. 5명이 되면 그 칸을 지을 수 있다는 뜻입니다.</li>
</ol>`;
function startH(){return `<div class="start">
<h1>대전 모드 <small>체험판</small></h1>
<p class="lead">서산시 10칸을 경쟁사 <b>${BT.AI_NAME}</b>와 나눠 갖고, 정해진 날까지 더 많이 번 쪽이 이깁니다.</p>
<section class="box"><h2>규칙</h2>${RULES}</section>
<section class="box"><h2>설정 <small>바꿔 가며 비교해 보세요</small></h2>
<div class="optrow"><span>점수<small>이익 = 매출 − 급여·유지비</small></span>${seg('score',[['profit','이익'],['rev','매출만']])}</div>
<div class="optrow"><span>한 판 길이<small>하루에 시장 3번</small></span>${seg('days',[[15,'15일'],[20,'20일'],[30,'30일']])}</div>
<div class="optrow"><span>경쟁사 실력</span>${seg('level',[[0,'쉬움'],[1,'보통'],[2,'어려움']])}</div>
<div class="optrow"><span>다시 지을 때 인원<small>5명이 정한 규칙, 3명은 실험</small></span>${seg('rebuild',[[5,'5명'],[3,'3명']])}</div>
</section>
<button class="btn pri" data-a="start">대전 시작</button>
<a class="link" href="index.html">무한 모드로 돌아가기</a>
<p class="muted" style="margin-top:14px;text-align:center">경쟁사 이름과 수치는 임시입니다.</p>
</div>`}
// ----- 대전 화면 -----
function okSlots(){const R=selRes(),s=new Set();if(R.length===1)for(let i=0;i<10;i++)if(BT.seatOk('me',R[0],i))s.add(i);for(const i of BT.buildInds('me',U.sel))s.add(i);return s}
function slotH(i,ok){
  const s=B().slots[i],cls=(ok.has(i)?' ok':'')+(U.slot===i?' sel':'');
  if(!s){const m=BT.cnt('me',i),a=BT.cnt('ai',i);
    return `<button class="slot empty${cls}" data-a="slot" data-i="${i}" aria-label="${IND[i]} 칸, 비어 있음. 나 ${m}명, 상대 ${a}명"><span>${IND[i]}</span><em><u class="me${m>=5?' hot':''}">나 ${m}</u><u class="ai${a>=4?' hot':''}">상대 ${a}</u></em></button>`}
  const seats=Array.from({length:STAFF[s.g]},(_,j)=>{const x=s.staff[j];return `<i class="${x?(wanted(x.c,s)?'s':'f'):''}"></i>`}).join('');
  return `<button class="slot ${s.o}${cls}" style="--gc:${GC[s.g]}" data-a="slot" data-i="${i}" aria-label="${IND[i]} 칸, ${s.o==='me'?'내':'상대'} ${GN[s.g]} ${BLD[s.i][s.k]}, 직원 ${s.staff.length}명"><i class="gr"></i><span>${IND[i]}</span>${bimg(s.i,s.k,48,40)}<b>${BLD[s.i][s.k]}</b><span class="seat">${seats}</span></button>`}
function infoH(i){
  const s=B().slots[i];
  if(!s){const full=BT.mine('me').length>=C.maxSlots;
    return `<section class="box info"><h3>${IND[i]} 칸 <span class="chip">비어 있음</span></h3><p>이 업종에서 일할 수 있는 같은 직급 5명으로 건물을 지으면 차지합니다. 지금 나 ${BT.cnt('me',i)}명, 상대 ${BT.cnt('ai',i)}명.${full?' 나는 이미 5칸을 채워 더 차지할 수 없습니다.':''}</p></section>`}
  const me=s.o==='me',rev=BT.bRev(s),cost=BT.bCost(s);
  const st=s.staff.map((x,j)=>`<button class="staff" style="--gc:${GC[x.g]}" ${me?`data-a="out" data-j="${j}"`:'disabled'}>${pimg(x.c,32,40)}<span><b>${chName(x.c)}${wanted(x.c,s)?' ★':''}</b><small>${RN[x.g]} · ${chApt(x.c)===s.i?'주 적성':'부 적성'}${me?' · 눌러서 빼기':''}</small></span></button>`).join('')+Array.from({length:STAFF[s.g]-s.staff.length},()=>`<span class="staff none">빈자리</span>`).join('');
  return `<section class="box info"><h3>${BLD[s.i][s.k]} <span class="chip" style="background:${tint(s.g,.16)}">${GN[s.g]}</span><span class="chip">${TYPE[s.k]}</span><span class="chip" style="background:${me?'var(--mebg)':'var(--aibg)'};color:${me?'var(--me)':'var(--ai)'}">${me?'내 건물':'상대 건물'}</span></h3>
<div class="staffs">${st}</div>
<div class="rows"><span>찾는 인재</span><b>${TRAIT[wantOf(s.i,s.k)]} (${IND[s.i]} 주 적성)</b><span>하루 매출</span><b>${n0(rev)}원</b><span>하루 급여·유지비</span><b>${n0(cost)}원</b><span>하루 이익</span><b>${n0(rev-cost)}원</b></div>
${me&&!s.staff.length?'<p style="margin-top:6px;color:var(--red);font-weight:700">직원이 없어 매출이 없습니다. 주민 한 명을 고른 뒤 이 칸을 누르세요.</p>':''}</section>`}
function marketH(){
  const b=B(),m=b.market,full=b.P.me.rs.length>=C.cap;
  const head=b.picked?'데려왔습니다. 할 일을 마치면 차례를 넘기세요.':m.first==='me'?'이번엔 내가 먼저 고릅니다.':'상대가 먼저 골랐습니다. 남은 사람 중 한 명을 데려오세요.';
  return `<section class="box"><h2>인재 시장 <small>${head}</small></h2><div class="cards three">${m.cards.map((cd,j)=>{
    const dis=cd.by||b.picked;
    return rcard({c:cd.c,g:0},{cls:(cd.by==='ai'||(b.picked&&!cd.by)?' gone':''),attrs:dis?'disabled':`data-a="pick" data-j="${j}"`,tag:cd.by?`<span class="tag ${cd.by}"><span>${cd.by==='me'?'내가 데려옴':'상대가 데려감'}</span></span>`:'',label:cd.by?(cd.by==='me'?', 내가 데려옴':', 상대가 데려감'):''})}).join('')}</div>${!b.picked&&full?`<p class="hint" style="color:var(--red);font-weight:700">주민이 ${C.cap}명이라 데려올 수 없습니다. 합치거나, 짓거나, 내보내세요.</p>`:''}</section>`}
function buildWhy(){
  const b=B(),R=selRes(),g=R[0].g;if(!R.every(x=>x.g===g))return '직급이 같은 사람끼리만 건물을 지을 수 있습니다.';
  const com=[...Array(10).keys()].filter(i=>R.every(x=>canWork(x.c,i)));if(!com.length)return '이 5명이 함께 일할 수 있는 업종이 없습니다. 적성(주 · 부)이 겹쳐야 합니다.';
  return com.map(i=>{const s=b.slots[i];return !s?`${IND[i]} 칸은 비어 있지만 나는 이미 ${C.maxSlots}칸을 채웠습니다.`:s.o==='ai'?`${IND[i]} 칸은 상대가 차지했습니다.`:BT.need('me',i)!==R.length?`${IND[i]} 칸을 다시 지으려면 ${BT.need('me',i)}명이 필요합니다.`:`${IND[i]} 칸에는 이미 ${GN[s.g]} 건물이 있습니다. 더 높은 직급이어야 다시 지을 수 있습니다.`}).join(' ')}
function hint(){
  const b=B(),R=selRes(),n=R.length;
  if(b.over)return['대전이 끝났습니다.',0];
  if(!n)return[b.picked?'주민을 눌러 고르세요. 1명은 내 건물에 넣기, 3명은 합치기, 5명은 건물 짓기입니다.':'시장에서 한 명을 데려오세요.',0];
  const inds=BT.buildInds('me',U.sel);
  if(inds.length)return[`${inds.map(i=>IND[i]).join(', ')} 건물을 지을 수 있습니다. 짓기를 누르거나 초록색 칸을 누르세요.`+(BT.canMerge('me',U.sel)?' 합칠 수도 있습니다.':''),1];
  if(n===1){const ok=[...Array(10).keys()].filter(i=>BT.seatOk('me',R[0],i));return ok.length?[`초록색 칸(${ok.map(i=>BLD[i][b.slots[i].k]).join(', ')})을 누르면 직원으로 들어갑니다.`,1]:['이 주민이 들어갈 빈자리가 없습니다. 직급이 건물 등급보다 높으면 들어갈 수 없습니다.',0]}
  if(BT.canMerge('me',U.sel)){const a=chApt(R[0].c),same=R.every(x=>chApt(x.c)===a);return[`합치면 ${RN[R[0].g+1]} 한 명이 됩니다. `+(same?`적성이 모두 ${IND[a]}이라 ${IND[a]} 주민으로 나옵니다.`:'적성이 섞여 있어 150명 중 무작위로 나옵니다.'),1]}
  if(n===3)return['직급이 같은 3명이어야 합칠 수 있습니다.',0];
  if(n===5)return[buildWhy(),0];
  return[`${n}명을 골랐습니다. 3명은 합치기, 5명은 건물 짓기입니다.`,0]}
function gameH(){
  const b=B(),day=Math.min(b.opt.days,Math.floor(b.n/C.perDay)+1),k=b.over?C.perDay:b.n%C.perDay+1,m=BT.score('me'),a=BT.score('ai'),dm=BT.dayScore('me'),da=BT.dayScore('ai'),ok=okSlots(),rs=b.P.me.rs,[ht,hg]=hint();
  const pct=m+a>0?Math.max(4,Math.min(96,m/(m+a)*100)):50;
  return `<header class="top"><div class="trow"><b>대전 · 서산시</b><span>${day}일째 / ${b.opt.days}일 · 시장 ${k}/${C.perDay}</span><button class="mini" data-a="help">규칙</button><button class="mini" data-a="quit">그만두기</button></div>
<div class="score"><div class="sc me"><small>나 · ${BT.mine('me').length}칸</small><b>${n0(m)}원</b><i>하루 ${sg(dm)}원</i></div><div class="vs">vs</div><div class="sc ai"><small>${BT.AI_NAME} · ${BT.mine('ai').length}칸</small><b>${n0(a)}원</b><i>하루 ${sg(da)}원</i></div><div class="bar" aria-hidden="true"><u style="width:${pct}%"></u></div></div></header>
<section class="box"><div class="board">${IND.map((_,i)=>slotH(i,ok)).join('')}</div><div class="legend"><u style="--c:var(--me)">내 칸</u><u style="--c:var(--ai)">상대 칸</u><span>빈 칸의 숫자는 그 업종에 지을 수 있는 인원입니다.</span></div></section>
${U.slot!=null?infoH(U.slot):''}
${b.news.length?`<div class="news"><b>${BT.AI_NAME}</b><ul>${b.news.map(t=>`<li>${t}</li>`).join('')}</ul></div>`:''}
${b.over?'':marketH()}
<section class="box"><h2>내 주민 <small>${rs.length}/${C.cap}명</small></h2>${rs.length?`<div class="cards">${rs.map(x=>rcard(x,{cls:(U.sel.includes(x.id)?' on':'')+(x.id===fresh?' new':''),attrs:`data-a="card" data-id="${x.id}" aria-pressed="${U.sel.includes(x.id)}"`})).join('')}</div>`:'<p class="muted">대기 중인 주민이 없습니다.</p>'}<p class="hint${hg?' go':''}">${josa(ht)}</p></section>
${b.over?'':`<div class="dock"><div><button class="btn sec" data-a="merge" ${BT.canMerge('me',U.sel)?'':'disabled'}>합치기</button><button class="btn sec" data-a="build" ${BT.buildInds('me',U.sel).length?'':'disabled'}>짓기</button><button class="btn sec" data-a="dismiss" ${U.sel.length?'':'disabled'}>내보내기</button><button class="btn pri" data-a="end">차례 넘기기</button></div></div>`}`}
// ----- 창 -----
function offerH(i){
  const b=B(),R=selRes(),g=R[0].g,ks=BT.offer('me',i,g),old=b.slots[i];
  const pool=b.P.me.rs.filter(x=>!U.sel.includes(x.id)&&x.g<=g&&canWork(x.c,i)).concat(old?old.staff:[]);
  return `<div class="sheet"><h2>${old?`${IND[i]} 칸 다시 짓기 (${GN[old.g]} → ${GN[g]})`:`${IND[i]} 칸에 지을 건물 고르기`}</h2>
<p>둘 중 하나를 고릅니다. 재료로 쓴 ${RN[g]} ${R.length}명은 사라지고, ${GN[g]} 건물에는 직원이 ${STAFF[g]}명 들어갑니다.${old&&old.staff.length?' 일하던 직원은 그대로 남습니다.':''}</p>
<div class="offers">${ks.map(k=>{const nb={i,k,g,staff:[]},stars=pool.filter(x=>wanted(x.c,nb)),best=pool.length?pool.reduce((a,x)=>BT.net(x,nb)>BT.net(a,nb)?x:a):null,up=C.UP[k]*C.GM[g];
    let est='직원 후보 없음';if(best){nb.staff=[best];est=n0(profit()?BT.bRev(nb)-BT.bCost(nb):BT.bRev(nb))+'원'}
    return `<div class="offer" style="--gc:${GC[g]}"><span class="pic">${bimg(i,k,96,80)}</span><b>${BLD[i][k]}</b><span class="chip">${TYPE[k]}</span><ul><li><span>매출</span><b>${C.TR[k]}배</b></li><li><span>하루 유지비</span><b>${n0(up)}원</b></li><li><span>찾는 인재</span><b>${TRAIT[wantOf(i,k)]}</b></li><li><span>잘 맞는 내 주민</span><b>${stars.length?stars.map(x=>chName(x.c)).join(', '):'없음'}</b></li><li><span>${best?chName(best.c)+' 한 명이면 하루':'예상'}</span><b>${est}</b></li></ul><button class="pickb" data-a="choose" data-k="${k}">이 건물로 짓기</button></div>`}).join('')}</div>
<div class="acts"><button class="btn sec" data-a="close">취소</button></div></div>`}
function resultH(){
  const b=B(),m=BT.score('me'),a=BT.score('ai'),o=b.opt.score==='rev'?'profit':'rev',m2=BT.score('me',o),a2=BT.score('ai',o),P=b.P;
  const v=m>a?['승리','win']:m<a?['패배','lose']:['무승부',''],gap=Math.min(m,a)>0?`점수 차이는 ${(Math.max(m,a)/Math.min(m,a)).toFixed(2)}배입니다.`:`점수 차이는 ${n0(Math.abs(m-a))}원입니다.`;
  const up=w=>BT.mine(w).filter(s=>s.g>0).length;
  return `<div class="sheet"><p class="verdict ${v[1]}">${v[0]}</p><p>${b.opt.days}일 동안의 ${profit()?'이익(매출 − 급여·유지비)':'매출'}으로 겨뤘습니다. ${gap}</p>
<div class="res"><span></span><b class="h me">나</b><b class="h ai">${BT.AI_NAME}</b>
<span>매출 합계</span><b>${n0(P.me.rev)}</b><b>${n0(P.ai.rev)}</b>
<span>급여·유지비</span><b>${n0(P.me.cost)}</b><b>${n0(P.ai.cost)}</b>
<span>차지한 칸</span><b>${BT.mine('me').length}칸</b><b>${BT.mine('ai').length}칸</b>
<span>등급을 올린 건물</span><b>${up('me')}채</b><b>${up('ai')}채</b>
<span class="tot">점수</span><b class="tot">${n0(m)}</b><b class="tot">${n0(a)}</b></div>
<p>${o==='rev'?'매출만으로':'이익으로'} 셌다면 나 ${n0(m2)} · 상대 ${n0(a2)}(으)로 ${m2>a2?'이기는':m2<a2?'지는':'비기는'} 판입니다.</p>
<div class="acts"><button class="btn sec" data-a="tostart">설정 바꾸기</button><button class="btn pri" data-a="again">같은 설정으로 다시</button></div></div>`}
function modalH(){
  const m=U.modal;if(B()&&B().over&&!m)return resultH();if(!m)return '';
  if(m.t==='offer')return offerH(m.i);
  if(m.t==='ind')return `<div class="sheet"><h2>어느 업종에 지을까요?</h2><p>고른 주민들이 일할 수 있는 업종이 여러 곳입니다.</p><div class="indlist">${m.inds.map(i=>`<button class="btn sec" data-a="ind" data-i="${i}">${IND[i]}${B().slots[i]?' (다시 짓기)':''}</button>`).join('')}</div><div class="acts"><button class="btn sec" data-a="close">취소</button></div></div>`;
  if(m.t==='help')return `<div class="sheet"><h2>대전 규칙</h2>${RULES}<div class="acts"><button class="btn pri" data-a="close">닫기</button></div></div>`;
  if(m.t==='quit')return `<div class="sheet"><h2>이 판을 그만둘까요?</h2><p>지금까지의 진행이 지워지고 설정 화면으로 돌아갑니다.</p><div class="acts"><button class="btn sec" data-a="close">계속하기</button><button class="btn pri" data-a="tostart">그만두기</button></div></div>`;
  return ''}
// 새로 온 주민의 등장 움직임은 처음 그릴 때 한 번만 (화면을 다시 그릴 때마다 되풀이되지 않게)
let fresh=null,seen=null;
function render(){
  const last=B()?B().last:null;fresh=last!==seen?last:null;seen=last;
  if(B())U.sel=U.sel.filter(id=>B().P.me.rs.some(x=>x.id===id));
  $('root').innerHTML=B()?gameH():startH();
  const h=modalH(),el=$('modal');el.hidden=!h;el.innerHTML=h}
// ----- 누르기 -----
const ACT={
  opt(d){const v=isNaN(+d.v)?d.v:+d.v;U.opt[d.k]=v},
  start(){BT.newBattle(U.opt);U.sel=[];U.slot=null;U.modal=null;window.scrollTo(0,0)},
  again(){ACT.start()},
  tostart(){BT.B=null;U.sel=[];U.slot=null;U.modal=null},
  help(){U.modal={t:'help'}},quit(){U.modal={t:'quit'}},close(){U.modal=null},
  pick(d){if(!BT.pick(+d.j))toast(B().msg)},
  card(d){const id=+d.id,i=U.sel.indexOf(id);if(i>=0)U.sel.splice(i,1);else if(U.sel.length>=5)toast('한 번에 5명까지 고를 수 있습니다.');else U.sel.push(id)},
  slot(d){const i=+d.i,R=selRes();
    if(R.length===1&&BT.seatOk('me',R[0],i)){const b=B().slots[i];BT.assign('me',R[0].id,i);U.sel=[];U.slot=i;toast(`${chName(R[0].c)}을(를) ${BLD[b.i][b.k]}에 넣었습니다.`+(wanted(R[0].c,b)?' 잘 맞는 자리입니다(★).':chApt(R[0].c)===b.i?'':' 부 적성이라 능력은 0.9배입니다.'))}
    else if(BT.buildInds('me',U.sel).includes(i))U.modal={t:'offer',i};
    else U.slot=U.slot===i?null:i},
  out(d){const b=B().slots[U.slot],x=b&&b.staff[+d.j];if(x&&BT.unassign('me',U.slot,+d.j))toast(`${chName(x.c)}을(를) 대기실로 돌려보냈습니다.`)},
  merge(){const g=selRes()[0].g,x=BT.merge('me',U.sel);if(x){U.sel=[];toast(`${RN[g]} 3명을 합쳐 ${RN[x.g]} ${chName(x.c)}(${IND[chApt(x.c)]})이(가) 되었습니다.`)}},
  build(){const inds=BT.buildInds('me',U.sel);if(inds.length===1)U.modal={t:'offer',i:inds[0]};else if(inds.length)U.modal={t:'ind',inds}},
  ind(d){U.modal={t:'offer',i:+d.i}},
  choose(d){const i=U.modal.i,re=!!B().slots[i],b=BT.build('me',U.sel,i,+d.k);if(b){U.sel=[];U.slot=i;U.modal=null;toast(re?`${IND[i]} 칸을 ${GN[b.g]} ${BLD[i][b.k]}(으)로 다시 지었습니다.`:`${IND[i]} 칸에 ${BLD[i][b.k]}을(를) 지어 차지했습니다. 직원을 넣어야 돈을 법니다.`)}},
  dismiss(){const n=U.sel.length;U.sel.forEach(id=>BT.dismiss('me',id));U.sel=[];toast(`주민 ${n}명을 내보냈습니다.`)},
  end(){const b=B();if(!BT.endTurn()){toast(b.msg);return}U.sel=[];
    if(b.dayNote){const d=b.dayNote,f=w=>sg(profit()?d[w].rev-d[w].cost:d[w].rev);toast(`${d.day}일째 정산: 나 ${f('me')}원 · 상대 ${f('ai')}원`)}}
};
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const f=ACT[el.dataset.a];if(!f)return;f(el.dataset);save();render()});
render();
})();
