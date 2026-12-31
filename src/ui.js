// ===== 화면 그리기 =====
const $=id=>document.getElementById(id);
const GC=['#8A93A5','#22A565','#3B82F6','#9B5DE5','#F0A51E'],GF=['#4B5568','#15803D','#1D4ED8','#7E22CE','#A16207'];
const tint=(g,a)=>{const h=GC[g];return `rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};
const HOUSE=c=>`<svg aria-hidden="true" width="36" height="31" viewBox="0 0 30 26" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity=".55"><path d="M3 12 15 3l12 9"/><path d="M6 11v12h18V11"/><path d="M13 23v-6h4v6"/></svg>`;
const LMICON='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-6 10 6z"/></svg>';
const LOCK='<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/></svg>';
const chip=(t,g)=>`<span class="chip" style="${g==null?'':`background:${tint(g,.16)};color:${GF[g]}`}">${t}</span>`;
// 도트 그림을 한 번만 그려 두고 주소로 씁니다
const SPR={r:[],b:{}};
function toUrl(s){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');
  for(let i=0;i<s.w*s.h;i++){const t=s.d.substr(i*2,2);if(t==='..')continue;x.fillStyle=s.p[parseInt(t,16)];x.fillRect(i%s.w,Math.floor(i/s.w),1,1)}
  return c.toDataURL()}
try{SPR.r=SPRD.r.map(toUrl);for(const k in SPRD.b)SPR.b[k]=toUrl(SPRD.b[k]);SPR.o={};for(const k in SPRD.o||{})SPR.o[k]=toUrl(SPRD.o[k])}catch(e){}
const pimg=(c,w,h)=>SPR.r[c]?`<img class="px" draggable="false" src="${SPR.r[c]}" width="${w}" height="${h}" alt="">`:'';
const IS=['요식','소매','서비','농업','어업','제조','숙박','교육','오락','문화']; // 카드에 적는 두 글자 업종 이름
const apts=c=>{const s=chSub(c);return IS[chApt(c)]+(s==null?'':' · '+IS[s])};
const wonS=n=>n>=1e12?+(n/1e12).toFixed(1)+'조 원':n>=1e8?+(n/1e8).toFixed(1)+'억 원':n>=1e4?Math.round(n/1e4).toLocaleString('ko-KR')+'만 원':won(n);
// 그 주민의 특기를 찾는 건물: 주 적성 업종에서 하나, 부 적성 업종에서 하나
const bestOf=c=>{const t=chTrait(c);if(!t)return null;const i=chApt(c);return{main:[i,[0,1,2,3,4].find(k=>wantOf(i,k)===t.t)]}};
const here=()=>S.slots.filter(s=>s.b).map(s=>s.b); // 지금 보고 있는 도시의 건물
const have=(i,k)=>here().some(b=>b.i===i&&b.k===k)?'배치됨':placed().some(b=>b.i===i&&b.k===k)?'다른 도시에 있음':[0,1,2,3,4].some(g=>S.bh[bk(i,k,g)])?'보관 중':'아직 없음';
// 옵션 카드 효과를 글로: 궁합 배율 f를 주면 그 건물에 꽂았을 때의 값
const pct=v=>(Math.round(v*1000)/10)+'%';
function oeff(o,f){f=f||1;const e=OPTE[o.i][o.k][o.j],v=OV[e][o.g];
  return e===0?`꽂은 건물 매출 +${pct(v*f)}`:e===1?`꽂은 건물 유지비·월급 −${pct(v*f)}`:e===2?`그 업종 주민이 ${(1+(v-1)*f).toFixed(2)}배 잘 나옴`:e===3?`섞어 합칠 때 그 건물 종류가 ${(1+(v-1)*f).toFixed(2)}배 잘 나옴`:e===4?`뽑기에서 옵션 카드가 ${(1+v*f).toFixed(2)}배 잘 나옴`:`같은 도시 모든 건물 매출 +${pct(v*f)}`}
const OCOL=['#F0673A','#17A862','#3B82F6','#9B5DE5','#2F8C9A','#F5B400'];
// 옵션 카드 그림: 도트 그림(24칸)이 있으면 정수배로, 없으면 효과 이름을 적은 색 네모
const oicon=(o,s)=>{const src=SPR.o&&SPR.o[o.i+'-'+o.k+'-'+o.j];if(!src)return oico0(o,s);const m=Math.max(1,Math.floor(s/24))*24;return `<span class="opic" style="width:${m}px;height:${m}px"><img class="px" draggable="false" src="${src}" width="${m}" height="${m}" alt=""><i style="background:${OCOL[OPTE[o.i][o.k][o.j]]}">${OEF[OPTE[o.i][o.k][o.j]]}</i></span>`};
const oico0=(o,s)=>`<span class="oico" style="width:${s}px;height:${s}px;font-size:${Math.round(s*.42)}px;background:${OCOL[OPTE[o.i][o.k][o.j]]}">${OEF[OPTE[o.i][o.k][o.j]]}</span>`;
// 특기 이름: 강한 단계는 뒤에 +를 붙입니다
const tname=t=>TRAIT[t.t]+(t.s?'+':'');
const tbadge=c=>{const t=chTrait(c);return t?`<span class="tb${t.s?' s':''}" title="${tname(t)}">${tname(t)}</span>`:''};
// 손패·직원 자리에 쓰는 작은 주민 카드
// 손패를 업종별로 묶어 접고 펼치기. 카드가 적을 때는 묶지 않음
const GROUP_MIN={r:11,b:7,o:9};
function grouped(t,items){
  if(!items.length)return '';
  if(items.length<GROUP_MIN[t])return items.map(x=>x.h).join('');
  const m=gmode(),fk=t+(m===1?'g':''),F=(S.fold&&S.fold[fk])||{},key=x=>m===1?x.gr:x.g,gs=[...new Set(items.map(key))].sort((a,b)=>m===1?b-a:a-b),all=gs.every(i=>F[i]);
  const seg=(v,l)=>`<button data-a="handView" data-v="${v}" class="${m===v?'on':''}" aria-pressed="${m===v}">${l}</button>`;
  // 보기 방식: 업종별로 묶기 / 직급(등급)별로 묶기 / 한 번에 모두 보기
  let out=`<div class="gbar"><span class="gseg" role="group" aria-label="카드 보기 방식">${seg(0,'업종별')}${seg(1,t==='r'?'직급별':'등급별')}${seg(2,'전체')}</span>${m===2?'':`<button class="glink" data-a="foldAll" data-t="${fk}" data-v="${all?0:1}">${all?'모두 펼치기':'모두 접기'}</button>`}</div>`;
  if(m===2)return out+items.map(x=>x.h).join('');
  for(const i of gs){const l=items.filter(x=>key(x)===i),f=!!F[i],star=l.some(x=>/^<button class="[^"]*\bstar\b/.test(x.h)),isNew=l.some(x=>/^<button class="[^"]*\bnew\b/.test(x.h)),nm=m===1?(t==='r'?RN[i]:GN[i]):IND[i];
    out+=`<button class="ghead${f?' off':''}${isNew?' gnew':''}" data-a="fold" data-t="${fk}" data-g="${i}" aria-expanded="${!f}" aria-label="${nm} ${l.length}${t==='r'?'명':'장'}, ${f?'접힘':'펼쳐짐'}">${m===1?`<u class="gsw" style="background:${GC[i]}"></u>`:''}<b>${nm}</b><small>${l.length}${t==='r'?'명':'장'}</small>${m===1?'':`<i class="gdots">${l.slice(0,12).map(x=>`<u style="background:${GC[x.gr]}"></u>`).join('')}</i>`}${star?'<em>★</em>':''}<span class="chev">${f?'펼치기 ▸':'접기 ▾'}</span></button>`+(f?'':l.map(x=>x.h).join(''))}
  return out}
const gmode=()=>S.gmode!=null?S.gmode:S.flat?2:0;
const LKB='<i class="lkb">'+LOCK+'</i>';
const rcard=(x,cls,attrs,sub)=>`<button class="card r ${cls}${x.lock?' lk':''}" style="--gc:${GC[x.g]}" ${attrs} aria-label="${chName(x.c)}, ${IND[chApt(x.c)]} 적성 ${RN[x.g]}${chTrait(x.c)?', 특기 '+tname(chTrait(x.c)):''}${x.lock?', 잠김':''}">${x.lock?LKB:''}<span class="art pic" style="background:${tint(x.g,.18)};color:${GF[x.g]}">${pimg(x.c,64,80)||IND[chApt(x.c)]}${tbadge(x.c)}</span><span class="meta"><b>${chName(x.c)}</b><small>${sub}</small></span></button>`;
const bimg=(i,k,w,h)=>SPR.b[i+'-'+k]?`<img class="px" draggable="false" src="${SPR.b[i+'-'+k]}" width="${w}" height="${h}" alt="">`:'';
let cashNow=null,cashRaf=0;
function setCash(v){
  $('cash').classList.toggle('neg',v<0);
  if(cashNow===null||isCalm()||cashNow===v){cashNow=v;$('cash').textContent=won(v);return}
  const from=cashNow,t0=performance.now();cashNow=v;cancelAnimationFrame(cashRaf);
  const step=t=>{const k=Math.min(1,(t-t0)/420),e=1-Math.pow(1-k,3);$('cash').textContent=won(from+(v-from)*e);if(k<1)cashRaf=requestAnimationFrame(step)};
  cashRaf=requestAnimationFrame(step);
}
// ===== 소리 (기본은 켜짐. 파일 없이 브라우저에서 바로 만들어 냄) =====
let spref='on',actx=null,master=null,noiseBuf=null;try{spref=localStorage.getItem('hapseong-sound')||'on'}catch(e){}
function audio(){
  if(spref!=='on')return null;
  try{
    if(!actx){actx=new (window.AudioContext||window.webkitAudioContext)();
      const comp=actx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=4;comp.connect(actx.destination);
      master=actx.createGain();master.gain.value=1.5;master.connect(comp);
      // 짧은 되울림으로 공간감을 줌
      const dl=actx.createDelay(.5),fb=actx.createGain(),wet=actx.createGain();dl.delayTime.value=.115;fb.gain.value=.26;wet.gain.value=.2;master.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(comp);
      const n=Math.floor(actx.sampleRate*.5);noiseBuf=actx.createBuffer(1,n,actx.sampleRate);const d=noiseBuf.getChannelData(0);for(let k=0;k<n;k++)d[k]=Math.random()*2-1}
    if(actx.state==='suspended')actx.resume();return actx}catch(e){return null}}
function tone(f,d,type,vol,when,to){const a=audio();if(!a)return;try{
  const o=a.createOscillator(),gn=a.createGain(),t=a.currentTime+(when||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol||.12,t+.006);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(master);o.start(t);o.stop(t+d+.03)}catch(e){}}
// 종소리: 기음에 배음 둘을 얹음
function bell(f,d,vol,when){tone(f,d,'sine',vol,when);tone(f*2.01,d*.7,'sine',vol*.42,when);tone(f*3.02,d*.45,'sine',vol*.18,when)}
// 바람·종이 소리: 걸러 낸 잡음
function noise(d,vol,when,f0,f1,q){const a=audio();if(!a)return;try{
  const s=a.createBufferSource(),fl=a.createBiquadFilter(),gn=a.createGain(),t=a.currentTime+(when||0);s.buffer=noiseBuf;fl.type='bandpass';fl.Q.value=q||1.2;fl.frequency.setValueAtTime(f0,t);if(f1)fl.frequency.exponentialRampToValueAtTime(f1,t+d);
  gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(vol,t+.012);gn.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(gn);gn.connect(master);s.start(t);s.stop(t+d+.03)}catch(e){}}
const SND={
  tap:()=>tone(700,.03,'triangle',.045),                                                        // 버튼
  pick:()=>{noise(.05,.07,0,2600,4200);tone(520,.06,'triangle',.07,0,800)},                     // 카드 집기
  drop:()=>{tone(170,.15,'sine',.24,0,85);noise(.045,.1,0,1000,380);bell(784,.28,.065,.03)},   // 칸에 놓기
  back:()=>tone(330,.13,'sine',.08,0,190),                                                      // 제자리로
  tick:()=>{tone(1040,.035,'triangle',.07);noise(.02,.035,0,5200)},                             // 작업대에 올리기
  flip:()=>noise(.1,.2,0,1700,5400,.8),                                                        // 카드 넘기기
  pop:()=>{noise(.09,.1,0,1700,5200,.8);tone(523,.13,'sine',.14,.02);tone(1046,.08,'sine',.045,.02);tone(784,.18,'sine',.12,.1);tone(1568,.1,'sine',.04,.1)}, // 새 카드
  up:()=>{[523,659,784,1047,1319].forEach((f,k)=>bell(f,.26,.085,k*.065));noise(.5,.045,.12,6000,9500,2);[523,784,1047].forEach(f=>bell(f,.7,.04,.36))},        // 합치기·짓기 성공
  opt:()=>[1319,1568,2093,2637].forEach((f,k)=>bell(f,.3,.05,k*.06)),                           // 옵션 카드
  coin:()=>{bell(1568,.16,.06);bell(2093,.36,.075,.075);noise(.05,.04,0,7500)},                 // 매출
  pay:()=>tone(392,.1,'triangle',.07,0,277),                                                    // 돈이 나감
  deny:()=>{tone(165,.1,'square',.05);tone(123,.17,'square',.05,.1)},                           // 안 됨
  whoosh:()=>noise(.24,.24,0,480,3400,.7),                                                      // 카드가 날아감
  step:()=>bell(988,.22,.05),                                                                   // 안내 다음 단계
  report:()=>{bell(659,.34,.06);bell(880,.46,.06,.13)},                                         // 주간 보고서
  win:()=>{[523,659,784].forEach((f,k)=>{tone(f,.12,'triangle',.11,k*.11);bell(f,.2,.05,k*.11)});[523,659,784,1047].forEach(f=>bell(f,1.1,.07,.36));noise(.7,.05,.36,5500,10000,2);[1319,1568,2093].forEach((f,k)=>bell(f,.4,.035,.5+k*.09))} // 목표 달성
};
const snd=n=>SND[n]&&SND[n]();
function applySound(){$('sbtn').textContent=spref==='on'?'소리 켜짐':'소리 꺼짐';$('sbtn').setAttribute('aria-pressed',spref==='on')}
function toggleSound(){spref=spref==='on'?'off':'on';try{localStorage.setItem('hapseong-sound',spref)}catch(e){}applySound();snd('pop');S.toast=spref==='on'?'소리를 켰습니다.':'소리를 껐습니다.'}
function render(){
  const d=dateOf(S.n),c=can(),g=goal();
  {const onCity=(S.page||'city')==='city';$('hudcity').hidden=!onCity;document.querySelector('.hud').classList.toggle('city',onCity);
    $('date').textContent=`${d.y}년차 ${d.m}월 ${d.w}주 · ${d.dow}요일`;$('date2').textContent=`${d.y}년차 ${d.m}월 ${d.w}주 ${d.dow}`}
  setCash(S.cash);
  $('goaltxt').innerHTML=S.won?'<b>목표 달성</b>':`다음 시·군까지 고급 <b>${g}</b> / 10`;
  {const many=S.cities.length>1;$('cname').textContent='충남 '+CITY[S.ci];$('cprev').hidden=$('cnext').hidden=!many;$('cprev').disabled=S.ci===0;$('cnext').disabled=S.ci===S.cities.length-1;
   // 아래 뽑기 단추 옆의 '다른 도시': 누를 때마다 다음 도시로, 마지막 도시에서는 처음으로 돌아감
   $('drawCity').hidden=!many;document.querySelector('.draws').classList.toggle('many',many);if(many){const nx=CITY[(S.ci+1)%S.cities.length];$('drawCityN').textContent=nx;$('drawCity').setAttribute('aria-label','다른 도시 보기, 다음은 '+nx)}}
  $('segs').innerHTML=S.slots.map((s,i)=>`<span title="${IND[i]}${s.b?' · '+GN[s.b.g]:''}"${s.b?` style="background:${GC[s.b.g]}"`:''}></span>`).join('');
  $('est').innerHTML=`<span>${S.cities.length>1?'전체 일매출':'일매출'} <b>${won(dayRev())}</b></span><span>${S.cities.length>1?'전체 월지출':'월지출'} <b>${won(monthBill())}</b></span>${S.opened<10?`<span>다음 칸 <b>${slotCost()?won(slotCost()):'무료'}</b></span>`:''}<button class="linkbtn" data-a="lmToggle" aria-label="랜드마크 칸 ${S.lmShow?'숨기기':'보기'}" aria-expanded="${S.lmShow?'true':'false'}">랜드마크${S.cities[S.ci].lm?' 완공':''} ${S.lmShow?'▴':'▾'}</button>`;
  // 도시 칸
  {const c=!!S.compact,b=$('cmpbtn');$('slots').classList.toggle('cmp',c);b.textContent=c?'그림 보기 ▾':'작게 보기 ▴';b.setAttribute('aria-pressed',c);b.setAttribute('aria-label',c?'건물 그림 다시 보기':'건물 그림을 숨겨 도시 칸을 작게 보기')}
  $('slots').innerHTML=S.slots.map((s,i)=>{
    const sel=S.sel===i?' sel':'';
    if(!s.open)return `<button class="slot lock${sel}" data-a="sel" data-i="${i}" aria-label="${IND[i]} 칸, 잠김">${LOCK}<span>${IND[i]}</span></button>`;
    if(!s.b)return `<button class="slot empty${sel}" data-a="sel" data-i="${i}" aria-label="${IND[i]} 칸, 비어 있음"><span>${IND[i]}</span><b>+</b></button>`;
    const b=s.b,kind=x=>chApt(x.c)===i?['m','주','주 적성']:chSub(x.c)===i?['s','부','부 적성']:['a','×','일할 수 없음'];
    const p=Array.from({length:STAFF[b.g]},(_,j)=>{if(j>=b.staff.length)return `<i class="p e" style="--c:${GF[b.g]}"></i>`;const k=kind(b.staff[j]);return `<i class="p ${k[0]}${wanted(b.staff[j].c,b)?' w':''} g${b.staff[j].g}" style="--c:${GC[b.staff[j].g]}">${wanted(b.staff[j].c,b)?'★':k[1]}</i>`}).join('');
    const who=b.staff.map(x=>kind(x)[2]).join(', '),os=b.opts||[];
    const q=Array.from({length:OSLOT[b.g]},(_,j)=>os[j]?`<i class="q g${os[j].g}" style="--c:${GC[os[j].g]}">${fit(os[j],b)===2?'★':''}</i>`:`<i class="q e" style="--c:${GF[b.g]}"></i>`).join('');
    return `<button class="slot${sel}" data-a="sel" data-i="${i}" style="background:${tint(b.g,.16)};border:2.5px solid ${GC[b.g]}" aria-label="${IND[i]} 칸, ${GN[b.g]} ${BLD[i][b.k]}, 직원 ${b.staff.length}명${who?' ('+who+')':''}${OSLOT[b.g]?', 옵션 '+os.length+'/'+OSLOT[b.g]:''}"><span style="color:${GF[b.g]}">${IND[i]}</span><span class="sart">${bimg(i,b.k,48,40)||HOUSE(GF[b.g])}</span><b>${BLD[i][b.k]}</b><em>${p}</em>${q?`<em class="o">${q}</em>`:''}</button>`;
  }).join('');
  {const c=S.cities[S.ci],n=legends(),nm=LM[S.ci];
    const lmShow=S.lmShow||n===10&&!c.lm;$('lm').hidden=!lmShow;
    $('lm').className='lm'+(c.lm?' done':n===10?' ready':'');
    $('lm').innerHTML=`${LMICON}<span><b>랜드마크 · ${nm}</b><small>${c.lm?'완공 · 건물 매출 +50%, 재산세 면제':'10칸이 모두 전설이면 지을 수 있습니다 · 매출 +50%, 재산세 면제'}</small></span>${c.lm?'<i>완공</i>':n===10?`<button class="chip goldchip" data-a="lm" ${S.cash>=LM_COST?'':'disabled'}>짓기 · ${wonS(LM_COST)}</button>`:`<i>${LOCK} 전설 ${n}/10</i>`}`}
  // 선택한 칸
  let h='';
  if(S.sel!=null){
    const i=S.sel,s=S.slots[i];
    if(!s.open){const cost=slotCost(),okk=S.cash>=0&&S.cash>=cost;
      h=`<div class="ptitle"><h2>${IND[i]} 칸</h2>${chip('잠김')}</div><p class="muted">칸을 열면 ${IND[i]} 건물을 한 채 배치할 수 있습니다.</p><button class="btn pri" data-a="open" ${okk?'':'disabled'}>칸 열기 · ${cost?won(cost):'무료'}</button>${okk?'':'<p class="muted">돈이 모자랍니다.</p>'}`;
    }else if(!s.b){
      h=''; // 빈 칸은 창을 띄우지 않음: 건물 카드를 바로 끌어다 놓을 수 있게
    }else{
      const b=s.b;
      const st=b.staff.map((x,j)=>rcard(x,'staff',`data-a="viewStaff" data-j="${j}"`,(chApt(x.c)===b.i?'주 적성':chSub(x.c)===b.i?'부 적성 0.7배':'일할 수 없음')+(wanted(x.c,b)?' ★':''))).join('')+Array.from({length:STAFF[b.g]-b.staff.length},()=>'<span class="staff none">빈 자리</span>').join('');
      const sb=sellBonus(b),vb=saveBonus(b),fxs=[sb?`장사꾼 매출 +${Math.round(sb*100)}%`:'',vb?`살림꾼 유지비 −${Math.round(vb*100)}%`:''].filter(Boolean).join(' · ');
      h=`<div class="ptitle"><h2>${BLD[b.i][b.k]}</h2>${chip(IND[b.i])}${chip(GN[b.g],b.g)}${chip(TYPE[b.k])}</div><p class="wantline">★ 찾는 인재 <b>${TRAIT[wantOf(b.i,b.k)]}</b> · 주 적성이면 능력 +30%, 월급 절반</p>
      <div class="kv"><span>하루 매출 <b>${won(bRev(b))}</b><i class="dl" data-d="0"></i></span><span>하루 유지비 <b>${won(bUp(b))}</b><i class="dl" data-d="1"></i></span><span>하루 월급 <b>${won(b.staff.reduce((s,x)=>s+salaryAt(x,b),0))}</b><i class="dl" data-d="2"></i></span></div>${fxs?`<p class="muted fxs">${fxs}</p>`:''}
      <div class="staffs">${st}</div>${OSLOT[b.g]?`<div class="oslots">${(b.opts||[]).map((o,j)=>`<button class="oslot" data-a="unequip" data-j="${j}" style="--gc:${GC[o.g]}" aria-label="${OPTN[o.i][o.k][o.j]} 빼기">${oicon(o,24)}<span><b>${OPTN[o.i][o.k][o.j]}${fit(o,b)>1?' ×'+fit(o,b):''}</b><small>${oeff(o,fit(o,b))}</small></span></button>`).join('')}${Array.from({length:OSLOT[b.g]-(b.opts||[]).length},()=>'<span class="oslot none">옵션 칸</span>').join('')}</div>${setBonus(b)?`<p class="muted fxs">세트 완성 매출 +${pct(setBonus(b))}</p>`:''}`:''}${OSLOT[b.g]?`<p class="muted fxs">${optTotal()>=OMAX?'옵션 보관함이 가득 차서 뽑기에서 옵션 카드가 나오지 않습니다':'뽑기에서 이 건물의 옵션 카드가 나올 수 있습니다 · 옵션이 나올 확률 '+pct(optChance())}</p>`:''}${fameOf(b)?`<p class="muted fxs">도시 명성으로 매출 +${pct(fameOf(b))}</p>`:''}
      <p class="muted tipline"><span>${RN[b.g]}까지 일할 수 있습니다.</span><button class="linkbtn" data-a="tip" aria-expanded="${S.tip?'true':'false'}">조작법 ${S.tip?'접기':'보기'}</button></p>
      ${S.tip?`<ul class="tips"><li>주민 카드를 빈 자리나 직원 위에 끌어다 놓으면 배치·교체됩니다.</li><li>직원을 누르면 카드가 보이고, 끌어서 다른 건물이나 아래로 옮길 수 있습니다.</li><li>건물을 회수하려면 위 칸의 건물을 아래로 끌어내립니다.</li></ul>`:''}`;
    }
  }
  $('panel').innerHTML=h?'<button class="pclose" data-a="closePanel" aria-label="건물 정보 닫기">×</button>'+h:'';$('panel').hidden=!h;$('pg-city').classList.toggle('peek',!!h);
  // 손패
  const rt=resTotal(),bt=bldTotal(),showO=!!S.gotOpt||optTotal()>0||placed().some(b=>(b.opts||[]).length||b.g>=1);if(!showO&&S.tab==='o')S.tab='r';
  $('tabs').innerHTML=`<button data-a="tab" data-t="r" class="${S.tab==='r'?'on':''}">주민 <small${rt>rmax()?' style="color:#D03A3A;font-weight:700"':''}>${rt}/${rmax()}</small></button><button data-a="tab" data-t="b" class="${S.tab==='b'?'on':''}">건물 <small>${bt}/${bmax()}</small></button>${showO?`<button data-a="tab" data-t="o" class="${S.tab==='o'?'on':''}">옵션 <small>${optTotal()}/${OMAX}</small></button>`:''}`;$('tabs').style.gridTemplateColumns=`repeat(${showO?3:2},minmax(0,1fr))`;
  $('sortbtn').hidden=S.tab!=='r'||rt<2;$('sortbtn').textContent=['직급순','업종순','특기순'][S.sort||0];$('sortbtn').setAttribute('aria-label','주민 정렬 바꾸기, 지금 '+['직급순','업종순','특기순'][S.sort||0]);
  let cards='',ready='';
  const inTray=(k,x)=>S.tray.some(t=>t.key===k&&t.n===x),onTray=id=>S.tray.some(t=>t.id===id);
  if(S.tab==='r'){
    const so=S.sort||0,tk=x=>{const t=chTrait(x.c);return t?t.t:9},base=(p,q)=>q.g-p.g||chApt(p.c)-chApt(q.c)||p.c-q.c||p.id-q.id;
    const rs=S.rs.slice().sort(so===1?(p,q)=>chApt(p.c)-chApt(q.c)||base(p,q):so===2?(p,q)=>tk(p)-tk(q)||base(p,q):base),grp={};
    for(const x of rs){if(x.lock)continue;const k=x.g+'-'+chApt(x.c);(grp[k]=grp[k]||[]).push(x)}
    // 빠른 버튼은 특기 없는 싼 주민부터 재료로 고릅니다
    const cheap=l=>l.slice().sort((p,q)=>chTier(p.c)-chTier(q.c)).map(x=>x.id);
    // 건물 짓기: 주 적성이든 부 적성이든 그 업종에서 일할 수 있는 인턴 5명 (주 적성, 싼 주민부터)
    for(let gr=0;gr<5;gr++)for(let a=0;a<10;a++){const l=rs.filter(x=>!x.lock&&x.g===gr&&canWork(x.c,a)).sort((p,q)=>(chApt(q.c)===a)-(chApt(p.c)===a)||chTier(p.c)-chTier(q.c));
      if(l.length>=5)ready+=`<button class="rchipbtn" data-a="fill" data-t="r" data-ids="${l.slice(0,5).map(x=>x.id).join(',')}" title="${RN[gr]} 5명으로 ${GN[gr]} ${IND[a]} 건물 짓기" aria-label="${RN[gr]} 5명으로 ${GN[gr]} ${IND[a]} 건물 짓기">${gr?GN[gr]+' ':''}${IND[a]} 건물</button>`}
    for(const k in grp){const [gr,a]=k.split('-').map(Number),l=grp[k];
      if(l.length>=3&&gr<4)ready+=`<button class="rchipbtn" data-a="fill" data-t="r" data-ids="${cheap(l).slice(0,3).join(',')}" title="${IND[a]} ${RN[gr]} 합치기" aria-label="${IND[a]} ${RN[gr]} 합치기">${IND[a]} ${RN[gr]}</button>`}
    const wb=S.sel!=null&&S.slots[S.sel].b;
    cards=grouped('r',rs.map(x=>({g:chApt(x.c),gr:x.g,h:rcard(x,(onTray(x.id)?'used':'')+(S.last===x.id?' new':'')+(wb?(canWork(x.c,wb.i)&&x.g<=wb.g?(wanted(x.c,wb)?' star':''):' cant'):(here().some(b=>wanted(x.c,b))?' star':'')),`data-a="tap" data-t="r" data-id="${x.id}"`,apts(x.c))})))||'<p class="muted wide">주민이 없습니다. 아래에서 카드를 뽑으세요.</p>';
  }else if(S.tab==='o'){
    const ks=Object.keys(S.oh).sort((p,q)=>{const a=oparse(p),b=oparse(q);return a.i-b.i||a.k-b.k||a.j-b.j||b.g-a.g});
    const wb=S.sel!=null&&S.slots[S.sel].b;
    {const grp={};for(const key of ks){const o=oparse(key);if(o.g>=4)continue;const gk=o.i+'-'+o.k+'-'+o.g,a=grp[gk]=grp[gk]||[];for(let x=lockN('o',key);x<S.oh[key];x++)a.push(key+':'+x)}
      for(const gk in grp){const a=grp[gk];if(a.length<3||new Set(a.map(s=>s.split(':')[0])).size<2)continue;const p=gk.split('-').map(Number);ready+=`<button class="rchipbtn" data-a="fill" data-t="o" data-ks="${a.slice(0,3).join(',')}" title="${BLD[p[0]][p[1]]} 옵션 합치기" aria-label="${GN[p[2]]} ${BLD[p[0]][p[1]]} 옵션 3장 합치기">${BLD[p[0]][p[1]]}</button>`}}
    // 빠른 합치기 더: 같은 업종 3장(그 업종 카드가 나옴), 등급만 같은 3장(무작위). 놓지 않은 건물의 옵션부터 재료로 고릅니다
    {const on=new Set(placed().map(b=>b.i+'-'+b.k)),free=[];for(const key of ks){const o=oparse(key);if(o.g>=4)continue;for(let x=lockN('o',key);x<S.oh[key];x++)free.push({key,x,o,use:on.has(o.i+'-'+o.k)?1:0})}
      free.sort((p,q)=>p.use-q.use);const pick=l=>l.slice(0,3).map(c=>c.key+':'+c.x).join(','),bySame=l=>{const m={};for(const c of l){const k=c.o.i+'-'+c.o.k;m[k]=(m[k]||0)+1}return Object.values(m).some(v=>v>=3)};
      for(let g=0;g<4;g++){const G=free.filter(c=>c.o.g===g);let ind=false;
        for(let a=0;a<10;a++){const l=G.filter(c=>c.o.i===a);if(l.length>=3&&!bySame(l)){ind=true;ready+=`<button class="rchipbtn" data-a="fill" data-t="o" data-ks="${pick(l)}" title="${IND[a]} 옵션 3장 합치기" aria-label="${GN[g]} ${IND[a]} 옵션 3장 합치기, ${IND[a]} 옵션이 나옴">${g?GN[g]+' ':''}${IND[a]} 옵션</button>`}}
        if(G.length>=3&&!ind&&!bySame(G))ready+=`<button class="rchipbtn" data-a="fill" data-t="o" data-ks="${pick(G)}" title="${GN[g]} 옵션 3장 섞어 합치기" aria-label="${GN[g]} 옵션 3장 섞어 합치기, 무작위 옵션이 나옴">${GN[g]} 옵션 섞기</button>`}}
    cards=grouped('o',ks.flatMap(key=>{const o=oparse(key),n=S.oh[key],f=wb?fit(o,wb):0,cant=wb&&!!optWhy(o,wb);
      if(n-lockN('o',key)>=3&&o.g<4)ready+=`<button class="rchipbtn" data-a="fill" data-t="o" data-k="${key}" title="${OPTN[o.i][o.k][o.j]} 합치기" aria-label="${OPTN[o.i][o.k][o.j]} 합치기">${OPTN[o.i][o.k][o.j]}</button>`;
      return Array.from({length:n},(_,x)=>`<button class="card ocard${inTray(key,x)?' used':''}${S.last===key&&x===n-1?' new':''}${cant?' cant':f>1?' star':''}${x<lockN('o',key)?' lk':''}" style="--gc:${GC[o.g]}" data-a="tap" data-t="o" data-k="${key}" data-n="${x}" aria-label="${GN[o.g]} 옵션 ${OPTN[o.i][o.k][o.j]}, ${IND[o.i]} ${BLD[o.i][o.k]}, ${OEF[OPTE[o.i][o.k][o.j]]} 효과${inTray(key,x)?', 작업대에 올라감':''}${x<lockN('o',key)?', 잠김':''}">${x<lockN('o',key)?LKB:''}<span class="art" style="background:${tint(o.g,.18)}">${oicon(o,48)}</span><span class="meta"><b>${OPTN[o.i][o.k][o.j]}</b><small class="oi">${IND[o.i]}</small><small>${BLD[o.i][o.k]}</small></span></button>`).map(h=>({g:o.i,gr:o.g,h}))}))||'<p class="muted wide">옵션 카드가 없습니다. 고급 이상 건물을 놓으면 뽑기 10번에 1번꼴로 나옵니다.</p>';
  }else{
    const ks=Object.keys(S.bh).map(k=>k.split('-').map(Number)).sort((p,q)=>p[0]-q[0]||q[2]-p[2]||p[1]-q[1]);
    const seen=new Set();
    // 업종이 섞여도 같은 등급 3장이면 합칠 수 있음: 장수가 적은 업종의 카드부터 골라, 같은 업종 3장 묶음은 남겨 둠
    for(let gr=0;gr<4;gr++){const l=[];for(const [i,k,g2] of ks){if(g2!==gr)continue;const key=bk(i,k,g2);for(let x=lockN('b',key);x<S.bh[key];x++)l.push({i,s:key+':'+x})}
      const cnt={};l.forEach(c=>cnt[c.i]=(cnt[c.i]||0)+1);l.sort((p,q)=>cnt[p.i]-cnt[q.i]);const pick=l.slice(0,3);
      if(pick.length===3&&new Set(pick.map(c=>c.i)).size>1)ready+=`<button class="rchipbtn" data-a="fill" data-t="b" data-ks="${pick.map(c=>c.s).join(',')}" title="${GN[gr]} 건물 3장 합치기, 업종은 무작위" aria-label="${GN[gr]} 건물 3장 합치기, 나오는 업종은 무작위">${GN[gr]} 3장</button>`}
    cards=grouped('b',ks.flatMap(([i,k,gr])=>{const key=bk(i,k,gr),n=S.bh[key],has=SPR.b[i+'-'+k];
      const grp=ks.filter(q=>q[0]===i&&q[2]===gr).reduce((s,q)=>s+S.bh[bk(q[0],q[1],q[2])]-lockN('b',bk(q[0],q[1],q[2])),0);
      if(grp>=3&&gr<4&&!seen.has(i+'-'+gr)){seen.add(i+'-'+gr);ready+=`<button class="rchipbtn" data-a="fill" data-t="b" data-i="${i}" data-g="${gr}" title="${GN[gr]} ${IND[i]} 건물 합치기" aria-label="${GN[gr]} ${IND[i]} 건물 합치기">${IND[i]} ${GN[gr]}</button>`}
      return Array.from({length:n},(_,x)=>`<button class="card${inTray(key,x)?' used':''}${S.last===key&&x===n-1?' new':''}${x<lockN('b',key)?' lk':''}" style="--gc:${GC[gr]}" data-a="tap" data-t="b" data-k="${key}" data-n="${x}" aria-label="${GN[gr]} ${BLD[i][k]}${inTray(key,x)?', 작업대에 올라감':''}${x<lockN('b',key)?', 잠김':''}">${x<lockN('b',key)?LKB:''}<span class="art${has?' pic bp':''}" style="background:${tint(gr,.18)};color:${GF[gr]}">${bimg(i,k,96,80)||BLD[i][k]}</span><span class="meta"><b style="color:${GF[gr]}">${has?BLD[i][k]:GN[gr]}</b><small>${has?GN[gr]+' · ':''}${IND[i]} · ${TYPE[k]}</small></span></button>`).map(h=>({g:i,gr,h}))}))||'<p class="muted wide">건물이 없습니다. 같은 적성 주민 5명을 작업대에 올리면 지을 수 있습니다.</p>';
  }
  {const R=$('ready'),keep=R.scrollLeft;R.innerHTML=ready;$('readybar').hidden=!ready;R.scrollLeft=keep;arrows()}$('hand').classList.toggle('five',S.tab==='r');$('hand').classList.toggle('four',S.tab==='o');
  $('hand').innerHTML=cards;
  // 작업대
  const T=S.tray;let t='';
  if(T.length){
    const items=T.map((x,j)=>{const o=x.t==='r'?res(x.id):x,gr=o.g;return `<button class="tchip" data-a="untray" data-j="${j}" style="background:${tint(gr,.2)};color:${GF[gr]};border:2px solid ${GC[gr]}" aria-label="작업대에서 빼기">${x.t==='r'?chName(o.c)+' · '+IND[chApt(o.c)]+' '+RN[gr]:x.t==='o'?GN[gr]+' '+OPTN[x.i][x.k][x.j]:GN[gr]+' '+BLD[x.i][x.k]}</button>`}).join('');
    let acts='';
    if(T[0].t==='r'){
      const mixed=T.length===5&&!c.sameG,up=c.build&&c.bg>0;
      acts=`<button class="btn pri" data-a="merge" ${c.merge?'':'disabled'}>합치기</button>${c.build?c.inds.map(i=>`<button class="btn pri" data-a="build" data-i="${i}">${c.inds.length>1?IND[i]+' 짓기':'건물 짓기'}</button>`).join(''):'<button class="btn pri" disabled>건물 짓기</button>'}`;
      t=`<div class="titems">${items}</div><div class="tacts">${acts}<button class="btn sec" data-a="clearTray">전체 취소</button></div>${(S.hq>=2&&c.merge)||(S.hq>=3&&c.build)?`<div class="tacts prem">${S.hq>=2&&c.merge?`<button class="btn gold" data-a="askTrain">연수 합치기 · ${wonS(TRAIN[trayRes()[0].g+1])}</button>`:''}${S.hq>=3&&c.build?c.inds.map(i=>`<button class="btn gold" data-a="askPlan" data-i="${i}">${c.inds.length>1?IND[i]+' ':''}지정 건축 · ${wonS(PLAN[c.bg])}</button>`).join(''):''}</div>`:''}<p class="hint">${mixed?'<b class="warn">건물을 지으려면 5명의 직급이 같아야 합니다.</b>':up?`${RN[c.bg]} 5명으로 지으면 ${GN[c.bg]} 건물이 나옵니다`:'같은 직급 3장은 합치기, 직급이 같고 한 업종에서 일할 수 있는(주·부 적성) 5장은 건물 짓기. 배치는 카드를 도시 칸으로 끌어다 놓으세요'}</p>`;
    }else if(T[0].t==='o'){
      t=`<div class="titems">${items}</div><div class="tacts"><button class="btn pri" data-a="mergeO" ${c.mergeO?'':'disabled'}>합치기</button><button class="btn sec" data-a="clearTray">전체 취소</button></div><p class="hint">${c.mergeO?'합치면 '+GN[T[0].g+1]+' '+(c.oKind==='same'?OPTN[T[0].i][T[0].k][T[0].j]+' 확정':c.oKind==='bld'?BLD[T[0].i][T[0].k]+' 카드 3종 중 하나':c.oKind==='ind'?IND[T[0].i]+' 카드 15종 중 하나':'150종 중 하나')+'가 나옵니다':T.length===3&&T[0].g>=4&&T.every(x=>x.g===4)?'전설 옵션은 더 합칠 수 없습니다':'같은 등급 옵션 3장을 올리면 합칠 수 있습니다. 같은 카드·건물·업종끼리 모을수록 결과가 좁혀집니다'}</p>`;
    }else{
      acts=`<button class="btn pri" data-a="mergeB" ${c.mergeB?'':'disabled'}>합치기</button>`;
      t=`<div class="titems">${items}</div><div class="tacts">${acts}<button class="btn sec" data-a="clearTray">전체 취소</button></div>${S.hq>=3&&c.mergeB?`<div class="tacts prem"><button class="btn gold" data-a="askPlan">지정 건축 · ${wonS(PLAN[T[0].g+1])}</button></div>`:''}<p class="hint">같은 등급 3장은 합치기. 업종이 섞이면 업종도 무작위. 배치는 건물 카드를 그 업종 칸으로 끌어다 놓으세요</p>`;
    }
  }
  $('tray').innerHTML=t;$('tray').hidden=!T.length;
  $('toast').textContent=josa(S.toast||'');
  $('draw1').disabled=$('draw3').disabled=$('drawPick').disabled=rt>=rmax()||!!S.report;$('drawPick').hidden=!(S.hq>=1);document.querySelector('.draws').classList.toggle('three',S.hq>=1);
  renderPages();
  if(S.page==='home'){const el=$('pg-home'),h0=el.innerHTML,h1=josa(h0);if(h1!==h0)el.innerHTML=h1}
  $('cloudline').textContent=cloudLine();{const b=$('cloudbtn'),lg=cloud.st==='login';b.textContent=lg?'번호 넣기':'지금 올리기';b.dataset.a=lg?'codeAsk':'cloudNow';b.disabled=lg?false:cloud.st!=='on'||cloud.busy;$('swaprow').hidden=!(cloud.mode==='sb'&&cloud.st==='on');$('pullrow').hidden=cloud.st!=='on';$('pullbtn').disabled=!!cloud.busy}
  // 모달
  let m='';
  if(S.report){const r=S.report,net=r.rev-r.draw*DRAW-r.bill-(r.hq||0)-(r.mfee||0)-(r.tax||0)-(r.ptax||0);
    m=`<h2>주간 보고서</h2><p class="muted">${r.y}년차 ${r.m}월 ${r.w}주</p><div class="big ${net<0?'neg':'pos'}">${net<0?'−':'+'}${won(Math.abs(net))}</div>
    <div class="rows"><span>건물 매출<b>${won(r.rev)}</b></span><span>카드 뽑기 ${r.draw}장<b>−${won(r.draw*DRAW)}</b></span>${r.hq?`<span>본사 지출<b>−${won(r.hq)}</b></span>`:''}${r.bill?`<span>월말 월급·유지비<b>−${won(r.bill)}</b></span>`:''}${r.yearEnd?`<span>연말 소득세 · 번 돈 ${wonS(r.earned)}의 10%<b>−${won(r.tax)}</b></span><span>연말 재산세 · 시청에 냄<b>−${won(r.ptax||0)}</b></span>`:''}<span>합치기 ${r.merge}회<b>−${won(r.mfee||0)}</b></span><span>지은 건물<b>${r.build}채</b></span><span>보유금<b>${won(r.cash)}</b></span></div>
    <button class="btn pri" data-a="closeReport">다음 주 시작</button>`;
  }else if(S.help){
    m=`<h2>알 거지에서 조만장자 회장까지</h2><p class="muted">서산시의 가게 한 칸에서 시작해 전국으로 넓혀 가는 카드 경영 게임입니다. 주민 이름과 그림은 임시입니다.</p>
    <ol class="help"><li><b>카드 뽑기</b> 한 장에 1,000원. 인턴 한 명이 나오고 시간이 한 칸 흐릅니다. 세 번 뽑으면 하루가 끝나고 매출이 들어옵니다.</li><li><b>옵션 카드</b> 고급 이상 건물을 놓은 뒤부터 뽑기 10번에 1번꼴로 주민 대신 나옵니다. 건물의 옵션 칸에 꽂으면 효과가 붙고(업종이 같고 건물 등급 이하인 옵션만), 제 건물에 꽂으면 2배입니다. 같은 등급 3장을 합치면 한 등급 오릅니다.</li><li><b>시·군과 랜드마크</b> 열 칸이 모두 고급 이상이면 다음 시·군이 열리고 전국 매출이 10% 오릅니다. 시·군이 열릴 때마다 주민 대기실 3명, 건물 보관함 2장이 늘어납니다. 열 칸이 모두 전설이면 랜드마크를 지을 수 있습니다.</li><li><b>합치기 비용</b> 합칠 때 결과물 등급에 따라 돈이 듭니다. 주민과 옵션은 1,000 · 5,000 · 2만 5천 · 12만 5천 원, 건물은 5,000 · 2만 5천 · 12만 5천 · 62만 5천 원입니다. 돈이 모자라면 합칠 수 없습니다. 건물 짓기는 무료입니다.</li><li><b>세금</b> 한 해(336일)가 끝나면 두 가지를 냅니다. 소득세는 그 해에 번 돈(건물 매출 − 월급·유지비)의 10%이고, 적자인 해는 없습니다. 재산세는 시청에 내는 돈으로, 건물 한 채마다 일반 10만 · 고급 50만 · 희귀 250만 · 영웅 1,250만 · 전설 6,250만 원입니다. 직원이 없어도 내고, 랜드마크를 지은 시·군은 면제입니다. 본사 화면에서 예정 금액을 볼 수 있습니다.</li><li><b>카드 보기</b> 카드를 누르면 크게 보입니다.</li><li><b>작업대</b> 카드를 아래 작업대로 끌어다 놓거나, 카드를 눌러 "작업대에 올리기"를 고릅니다. 카드 목록 위의 빠른 버튼도 쓸 수 있습니다.</li><li><b>합치기</b> 같은 직급 주민 3장 → 한 직급 위 1장. 적성이 모두 같으면 그 적성이 유지됩니다.</li><li><b>건물 짓기</b> 직급이 같고 한 업종에서 일할 수 있는 주민 5장 → 그 업종 건물 1장(종류는 무작위). 건물 등급은 재료의 직급을 따릅니다. 인턴 5명은 일반, 사원 5명은 고급, 사장 5명은 전설입니다. 주 적성이든 부 적성이든 그 업종이면 재료가 됩니다. 두 업종이 다 되면 고를 수 있습니다.</li><li><b>배치</b> 카드를 끌어다 도시 칸에 놓습니다. 건물은 그 업종 칸에, 주민은 건물에. 되돌릴 때는 직원이나 건물을 아래로 끌어내립니다. 건물 등급보다 높은 직급은 못 들어갑니다.</li><li><b>주 적성과 부 적성</b> 주민은 주 적성 업종(능력 그대로)과 부 적성 업종(능력 0.7배)의 건물에만 들어갑니다. 그 밖의 업종에는 배치할 수 없습니다.</li><li><b>건물 합치기</b> 같은 등급 3장 → 한 등급 위 1장. 같은 업종끼리면 그 업종으로, 업종이 섞이면 무작위 업종으로 나옵니다.</li><li><b>건물이 찾는 인재</b> 건물마다 반기는 특기가 하나씩 있습니다. 주 적성이 그 업종이고 그 특기를 가진 주민을 넣으면 능력이 30% 오르고 월급이 절반이 됩니다. 주민 카드를 크게 보면 잘 맞는 건물이 적혀 있습니다. 건물 정보를 열면 대기실에서 맞는 주민에 ★이 붙고, 들어갈 수 없는 주민은 흐려집니다.</li><li><b>특기와 월급</b> 주민마다 특기와 월급이 다릅니다. 장사꾼은 매출을 올리고, 살림꾼은 유지비를 줄이고, 선배는 직급이 낮은 동료를 강하게 하고, 단짝은 동료가 있으면 강해지고, 한 우물은 부 적성이 없는 대신 주 적성에서 강합니다. 특기가 없는 주민은 월급이 쌉니다.</li><li><b>옵션 카드</b> 건물의 옵션 칸에 꽂는 카드입니다. 옵션 칸이 있는 건물(고급 이상)을 하나라도 놓으면 뽑기 한 장마다 10% 확률로 주민 대신 나오고, 내가 놓은 건물의 옵션만 나옵니다(보관 30장이 꽉 차면 주민이 나옵니다). 그 카드를 만든 건물에 꽂으면 효과가 2배, 같은 업종이면 1.5배입니다. 옵션 칸은 고급·희귀 1칸, 영웅 2칸, 전설 3칸입니다.</li><li><b>월말</b> 84장마다 월급과 유지비를 냅니다.</li><li><b>본사</b> 돈을 모아 본사를 키우면 직함이 오르고, 업종을 골라 뽑기·주민을 골라 승급·건물 종류 고르기 같은 기능이 열립니다.</li><li><b>목표</b> 10칸 모두 고급 이상 건물로 채우기.</li></ol>
    <p class="muted">진행은 이 기기에 바로 저장됩니다. ${cloud.st==='login'?'4자리 번호를 넣으면 서버에도 저장되어 다른 기기에서 이어 할 수 있습니다.':cloud.st==='on'?'서버에도 하루가 끝날 때마다 저장됩니다.':'설정에서 저장을 내보내고 불러올 수 있습니다.'}</p>${cloud.st==='login'?'<div class="row"><button class="btn sec" data-a="helpCode">번호 넣기</button><button class="btn pri" data-a="closeHelp">시작하기</button></div>':'<button class="btn pri" data-a="closeHelp">시작하기</button>'}`;
  }else if(S.choose&&S.choose.k==='pick'){
    m=`<h2>지정 채용</h2><p class="muted">뽑을 업종을 고르세요. 한 장에 ${won(PICK)}이고, 보통 뽑기처럼 시간이 한 칸 흐릅니다.</p><div class="igrid">${IND.map((n,i)=>`<button class="ibtn" data-a="doPick" data-i="${i}" ${S.cash>=PICK?'':'disabled'}>${n}</button>`).join('')}</div>${S.cash>=PICK?'':'<p class="muted warn">돈이 모자랍니다.</p>'}<button class="btn sec" data-a="cancelChoose">취소</button>`;
  }else if(S.choose&&S.choose.k==='train'&&c.merge){
    const R=trayRes(),cost=TRAIN[R[0].g+1];
    m=`<h2>연수 합치기</h2><p class="muted">남길 주민을 고르세요. 그 주민이 특기와 적성 그대로 ${RN[R[0].g+1]}이(가) 됩니다. 나머지 두 명은 사라집니다. 비용 ${wonS(cost)}.</p><div class="chs">${R.map(x=>rcard(x,'',`data-a="doTrain" data-id="${x.id}" ${S.cash>=cost?'':'disabled'}`,apts(x.c))).join('')}</div>${S.cash>=cost?'':'<p class="muted warn">돈이 모자랍니다.</p>'}<button class="btn sec" data-a="cancelChoose">취소</button>`;
  }else if(S.choose&&S.choose.k==='plan'&&(c.build||c.mergeB)){
    const isR=S.tray[0].t==='r',i=isR?(S.choose.i!=null?S.choose.i:c.inds[0]):S.tray[0].i,gr=isR?c.bg:S.tray[0].g+1,cost=PLAN[gr];
    if(isR)m=`<h2>지정 건축</h2><p class="muted">${GN[gr]} ${IND[i]} 건물 중 원하는 종류를 고르세요. 비용 ${wonS(cost)}.</p><div class="klist">${[0,1,2,3,4].map(k=>`<button class="kbtn" data-a="doPlan" data-k="${k}" ${S.cash>=cost?'':'disabled'}><b>${BLD[i][k]}</b><small>${TYPE[k]} · 매출 ${RM[k]}배 · 유지비 ${UM[k]}배${S.dexB[i+'-'+k]==null?' · 도감에 없음':''}</small></button>`).join('')}</div>${S.cash>=cost?'':'<p class="muted warn">돈이 모자랍니다.</p>'}<button class="btn sec" data-a="cancelChoose">취소</button>`;
    else{const T=S.tray,inds=[...new Set(T.map(x=>x.i))],idn=inds.length===1&&T.every(x=>x.k===T[0].k);
      m=`<h2>지정 건축</h2><p class="muted">${idn?`같은 건물 3장이라 ${GN[gr]} ${BLD[T[0].i][T[0].k]}(으)로 정해져 있습니다.`:`올린 건물의 업종 중 하나를 고르세요. 그 업종의 ${GN[gr]} 건물 5종 중 하나가 무작위로 나옵니다.`} 비용 ${wonS(cost)}.</p><div class="klist">${inds.map(j=>`<button class="kbtn" data-a="doPlan" data-i="${j}" ${S.cash>=cost?'':'disabled'}><b>${IND[j]}</b><small>올린 카드: ${T.filter(x=>x.i===j).map(x=>BLD[x.i][x.k]).join(', ')}</small></button>`).join('')}</div>${S.cash>=cost?'':'<p class="muted warn">돈이 모자랍니다.</p>'}<button class="btn sec" data-a="cancelChoose">취소</button>`}
  }else if(S.sure){
    m=`<h2>정말 버릴까요?</h2><p class="muted">${S.sure.msg}</p><p class="muted">버린 카드는 되돌릴 수 없습니다.</p><div class="row"><button class="btn sec" data-a="sureNo">취소</button><button class="btn pri" data-a="sureYes">버리기 ${won(S.sure.fee)}</button></div>`;
  }else if(cloudAsk){
    m=cloudAsk.manual?`<h2>서버 저장 불러오기</h2><div class="rows"><span>서버 저장<b>${dayS(cloudAsk.n)}</b></span><span>올린 때<b>${whenS(cloudAsk.at)}</b></span><span>이 기기<b>${dayS(S.n)}</b></span></div><p class="muted">불러오면 이 기기의 진행이 서버 저장으로 바뀝니다. 되돌릴 수 없습니다.</p><div class="row"><button class="btn sec" data-a="cloudCancel">취소</button><button class="btn pri" data-a="cloudLoad">불러오기</button></div>`:`<h2>서버에 더 진행된 저장이 있습니다</h2><div class="rows"><span>서버 저장<b>${dayS(cloudAsk.n)}</b></span><span>올린 때<b>${whenS(cloudAsk.at)}</b></span><span>이 기기<b>${dayS(S.n)}</b></span></div><p class="muted">이 기기 것을 고르면, 다음에 하루가 끝날 때 서버 저장이 이 기기 것으로 바뀝니다.</p><div class="row"><button class="btn sec" data-a="cloudKeep">이 기기 것으로</button><button class="btn pri" data-a="cloudLoad">서버 저장 불러오기</button></div>`;
  }else if(codeUI){
    m=`<h2>번호 넣기</h2><p class="muted">4자리 번호를 넣으면 진행이 서버에 저장되고, 같은 번호로 다른 기기에서 이어 할 수 있습니다.</p><label class="codelab" for="codeIn">번호 4자리</label><input id="codeIn" class="codein" type="tel" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="0000" ${codeUI.busy?'disabled':''}><p class="muted" role="status" style="min-height:18px">${codeUI.msg||''}</p><div class="row"><button class="btn sec" data-a="codeClose">닫기</button><button class="btn pri" data-a="codeGo" ${codeUI.busy?'disabled':''}>확인</button></div>`;
  }else if(io){
    m=io.t==='out'?`<h2>저장 내보내기</h2><p class="muted">아래 글자를 모두 복사해 안전한 곳에 보관하세요. 다른 기기의 "저장 불러오기"에 붙여 넣으면 이어서 할 수 있습니다.</p><textarea id="ioText" class="iotext" readonly aria-label="저장 코드">${io.code}</textarea><p class="muted" role="status">${io.msg||''}</p><div class="row"><button class="btn sec" data-a="ioClose">닫기</button><button class="btn pri" data-a="ioCopy">복사</button></div>`
     :`<h2>저장 불러오기</h2><p class="muted">내보낸 글자를 붙여 넣으세요. 지금 이 기기의 진행은 지워집니다.</p><textarea id="ioText" class="iotext" aria-label="저장 코드 붙여 넣기" placeholder="HS2.로 시작하는 글자"></textarea><p class="muted" role="alert" style="color:#D03A3A">${io.msg||''}</p><div class="row"><button class="btn sec" data-a="ioClose">취소</button><button class="btn pri" data-a="ioLoad">불러오기</button></div>`;
  }else if(S.ask){
    m=`<h2>새 게임</h2><p class="muted">지금까지의 진행이 지워집니다.</p><div class="row"><button class="btn sec" data-a="cancelNew">취소</button><button class="btn pri" data-a="doNew">새로 시작</button></div>`;
  }
  // 카드 크게 보기
  let dv='';
  if(S.view){const v=S.view,isR=v.t==='r',o=isR?(v.dex!=null?{id:0,c:v.dex,g:S.dexC[v.dex]}:v.staff!=null?S.slots[S.sel].b.staff[v.staff]:res(v.id)):null;
    const on=isR?(v.staff==null&&S.tray.some(x=>x.id===v.id)):S.tray.some(x=>x.key===v.key&&x.n===v.n),isO=v.t==='o',gr=isR?o.g:+v.key.split('-')[isO?3:2],eb=isO&&S.sel!=null&&S.slots[S.sel].b,canEq=eb&&(eb.opts||[]).length<OSLOT[eb.g];
    const full=!on&&S.tray.length&&S.tray[0].t===v.t&&S.tray.length>=(isR?5:3),lkd=v.dex==null&&!v.dexo&&v.staff==null&&isLocked(v.t,isR?v.id:v.key,v.n);
    const acts=v.dex!=null||v.dexo?'':v.staff!=null?`<button class="btn pri" data-a="dBack">대기실로 돌려보내기</button>`
      :(lkd?'<p class="lknote">잠긴 카드는 합치기, 짓기, 버리기에서 빠집니다.</p>':on?`<button class="btn pri" data-a="dRemove">작업대에서 내리기</button>`:`<button class="btn pri" data-a="dAdd" ${full?'disabled':''}>${full?'작업대가 가득 찼습니다':'작업대에 올리기'}</button>`)+(canEq&&!on?`<button class="btn pri" data-a="dEquip">${BLD[eb.i][eb.k]}에 꽂기</button>`:'')+`<button class="btn sec lkbtn" data-a="dLock" aria-pressed="${lkd}">${LOCK}${lkd?'잠금 풀기':'잠그기'}</button>`+(lkd?'':`<button class="btn sec" data-a="dDiscard">버리기 ${won(DISC[gr])}</button>`);
    dv=cardHtml(isR?{k:'r',id:o.id,c:o.c,g:o.g}:{k:isO?'o':'b',key:v.key},false)+`<div class="dacts">${acts}<button class="btn ghostbtn" data-a="dClose">닫기</button></div>`}
  $('detail').innerHTML=dv;$('detail').hidden=!dv;
  $('modal').innerHTML=m?`<div class="sheet" role="dialog" aria-modal="true">${josa(m)}</div>`:'';$('modal').hidden=!m;
}
// ===== 홈, 지도, 도감 화면 =====
const KR=['인천','서울','경기','강원','충남','세종','충북','경북','전북','대전','대구','울산','광주','전남','경남','부산','','제주'];
const CN=['','당진','아산','천안','태안','서산','예산','공주','홍성','청양','계룡','금산','보령','서천','부여','논산'];
function renderPages(){
  const pg=S.page||'city';
  for(const p of['city','home','map','dex','set'])$('pg-'+p).hidden=p!==pg;
  document.querySelectorAll('#nav button').forEach(b=>{const on=b.dataset.p===pg;b.classList.toggle('on',on);b.setAttribute('aria-current',on?'page':'false')});
  const g=goal(),rev=dayRev(),bill=monthBill();
  if(pg==='home'){
    const wk=S.week.rev-S.week.draw*DRAW-(S.week.hq||0)-(S.week.mfee||0),staff=placed().reduce((s,b)=>s+b.staff.length,0);
    const top=placed().map(b=>[b,bRev(b)]).sort((p,q)=>q[1]-p[1]).slice(0,3);
    const nx=HQ[S.hq+1],dept=(lv,name,desc,extra)=>`<div class="dept${S.hq>=lv?'':' off'}"><span><b>${name}</b><small>${S.hq>=lv?desc:'본사 '+lv+'단계에서 열립니다'}</small></span>${S.hq>=lv?(extra||'<i>열림</i>'):LOCK}</div>`;
    const hqHtml=`<section class="cardbox hqbox"><div class="hqtop"><span><small>내 직함</small><b>${HQ[S.hq].title}</b></span><span class="hqname">${HQ[S.hq].name}<small>${S.hq} / 6단계</small></span></div>
      ${nx?`<button class="btn gold" data-a="hqUp" ${S.cash>=nx.cost?'':'disabled'}>${nx.name}(으)로 키우기 · ${wonS(nx.cost)}</button><p class="muted">${nx.title}이(가) 되고 ${nx.open}${S.hq+1<5?'이(가) 열립니다':'가 붙습니다'}.</p>`:'<p class="muted">본사는 끝까지 키웠습니다. 전국의 도시는 아직 많이 남아 있습니다.</p>'}
      <div class="depts">${dept(1,'인사팀','지정 채용: 업종을 골라 뽑기. 장당 '+won(PICK)+'. 도시 화면의 "지정" 버튼')}${dept(2,'연수원','지정 합치기: 재료 3명 중 고른 주민이 그대로 승급. 작업대의 "연수 합치기"')}${dept(3,'기획실','지정 건축: 지을 건물 종류를 고르거나, 합칠 때 나올 업종을 고르기. 작업대의 "지정 건축"')}${dept(4,'영업본부',`전국 매출 +${S.sales*3}% (${S.sales} / ${SALES_MAX}단계)`,S.sales<SALES_MAX?`<button class="chip goldchip" data-a="salesUp" ${S.cash>=salesCost(S.sales)?'':'disabled'}>+3% · ${wonS(salesCost(S.sales))}</button>`:'<i>최대</i>')}</div></section>`;
    const A=S.ach||{},achHtml=`<section class="cardbox"><h2>회사 연혁 <small class="achn">${Object.keys(A).length} / ${ACH.reduce((s,a)=>s+a.steps.length,0)+ACH1.length}</small></h2><div class="achrows">${ACH.map(a=>{const d=a.steps.filter((_,k)=>A[a.id+k]!=null).length,nx=d<a.steps.length?achLabel(a,d).slice(a.name.length+1):null,v=a.val();
        return `<div class="achrow"><span><b>${a.name}</b><small>${nx?'다음: '+nx:'모두 달성'}</small></span><i class="achbar" role="img" aria-label="${a.name} ${d} / ${a.steps.length}단계">${a.steps.map((_,k)=>`<u class="${k<d?'on':''}"></u>`).join('')}</i><em>${a.unit==='원'?wonS(Math.max(0,v)):Math.round(v)+a.unit}</em></div>`}).join('')}</div>
      <div class="achfirst">${ACH1.map(a=>`<span class="${A[a.id]!=null?'on':''}">${A[a.id]!=null?'✓ ':''}${a.name}</span>`).join('')}</div><p class="muted">고비를 처음 넘으면 축하 화환과 함께 무작위 카드 한 장을 받습니다.</p></section>`;
    $('pg-home').innerHTML=`<h1>본사</h1>${hqHtml}${achHtml}
    <section class="cardbox"><h2>보유금</h2><div class="hero${S.cash<0?' neg':''}">${won(S.cash)}</div>
      <div class="stats"><span>하루 매출<b>${won(rev)}</b></span><span>월말 지출 예정<b>${won(bill)}</b></span><span>월말까지<b>${84-S.n%84}장</b></span></div><div class="list" style="margin-top:8px"><span>올해 번 돈 (매출 − 월급·유지비)<b>${won(Math.max(0,yr().rev-yr().bill))}</b></span><span>연말 소득세 예정 (10%)<b>−${won(taxDue())}</b></span><span>연말 재산세 예정 (건물 등급별)<b>−${won(propTaxAll())}</b></span><span>연말까지<b>${Math.ceil((YEAR-S.n%YEAR)/3)}일</b></span></div></section>
    <section class="cardbox"><h2>이번 주</h2><div class="list"><span>건물 매출<b>+${won(S.week.rev)}</b></span><span>카드 뽑기 ${S.week.draw}장<b>−${won(S.week.draw*DRAW)}</b></span>${S.week.hq?`<span>본사 지출<b>−${won(S.week.hq)}</b></span>`:''}${S.week.mfee?`<span>합치기 비용<b>−${won(S.week.mfee)}</b></span>`:''}<span>손익<b style="color:${wk<0?'var(--red)':'var(--green)'}">${wk<0?'−':'+'}${won(Math.abs(wk))}</b></span><span>주간 보고까지<b>${21-S.n%21}장</b></span></div></section>
    <section class="cardbox"><h2>내 도시 ${S.cities.length} / ${CITY.length}</h2><p class="muted">한 도시의 10칸을 모두 고급 이상 건물로 채우면 다음 시·군이 열리고 전국 매출이 10% 오릅니다. 시·군이 열릴 때마다 주민 대기실이 3명, 건물 보관함이 2장 늘어납니다. 카드는 모든 도시가 함께 쓰고, 칸 여는 값은 도시마다 2배입니다.</p><div class="list"><span>목표를 달성한 시·군<b>${wonN()}곳</b></span><span>달성 보너스<b style="color:var(--green)">전국 매출 +${wonN()*10}%</b></span></div>
      <div class="citylist">${S.cities.map((c,j)=>{const cg=cityGoal(j===S.ci?{slots:S.slots}:c),cs=(j===S.ci?S.slots:c.slots),rv=cs.reduce((s,x)=>s+(x.b?bRev(x.b):0),0);return `<button data-a="city" data-i="${j}" class="${j===S.ci?'on':''}"><span>${CITY[j]} <small>고급 ${cg}/10${cg===10?' · 달성':''}</small></span><small>하루 ${won(rv)}</small></button>`}).join('')}</div>
      <div class="stats"><span>일하는 직원<b>${staff}명</b></span><span>대기 주민<b>${resTotal()} / ${rmax()}</b></span><span>건물 보관<b>${bldTotal()} / ${bmax()}</b></span><span>뽑은 카드<b>${S.n}장</b></span></div></section>
    <section class="cardbox"><h2>잘 버는 건물</h2><div class="list">${top.map(([b,v])=>`<span>${GN[b.g]} ${BLD[b.i][b.k]} · 직원 ${b.staff.length}명<b>${won(v)}</b></span>`).join('')||'<span>아직 건물이 없습니다</span>'}</div></section>
    <section class="cardbox"><h2>최근 기록</h2><ol class="loglist">${S.log.slice(0,8).map(x=>`<li>${x}</li>`).join('')}</ol></section>
    <button class="btn pri" data-a="page" data-p="city">도시로 가기</button>`;
  }else if(pg==='map'){
    if(S.mapLv==='cn'){
      const nOpen=S.cities.length,nextName=CITY[nOpen]?CITY[nOpen].slice(0,-1):null;
      $('pg-map').innerHTML=`<div class="backrow"><button data-a="mapLv" data-v="kr" aria-label="전국 지도로">‹</button><h1>충청남도</h1></div><p class="muted">해금 ${nOpen} / 15 · 연 도시를 누르면 그 도시로 들어갑니다.</p>
      <section class="cardbox"><div class="tiles">${CN.map(n=>{if(!n)return '<span></span>';const j=CITY.findIndex(x=>x.slice(0,-1)===n);if(j>=0&&j<nOpen){const c=S.cities[j],cg=cityGoal(j===S.ci?{slots:S.slots}:c);return `<button class="tile open" data-a="city" data-i="${j}">${n}<small>고급 ${cg}/10</small></button>`}return n===nextName?`<span class="tile next">${n}<small>다음 차례</small></span>`:`<span class="tile">${LOCK}${n}</span>`}).join('')}</div></section>
      <section class="cardbox"><h2>다음 시·군 열기</h2><p class="muted">${nextName?`${CITY[nOpen-1]} 10칸이 모두 고급 이상이면 ${CITY[nOpen]}${iga(CITY[nOpen])} 열립니다.`:'충청남도의 시·군을 모두 열었습니다.'}</p><div class="bar"><i style="width:${cityGoal(nOpen-1===S.ci?{slots:S.slots}:S.cities[nOpen-1])*10}%"></i></div></section>`;
    }else{
      $('pg-map').innerHTML=`<h1>전국 지도</h1><p class="muted">해금한 시·도 1 / 17 · 충남을 누르면 시·군 지도로 들어갑니다.</p>
      <section class="cardbox"><div class="tiles">${KR.map(n=>!n?'<span></span>':n==='충남'?`<button class="tile open" data-a="mapLv" data-v="cn">충남<small>시·군 ${S.cities.length}/15</small></button>`:`<span class="tile">${LOCK}${n}</span>`).join('')}</div></section>
      <section class="cardbox"><div class="stats"><span>해금한 시·군<b>${S.cities.length} / 15</b></span><span>전국 하루 매출<b>${won(rev)}</b></span><span>도시 등급<b>${placed().length===10?GN[Math.min(...placed().map(b=>b.g))]:'미정'}</b></span></div></section>`;
    }
  }else if(pg==='dex'){
    const nb=Object.keys(S.dexB).length,nc=Object.keys(S.dexC).length,no=Object.keys(S.dexO||{}).length,tb=['c','o'].includes(S.dexTab)?S.dexTab:'b';
    let body='';
    if(tb==='b')body=IND.map((n,i)=>{const f=[0,1,2,3,4].filter(k=>S.dexB[i+'-'+k]!=null);
      return `<div class="dexrow"><b>${n}<small>${f.length} / 5</small></b><div class="dchips">${[0,1,2,3,4].map(k=>{const gr=S.dexB[i+'-'+k];return gr==null?'<span aria-label="아직 못 찾은 건물">?</span>':`<span style="background:${tint(gr,.18)};color:var(--ink)">${BLD[i][k]}<small style="color:${GF[gr]}">${GN[gr]}</small></span>`}).join('')}</div></div>`}).join('');
    else if(tb==='o')body=IND.map((n,i)=>{let f=0;const cols=[0,1,2,3,4].map(k=>`<div class="docol"><small>${BLD[i][k]}</small>${[0,1,2].map(j=>{const gr=(S.dexO||{})[i+'-'+k+'-'+j];if(gr==null)return `<span class="dopt un" aria-label="아직 못 얻은 옵션 카드">${oicon({i,k,j,g:0},48)}</span>`;f++;return `<button class="dopt" data-a="viewDexO" data-k="${okey(i,k,j,gr)}" style="border-color:${GC[gr]};background:${tint(gr,.16)}" aria-label="${OPTN[i][k][j]}, 최고 ${GN[gr]}">${oicon({i,k,j,g:gr},48)}</button>`}).join('')}</div>`).join('');
      return `<div class="dexrow"><b>${n}<small>${f} / 15</small></b><div class="dopts">${cols}</div></div>`}).join('');
    else body=IND.map((n,a)=>{const cs=Array.from({length:15},(_,j)=>a*15+j),f=cs.filter(c=>S.dexC[c]!=null);
      return `<div class="dexrow"><b>${n}<small>${f.length} / 15</small></b><div class="dfaces">${cs.map(c=>{const gr=S.dexC[c];return gr==null?`<span class="dface un" aria-label="아직 못 만난 주민">${pimg(c,32,40)}</span>`:`<button class="dface" data-a="viewDex" data-c="${c}" style="border-color:${GC[gr]};background:${tint(gr,.16)}" aria-label="${chName(c)}, 최고 ${RN[gr]}">${pimg(c,32,40)}</button>`}).join('')}</div></div>`}).join('');
    $('pg-dex').innerHTML=`<h1>도감</h1><div class="seg seg3"><button data-a="dexTab" data-v="b" class="${tb==='b'?'on':''}">건물 ${nb}/50</button><button data-a="dexTab" data-v="c" class="${tb==='c'?'on':''}">주민 ${nc}/150</button><button data-a="dexTab" data-v="o" class="${tb==='o'?'on':''}">옵션 ${no}/150</button></div>
    <section class="cardbox">${body}</section><p class="muted" style="margin-top:10px">${tb==='b'?'색은 그 건물로 도달한 가장 높은 등급입니다.':tb==='o'?'얻은 옵션 카드를 누르면 카드를 볼 수 있습니다. 옵션 카드는 희귀 이상 건물에서 나옵니다.':'만난 주민을 누르면 카드를 볼 수 있습니다. 테두리 색은 도달한 가장 높은 직급입니다.'}</p>`;
  }
}
// ===== 따라 하는 첫 안내 =====
// 글 대신, 지금 누를 곳 하나만 짚어 줍니다. 게임 상태를 보고 다음 단계로 넘어가므로 순서를 건너뛰어도 따라옵니다.
// 안내에 쓸 건물: 가지고 있는 건물 중 제 업종 칸이 비어 있는 것
const tutBld=()=>{const k=Object.keys(S.bh).find(k=>S.bh[k]>0&&!S.slots[+k.split('-')[0]].b);return k?+k.split('-')[0]:null},tutPlaced=()=>S.slots.filter(s=>s.b).length;
const tutCan=()=>[...Array(10).keys()].some(a=>S.rs.filter(x=>x.g===0&&canWork(x.c,a)).length>=5);
function tutStep(){
  // 진행 상황에 맞춰 단계를 앞으로만 옮김
  for(let g=0;g<12;g++){const t=S.tut,bi=tutBld(),built=S.week.build>0||bldTotal()>0||tutPlaced()>1;
    if(t===0&&S.n>=1)S.tut=1;
    else if(t===1&&(tutCan()||built))S.tut=2;
    else if(t===2&&((S.tray.length===5&&S.tray[0].t==='r')||built))S.tut=3;
    else if(t===3&&built)S.tut=4;
    else if(t===4&&bi==null)S.tut=tutPlaced()>1?6:7; // 놓을 빈 칸이 없는 건물뿐이면 마무리로
    else if(t===4&&S.slots[bi].open)S.tut=5;
    else if(t===5&&bi==null)S.tut=tutPlaced()>1?6:7;
    else if(t===6&&(tutPlaced()<=1||S.slots.filter(s=>s.b&&s.b.staff.length).length>1))S.tut=7;
    else break}
  const t=S.tut,bi=tutBld();
  if(t===0)return{sel:'#draw1',txt:'<b>카드 뽑기</b>를 눌러 주민을 뽑으세요. 한 장에 1,000원이고, 세 번 뽑으면 하루가 끝나 매출이 들어옵니다.',code:cloud.st==='login'};
  if(t===1)return{sel:'#draw1',txt:'주민이 대기실에 들어왔습니다. <b>같은 업종 일을 할 수 있는 인턴 5명</b>이 모이면 건물을 지을 수 있습니다. 계속 뽑아 보세요.'};
  if(t===2)return S.tab!=='r'?{sel:'#tabs [data-t="r"]',txt:'<b>주민</b> 탭을 누르세요.'}:{sel:'#ready .rchipbtn',txt:'5명이 모였습니다. <b>이 버튼</b>을 누르면 재료 5명이 작업대에 올라갑니다.'};
  if(t===3)return{sel:'#tray [data-a="build"]',txt:'<b>건물 짓기</b>를 누르세요. 인턴 5명이 일반 건물 한 채가 됩니다.'};
  if(t===4)return{sel:`.slot[data-i="${bi}"]`,txt:`건물은 제 업종 칸에만 놓습니다. <b>${IND[bi]} 칸</b>을 눌러 여세요.`,alt:{sel:'#panel [data-a="open"]',txt:'<b>칸 열기</b>를 누르세요.'}};
  if(t===5)return S.tab!=='b'?{sel:'#tabs [data-t="b"]',txt:'<b>건물</b> 탭을 누르세요.'}:{sel:'#hand .card[data-t="b"]',txt:`건물 카드를 위의 <b>${IND[bi]} 칸</b>으로 끌어다 놓으세요.`};
  if(t===6)return S.tab!=='r'?{sel:'#tabs [data-t="r"]',txt:'<b>주민</b> 탭을 누르세요.'}:{sel:'#hand .card[data-t="r"]',txt:'이제 <b>주민 카드를 새 건물로</b> 끌어다 놓아 직원으로 넣으세요. 주 적성이 맞는 주민이 가장 잘 법니다.'};
  if(t===7)return{sel:null,txt:'잘하셨습니다. 같은 등급 카드 3장은 <b>합쳐서</b> 한 등급 올릴 수 있습니다. 첫 목표는 <b>10칸을 모두 고급 이상</b>으로 채우는 것입니다. 자세한 규칙은 설정의 도움말에 있습니다.',done:true};
  return null;
}
let coachEl=null;
function coach(){
  const c=$('coach');document.querySelectorAll('.coachring').forEach(e=>e.classList.remove('coachring'));
  const hide=()=>{c.hidden=true};
  if(!S||S.tut==null||S.tut>=99||S.page!=='city'||shown||drag||S.view||!$('modal').hidden||(S.achQ&&S.achQ.length))return hide();
  const was=S.tut;let st=tutStep();if(S.tut!==was)snd('step');if(!st)return hide();
  let el=st.sel?document.querySelector(st.sel):null;
  if(!el&&st.alt){el=document.querySelector(st.alt.sel);if(el)st=st.alt} // 칸을 눌러 정보 창이 열린 경우
  if(st.sel&&!el&&st.alt){const a=document.querySelector(st.alt.sel);if(a){el=a;st=st.alt}}
  if(st.sel&&!el)return hide();
  if(el&&$('panel')&&!$('panel').hidden&&st.sel&&st.sel.startsWith('.slot')){const a=document.querySelector('#panel [data-a="open"]');if(a){el=a;st={sel:'x',txt:'<b>칸 열기</b>를 누르세요.'}}}
  c.innerHTML=`<p>${st.txt}</p><div class="coachacts">${st.code?'<button data-a="tutCode">이어 하던 게임이 있으면 번호 넣기</button>':''}<button data-a="tutSkip">${st.done?'시작하기':'안내 끄기'}</button></div>`;
  c.hidden=false;c.className=st.done?'center':'';
  if(!el){c.style.left='50%';c.style.top='40%';c.style.transform='translate(-50%,-50%)';c.style.setProperty('--ax','50%');return}
  el.classList.add('coachring');
  const r=el.getBoundingClientRect(),w=Math.min(300,innerWidth-24);c.style.width=w+'px';c.style.transform='none';
  const h=c.offsetHeight,cx=r.left+r.width/2,left=Math.max(12,Math.min(innerWidth-w-12,cx-w/2)),above=r.top-h-14>8;
  c.style.left=left+'px';c.style.top=(above?r.top-h-12:Math.min(innerHeight-h-8,r.bottom+12))+'px';c.classList.toggle('below',!above);
  c.style.setProperty('--ax',Math.max(18,Math.min(w-18,cx-left))+'px');
}
addEventListener('resize',()=>coach());document.addEventListener('scroll',()=>coach(),true);
// ===== 움직임 =====
const sysCalm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mpref=null;try{mpref=localStorage.getItem('hapseong-motion')}catch(e){}
const isCalm=()=>mpref?mpref==='off':sysCalm;
function applyMotion(){const on=!isCalm();document.documentElement.classList.toggle('motion',on);document.documentElement.classList.toggle('still',!on);$('mbtn').textContent=on?'움직임 켜짐':'움직임 꺼짐';$('mbtn').setAttribute('aria-pressed',on)}
function toggleMotion(){mpref=isCalm()?'on':'off';try{localStorage.setItem('hapseong-motion',mpref)}catch(e){}applyMotion();S.toast=mpref==='on'?'움직임을 켰습니다.':'움직임을 껐습니다.'}
let prev={tray:0,modal:false,tab:'r',toast:'',goal:0,rt:-1,bt:-1,date:'',view:false};
const bump=(el,k)=>{if(el&&!isCalm())el.animate([{transform:'scale(1)'},{transform:`scale(${k||1.25})`},{transform:'scale(1)'}],{duration:260,easing:'ease-out'})};
function motion(){
  const list=S.fx||[];S.fx=[];
  // 작업대에 새로 올라온 카드, 탭 전환, 모달, 안내 문구
  const chips=document.querySelectorAll('.tchip');
  if(S.tray.length>prev.tray&&chips.length)chips[chips.length-1].classList.add('pop');
  if(S.tray.length&&!prev.tray)$('tray').classList.add('rise');else $('tray').classList.remove('rise');
  if(S.tab!==prev.tab){$('hand').classList.remove('fade');void $('hand').offsetWidth;$('hand').classList.add('fade')}
  const open=!$('modal').hidden;if(open&&!prev.modal){$('modal').classList.add('in');if(S.report)snd('report')}else if(!open)$('modal').classList.remove('in');
  if((S.toast||'')!==prev.toast){$('toast').classList.remove('fade');void $('toast').offsetWidth;$('toast').classList.add('fade')}
  const gl=goal(),rt=resTotal(),bt=bldTotal(),dt=$('date').textContent;
  if(gl>prev.goal){const sg=$('segs').children;S.slots.forEach((s,i)=>{if(s.b&&s.b.g>=1)bump(sg[i],2.4)})}
  if(prev.rt>=0&&rt!==prev.rt)bump(document.querySelector('#tabs [data-t="r"] small'));
  if(prev.bt>=0&&bt!==prev.bt)bump(document.querySelector('#tabs [data-t="b"] small'));
  if(prev.date&&dt!==prev.date&&!isCalm())$('date').animate([{transform:'translateY(5px)',opacity:.3},{transform:'none',opacity:1}],{duration:220,easing:'ease-out'});
  if(S.tray.length>prev.tray)snd('tick');
  const vw=!!S.view;if(vw&&!prev.view){snd('pop');if(!isCalm()){$('detail').animate([{opacity:0},{opacity:1}],{duration:150});$('detail').querySelector('.rc').animate([{transform:'translateY(16px) scale(.8)',opacity:0},{transform:'scale(1.05)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:280,easing:'ease-out'});$('detail').querySelector('.dacts').animate([{transform:'translateY(10px)',opacity:0},{transform:'none',opacity:1}],{duration:220,delay:120,fill:'backwards'})}}
  prev={tray:S.tray.length,modal:open,tab:S.tab,toast:S.toast||'',goal:gl,rt,bt,date:dt,view:vw};
  const cards=list.filter(f=>f.t==='card'),rest=list.filter(f=>f.t!=='card');
  if(cards.length){later=rest;reveal(cards)}else playFx(rest);
  coach();achUI();
}
// 달성 축하: 화환과 폭죽. 카드 등장 연출이 끝난 뒤에 뜸
const WREATH=(()=>{const cols=['#F0673A','#F5B400','#E88FA8','#fff','#F0673A','#F5B400','#E88FA8','#fff','#F0673A','#F5B400','#E88FA8','#fff'];let s='';
  for(let i=0;i<24;i++){const a=i*Math.PI/12,x=60+44*Math.cos(a),y=60+44*Math.sin(a);s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="5" fill="${i%2?'#22A565':'#15803D'}" transform="rotate(${(i*15+90)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}
  for(let i=0;i<12;i++){const a=i*Math.PI/6+.13,x=60+44*Math.cos(a),y=60+44*Math.sin(a);s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6.5" fill="${cols[i]}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#A16207"/>`}
  return `<svg class="wreath" aria-hidden="true" viewBox="0 0 120 120" width="120" height="120">${s}<circle cx="60" cy="60" r="27" fill="#fff"/><text x="60" y="72" text-anchor="middle" font-size="34" font-weight="800" fill="#C2410C">祝</text></svg>`})();
let achOn=false;
function achUI(){
  const el=$('ach'),q=(S&&S.achQ)||[],show=q.length>0&&!shown&&!drag&&!S.view;
  if(!show){el.hidden=true;achOn=false;return}
  const one=q.length===1,a=q[0];
  el.innerHTML=`<div class="achcard">${WREATH}${one?`<h2>${a.title}</h2><div class="ribbon"><b>${a.msg}</b><small>${a.from}</small></div>`
    :`<h2>${q.length<=3?'겹경사':'밀린 축하'} ${q.length}건</h2><ul class="achlist">${q.slice(0,6).map(x=>`<li>${x.title}</li>`).join('')}${q.length>6?`<li class="more">외 ${q.length-6}건</li>`:''}</ul><div class="ribbon"><b>${a.msg}</b><small>${a.from} 외</small></div>`}
    <button class="btn pri" data-a="achTake">${one?'보상 카드 받기':`보상 카드 ${q.length}장 받기`}</button></div>`;
  el.hidden=false;
  if(!achOn){achOn=true;playFx([{t:'win'}]);if(!isCalm())el.querySelector('.achcard').animate([{transform:'translateY(24px) scale(.8)',opacity:0},{transform:'scale(1.04)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:360,easing:'ease-out'})}
}
// 새 카드를 보여 주는 동안에는 매출 표시 같은 나머지 움직임을 미뤘다가, 카드가 들어간 뒤에 보여 줍니다
let later=null;
function playFx(list){
  for(const f of list){
    if(f.t==='card'){
    }else if(f.t==='cash'){
      if(isCalm())continue;
      const r=$('cash').getBoundingClientRect(),el=document.createElement('div');el.className='float '+(f.v<0?'neg':'pos');
      el.textContent=(f.v<0?'−':'+')+won(Math.abs(f.v));el.style.left=(r.right-8)+'px';el.style.top=(r.bottom+2)+'px';$('fx').appendChild(el);
      el.animate([{transform:'translate(-100%,6px)',opacity:0},{transform:'translate(-100%,0)',opacity:1,offset:.2},{transform:'translate(-100%,-4px)',opacity:1,offset:.7},{transform:'translate(-100%,-18px)',opacity:0}],{duration:1100,easing:'ease-out',fill:'both'}).onfinish=()=>el.remove();
      $('cash').animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:260});
      snd(f.v>0?'coin':'pay');
    }else if(f.t==='rev'){
      if(isCalm())continue;const sl=document.querySelectorAll('.slot');
      f.list.forEach(([i,v],n)=>{const s=sl[i];if(!s)return;const r=s.getBoundingClientRect(),el=document.createElement('div');el.className='float pos sm';el.textContent='+'+Math.round(v).toLocaleString('ko-KR');
        el.style.left=(r.left+r.width/2)+'px';el.style.top=(r.top+6)+'px';$('fx').appendChild(el);
        el.animate([{transform:'translate(-50%,8px) scale(.6)',opacity:0},{transform:'translate(-50%,-6px) scale(1.1)',opacity:1,offset:.25},{transform:'translate(-50%,-10px) scale(1)',opacity:1,offset:.65},{transform:'translate(-50%,-26px) scale(1)',opacity:0}],{duration:950,delay:n*70,easing:'ease-out',fill:'both'}).onfinish=()=>el.remove();
        s.animate([{transform:'scale(1)'},{transform:'scale(1.08,.94)'},{transform:'scale(.97,1.05)'},{transform:'scale(1)'}],{duration:360,delay:n*70,easing:'ease-out'})});
    }else if(f.t==='deny'){
      snd('deny');const t=$('toast');t.classList.add('bad');setTimeout(()=>t.classList.remove('bad'),900);
      if(!isCalm())document.querySelector('.dock>div').animate([{transform:'translateX(0)'},{transform:'translateX(-7px)'},{transform:'translateX(6px)'},{transform:'translateX(-4px)'},{transform:'translateX(2px)'},{transform:'translateX(0)'}],{duration:320});
    }else if(f.t==='win'){
      snd('win');if(isCalm())continue;
      const cols=['#6B5CF0','#22A565','#F5B400','#F0673A','#3B82F6','#E88FA8'];
      for(let i=0;i<36;i++){const el=document.createElement('i');el.className='conf';el.style.background=cols[i%cols.length];el.style.left=(10+Math.random()*80)+'%';$('fx').appendChild(el);
        const dx=(Math.random()-.5)*160,rot=(Math.random()-.5)*900;
        el.animate([{transform:'translate(0,-20px) rotate(0)',opacity:1},{transform:`translate(${dx}px,${innerHeight*.75}px) rotate(${rot}deg)`,opacity:0}],{duration:1400+Math.random()*900,delay:Math.random()*300,easing:'cubic-bezier(.2,.6,.4,1)',fill:'both'}).onfinish=()=>el.remove()}
    }else if(f.t==='slot'){
      const el=document.querySelectorAll('.slot')[f.i];if(el&&!isCalm())el.animate([{transform:'scale(.82,.9)'},{transform:'scale(1.16,1.08)',offset:.35},{transform:'scale(.95,1.02)',offset:.65},{transform:'scale(1)'}],{duration:420,easing:'ease-out'});
    }
  }
}
// ===== 새 카드 보여 주기: 가운데에 크게 띄우고, 한 번 누르면 손패로 들어갑니다 =====
let shown=null;
function cardHtml(f,small){
  if(f.k==='o'){const o=oparse(f.key),e=OPTE[o.i][o.k][o.j];
    if(small)return `<div class="rc sm${f.big?' shine':''}" data-k="${f.key}" data-t="o" style="--gc:${GC[o.g]}"><div class="rart" style="background:${tint(o.g,.2)}">${oicon(o,72)}<span class="rchip l" style="background:${tint(o.g,.24)};color:${GF[o.g]}">${GN[o.g]}</span><span class="rchip r">옵션</span></div><div class="rbody"><h3>${OPTN[o.i][o.k][o.j]}</h3><div class="trait s"><b>${OEF[e]} 효과</b></div><div class="rkv"><span>나온 곳<b>${BLD[o.i][o.k]}</b></span></div></div></div>`;
    return `<div class="rc${f.big?' shine':''}" data-k="${f.key}" data-t="o" style="--gc:${GC[o.g]}"><div class="rart" style="background:${tint(o.g,.2)}">${oicon(o,72)}<span class="rchip l" style="background:${tint(o.g,.24)};color:${GF[o.g]}">${GN[o.g]}</span><span class="rchip r">${BLD[o.i][o.k]}</span></div>
    <div class="rbody"><h3>${OPTN[o.i][o.k][o.j]}</h3><p>옵션 카드 · ${OEF[e]} 효과</p><div class="trait"><b>${oeff(o)}</b><span>건물의 옵션 칸에 꽂으면 적용됩니다</span></div><div class="rkv"><span>${BLD[o.i][o.k]}에 꽂으면<b>2배</b></span><span>다른 ${IND[o.i]} 건물<b>1.5배</b></span><span>다른 업종 건물<b>못 꽂음</b></span></div></div></div>`}
  if(f.k==='r'){const g=f.g,c=f.c,a=chApt(c),t=chTrait(c),pw=small?64:96,ph=small?80:120;
    const tr=t?`<div class="trait${t.s?' s':''}"><b>${tname(t)}</b>${small?'':`<span>${TDESC[t.t][t.s]}</span>`}</div>`:(small?'<div class="trait none"><b>특기 없음</b></div>':'<div class="trait none"><b>특기 없음</b><span>대신 월급이 쌉니다</span></div>');
    return `<div class="rc${small?' sm':''}${f.big?' shine':''}" data-id="${f.id}" data-t="r" style="--gc:${GC[g]}"><div class="rart" style="background:${tint(g,.2)}">${pimg(c,pw,ph)||`<b style="color:${GF[g]}">${IND[a]}</b>`}<span class="rchip l" style="background:${tint(g,.24)};color:${GF[g]}">${RN[g]}</span><span class="rchip r">${small?apts(c):IND[a]}</span></div>
    <div class="rbody"><h3>${chName(c)}</h3>${small?'':`<p>주 ${IND[a]} · ${chSub(c)==null?'부 적성 없음':'부 '+IND[chSub(c)]}</p>`}${tr}${small||!bestOf(c)?'':(b=>`<div class="best"><b>★ 잘 맞는 건물</b><span>${BLD[b.main[0]][b.main[1]]} <i>${have(b.main[0],b.main[1])}</i></span><span class="bf">넣으면 능력 +30% · 월급 절반</span></div>`)(bestOf(c))}<div class="rkv"><span>능력<b>${small?'×'+MULT[g]:'주 ×'+MULT[g]+(chSub(c)==null?'':' · 부 ×'+Math.round(MULT[g]*SUBF*100)/100)}</b></span><span>하루 월급<b>${won(salary(f))}${small?'':' · '+SMN[chTier(c)]}</b></span></div></div></div>`}
  const p=f.key.split('-').map(Number);
  const i=p[0],k=p[1],g=p[2];
  return `<div class="rc${f.big?' shine':''}" data-k="${f.key}" data-t="b" style="--gc:${GC[g]}"><div class="rart" style="background:${tint(g,.2)}">${bimg(i,k,144,120)||`<b style="color:${GF[g]}">${BLD[i][k]}</b>`}<span class="rchip l" style="background:${tint(g,.24)};color:${GF[g]}">${GN[g]}</span><span class="rchip r">${IND[i]}</span></div>
  <div class="rbody"><h3>${BLD[i][k]}</h3><p>${TYPE[k]} · 주민 ${STAFF[g]}칸</p><div class="trait s"><b>★ 찾는 인재: ${TRAIT[wantOf(i,k)]}</b><span>주 적성이 이 업종이고 이 특기를 가진 직원은 능력 +30%, 월급 절반</span></div><div class="rkv"><span>기본 매출<b>${won(BASE[g]*RM[k])}</b></span><span>하루 유지비<b>${won(UPK[g]*UM[k])}</b></span></div></div></div>`;
}
function reveal(cards){
  const small=cards.length>1;shown=cards;
  $('reveal').innerHTML=`<div class="rrow">${cards.map(c=>cardHtml(c,small)).join('')}</div><p class="rhint">화면을 누르면 보관함에 들어갑니다</p>`;
  $('reveal').hidden=false;$('reveal').focus({preventScroll:true});snd(cards.some(c=>c.big)?'up':cards.some(c=>c.k==='o')?'opt':'pop');
  if(isCalm())return;
  $('reveal').animate([{opacity:0},{opacity:1}],{duration:160});
  $('reveal').querySelectorAll('.rc').forEach((el,n)=>el.animate([{transform:'translateY(18px) scale(.8)',opacity:0},{transform:'translateY(0) scale(1.04)',opacity:1,offset:.7},{transform:'none',opacity:1}],{duration:300,delay:n*90,easing:'ease-out',fill:'backwards'}));
}
function dismiss(){
  if(!shown)return;const els=[...$('reveal').querySelectorAll('.rc')];shown=null;snd('whoosh');
  const done=()=>{$('reveal').getAnimations().forEach(x=>x.cancel());$('reveal').hidden=true;$('reveal').innerHTML='';if(later){const l=later;later=null;playFx(l)}coach();achUI()};
  if(isCalm()){done();return}
  let left=els.length;
  els.forEach((el,n)=>{
    const sel=el.dataset.t==='r'?`#hand .card[data-id="${el.dataset.id}"]`:`.card[data-t="${el.dataset.t}"][data-k="${el.dataset.k}"]`,lastOf=()=>{const l=document.querySelectorAll(sel);return l[l.length-1]},gi=(()=>{const g1=gmode()===1,t=el.dataset.t;if(t==='r'){const x=res(+el.dataset.id);return x?(g1?x.g:chApt(x.c)):-1}const p=String(el.dataset.k).split('-');return +(g1?p[t==='o'?3:2]:p[0])})(),target=lastOf()||document.querySelector(`#hand .ghead[data-g="${gi}"]`)||document.querySelector(`#tabs [data-t="${el.dataset.t}"]`);
    const a=el.getBoundingClientRect(),b=target.getBoundingClientRect();
    const dx=b.left+b.width/2-(a.left+a.width/2),dy=Math.min(b.top+b.height/2,innerHeight-140)-(a.top+a.height/2),sc=Math.max(.2,b.width/a.width);
    el.animate([{transform:'none',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(${sc})`,opacity:.3}],{duration:360,delay:n*70,easing:'cubic-bezier(.4,0,.6,1)',fill:'forwards'}).onfinish=()=>{
      const t=lastOf();if(t){t.classList.remove('arrive');void t.offsetWidth;t.classList.add('arrive')}
      if(--left===0)done()};
  });
  $('reveal').querySelector('.rhint').animate([{opacity:1},{opacity:0}],{duration:150,fill:'forwards'});
  $('reveal').animate([{backgroundColor:'rgba(21,26,45,.5)'},{backgroundColor:'rgba(21,26,45,0)'}],{duration:360+els.length*70,fill:'forwards'});
}
$('reveal').addEventListener('click',dismiss);
$('detail').addEventListener('click',ev=>{if(ev.target===$('detail')){S.view=null;after()}});
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&S&&S.view){S.view=null;after()}});
$('reveal').addEventListener('keydown',e=>{if(['Enter',' ','Escape'].includes(e.key)){e.preventDefault();dismiss()}});
// ===== 끌어다 놓기 =====
// 끌 수 있는 것: 손패의 주민(r)·건물(b) 카드, 건물에서 일하는 직원(staff), 칸에 놓인 건물(placed)
let drag=null,pend=null,skipClick=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function slotOk(t,ref,i){const b=S.slots[i].b;return t==='r'?seatOk(ref,i):t==='o'?!!b&&!optWhy(oparse(ref),b)&&((b.opts||[]).length<OSLOT[b.g]||(b.opts||[]).length===1):(i===+ref.split('-')[0]&&S.slots[i].open)}
function trayOk(t){return !S.tray.length||S.tray[0].t!==t||S.tray.length<(t==='r'?5:3)}
function source(el){
  let c=el.closest('#hand .card');if(c)return c.classList.contains('used')?null:(c.dataset.t==='r'?{el:c,kind:'r',id:+c.dataset.id,key:res(+c.dataset.id)}:{el:c,kind:c.dataset.t,key:c.dataset.k,n:+c.dataset.n});
  c=el.closest('#panel button.staff');if(c){const b=S.slots[S.sel].b,p=b.staff[+c.dataset.j];return{el:c,kind:'staff',j:+c.dataset.j,id:p.id,key:p}}
  c=el.closest('.slot');if(c){const i=+c.dataset.i;if(S.slots[i].b)return{el:c,kind:'placed',i}}
  return null}
function beginDrag(){
  const src=pend.src,x=pend.x,y=pend.y;pend=null;
  const c=src.el,r=c.getBoundingClientRect(),back=src.kind==='staff'||src.kind==='placed';
  const gh=c.cloneNode(true);gh.className=c.className.replace(/\b(sel|new|arrive)\b/g,'')+' ghost';gh.removeAttribute('data-a');gh.querySelector('.cnt')?.remove();gh.querySelector('.tag')?.remove();
  const bg=getComputedStyle(c).backgroundColor;gh.style.background=`linear-gradient(${bg},${bg}),#fff`;
  gh.style.width=r.width+'px';gh.style.height=r.height+'px';$('fx').appendChild(gh);
  drag={...src,c,gh,ox:x-r.left,oy:y-r.top,x:r.left,y:r.top,tx:r.left,ty:r.top,home:r,rot:0,sc:1,hover:null,live:true,back};
  c.classList.add('lifted');document.body.classList.add('dragging');document.body.classList.toggle('back',back);skipClick=true;snd('pick');
  const t=src.kind==='staff'?'r':src.kind;
  document.querySelectorAll('.slot').forEach((el,i)=>{
    const ok=src.kind==='placed'?false:src.kind==='staff'?(i!==S.sel&&slotOk('r',src.key,i)):slotOk(t,src.key,i);
    if(src.kind==='placed'&&i===src.i)return;el.classList.add(ok?'ok':'no');if(ok&&(src.kind==='r'||src.kind==='staff')&&wanted(src.key.c,S.slots[i].b))el.classList.add('want');if(ok&&src.kind==='o'&&fit(oparse(src.key),S.slots[i].b)===2)el.classList.add('want')});
  if(src.kind==='o'&&S.sel!=null&&S.slots[S.sel].b){if(slotOk('o',src.key,S.sel))document.querySelectorAll('#panel .oslot.none').forEach(el=>el.classList.add('ok'));
    document.querySelectorAll('#panel button.oslot').forEach(el=>{if(swapOOk(src.key,S.sel,+el.dataset.j))el.classList.add('ok','swap')})}
  if(src.kind==='r'&&S.sel!=null&&slotOk('r',src.key,S.sel))document.querySelectorAll('#panel .staff.none').forEach(el=>el.classList.add('ok'));
  if(src.kind==='r'&&S.sel!=null)document.querySelectorAll('#panel button.staff').forEach(el=>{if(swapOk(src.key,+el.dataset.j))el.classList.add('ok','swap')});
  $('tray').classList.toggle('ok',back||trayOk(t));
  if(back)$('hand').classList.add('ok');
  frame();
}
function frame(){
  const d=drag;if(!d||!d.live)return;
  const k=isCalm()?1:.32;d.x+=(d.tx-d.x)*k;d.y+=(d.ty-d.y)*k;
  d.rot+=(clamp((d.tx-d.x)*.45,-16,16)-d.rot)*.25;d.sc+=((d.hover?1.0:1.12)-d.sc)*.25;
  d.gh.style.transform=`translate(${d.x}px,${d.y}px) rotate(${d.rot}deg) scale(${d.sc})`;
  requestAnimationFrame(frame);
}
function moveDrag(x,y){
  const d=drag;d.tx=x-d.ox;d.ty=y-d.oy;
  // 손가락(포인터) 아래를 먼저 보고, 없으면 끌고 있는 카드의 가운데 아래를 봅니다. 카드를 겹쳐 놓기만 해도 잡히도록
  const pick=(px,py)=>{for(const el of document.elementsFromPoint(px,py)){const t=el.closest('.slot.ok')||el.closest('.staff.none.ok')||el.closest('.oslot.none.ok')||el.closest('button.staff.swap')||el.closest('button.oslot.swap')||el.closest('#tray.ok')||el.closest('#hand.ok');if(t)return t}return null};
  let h=pick(x,y)||pick(d.tx+d.home.width/2,d.ty+d.home.height/2);
  // 바꿀 수 없는 직원 위라면 이유를 알려 줍니다
  let why='';if(!h&&d.kind==='r'&&S.sel!=null){const st=[x,y,d.tx+d.home.width/2,d.ty+d.home.height/2];for(let q=0;q<4&&!why;q+=2)for(const el of document.elementsFromPoint(st[q],st[q+1])){const t=el.closest('#panel button.staff');if(t&&t!==d.c){const b=S.slots[S.sel].b;why=!canWork(d.key.c,S.sel)?`${chName(d.key.c)}은(는) ${IND[S.sel]}에서 일할 수 없습니다`:d.key.g>b.g?`${RN[d.key.g]}은(는) ${GN[b.g]} 건물에 들어갈 수 없습니다`:'';d.whyEl=t;break}}}
  if(!h&&d.kind==='o')for(const el of document.elementsFromPoint(x,y)){const t=el.closest('.slot')||el.closest('#panel .oslot');if(!t)continue;const b=(S.slots[t.classList.contains('slot')?+t.dataset.i:S.sel]||{}).b;if(!b)break;
    why=optWhy(oparse(d.key),b)||(t.classList.contains('slot')?'옵션 칸이 찼습니다. 건물을 눌러 연 뒤 바꿀 옵션 위에 놓으세요':'');d.whyEl=t;break}
  if(why!==(d.why||'')){d.why=why;const p=$('prev');if(why){const r=d.whyEl.getBoundingClientRect();p.innerHTML=`<span class="dn">${why}</span>`;p.hidden=false;p.style.left=clamp(r.left,8,innerWidth-p.offsetWidth-8)+'px';p.style.top=(r.bottom+8)+'px'}else if(!h)p.hidden=true}
  if(h!==d.hover){d.hover?.classList.remove('hover');h?.classList.add('hover');d.hover=h;showPrev(d,h)}
}
// 놓기 전에 미리 보기: 그 건물의 하루 매출·유지비·월급이 얼마나 오르내리는지
function showPrev(d,h){
  document.querySelectorAll('#panel .dl').forEach(e=>{e.textContent='';e.className='dl'});$('prev').hidden=true;
  if(!h||d.kind==='b'||d.kind==='placed')return;if(d.kind==='o')return prevOpt(d,h);
  const swap=h.classList.contains('swap'),seat=h.classList.contains('none'),i=h.classList.contains('slot')?+h.dataset.i:(swap||seat)?S.sel:null;
  if(i==null||!S.slots[i].b)return;
  const dv=previewStaff(S.slots[i].b,d.key,swap?+h.dataset.j:null),lab=['매출','유지비','월급'];
  const txt=(v,k)=>Math.abs(v)<.5?'':`${v>0?'▲':'▼'} ${won(Math.abs(v))}`,cls=(v,k)=>(v>0)===(k===0)?'up':'dn';
  if(i===S.sel)document.querySelectorAll('#panel .dl').forEach(e=>{const k=+e.dataset.d;if(txt(dv[k])){e.textContent=txt(dv[k]);e.className='dl '+cls(dv[k],k)}});
  else{const parts=dv.map((v,k)=>txt(v)?`<span class="${cls(v,k)}">${lab[k]} ${txt(v)}</span>`:'').filter(Boolean);
    if(parts.length){const r=h.getBoundingClientRect(),p=$('prev');p.innerHTML=`<b>${BLD[i][S.slots[i].b.k]}</b>`+parts.join('');p.hidden=false;p.style.left=clamp(r.left+r.width/2-p.offsetWidth/2,8,innerWidth-p.offsetWidth-8)+'px';p.style.top=(r.bottom+8)+'px'}}
}
// 옵션 카드를 건물이나 꽂힌 옵션 위에 겹치면: 지금 것과 새 것의 효과, 그리고 도시의 하루 돈이 얼마나 달라지는지
const optJ=(h,b)=>h.classList.contains('oslot')?(h.classList.contains('none')?null:+h.dataset.j):(b.opts||[]).length>=OSLOT[b.g]?0:null;
function prevOpt(d,h){
  const i=h.classList.contains('slot')?+h.dataset.i:h.classList.contains('oslot')?S.sel:null,b=i!=null&&S.slots[i].b;if(!b)return;
  const o=oparse(d.key),j=optJ(h,b),old=j==null?null:b.opts[j],line=(t,q)=>`<span class="ol"><i>${t}</i><u style="background:${GC[q.g]}"></u>${OPTN[q.i][q.k][q.j]}${fit(q,b)>1?' ×'+fit(q,b):''}<em>${oeff(q,fit(q,b))}</em></span>`;
  const m=previewOpt(b,o,j).map((v,k)=>Math.abs(v)<.5?'':`<span class="${(v>0)===(k===0)?'up':'dn'}">하루 ${['매출','유지비','월급'][k]} ${v>0?'▲':'▼'} ${won(Math.abs(v))}</span>`).filter(Boolean);
  const r=h.getBoundingClientRect(),p=$('prev');p.innerHTML=`<b>${BLD[i][b.k]}${old?' · 바꿔 꽂기':''}</b>${old?line('지금',old):''}${line(old?'새로':'꽂으면',o)}`+(m.length?m.join(''):old?'<b>하루 돈은 그대로입니다</b>':'');
  p.hidden=false;p.style.left=clamp(r.left+r.width/2-p.offsetWidth/2,8,innerWidth-p.offsetWidth-8)+'px';
  // 끌고 있는 카드에 가리지 않게 위에 띄우고, 자리가 없으면 아래에
  const top=Math.min(r.top,d.ty)-p.offsetHeight-10;p.style.top=(top>=8?top:Math.min(Math.max(r.bottom,d.ty+d.home.height)+10,innerHeight-p.offsetHeight-8))+'px'}
function endDrag(cancel){
  const d=drag;if(!d)return;drag=null;d.live=false;$('prev').hidden=true;
  const h=cancel?null:d.hover,from=`translate(${d.x}px,${d.y}px) rotate(${d.rot}deg) scale(${d.sc})`;
  const clean=()=>{d.gh.remove();document.body.classList.remove('dragging','back');$('tray').classList.remove('ok','hover');$('hand').classList.remove('ok','hover');
    document.querySelectorAll('.slot,.staff,.oslot').forEach(el=>el.classList.remove('ok','no','hover','want','swap'));d.c.classList.remove('lifted')};
  const go=(r,sc,ease,dur,then)=>{const to=`translate(${r.left+r.width/2-d.home.width/2}px,${Math.min(r.top+r.height/2,innerHeight-120)-d.home.height/2}px) rotate(0deg) scale(${sc})`;
    if(isCalm()){then();return}d.gh.animate([{transform:from},{transform:to}],{duration:dur,easing:ease,fill:'forwards'}).onfinish=then};
  snd(h?'drop':'back');
  if(!h){go(d.home,1,'cubic-bezier(.3,1.6,.5,1)',300,clean);return}
  const slotIdx=h.classList.contains('slot')?+h.dataset.i:null,swapJ=h.classList.contains('swap')?+h.dataset.j:null,toHand=h.id==='tray'&&d.back||h.id==='hand';
  let act;
  if(toHand)act=d.kind==='staff'?()=>unassign(d.j):()=>{S.sel=d.i;recall()};
  else if(h.id==='tray')act=()=>d.kind==='r'?tap('r',d.id):tap(d.kind,d.key,d.n);
  else if(d.kind==='o'){const i=slotIdx==null?S.sel:slotIdx,j=optJ(h,S.slots[i].b);act=()=>j==null?dropSlot('o',d.key,i):swapO(d.key,i,j)}
  else if(swapJ!=null)act=()=>swapIn(d.id,swapJ);
  else if(d.kind==='staff')act=()=>{unassign(d.j);assignTo(d.id,slotIdx)};
  else act=()=>dropSlot(d.kind,d.kind==='r'?d.id:d.key,slotIdx==null?S.sel:slotIdx);
  go(h.getBoundingClientRect(),h.id?.4:.55,'cubic-bezier(.3,0,.5,1)',170,()=>{clean();S.last=null;act();after()});
}
document.addEventListener('pointerdown',ev=>{
  skipClick=false;if(shown||busy||drag||ev.button||S.view)return;const src=source(ev.target);if(!src)return;
  pend={src,x:ev.clientX,y:ev.clientY,touch:ev.pointerType!=='mouse',timer:0};
  if(pend.touch)pend.timer=setTimeout(()=>{if(pend)beginDrag()},170);
});
document.addEventListener('pointermove',ev=>{
  if(drag){moveDrag(ev.clientX,ev.clientY);return}
  if(!pend)return;const far=Math.hypot(ev.clientX-pend.x,ev.clientY-pend.y);
  if(pend.touch){if(far>10){clearTimeout(pend.timer);pend=null}}
  else if(far>6){pend.x=ev.clientX;pend.y=ev.clientY;beginDrag();moveDrag(ev.clientX,ev.clientY)}
});
const dropNow=c=>()=>{if(pend){clearTimeout(pend.timer);pend=null}if(drag)endDrag(c)};
document.addEventListener('pointerup',dropNow(false));document.addEventListener('pointercancel',dropNow(true));addEventListener('blur',dropNow(true));
document.addEventListener('touchmove',ev=>{if(drag)ev.preventDefault()},{passive:false});
document.addEventListener('contextmenu',ev=>{if(drag||pend)ev.preventDefault()});
// ===== 입력 =====
const snapS=()=>{syncCity();return JSON.stringify({...S,fx:[],view:null,choose:null,sure:null})};
function save(){try{localStorage.setItem(SAVE,snapS())}catch(e){}if(S.n%3===0)cloudSave()}
// 저장 데이터를 받아 지금 판으로 삼고, 예전 저장에 없던 항목을 채움
function adopt(s){S=s;S.page=S.page||'city';S.hq=S.hq||0;S.sales=S.sales||0;S.choose=null;S.view=null;S.fx=[];S.tray=S.tray||[];
  if(!S.dexO){S.dexO={};for(const k in S.oh||{})seenO(oparse(k));for(const b of placed())for(const o of b.opts||[])seenO(o)}
  if(!S.dexC){S.dexC={};S.dexB={};for(const x of S.rs)seenC(x.c,x.g);for(const k in S.bh){const p=k.split('-').map(Number);seenB(p[0],p[1],p[2])}
    for(const s of S.slots)if(s.b){seenB(s.b.i,s.b.k,s.b.g);for(const x of s.b.staff)seenC(x.c,x.g)}}
  initCities();
  // 도시를 다시 연결한 뒤에 빼야 합니다. 먼저 빼면 연결할 때 지금 도시의 건물이 되살아나 옵션이 두 장이 됩니다
  {const n=dropBadOpts();if(n)S.toast=`이제 꽂을 수 없는 옵션(업종이 다르거나 건물보다 등급이 높은 것) ${n}장을 빼서 보관함에 넣었습니다.`}
  fixTray();S.sure=null}
const okSave=s=>!!s&&s.v===2&&Array.isArray(s.slots)&&Array.isArray(s.rs)&&typeof s.n==='number'&&typeof s.cash==='number';
// ===== 서버 저장: 하루가 끝날 때마다 올리고, 열 때 더 많이 진행된 저장이 있으면 물어봄 =====
const cloud={st:'wait',mode:'',put:null,who:'',n:-1,at:0,busy:false,again:false,err:''}; // st: wait 확인 중 | on | login 번호 필요 | off
let cloudAsk=null,io=null;
const whenS=t=>{const d=new Date(t),p=x=>String(x).padStart(2,'0');return `${d.getMonth()+1}월 ${d.getDate()}일 ${p(d.getHours())}:${p(d.getMinutes())}`};
const dayS=n=>{const d=dateOf(n);return `${d.y}년차 ${d.m}월 ${d.w}주 ${d.dow}`};
function redraw(){render();motion()}
// 서버는 두 가지: Claude 안에서는 Claude의 저장(claude.use('db')), 바깥(GitHub Pages 등)에서는 Supabase.
// Supabase 쪽은 4자리 번호로 들어오며, 키는 웹에 공개해도 되는 publishable key입니다.
const CF=window.CF||{url:'https://wyimraoomowewnsrjdnu.supabase.co',key:'sb_publishable_yA0zBBBnj96RnMztHzCvxw_PpINuHeG'};
const SKEY='hapseong-session';let SE=null,renewing=null,codeUI=null;try{SE=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}
const keepSE=()=>{try{SE?localStorage.setItem(SKEY,JSON.stringify(SE)):localStorage.removeItem(SKEY)}catch(e){}};
async function sbAuth(path,body){const r=await fetch(CF.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:CF.key,'Content-Type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));
  if(!r.ok||!j.access_token)throw Object.assign(new Error(j.error_code||j.msg||'AUTH'),{status:r.status});SE={a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000};keepSE();return SE}
const needLogin=()=>Object.assign(new Error('LOGIN_REQUIRED'),{known:1});
const sbToken=()=>SE&&SE.x-Date.now()>60000?Promise.resolve(SE):renewing||(renewing=(SE?sbAuth('token?grant_type=refresh_token',{refresh_token:SE.r}).catch(e=>{if(e.status>=400&&e.status<500){SE=null;keepSE();throw needLogin()}throw e}):Promise.reject(needLogin())).finally(()=>{renewing=null}));
async function sbRpc(f,args){const s=await sbToken(),r=await fetch(CF.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:CF.key,Authorization:'Bearer '+s.a,'Content-Type':'application/json'},body:JSON.stringify(args||{})});
  if(r.status===204)return null;const j=await r.json().catch(()=>null);if(r.ok)return j;if(r.status===401&&SE)SE.x=0;throw Object.assign(new Error((j&&j.message)||'HTTP '+r.status),{status:r.status})}
// 서버에서 받은 저장을 살펴, 더 진행됐으면 물어볼 준비를 함
function remote(n,at,s,who){cloud.who=who||'';if(typeof s==='string'&&typeof n==='number'){cloud.n=n;cloud.at=at;if(n>S.n)cloudAsk={n,at,s}}}
async function cloudInit(){
  try{
    const late=new Promise(r=>setTimeout(()=>r(null),12000));
    if(window.claude&&window.claude.use){ // Claude 안
      cloud.mode='claude';
      const got=await Promise.race([Promise.all([window.claude.use('db'),window.claude.use('user')]),late]);
      if(!got||!got[0]||!got[1]){cloud.st='off';return redraw()}
      const id=await got[1].id();if(!id){cloud.st='off';return redraw()}
      const ref=got[0].doc('data/users/'+id+'/save');
      const s=await Promise.race([ref.get(),late]);
      if(!s){cloud.st='off';return redraw()}
      const cached=!!(s.metadata&&s.metadata.fromCache);
      if(s.exists){const d=s.data();remote(d.n,d.at,d.s)}
      else if(cached){cloud.st='off';cloud.err='서버 저장을 확인하지 못했습니다.';return redraw()} // 없다고 단정할 수 없으니 덮어쓰지 않음
      cloud.put=(n,at,str)=>ref.set({v:2,n,at,s:str});
      cloud.get=async()=>{const q=await ref.get();if(!q.exists)return null;const d=q.data();return{n:d.n,at:d.at,s:d.s}};
      cloud.st='on';return redraw();
    }
    if(!CF.key){cloud.st='off';return redraw()}
    cloud.mode='sb';cloud.put=async(n,at,str)=>{const r=await sbRpc('merge_save',{p_n:n,p_data:JSON.parse(str)});return r&&r.at?Date.parse(r.at):at};
    cloud.get=async()=>{const d=await sbRpc('merge_load');return d&&d.data?{n:d.n,at:d.at?Date.parse(d.at):0,s:JSON.stringify(d.data)}:null};
    if(!SE){cloud.st='login';return redraw()}
    const d=await Promise.race([sbRpc('merge_load'),late]);
    if(!d){cloud.st='off';cloud.err='서버 저장에 연결하지 못했습니다.';return redraw()}
    remote(d.n,d.at?Date.parse(d.at):0,d.data?JSON.stringify(d.data):null,d.name);
    cloud.st='on';redraw();
  }catch(e){if(e.message==='LOGIN_REQUIRED'){cloud.st='login';cloud.err=''}else{cloud.st='off';cloud.err='서버 저장에 연결하지 못했습니다.'}redraw()}
}
// 번호로 들어오기 (Supabase)
async function codeLogin(code){
  codeUI={busy:true,msg:'확인하는 중입니다.'};redraw();
  try{if(!SE)await sbAuth('signup',{});const d=await sbRpc('merge_login',{p_code:code});
    cloud.st='on';cloud.err='';cloud.n=-1;cloud.at=0;cloudAsk=null;codeUI=null;
    const str=d.data?JSON.stringify(d.data):null,other=S.owner&&d.name&&S.owner!==d.name;
    if(other){ // 이 기기의 진행은 다른 사람 것: 섞이지 않게 그 사람 저장(없으면 새 게임)으로 바꿈
      let s=null;try{s=str?JSON.parse(str):null}catch(e){}
      if(okSave(s)){adopt(s);cloud.n=d.n;cloud.at=d.at?Date.parse(d.at):0}else{newGame();S.help=false}
      cloud.who=d.name;S.owner=d.name;S.toast=okSave(s)?`${d.name}의 서버 저장을 불러왔습니다.`:`${d.name}의 새 게임을 시작합니다.`;save()}
    else{remote(d.n,d.at?Date.parse(d.at):0,str,d.name);S.owner=d.name||S.owner;S.toast=`${cloud.who||'번호'} 확인됨. 하루가 끝날 때마다 서버에 저장합니다.`;save();if(!cloudAsk)cloudSave(true)}}
  catch(e){const m=e.message||'';codeUI={busy:false,msg:m==='INVALID_ACCESS_CODE'?'번호가 다릅니다. 다시 넣어 주세요.':m==='DEVICE_ALREADY_LINKED_TO_ANOTHER_PLAYER'?'이 기기는 다른 번호에 연결되어 있습니다. 설정에서 "다른 번호로"를 누른 뒤 다시 넣어 주세요.':'연결하지 못했습니다. 잠시 뒤 다시 해 주세요.'}}
  redraw();
}
async function cloudSave(force){
  if(cloud.st!=='on'||cloudAsk||!cloud.put)return;if(!force&&S.n===cloud.n)return;
  if(cloud.busy){cloud.again=true;return}
  cloud.busy=true;const n=S.n,at=Date.now();
  try{const t=await cloud.put(n,at,snapS());cloud.n=n;cloud.at=typeof t==='number'&&t?t:at;cloud.err=''}
  catch(e){if(e.message==='LOGIN_REQUIRED'){cloud.st='login';cloud.err=''}else cloud.err='서버에 저장하지 못했습니다. 이 기기에는 저장되어 있습니다.'}
  cloud.busy=false;if(cloud.again){cloud.again=false;cloudSave()}
  if(S.page==='set')redraw();
}
function cloudLine(){return cloud.st==='wait'?'서버 저장을 확인하는 중입니다.':cloud.st==='login'?'4자리 번호를 넣으면 서버에 저장되고, 다른 기기에서 이어 할 수 있습니다.':cloud.st==='off'?(cloud.err||'서버 저장을 쓸 수 없는 환경입니다. 이 기기에만 저장됩니다.'):cloud.err||(cloud.who?cloud.who+' · ':'')+(cloud.at?`서버에 저장됨: ${dayS(cloud.n)} · ${whenS(cloud.at)}`:'아직 서버에 올린 저장이 없습니다. 하루가 끝나면 올라갑니다.')}
const enc=s=>'HS2.'+btoa(unescape(encodeURIComponent(s))),dec=c=>decodeURIComponent(escape(atob(c.trim().replace(/^HS2\./,'').replace(/\s+/g,''))));
function after(){S.ask=S.ask||false;checkAch();const f=S.fx;S.fx=[];save();S.fx=f;render();motion()}
let busy=false;
function squash(fn){
  const chips=[...document.querySelectorAll('.tchip')];
  if(isCalm()||!chips.length){fn();return}
  busy=true;const box=document.querySelector('.titems').getBoundingClientRect(),cx=box.left+box.width/2,cy=box.top+box.height/2;let left=chips.length;
  chips.forEach((el,n)=>{const r=el.getBoundingClientRect();
    el.animate([{transform:'none',opacity:1},{transform:`translate(${(cx-r.left-r.width/2)*.2}px,0) scale(1.12)`,opacity:1,offset:.35},{transform:`translate(${cx-r.left-r.width/2}px,${cy-r.top-r.height/2}px) scale(.3)`,opacity:.2}],{duration:260,delay:n*25,easing:'cubic-bezier(.5,0,.7,1)',fill:'forwards'}).onfinish=()=>{if(--left===0){busy=false;S.last=null;fn();after()}}});
  return 'defer';
}
// 빈 칸을 눌렀을 때: 창 대신 한 줄 안내만. 그 업종 건물이 있으면 건물 탭으로
function emptyHint(i){const has=Object.keys(S.bh).some(k=>+k.split('-')[0]===i&&S.bh[k]>0);if(has)S.tab='b';S.toast=has?`${IND[i]} 건물 카드를 이 칸으로 끌어다 놓으세요.`:`${IND[i]} 건물이 없습니다. ${IND[i]} 일을 할 수 있는 같은 직급 5명으로 지을 수 있습니다.`}
const ACT={
  sel:e=>{const i=+e.dataset.i,s=S.slots[i];if(s.open&&!s.b){S.sel=null;emptyHint(i);return}S.sel=S.sel===i?null:i},closePanel:()=>{S.sel=null},page:e=>{S.page=e.dataset.p;S.view=null},mapLv:e=>{S.mapLv=e.dataset.v},city:e=>{goCity(+e.dataset.i);S.page='city';S.view=null},cityStep:e=>{goCity(S.ci+ +e.dataset.d)},cityNext:()=>{goCity((S.ci+1)%S.cities.length)},dexTab:e=>{S.dexTab=e.dataset.v},viewDexO:e=>{S.view={t:'o',key:e.dataset.k,n:0,dexo:1}},viewDex:e=>{S.view={t:'r',dex:+e.dataset.c}},
  tab:e=>{S.tab=e.dataset.t;S.tray=[]},tap:e=>{S.view=e.dataset.t==='r'?{t:'r',id:+e.dataset.id}:{t:e.dataset.t,key:e.dataset.k,n:+e.dataset.n}},
  viewStaff:e=>{S.view={t:'r',staff:+e.dataset.j}},
  dAdd:()=>{const v=S.view;v.t==='r'?tap('r',v.id):tap(v.t,v.key,v.n);S.view=null},dEquip:()=>{const v=S.view;S.view=null;equip(v.key,S.sel)},unequip:e=>{unequip(+e.dataset.j)},mergeO:()=>squash(mergeO),dRemove:()=>{const v=S.view;untrayCard(v.t,v.t==='r'?v.id:v.key,v.n);S.view=null},
  dLock:()=>{const v=S.view,on=toggleLock(v.t,v.t==='r'?v.id:v.key,v.n);if(v.t!=='r')v.n=lockN(v.t,v.key)-(on?1:0);snd(on?'drop':'back')},
  dDiscard:()=>{const v=S.view,g=v.t==='r'?res(v.id).g:+v.key.split('-')[v.t==='o'?3:2],nm=v.t==='r'?`${RN[g]} ${chName(res(v.id).c)}`:v.t==='o'?`${GN[g]} 옵션 ${OPTN[oparse(v.key).i][oparse(v.key).k][oparse(v.key).j]}`:`${GN[g]} ${BLD[+v.key.split('-')[0]][+v.key.split('-')[1]]}`;
    const go=()=>{discardCard(v.t,v.t==='r'?v.id:v.key,v.n)};S.view=null;if(g>=1)S.sure={msg:`${nm} 카드를 버립니다.`,fee:DISC[g],go};else go()},
  sort:()=>{S.sort=((S.sort||0)+1)%3},sureNo:()=>{S.sure=null},sureYes:()=>{const s=S.sure;S.sure=null;s.go()},dBack:()=>{unassign(S.view.staff);S.view=null},dClose:()=>{S.view=null},
  fill:e=>{S.tray=[];if(e.dataset.t==='r'){for(const id of e.dataset.ids.split(','))tap('r',+id)}
    else if(e.dataset.t==='o'){if(e.dataset.ks)for(const s of e.dataset.ks.split(',')){const q=s.split(':');tap('o',q[0],+q[1])}else for(let x=0;x<3;x++)tap('o',e.dataset.k)}
    else if(e.dataset.ks){for(const s of e.dataset.ks.split(',')){const q=s.split(':');tap('b',q[0],+q[1])}}
    else{const i=+e.dataset.i,gr=+e.dataset.g,ks=[0,1,2,3,4].map(k=>bk(i,k,gr)).filter(k=>S.bh[k]).sort((p,q)=>S.bh[q]-S.bh[p]);
      for(const k of ks)for(let x=lockN('b',k);x<S.bh[k]&&S.tray.length<3;x++)tap('b',k,x)}},untray:e=>untray(+e.dataset.j),
  merge:()=>squash(mergeRes),build:e=>squash(()=>build(null,e.dataset.i!=null?+e.dataset.i:null)),mergeB:()=>squash(()=>mergeB()),
  hqUp:upgradeHQ,lm:buildLM,lmToggle:()=>{S.lmShow=!S.lmShow},compact:()=>{S.compact=!S.compact},tip:()=>{S.tip=!S.tip},salesUp:upgradeSales,askPick:()=>{S.choose={k:'pick'}},askTrain:()=>{S.choose={k:'train'}},askPlan:e=>{S.choose={k:'plan',i:e.dataset.i!=null?+e.dataset.i:null}},cancelChoose:()=>{S.choose=null},
  doPick:e=>{S.choose=null;draw(+e.dataset.i)},
  doTrain:e=>{const id=+e.dataset.id;S.choose=null;render();return squash(()=>trainMerge(id))},
  doPlan:e=>{const isR=S.tray[0].t==='r',k=+e.dataset.k,pi=+e.dataset.i,ind=S.choose&&S.choose.i;S.choose=null;render();return squash(()=>isR?build(k,ind):mergeB(pi))},
  discard:()=>{const gs=S.tray.map(x=>x.t==='r'?res(x.id).g:x.g),hi=gs.filter(g=>g>=1).length;if(hi)S.sure={msg:`작업대의 카드 ${S.tray.length}장을 버립니다. ${S.tray[0].t==='r'?'사원':'고급'} 이상이 ${hi}장 들어 있습니다.`,fee:can().fee,go:discard};else discard()},recall,open:()=>{const i=S.sel;openSlot();if(S.slots[i]&&S.slots[i].open){S.sel=null;if(Object.keys(S.bh).some(k=>+k.split('-')[0]===i&&S.bh[k]>0))S.tab='b'}},sound:toggleSound,
  motion:toggleMotion,closeReport:()=>{S.report=null},closeHelp:()=>{S.help=false},helpCode:()=>{S.help=false;codeUI={busy:false,msg:''};setTimeout(()=>{const el=$('codeIn');if(el)el.focus()},60)},help:()=>{S.help=true},askNew:()=>{S.ask=true},
  cloudLoad:()=>{try{const s=JSON.parse(cloudAsk.s);if(okSave(s)){adopt(s);cloud.n=cloudAsk.n;if(cloud.who)S.owner=cloud.who;S.toast='서버 저장을 불러왔습니다.'}else S.toast='서버 저장을 읽지 못했습니다.'}catch(e){S.toast='서버 저장을 읽지 못했습니다.'}cloudAsk=null},
  achTake:()=>{const q=S.achQ||[];S.achQ=[];achOn=false;if(!q.length)return;
    for(const x of q.slice(0,5)){const r=x.r;fx(r.t==='r'?{t:'card',k:'r',id:r.id,c:r.c,g:r.g,big:1}:{t:'card',k:r.t,key:r.key,big:1})}
    const r0=q[0].r;S.tab=r0.t;S.tray=[];S.last=r0.t==='r'?r0.id:r0.key;S.page='city';S.toast=q.length>5?`보상 카드 ${q.length}장을 받았습니다. 나머지는 보관함에서 확인하세요.`:q.length>1?`보상 카드 ${q.length}장을 받았습니다.`:'보상 카드를 받았습니다.'},
  fold:e=>{const t=e.dataset.t,g=e.dataset.g;S.fold=S.fold||{};const F=S.fold[t]=S.fold[t]||{};if(F[g])delete F[g];else F[g]=1},
  clearTray:()=>{S.tray=[]},
  handView:e=>{S.gmode=+e.dataset.v;delete S.flat},
  foldAll:e=>{const t=e.dataset.t;S.fold=S.fold||{};S.fold[t]={};if(e.dataset.v==='1')for(let i=0;i<10;i++)S.fold[t][i]=1},
  cloudCancel:()=>{cloudAsk=null},
  cloudPull:()=>{if(cloud.st!=='on'||!cloud.get||cloud.busy)return;cloud.busy=true;redraw();(async()=>{try{const d=await cloud.get();if(d&&typeof d.s==='string'&&typeof d.n==='number'){cloud.n=d.n;cloud.at=d.at;cloudAsk={n:d.n,at:d.at,s:d.s,manual:true}}else S.toast='서버에 올린 저장이 없습니다.'}catch(e){S.toast='서버 저장을 가져오지 못했습니다. 잠시 뒤 다시 해 주세요.'}cloud.busy=false;redraw()})();return 'defer'},
  cloudKeep:()=>{cloudAsk=null;S.toast='이 기기의 진행을 유지합니다.'},
  codeAsk:()=>{codeUI={busy:false,msg:''};setTimeout(()=>{const el=$('codeIn');if(el)el.focus()},60)},codeClose:()=>{codeUI=null},
  codeGo:()=>{const v=($('codeIn').value||'').trim();if(!/^[0-9]{4}$/.test(v)){codeUI.msg='숫자 4자리를 넣어 주세요.';return}codeLogin(v);return 'defer'},
  codeSwap:()=>{(async()=>{await cloudSave(true);SE=null;keepSE();cloud.st='login';cloud.who='';cloud.n=-1;cloud.at=0;cloud.err='';cloudAsk=null;S.toast='지금까지의 진행을 서버에 올리고 연결을 풀었습니다.';redraw()})();return 'defer'},
  cloudNow:()=>{cloudSave(true);S.toast=cloud.st==='on'?'서버에 올리는 중입니다.':'서버 저장을 쓸 수 없습니다.'},
  ioOut:()=>{io={t:'out',code:enc(snapS()),msg:''}},ioIn:()=>{io={t:'in',msg:''}},ioClose:()=>{io=null},
  ioCopy:()=>{const el=$('ioText');el.focus();el.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(io.code).catch(()=>{});io.msg=ok?'복사했습니다.':'글자를 모두 선택해 두었습니다. 길게 눌러 복사하세요.'},
  ioLoad:()=>{let s=null;try{s=JSON.parse(dec($('ioText').value))}catch(e){}if(!okSave(s)){io.msg='읽을 수 없는 글자입니다. 처음부터 끝까지 모두 붙여 넣었는지 확인하세요.';return}adopt(s);io=null;S.toast='저장을 불러왔습니다.'},cancelNew:()=>{S.ask=false},doNew:()=>{newGame();S.help=false;S.tut=0},tutSkip:()=>{S.tut=99},tutCode:()=>{codeUI={busy:false,msg:''};setTimeout(()=>{const el=$('codeIn');if(el)el.focus()},60)}
};
document.addEventListener('click',ev=>{if(skipClick){skipClick=false;return}if(shown||busy)return;const e=ev.target.closest('[data-a]');if(!e||e.disabled)return;const f=ACT[e.dataset.a];if(f){snd('tap');S.last=null;if(f(e)!=='defer')after()}});
function one(){if(shown||busy)return false;S.last=null;const ok=draw();after();return ok}
$('draw1').addEventListener('click',one);
$('draw3').addEventListener('click',()=>{if(shown)return;S.last=null;let any=false;for(let i=0;i<3;i++){if(!draw())break;any=true;if(S.report)break}after()});
let started=false;
function start(d){
  if(started)return;started=true; // 화면 크기가 바뀌어 다시 불려도 진행 중인 판을 덮어쓰지 않습니다
  if(d&&d.v===2&&d.slots)S=d;
  else{try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');if(s&&s.v===2&&s.slots)S=s}catch(e){}}
  if(!S){newGame();S.help=false;S.tut=0}
  if(S.tut==null)S.tut=S.n>0?99:0; // 예전 저장: 이미 하던 판이면 안내를 건너뜀
  adopt(S);checkAch();
  window.claude?.hot?.snapshot?.(()=>{syncCity();return{...S,fx:[],view:null}});S.view=null;S.fx=[];applyMotion();applySound();if(sysCalm&&!mpref)S.toast='기기에 움직임 줄이기가 켜져 있어 움직임을 껐습니다. 위의 움직임 버튼으로 켤 수 있습니다.';render();motion();cloudInit();
}
// 바로 채우기 줄: 양옆 화살표로 넘기기 (넘칠 때만 보임)
function arrows(){const R=$('ready'),over=R.scrollWidth>R.clientWidth+2;$('rprev').hidden=$('rnext').hidden=!over;$('rprev').disabled=R.scrollLeft<=1;$('rnext').disabled=R.scrollLeft>=R.scrollWidth-R.clientWidth-1}
$('rprev').addEventListener('click',()=>$('ready').scrollBy({left:-$('ready').clientWidth*.8}));
$('rnext').addEventListener('click',()=>$('ready').scrollBy({left:$('ready').clientWidth*.8}));
$('ready').addEventListener('scroll',arrows);addEventListener('resize',arrows);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
