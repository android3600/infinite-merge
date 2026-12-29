// ===== 대전 모드 화면 (규칙은 battle.js) =====
(()=>{
const $=id=>document.getElementById(id);
const GC=['#8A93A5','#22A565','#3B82F6','#9B5DE5','#F0A51E'];
const tint=(g,a)=>{const h=GC[g];return `rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`};
const IS=['요식','소매','서비','농업','어업','제조','숙박','교육','오락','문화'];
// 도트 그림을 한 번만 그려 두고 주소로 씁니다
const SPR={r:[],b:{},k:[]};
function toUrl(s){const c=document.createElement('canvas');c.width=s.w;c.height=s.h;const x=c.getContext('2d');
  for(let i=0;i<s.w*s.h;i++){const t=s.d.substr(i*2,2);if(t==='..')continue;x.fillStyle=s.p[parseInt(t,16)];x.fillRect(i%s.w,Math.floor(i/s.w),1,1)}
  return c.toDataURL()}
try{SPR.r=SPRD.r.map(toUrl);for(const k in SPRD.b)SPR.b[k]=toUrl(SPRD.b[k]);SPR.k=(SPRD.k||[]).map(toUrl)}catch(e){}
// 사장님 그림: 전신(kimg)과 동그랗게 자른 얼굴(kface). 번호는 BOSSES 순서
const kimg=(i,w,h)=>SPR.k[i]?`<img class="px" draggable="false" src="${SPR.k[i]}" width="${w}" height="${h}" alt="">`:'';
const kface=(i,z)=>{if(!SPR.k[i])return '';const k=z/24;return `<span class="kface" style="width:${z}px;height:${z}px" aria-hidden="true"><img class="px" draggable="false" src="${SPR.k[i]}" style="width:${(32*k).toFixed(1)}px;height:${(40*k).toFixed(1)}px;left:${(z/2-15.5*k).toFixed(1)}px;top:${(z/2-11.5*k).toFixed(1)}px" alt=""></span>`};
const KI=()=>{const g=BT.B;return g&&g.opt.city!=null?g.opt.city:0};
const pimg=(c,w,h)=>SPR.r[c]?`<img class="px" draggable="false" src="${SPR.r[c]}" width="${w}" height="${h}" alt="">`:'';
const bimg=(i,k,w,h)=>SPR.b[i+'-'+k]?`<img class="px" draggable="false" src="${SPR.b[i+'-'+k]}" width="${w}" height="${h}" alt="">`:'';
const apts=c=>{const s=chSub(c);return IS[chApt(c)]+(s==null?'':' · '+IS[s])};
const tname=t=>TRAIT[t.t]+(t.s?'+':'');
const n0=v=>Math.round(v).toLocaleString('ko-KR');
const sg=v=>(v<0?'−':'+')+n0(Math.abs(v)); // 부호를 붙인 금액
const KEY='hapseong-battle-v1',OKEY='hapseong-battle-opt';
const U={sel:[],slot:null,modal:null,todo:{b:[],s:[],m:[],d:[]},opt:{days:20,score:'profit',level:1,auto:true,pace:'normal',snd:true,motion:'auto'},fx:null,busy:false,peek:false,shownN:-1,undo:null,passT:0,lead:'',hold:0,lastN:-1,talk:0,city:null,clv:null};
const B=()=>BT.B,C=BT.C;
const save=()=>{try{if(BT.B)localStorage.setItem(KEY,JSON.stringify(BT.B));else localStorage.removeItem(KEY);localStorage.setItem(OKEY,JSON.stringify(U.opt))}catch(e){}};
try{const o=JSON.parse(localStorage.getItem(OKEY)||'null');if(o)Object.assign(U.opt,o);U.opt.score='profit'; // 점수는 이익으로만 셉니다
  const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v===1&&s.slots&&s.P)BT.B=s}catch(e){}
if(BT.B)U.lead=BT.score('me')>BT.score('ai')?'me':BT.score('me')<BT.score('ai')?'ai':'';
const selRes=()=>U.sel.map(id=>B().P.me.rs.find(x=>x.id===id)).filter(Boolean);
const profit=()=>B().opt.score!=='rev';
let toastT=0;
function toast(t){const el=$('toast');el.textContent=josa(t);el.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('on'),2600)}
// ----- 소리: 짧은 전자음 몇 가지 -----
let AC=null;
function tone(f,d,type,vol,when){if(!U.opt.snd)return;try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const t=AC.currentTime+(when||0),o=AC.createOscillator(),g=AC.createGain();o.type=type||'square';o.frequency.value=f;g.gain.setValueAtTime(vol||.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(AC.destination);o.start(t);o.stop(t+d+.02)}catch(e){}}
const seq=(fs,d,type,vol,gap)=>fs.forEach((f,i)=>tone(f,d,type,vol,i*(gap||.07)));
const SND={pick:()=>seq([660,880],.07),put:()=>seq([523,784],.09),build:()=>seq([392,523,659,784],.14),merge:()=>seq([440,660,880],.1,'square',.04,.08),out:()=>tone(200,.12,'triangle',.06),
  ai:()=>tone(247,.1,'triangle',.07),aib:()=>seq([330,262,196],.14,'triangle',.07,.08),day:()=>seq([988,1319],.12),hd:()=>tone(440,.06,'sine',.05),
  coin:()=>seq([1319,1568,2093],.06,'square',.03,.05),lead:()=>seq([523,784,1047,1319],.12,'square',.05,.08),behind:()=>seq([440,349,294],.16,'triangle',.07,.1),warn:()=>seq([311,311],.09,'sawtooth',.03,.14),
  win:()=>seq([523,659,784,1047],.2,'square',.05,.12),lose:()=>seq([392,330,262],.25,'triangle',.07,.16)};
// 숫자가 0에서 목표까지 올라가는 연출
function countUp(el,to,ms){const t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/ms),v=to*(1-Math.pow(1-k,3));el.textContent=sg(v);if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)}
// ----- 움직이는 효과: 화면 위로 조각을 날려 보냅니다 (연출 속도가 '끔'이거나 움직임 줄이기 설정이면 건너뜀) -----
// 기기(운영체제)의 '움직임 줄이기'가 켜져 있으면 효과를 끕니다. 설정에서 '항상 켬'을 고르면 기기 설정과 상관없이 켭니다
const osReduce=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches);
const reduced=()=>U.opt.motion!=='on'&&osReduce();
const calm=()=>U.opt.pace==='off'||reduced();
const AFTER=[]; // 화면을 그린 직후에 한 번 실행할 일
const mid=r=>({x:r.left+r.width/2,y:r.top+r.height/2});
function fly(html,from,to,o){
  o=o||{};const el=document.createElement('div');el.className='flyer '+(o.cls||'');el.innerHTML=html;document.body.appendChild(el);
  const a=mid(from),b=mid(to),w=o.w||from.width,h=o.h||from.height;el.style.cssText=`left:${a.x-w/2}px;top:${a.y-h/2}px;width:${w}px;height:${h}px`;
  const an=el.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(b.x-a.x)*.55}px,${(b.y-a.y)*.55-(o.arc==null?34:o.arc)}px) scale(${o.midS||1.15})`,opacity:1,offset:.55},{transform:`translate(${b.x-a.x}px,${b.y-a.y}px) scale(${o.endS||.35})`,opacity:o.fade==null?.15:o.fade}],{duration:o.ms||520,delay:o.delay||0,easing:'cubic-bezier(.4,0,.2,1)',fill:'both'});
  an.onfinish=()=>el.remove();setTimeout(()=>el.remove(),(o.ms||520)+(o.delay||0)+400);return an}
function banner(text,cls){if(calm()||!B()||B().over)return;document.querySelectorAll('.banner').forEach(e=>e.remove());const el=document.createElement('div');el.className='banner '+cls;el.textContent=text;document.body.appendChild(el);setTimeout(()=>el.remove(),1700)}
function tweenNum(el,from,to,ms){const t0=performance.now(),st=t=>{const k=Math.min(1,(t-t0)/ms),v=from+(to-from)*(1-Math.pow(1-k,3));el.textContent=n0(v)+'원';if(k<1&&el.isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}
// 주민 카드의 화면 위치와 그림을 기억해 두었다가, 다시 그린 뒤 그 자리에서 날려 보냅니다
const grab=ids=>calm()?[]:ids.map(id=>{const el=document.querySelector(`[data-a="card"][data-id="${id}"]`),im=el&&el.querySelector('img');return el&&im?{r:el.getBoundingClientRect(),src:im.src}:null}).filter(Boolean);
const faceH=v=>`<img class="px" src="${v.src}" width="64" height="80" alt="">`;
const inView=el=>{if(!el)return false;const r=el.getBoundingClientRect(),dk=document.querySelector('.dock'),top=document.querySelector('.top'),lim=dk?dk.getBoundingClientRect().top:innerHeight;return r.bottom<=lim&&r.top>=(top?top.getBoundingClientRect().bottom-6:0)};
const flyTo=(src,sel,o,alt)=>{if(src.length)AFTER.push(()=>{let to=document.querySelector(sel);if(alt&&!inView(to)){to=document.querySelector(alt)||to;if(to)to.animate([{transform:'scale(1)'},{transform:'scale(1.35)',color:'#0E7A45'},{transform:'scale(1)'}],{duration:520,delay:(o&&o.ms||520)-80})}if(!to)return;const tr=to.getBoundingClientRect();src.forEach((v,z)=>fly(faceH(v),v.r,tr,Object.assign({w:64,h:80,delay:z*40},o)))})};
const dropOut=src=>{if(src.length)AFTER.push(()=>src.forEach((v,z)=>fly(faceH(v),v.r,{left:v.r.left+(z%2?24:-24),top:v.r.top+150,width:v.r.width,height:v.r.height},{w:64,h:80,delay:z*50,ms:480,endS:.7,fade:0,arc:-14})))};
// 판 시작: 나와 사장님이 마주 서는 화면. 누르면 바로 넘어갑니다
function vsIntro(done){
  const el=document.createElement('div');el.className='vsx';el.innerHTML=`<div class="vl"><small>도전자</small><b>나</b></div><div class="vv">VS</div><div class="vr">${kimg(KI(),96,120)}<small>${BT.CITY}의 경쟁사</small><b>${BT.AI_FULL}</b><i>“${BT.AI_LINE}”</i>${BT.STYLE[BT.AI_STYLE]?`<em>${BT.STYLE[BT.AI_STYLE][0]}</em>`:''}${BT.PERK_ON&&BT.PERK[BT.AI_STYLE]?`<u class="vp">특기: ${BT.PERK[BT.AI_STYLE]}</u>`:''}</div><span class="vt">누르면 시작합니다</span>`;
  document.body.appendChild(el);let fin=false;const end=()=>{if(fin)return;fin=true;el.classList.add('out');setTimeout(()=>{el.remove();done()},240)};
  el.addEventListener('click',e=>{e.stopPropagation();end()});setTimeout(end,2600);setTimeout(()=>seq([196,196,262,392],.16,'square',.05,.13),250)}
// ----- 사장님 말풍선: 점수판의 사장님 쪽 아래에 잠깐 떴다 사라집니다 -----
const TALK={
  lost:['어이쿠, 거긴 내가 보던 자린데.','허허, 손이 빠르시네.','그 칸… 아깝구먼.'],
  hotLost:['거긴 내가 찜해 둔 명당인데!','잘되는 자리를 채 가시다니.'],
  built:['이게 장사지.','한 칸 접수했습니다.','자리는 먼저 앉는 사람이 임자요.'],
  hotBuilt:['명당은 역시 내 차지지.','잘되는 자리는 놓칠 수 없지요.'],
  ahead:['역시 장사는 경력이지.','슬슬 차이가 나는구먼.'],
  behind:['잠깐 방심했네…','어라, 언제 뒤집혔지?'],
  last:['이제 사흘 남았소. 끝까지 가 봅시다.'],
  win:['오늘은 내가 졌소. 다음엔 제대로 붙어 봅시다.','허허, 이 동네는 댁한테 넘기리다.'],
  lose:['장사는 내일도 합니다. 또 오시오.'],
  draw:['허허, 비겼구먼. 한 판 더 합시다.']};
const any=a=>a[rnd(a.length)];
let bubT=0;
function bossSay(text,delay){setTimeout(()=>{
  document.querySelectorAll('.bubble').forEach(e=>e.remove());const at=document.querySelector('.sc.ai');if(!at||!B()||B().over)return;
  const r=at.getBoundingClientRect(),el=document.createElement('div');el.className='bubble';el.innerHTML=`${kface(KI(),34)}<span><b>${BT.AI_NAME}</b>${text}</span>`;el.style.top=(r.bottom+10)+'px';document.body.appendChild(el);
  tone(330,.05,'triangle',.05);tone(392,.07,'triangle',.05,.06);clearTimeout(bubT);bubT=setTimeout(()=>el.remove(),2600)},delay||0)}
// 따라 하기: 처음 한 번씩만 할 일 단추에 설명을 붙입니다
const TKEY='hapseong-battle-tut';let TUT={};try{TUT=JSON.parse(localStorage.getItem(TKEY)||'{}')||{}}catch(e){}
const tutDone=k=>{if(!TUT[k]){TUT[k]=1;try{localStorage.setItem(TKEY,JSON.stringify(TUT))}catch(e){}}};
const leadNow=()=>{const m=BT.score('me'),a=BT.score('ai');return m>a?'me':m<a?'ai':''};
const STEP=()=>U.opt.pace==='slow'?750:480; // 연출 한 줄의 간격(ms)
// 내 건물 가운데 이 주민을 찾는(★) 곳이 있는가
const starFor=c=>BT.mine('me').some(b=>wanted(c,b));
const IC=['#D9480F','#B7791F','#0E9F6E','#5B8C00','#0B7FAB','#64748B','#7C3AED','#2563EB','#DB2777','#A21CAF']; // 업종 색
const INDS=[...Array(10).keys()];
const hand=()=>B().P.me.rs;
const pills=c=>{const a=chApt(c),s=chSub(c);return `<span class="ap"><i class="pill" style="--ic:${IC[a]}">${IS[a]}</i>${s==null?'':`<i class="pill sub" style="--ic:${IC[s]}">${IS[s]}</i>`}</span>`};
function rcard(x,o){o=o||{};const t=chTrait(x.c);
  return `<button class="card${o.cls||''}${starFor(x.c)?' star':''}" style="--gc:${GC[x.g]};--tint:${tint(x.g,.16)}" ${o.attrs||''} aria-label="${chName(x.c)}, ${RN[x.g]}, 적성 ${apts(x.c)}${t?', 특기 '+tname(t):''}${o.label||''}"><span class="art">${pimg(x.c,64,80)}${x.g?`<i class="rk">${RN[x.g]}</i>`:''}${t?`<i class="tb${t.s?' s':''}">${tname(t)}</i>`:''}${o.tag||''}</span><span class="meta"><b>${chName(x.c)}</b>${pills(x.c)}${o.tags&&o.tags.length?`<span class="tags">${o.tags.map(v=>`<i>${v}</i>`).join('')}</span>`:''}</span></button>`}
// ----- 지금 할 수 있는 일: 한 번 눌러서 끝낼 수 있게 미리 계산합니다 -----
const gain=(x,b)=>profit()?BT.net(x,b):BT.net(x,b)+BT.pay(x,b); // 그 자리에 앉혔을 때 하루 점수
const weakest=b=>b.staff.reduce((m,x,z)=>gain(x,b)<gain(b.staff[m],b)?z:m,0);
function todo(){
  const b=B(),t={b:[],s:[],m:[],d:[]};if(!b||b.over)return t;
  // 짓기: 재료는 부 적성·특기 없는 사람부터 쓰고, 잘 맞을 사람은 직원으로 남깁니다
  for(const i of INDS)for(let g=4;g>=0;g--){
    if(!BT.slotOk('me',i,g))continue;const nd=BT.need('me',i),ws=hand().filter(x=>x.g===g&&canWork(x.c,i));if(ws.length<nd)continue;
    const keep=x=>(chApt(x.c)===i?2:0)+(chTrait(x.c)?1:0);
    t.b.push({i,g,re:!!b.slots[i],ids:ws.slice().sort((x,y)=>keep(x)-keep(y)).slice(0,nd).map(x=>x.id)});break}
  // 직원: 빈자리에 가장 잘 버는 사람, 자리가 찼으면 더 나은 사람으로 바꾸기
  for(const s of BT.mine('me')){
    const cs=hand().filter(x=>canWork(x.c,s.i));if(!cs.length)continue;const top=cs.reduce((a,x)=>gain(x,s)>gain(a,s)?x:a);
    if(s.staff.length<STAFF[s.g])t.s.push({i:s.i,id:top.id,swap:-1});
    else{const j=weakest(s);if(gain(top,s)>gain(s.staff[j],s)+1)t.s.push({i:s.i,id:top.id,swap:j})}}
  // 합치기: 5칸을 다 채웠거나 자리가 모자랄 때만 권합니다 (적성이 같은 3명)
  if(BT.mine('me').length>=C.maxSlots||hand().length>=C.cap-1)for(let g=0;g<4;g++){
    const by={};for(const x of hand().filter(x=>x.g===g))(by[chApt(x.c)]=by[chApt(x.c)]||[]).push(x);
    for(const a in by)if(by[a].length>=3)t.m.push({g,a:+a,ids:by[a].slice(0,3).map(x=>x.id)})}
  // 자리가 꽉 차서 못 데려올 때: 쓸 곳이 가장 적은 주민을 내보내도록 권합니다
  if(!b.picked&&hand().length>=C.cap&&!t.b.length&&!t.m.length){
    const full=BT.mine('me').length>=C.maxSlots;
    const use=x=>{let v=x.g*20;if(!full){for(const i of INDS)if(!b.slots[i]&&canWork(x.c,i))v=Math.max(v,x.g*20+hand().filter(y=>y.g===x.g&&canWork(y.c,i)).length)}
      else{const s=b.slots[chApt(x.c)];if(s&&s.o==='me')v+=3+hand().filter(y=>y.g===x.g&&chApt(y.c)===chApt(x.c)).length}
      for(const s of BT.mine('me'))if(canWork(x.c,s.i))v+=2;return v};
    t.d.push({id:hand().reduce((a,x)=>use(x)<use(a)?x:a).id})}
  return t}
// 시장의 주민이 내게 어떤 쓸모가 있는지 (많아야 두 줄)
function tagsFor(c){
  const b=B(),t=[];
  for(const s of BT.mine('me')){if(!canWork(c,s.i))continue;const st=wanted(c,s);
    if(s.staff.length<STAFF[s.g])t.push([`${BLD[s.i][s.k]} 직원${st?' ★':''}`,st?4:3]);
    else{const d=gain({c,g:0},s)-gain(s.staff[weakest(s)],s);if(d>1)t.push([`${BLD[s.i][s.k]} 교체 ${sg(d)}원`,2.5+d/1000])}}
  if(BT.mine('me').length<C.maxSlots){
    for(const i of INDS)if(!b.slots[i]&&canWork(c,i)){const n=hand().filter(x=>x.g===0&&canWork(x.c,i)).length;if(n)t.push([`${IS[i]} ${n}→${n+1}명${n+1>=5?' 짓기':''}`,n+1>=5?5:1+n/10])}
  }else{const a=chApt(c),s=b.slots[a];if(s&&s.o==='me'){const n=hand().filter(x=>x.g===0&&chApt(x.c)===a).length;t.push([`${IS[a]} 합치기 ${n}→${n+1}명`,1])}}
  return t.sort((x,y)=>y[1]-x[1]).slice(0,2).map(x=>x[0])}
// ----- 정복전: 충남 15개 시·군. 도시마다 별 3개(쉬움·보통·어려움)가 있고, 이긴 난이도의 별이 칠해집니다.
// 별을 하나라도 딴 도시는 클리어로 보고 이웃 도시가 열립니다 -----
const CKEY='hapseong-battle-camp';let CAMP={stars:{}};try{const c=JSON.parse(localStorage.getItem(CKEY)||'null');if(c&&c.stars)CAMP=c}catch(e){}
const campSave=()=>{try{localStorage.setItem(CKEY,JSON.stringify(CAMP))}catch(e){}};
// ----- 서버 저장 (정복전의 별) -----
// 무한 모드와 같은 Supabase, 같은 4자리 번호를 씁니다(같은 주소라 들어온 기록도 함께 씁니다). sql/03_battle_add.sql 을 실행해 둬야 동작합니다.
// 기기의 별과 서버의 별은 합칩니다(어느 한쪽에서 딴 별은 딴 것). 다른 사람 번호로 바꿔 들어오면 그 사람의 별로 바꿉니다.
const CF=window.CF||{url:'https://wyimraoomowewnsrjdnu.supabase.co',key:'sb_publishable_yA0zBBBnj96RnMztHzCvxw_PpINuHeG'};
const SKEY='hapseong-session';let SE=null,renewing=null;try{SE=JSON.parse(localStorage.getItem(SKEY)||'null')}catch(e){}
const keepSE=()=>{try{SE?localStorage.setItem(SKEY,JSON.stringify(SE)):localStorage.removeItem(SKEY)}catch(e){}};
async function sbAuth(path,body){const r=await fetch(CF.url+'/auth/v1/'+path,{method:'POST',headers:{apikey:CF.key,'Content-Type':'application/json'},body:JSON.stringify(body)}),j=await r.json().catch(()=>({}));
  if(!r.ok||!j.access_token)throw Object.assign(new Error(j.error_code||j.msg||'AUTH'),{status:r.status});SE={a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000};keepSE();return SE}
const needLogin=()=>new Error('LOGIN_REQUIRED');
const sbToken=()=>SE&&SE.x-Date.now()>60000?Promise.resolve(SE):renewing||(renewing=(SE?sbAuth('token?grant_type=refresh_token',{refresh_token:SE.r}).catch(e=>{if(e.status>=400&&e.status<500){SE=null;keepSE();throw needLogin()}throw e}):Promise.reject(needLogin())).finally(()=>{renewing=null}));
async function sbRpc(f,args){const s=await sbToken(),r=await fetch(CF.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:CF.key,Authorization:'Bearer '+s.a,'Content-Type':'application/json'},body:JSON.stringify(args||{})});
  if(r.status===204)return null;const j=await r.json().catch(()=>null);if(r.ok)return j;if(r.status===401&&SE)SE.x=0;throw Object.assign(new Error((j&&j.message)||'HTTP '+r.status),{status:r.status,code:j&&j.code})}
const cloud={st:'wait',who:'',msg:'',busy:false,again:false}; // st: wait 확인 중 | login 번호 필요 | on | off
const starOr=(a,b)=>{const o={};for(let i=0;i<15;i++){const p=a&&a[i],q=b&&b[i];if(!Array.isArray(p)&&!Array.isArray(q))continue;const v=[0,1,2,3].map(j=>!!(p&&p[j]===true)||!!(q&&q[j]===true));if(v.some(Boolean))o[i]=v}return o};
const hubDraw=()=>{if(!BT.B&&!(U.modal&&U.modal.t==='code'&&!U.modal.busy))render()};
async function cloudSync(){
  if((window.claude&&window.claude.use)||!CF.key||typeof fetch!=='function'){cloud.st='off';return}
  if(!SE){cloud.st='login';return hubDraw()}
  if(cloud.busy){cloud.again=true;return}cloud.busy=true;
  try{const d=await sbRpc('battle_load'),js=JSON.stringify,sv=starOr(d&&d.data&&d.data.stars,null),other=CAMP.owner&&d&&d.name&&CAMP.owner!==d.name;
    const m=other?sv:starOr(CAMP.stars,sv);
    if(js(m)!==js(sv))await sbRpc('battle_save',{p_data:{v:1,stars:m}});
    if(js(m)!==js(starOr(CAMP.stars,null))||(d&&d.name&&CAMP.owner!==d.name)){CAMP.stars=m;if(d&&d.name)CAMP.owner=d.name;campSave()}
    cloud.who=(d&&d.name)||'';cloud.st='on';cloud.msg=''}
  catch(e){if(e.message==='LOGIN_REQUIRED'){cloud.st='login';cloud.msg=''}else{cloud.st='off';cloud.msg=e.code==='PGRST202'||e.status===404?'서버에 대전 모드 저장이 아직 준비되지 않았습니다.':'서버 저장에 연결하지 못했습니다. 별은 이 기기에 저장됩니다.'}}
  cloud.busy=false;if(cloud.again){cloud.again=false;return cloudSync()}hubDraw()}
async function codeLogin(code){
  try{if(!SE)await sbAuth('signup',{});await sbRpc('merge_login',{p_code:code});U.modal=null;cloud.st='wait';await cloudSync();if(cloud.st==='on')toast(`${cloud.who||'번호'} 확인됨. 별을 서버에도 저장합니다.`);render()}
  catch(e){const m=e.message||'';U.modal={t:'code',msg:m==='INVALID_ACCESS_CODE'?'번호가 다릅니다. 다시 넣어 주세요.':m==='DEVICE_ALREADY_LINKED_TO_ANOTHER_PLAYER'?'이 기기는 다른 번호에 연결되어 있습니다. 무한 모드 설정에서 "다른 번호로"를 누른 뒤 다시 넣어 주세요.':'연결하지 못했습니다. 잠시 뒤에 다시 해 주세요.'};render()}}
const cloudH=()=>cloud.st==='on'?`<p class="cloudl on">서버 저장 켜짐${cloud.who?' · '+cloud.who:''}</p>`:cloud.st==='login'?`<p class="cloudl">별은 이 기기에만 저장됩니다. <button class="mini" data-a="codeAsk">번호 넣기</button></p>`:cloud.st==='wait'?'<p class="cloudl">서버 저장을 확인하는 중입니다.</p>':cloud.msg?`<p class="cloudl">${cloud.msg}</p>`:'';
// 도시마다 [쉬움, 보통, 어려움, 매우 어려움]. 앞의 셋은 별, 매우 어려움은 왕관으로 보여 줍니다
const starsOf=i=>[0,1,2,3].map(j=>!!(CAMP.stars[i]&&CAMP.stars[i][j])),starN=i=>starsOf(i).slice(0,3).filter(Boolean).length,crownN=()=>BT.BOSSES.filter((_,i)=>starsOf(i)[3]).length;
const isWon=i=>starsOf(i).some(Boolean),isOpen=i=>i===0||isWon(i)||BT.BOSSES.some((c,j)=>isWon(j)&&c.next.includes(i));
const starH=i=>{const s=starsOf(i);return s.slice(0,3).map(v=>`<s class="${v?'on':''}">★</s>`).join('')+(s[3]?'<s class="on cr">♛</s>':'')};
// 지도: 시·군의 실제 위치를 본뜬 그림. 자료는 tools/art/cmap.py 가 만듭니다(p 시·군 15곳, g 세종·대전 빈 자리, c 글자 자리 %)
const CMAPV={"w":435,"h":383,"p":["M58 35L67 31L76 28L153 112L151 122L101 158L99 153L97 145L94 142L91 143L88 147L48 40L50 39Z","M88 147L87 148L85 156L83 167L81 181L81 193L76 204L63 213L61 208L58 200L56 190L52 180L47 170L39 160L30 150L23 140L18 130L15 120L14 111L15 101L16 92L18 83L22 75L25 67L29 60L33 54L38 48L44 43L48 40Z","M76 28L86 25L96 21L108 18L120 16L134 15L150 16L166 17L180 21L192 26L201 33L208 42L211 46L197 84L153 112Z","M102 207L103 199L104 187L104 176L102 164L101 158L151 122L192 175L154 214Z","M192 175L151 122L153 112L197 84L253 153L229 176Z","M211 46L215 49L223 53L232 54L242 52L252 50L262 48L265 47L276 138L264 150L253 153L197 84Z","M265 47L272 46L282 43L292 43L303 45L313 48L324 54L333 61L342 69L349 78L356 87L360 97L361 107L360 117L276 138Z","M305 234L268 256L260 256L237 238L229 176L253 153L264 150L314 215Z","M179 256L154 214L192 175L229 176L237 238Z","M110 304L110 296L109 283L107 271L105 259L102 246L101 234L100 222L101 210L102 207L154 214L179 256L170 288Z","M226 335L221 334L217 335L170 288L179 256L237 238L260 256Z","M217 335L213 336L204 341L194 349L184 354L173 358L160 360L147 360L136 358L128 354L121 347L117 339L114 330L112 319L110 308L110 304L170 288Z","M318 343L309 341L299 339L289 338L280 338L271 339L262 341L254 341L246 340L237 338L229 335L226 335L260 256L268 256L324 310Z","M342 289L324 310L268 256L305 234Z","M400 272L402 277L406 286L411 295L415 303L419 312L421 321L422 330L422 338L419 346L414 353L408 360L400 364L392 367L382 367L371 365L361 363L352 360L344 356L336 351L327 347L318 343L318 343L324 310L342 289Z"],"g":["M360 117L356 127L354 137L353 148L354 159L357 171L361 182L366 193L367 194L314 215L264 150L276 138Z","M367 194L373 203L381 213L387 223L392 234L395 245L396 257L398 267L400 272L342 289L305 234L314 215Z"],"c":[[22.5,24.5],[11.7,32.7],[34.7,14.3],[32.6,45.3],[46.1,35.2],[55.6,24.6],[70.9,23.5],[61.2,53.9],[45.7,55.9],[31.3,66.4],[49.4,73.5],[36.3,85.2],[63.4,80.5],[70.7,70.7],[85.9,84.3]],"gc":[[73.6,43.1],[81.4,63.3]]};
function cmapH(ci){
  const st=i=>isWon(i)?'won':isOpen(i)?'open':'lock',J=U.just||{},jo=i=>J.open&&J.open.includes(i),W=CMAPV.w,H=CMAPV.h,pc=(v,t)=>((v/100*t+4)/(t+8)*100).toFixed(1);
  return `<div class="cmapv"><svg viewBox="-4 -4 ${W+8} ${H+8}" role="group" aria-label="충남 지도">${CMAPV.g.map(d=>`<path class="gap" d="${d}"/>`).join('')}${CMAPV.p.map((d,i)=>`<path d="${d}" class="${st(i)}${jo(i)?' justopen':''}" style="--d:${jo(i)?J.open.indexOf(i)*.18:0}s" ${isOpen(i)?`data-a="city" data-i="${i}" tabindex="0" role="button"`:''} aria-label="${BT.BOSSES[i].city}, ${isOpen(i)?`별 ${starN(i)}개`:'잠김'}"/>`).join('')}<path class="selp" d="${CMAPV.p[ci]}"/></svg>${CMAPV.c.map((c,i)=>`<i class="cml ${st(i)}${jo(i)?' justopen':''}${J.star&&J.star[0]===i?' juststar':''}" style="left:${pc(c[0],W)}%;top:${pc(c[1],H)}%;--d:${jo(i)?J.open.indexOf(i)*.18:0}s">${BT.BOSSES[i].city.slice(0,2)}<u>${isOpen(i)?starH(i):'잠김'}</u></i>`).join('')}${CMAPV.gc.map((c,k)=>`<i class="cml gapl" style="left:${pc(c[0],W)}%;top:${pc(c[1],H)}%">${['세종','대전'][k]}</i>`).join('')}</div>`}
const LV=['쉬움','보통','어려움','매우 어려움'];
function campH(){
  let ci=U.city!=null&&isOpen(U.city)?U.city:BT.BOSSES.findIndex((c,i)=>isOpen(i)&&!isWon(i));if(ci<0)ci=BT.BOSSES.findIndex((c,i)=>starN(i)<3);if(ci<0)ci=0;
  const c=BT.bossOf(ci),st=starsOf(ci),lv=U.clv!=null?U.clv:Math.max(0,st.indexOf(false)),L=lv<0?0:lv===3&&!st[2]?2:lv; // 매우 어려움은 그 도시의 어려움을 깬 뒤에 열림
  const cities=BT.BOSSES.filter((_,i)=>isWon(i)).length,total=BT.BOSSES.reduce((n,_,i)=>n+starN(i),0),opens=c.next.filter(j=>!isOpen(j)).map(j=>BT.BOSSES[j].city);
  return `<section class="box"><h2>충남 정복전 <small>도시 ${cities}/15 · 별 ${total}/45${crownN()?` · 왕관 ${crownN()}/15`:''}${cities>=15?' · 충남 정복!':''}</small></h2>
${cloudH()}
${cmapH(ci)}
<div class="ccard"><h3>${c.city} <span class="stars">${starH(ci)}</span></h3>
<div class="qrow">${kface(ci,58)}<p class="quote">“${c.line}” <small>— ${BT.fullOf(c)}</small></p></div>
<div class="fxl"><i class="sty">${BT.STYLE[c.style][0]} · ${BT.STYLE[c.style][1]}</i><i class="hot">잘되는 칸 · ${IND[c.hot]} ▲${Math.round(C.HOT*100)}%</i><i class="cold">안되는 칸 · ${IND[c.cold]} ▼${Math.round(C.HOT*100)}%</i></div>
<div class="lvs" role="group" aria-label="난이도">${LV.map((n,k)=>`<button data-a="clv" data-v="${k}" class="${k===L?'on':''}${k===3&&!st[2]?' lk':''}" aria-pressed="${k===L}" ${k===3&&!st[2]?'disabled aria-label="매우 어려움, 어려움을 깨면 열립니다"':''}><s class="${st[k]?'on':''}${k===3?' cr':''}">${k===3?'♛':'★'}</s><b>${n}</b><small>${k===3?(st[2]?'사장님 특기':'어려움을 깨면 열림'):'재고용 '+(BT.REHIRE[k]?BT.REHIRE[k]+'번':'없음')}</small></button>`).join('')}</div>
${L===3?`<p class="perkn"><b>사장님 특기</b> ${BT.PERK[c.style]}. 실력은 어려움과 같고 재고용은 없습니다.</p>`:''}
${opens.length?`<p class="muted">처음 이기면 ${opens.join(', ')}이(가) 열립니다.</p>`:''}
<button class="btn pri" data-a="camp" data-i="${ci}" data-v="${L}">${c.city} · ${LV[L]} ${st[L]?'다시 겨루기':'도전하기'}</button></div></section>`}
// ----- 시작 화면 -----
function seg(k,list){return `<span class="seg" role="group">${list.map(([v,l])=>`<button data-a="opt" data-k="${k}" data-v="${v}" class="${U.opt[k]===v?'on':''}" aria-pressed="${U.opt[k]===v}">${l}</button>`).join('')}</span>`}
const RULES=`<ol>
<li>인재 시장에 주민 3명이 나옵니다. 두 회사가 <b>번갈아 먼저</b> 고르고, 한 명씩 데려갑니다.</li>
<li>같은 직급 5명으로 그 업종 건물을 짓습니다. 업종마다 칸은 하나이고 <b>먼저 지은 쪽이 차지</b>합니다. 각자 5칸까지입니다.</li>
<li>지을 때 건물 2장이 나오고 그중 1장을 고릅니다.</li>
<li>건물에 직원을 넣어야 돈을 법니다. 건물이 찾는 특기와 주 적성이 모두 맞으면 ★(능력 +10%, 급여 절반)입니다.</li>
<li>같은 직급 3명을 합치면 한 직급 위 1명이 됩니다. 직급이 한 단계 오르면 능력 1.2배, 급여 1.3배이고, 어느 건물에나 들어갑니다.</li>
<li>주민은 ${C.cap}명까지 둘 수 있습니다. 시장 3번이 하루이고, 하루가 끝날 때마다 정산합니다. 점수는 <b>이익</b>(매출 − 급여·유지비)입니다.</li>
<li>상대가 업종마다 몇 명을 모았는지 숫자로 보입니다. 5명이 되면 그 칸을 지을 수 있다는 뜻입니다.</li>
<li><b>재고용</b>: 시장의 주민이 마음에 안 들면 새로 뽑습니다. 쉬움 2번, 보통 1번, 어려움과 매우 어려움은 없습니다.</li>
<li><b>정복전</b>: 이기면 이웃 도시가 열립니다. 쉬움·보통·어려움을 이길 때마다 그 도시에 별이 하나씩 붙습니다(도시마다 3개).</li>
<li><b>매우 어려움</b>: 그 도시의 어려움을 깨면 열립니다. 실력은 어려움과 같고 사장님 <b>특기</b>가 붙습니다(속공형: 주민 1명 더 데리고 시작, 품질형: ★ 직원 매출 +5%p, 견제형: 사흘 중 이틀은 하루의 첫 시장을 먼저 고름). 이기면 왕관(♛)을 받습니다.</li>
<li>판마다 <b>잘되는 칸</b>(매출 +10%)과 <b>안되는 칸</b>(−10%)이 하나씩 있습니다. 판은 위에서부터 <b>내 건물</b>, <b>빈 칸</b>, <b>상대 건물</b> 순서로 보입니다.</li>
</ol>`;
function startH(){return `<div class="start">
<h1>대전 모드 <button class="mini" data-a="help">규칙 보기</button></h1>
<p class="lead">충남 15개 시·군의 사장님과 한 도시씩 겨룹니다. 도시의 10칸을 나눠 갖고, 정해진 날까지 더 많이 번 쪽이 이깁니다.</p>
${reduced()?'<div class="motionnote"><b>움직임 효과가 꺼져 있습니다</b>이 기기(윈도우·휴대폰)의 "애니메이션 효과" 또는 "움직임 줄이기" 설정 때문에 카드가 날아가는 효과, 건물이 솟는 효과가 보이지 않습니다.<button class="btn" data-a="opt" data-k="motion" data-v="on">이 게임에서는 효과 켜기</button></div>':''}
${campH()}
<section class="box"><h2>설정</h2>
<div class="optrow"><span>한 판 길이<small>하루에 시장 3번</small></span>${seg('days',[[15,'15일'],[20,'20일'],[30,'30일']])}</div>
<div class="optrow"><span>연출 속도<small>상대가 한 일, 정산, 시장이 차례로 나오는 빠르기</small></span>${seg('pace',[['slow','천천히'],['normal','보통'],['off','끔']])}</div>
<div class="optrow"><span>움직임 효과<small>${osReduce()?'이 기기는 움직임 줄이기가 켜져 있습니다':'기기에서 움직임 줄이기를 켜 두면 꺼집니다'}</small></span>${seg('motion',[['auto','기기 설정대로'],['on','항상 켬']])}</div>
<div class="optrow"><span>소리</span>${seg('snd',[[true,'켬'],[false,'끔']])}</div>
<div class="optrow"><span>자동 넘김<small>할 일이 없으면 데려온 뒤 저절로 다음 시장</small></span>${seg('auto',[[true,'켬'],[false,'끔']])}</div>
</section>
<section class="box"><h2>자유 대전 <small>서산시에서 연습. 칸 효과는 판마다 바뀝니다</small></h2>
<div class="optrow"><span>경쟁사 실력<small>재고용: 쉬움 2번, 보통 1번, 그 위는 없음. 매우 어려움은 사장님 특기가 붙습니다</small></span>${seg('level',[[0,'쉬움'],[1,'보통'],[2,'어려움'],[3,'매우 어려움']])}</div>
<button class="btn sec" data-a="start" style="margin-top:10px">자유 대전 시작</button></section>
<section class="box"><h2>규칙</h2>${RULES}</section>
<a class="link" href="index.html">무한 모드로 돌아가기</a>
<p class="muted" style="margin-top:14px;text-align:center">수치는 임시입니다.</p>
</div>`}
// ----- 대전 화면 -----
function okSlots(){const R=selRes(),s=new Set();if(R.length===1)for(const i of INDS)if(BT.seatOk('me',R[0],i))s.add(i);for(const i of BT.buildInds('me',U.sel))s.add(i);return s}
const PCT=()=>Math.round(C.HOT*100);
// 잘되는 칸·안되는 칸은 칸 위쪽에 색 띠로 보여 줍니다 (빨강 ▲ / 청회색 ▼)
const hcCls=i=>i===B().hot?' ishot':i===B().cold?' iscold':'';
const indH=i=>i===B().hot?`<span class="ind rb hot">${IS[i]} ▲${PCT()}%</span>`:i===B().cold?`<span class="ind rb cold">${IS[i]} ▼${PCT()}%</span>`:`<span class="ind" style="color:${IC[i]}">${IND[i]}</span>`;
const fxWord=i=>i===B().hot?`, 잘되는 칸 매출 +${Math.round(C.HOT*100)}%`:i===B().cold?`, 안되는 칸 매출 −${Math.round(C.HOT*100)}%`:'';
function slotH(i,ok){
  const s=B().slots[i],fx=U.fx&&U.fx.slots&&U.fx.slots[i],cls=(ok.has(i)?' ok':'')+(U.slot===i?' sel':'')+(fx?' fx '+fx.cls:''),pop=fx?`<i class="pop">${fx.label}</i>${fx.cls==='fxa'?'<i class="flag"></i>':''}${(fx.cls==='fxa'||fx.cls==='fxb')&&i===B().hot?[0,1,2,3,4,5,6,7].map(k=>`<i class="spk" style="--a:${k*45+20}deg"></i>`).join(''):''}`:'';
  if(!s){const m=BT.cnt('me',i),a=BT.cnt('ai',i);
    return `<button class="slot empty${cls}${hcCls(i)}${a>=4&&BT.mine('ai').length<C.maxSlots?' danger':''}" data-a="slot" data-i="${i}" aria-label="${IND[i]} 칸, 비어 있음. 나 ${m}명, 상대 ${a}명${fxWord(i)}">${indH(i)}<em><u class="me${m>=5?' hot':''}">나 ${m}</u><u class="ai${a>=4?' hot':''}">상<span class="w">대</span> ${a}</u></em></button>`}
  // 직원 자리: 직급 이름을 직급 색 딱지로 보여 주고, 잘 맞는 직원은 ★을 붙임
  const seats=Array.from({length:STAFF[s.g]},(_,j)=>{const x=s.staff[j];return x?`<i class="rk2" style="background:${GC[x.g]}">${wanted(x.c,s)?'★ ':''}${RN[x.g]}</i>`:''}).join('');
  const lack=s.o==='me'&&s.staff.length<STAFF[s.g];
  return `<button class="slot ${s.o}${cls}${lack?' lack':''}${hcCls(i)}" style="--gc:${GC[s.g]}" data-a="slot" data-i="${i}" aria-label="${IND[i]} 칸, ${s.o==='me'?'내':'상대'} ${BLD[s.i][s.k]}, 직원 ${s.staff.map(x=>RN[x.g]+' '+chName(x.c)+(wanted(x.c,s)?' 잘 맞음':'')).join(', ')||'없음'}${lack?', 빈자리 있음':''}${fxWord(i)}">${indH(i)}${bimg(s.i,s.k,48,40)}<b>${BLD[s.i][s.k]}</b><span class="seat">${seats}</span>${pop}</button>`}
// 판은 세 줄: 내 건물(지은 순서) · 빈 칸(아직 아무도 안 지은 업종) · 상대 건물. 칸마다 data-i 는 업종 번호 그대로입니다
function boardH(ok){
  const b=B(),row=w=>{const L=INDS.filter(i=>b.slots[i]&&b.slots[i].o===w).sort((x,y)=>(b.slots[x].t==null?x:b.slots[x].t)-(b.slots[y].t==null?y:b.slots[y].t));
    return `<div class="zone ${w}"><h4>${w==='me'?'내 건물':BT.AI_NAME+' 건물'} <small>${L.length}/${C.maxSlots}</small></h4><div class="board${L.length?'':' none'}">${L.map(i=>slotH(i,ok)).join('')}${Array.from({length:C.maxSlots-L.length},()=>'<span class="slot ph" aria-hidden="true"></span>').join('')}</div></div>`};
  const E=INDS.filter(i=>!b.slots[i]),meFull=BT.mine('me').length>=C.maxSlots;
  return row('me')+(E.length?`<div class="zone lots"><h4>빈 칸 <small>${meFull?'나는 5칸을 다 채웠습니다':'같은 직급 5명으로 지으면 내 건물이 됩니다'}</small></h4><div class="board">${E.map(i=>slotH(i,ok)).join('')}</div></div>`:'')+row('ai')}
const mini=x=>`<span>${pimg(x.c,32,40)}${chName(x.c)}</span>`;
function infoH(i){
  const s=B().slots[i],bo=U.todo.b.find(o=>o.i===i);
  if(!s){
    const full=BT.mine('me').length>=C.maxSlots,ws=hand().filter(x=>x.g===0&&canWork(x.c,i));
    return `<section class="box info"><h3><span style="color:${IC[i]}">${IND[i]}</span> 칸 <span class="chip">비어 있음</span><button class="mini x" data-a="unslot" aria-label="닫기">닫기</button></h3>
<p>${full?'나는 이미 5칸을 채워 더 차지할 수 없습니다.':`같은 직급 5명으로 지으면 차지합니다. 내 인턴 ${ws.length}명, 상대 ${BT.cnt('ai',i)}명.`}</p>
${i===B().hot?`<p class="fxnote">잘되는 칸입니다(매출 +${PCT()}%). 먼저 짓는 쪽이 가집니다.</p>`:i===B().cold?`<p class="fxnote">안되는 칸입니다(매출 −${PCT()}%).</p>`:''}
${ws.length?`<div class="minis">${ws.map(mini).join('')}</div>`:''}
${bo?`<button class="btn pri wide" data-a="doBuild" data-i="${i}">${IND[i]} 건물 짓기</button>`:full?'':`<p class="muted" style="margin-top:6px">${Math.max(1,5-ws.length)}명이 더 필요합니다.</p>`}</section>`}
  const me=s.o==='me',rev=BT.bRev(s),cost=BT.bCost(s),free=s.staff.length<STAFF[s.g];
  const st=s.staff.map((x,j)=>`<button class="staff" style="--gc:${GC[x.g]}" ${me?`data-a="out" data-j="${j}"`:'disabled'}>${pimg(x.c,32,40)}<span><b>${chName(x.c)}${wanted(x.c,s)?' ★':''}</b><small>${RN[x.g]} · ${chApt(x.c)===s.i?'주 적성':'부 적성'} · 하루 ${sg(gain(x,s))}원${me?' · 눌러서 빼기':''}</small></span></button>`).join('')+Array.from({length:STAFF[s.g]-s.staff.length},()=>`<span class="staff none">빈자리</span>`).join('');
  const cs=me?hand().filter(x=>canWork(x.c,s.i)).sort((a,b)=>gain(b,s)-gain(a,s)).slice(0,4):[];
  return `<section class="box info"><h3>${BLD[s.i][s.k]} <span class="chip" style="background:${tint(s.g,.16)}">${GN[s.g]}</span><span class="chip">${TYPE[s.k]}</span><span class="chip" style="background:${me?'var(--mebg)':'var(--aibg)'};color:${me?'var(--me)':'var(--ai)'}">${me?'내 건물':'상대 건물'}</span><button class="mini x" data-a="unslot" aria-label="닫기">닫기</button></h3>
<div class="staffs">${st}</div>
${cs.length?`<p class="muted" style="margin-top:8px">${free?'누르면 직원으로 들어갑니다.':`누르면 ${chName(s.staff[weakest(s)].c)}와(과) 바꿉니다.`}</p><div class="cands">${cs.map(x=>`<button class="cand" data-a="put" data-id="${x.id}">${pimg(x.c,32,40)}<span><b>${chName(x.c)}${wanted(x.c,s)?' ★':''}</b><small>${RN[x.g]} · ${chApt(x.c)===s.i?'주 적성':'부 적성 0.9배'}</small></span>${(()=>{const d=free?gain(x,s):gain(x,s)-gain(s.staff[weakest(s)],s);return `<em class="${d>0?'up':'down'}">${free?'넣으면':'바꾸면'}<br>하루 ${sg(d)}원</em>`})()}</button>`).join('')}</div>`:me&&free?'<p style="margin-top:6px;color:var(--red);font-weight:700">직원이 없으면 매출이 없습니다. 이 업종에서 일할 수 있는 주민을 시장에서 데려오세요.</p>':''}
<div class="rows"><span>칸 효과</span><b>${[s.i===B().hot?`잘되는 칸 +${Math.round(C.HOT*100)}%`:'',s.i===B().cold?`안되는 칸 −${Math.round(C.HOT*100)}%`:''].filter(Boolean).join(' · ')||'없음'}</b><span>찾는 인재</span><b>${TRAIT[wantOf(s.i,s.k)]} (${IND[s.i]} 주 적성)</b><span>하루 매출</span><b>${n0(rev)}원</b><span>하루 급여·유지비</span><b>${n0(cost)}원</b><span>하루 이익</span><b>${sg(rev-cost)}원</b></div></section>`}
function marketCards(still){
  const b=B(),m=b.market;
  return `<div class="cards three${U.fx&&U.fx.deal?' redeal':''}">${m.cards.map((cd,j)=>rcard({c:cd.c,g:0},{cls:cd.by==='ai'&&!still?' byai':cd.by?' gone':'',attrs:cd.by||b.picked||hand().length>=C.cap?'disabled':`data-a="pick" data-j="${j}"`,tags:cd.by?[]:tagsFor(cd.c),tag:cd.by?`<span class="tag ${cd.by}"><span>${cd.by==='me'?'내가 데려옴':'상대가 데려감'}</span></span>`:'',label:cd.by?(cd.by==='me'?', 내가 데려옴':', 상대가 데려감'):''})).join('')}</div>`}
function buildWhy(){
  const b=B(),R=selRes(),g=R[0].g;if(!R.every(x=>x.g===g))return '직급이 같은 사람끼리만 건물을 지을 수 있습니다.';
  const com=[...Array(10).keys()].filter(i=>R.every(x=>canWork(x.c,i)));if(!com.length)return '이 5명이 함께 일할 수 있는 업종이 없습니다. 적성(주 · 부)이 겹쳐야 합니다.';
  return com.map(i=>{const s=b.slots[i];return !s?`${IND[i]} 칸은 비어 있지만 나는 이미 ${C.maxSlots}칸을 채웠습니다.`:s.o==='ai'?`${IND[i]} 칸은 상대가 차지했습니다.`:`${IND[i]} 칸에는 이미 내 건물이 있습니다.`}).join(' ')}
function hint(){
  const b=B(),R=selRes(),n=R.length;
  if(b.over)return['대전이 끝났습니다.',0];
  if(!n)return['주민을 직접 눌러 고를 수도 있습니다. 3명은 합치기, 5명은 짓기, 고른 뒤 내보내기도 됩니다.',0];
  const inds=BT.buildInds('me',U.sel);
  if(inds.length)return[`${inds.map(i=>IND[i]).join(', ')} 건물을 지을 수 있습니다. 짓기를 누르거나 초록색 칸을 누르세요.`+(BT.canMerge('me',U.sel)?' 합칠 수도 있습니다.':''),1];
  if(n===1)return['위에 넣을 수 있는 곳이 나옵니다. 길게 눌러 건물로 끌어다 놓아도 됩니다.',0];
  if(BT.canMerge('me',U.sel)){const a=chApt(R[0].c),same=R.every(x=>chApt(x.c)===a);return[`합치면 ${RN[R[0].g+1]} 한 명이 됩니다. `+(same?`적성이 모두 ${IND[a]}이라 ${IND[a]} 주민으로 나옵니다.`:'적성이 섞여 있어 150명 중 무작위로 나옵니다.'),1]}
  if(n===3)return['직급이 같은 3명이어야 합칠 수 있습니다.',0];
  if(n===5)return[buildWhy(),0];
  return[`${n}명을 골랐습니다. 3명은 합치기, 5명은 건물 짓기입니다.`,0]}
function todoH(){
  const b=B(),t=U.todo,n=t.b.length+t.s.length+t.m.length+t.d.length;
  const name=id=>{const x=hand().find(y=>y.id===id);return x?chName(x.c):''};
  const coach=(k,txt,z)=>!TUT[k]&&z===0?`<i class="coach">${txt}</i>`:'';
  const items=t.b.map((o,z)=>`<button data-a="doBuild" data-i="${o.i}"${!TUT.b&&z===0?' class="co"':''}>${coach('b','여기를 누르면 5명으로 건물을 지어 칸을 차지합니다',z)}<b style="color:${IC[o.i]}">${IND[o.i]} ${o.re?'다시 짓기':'건물 짓기'}</b><small>${RN[o.g]} ${o.ids.length}명으로 칸 차지${o.i===b.hot?' · 잘되는 칸':o.i===b.cold?' · 안되는 칸':''}</small></button>`)
    .concat(t.s.map((o,z)=>{const s=b.slots[o.i],x=hand().find(y=>y.id===o.id);return `<button data-a="doStaff" data-n="${z}"${!TUT.s&&z===0?' class="co"':''}>${coach('s','건물은 직원이 있어야 돈을 법니다. 눌러서 넣으세요',z)}<b>${BLD[s.i][s.k]} ${o.swap<0?'직원 넣기':'직원 바꾸기'}</b><small>${chName(x.c)}${wanted(x.c,s)?' ★':''}${o.swap<0?'':` ← ${chName(s.staff[o.swap].c)}`} · 하루 ${sg(gain(x,s)-(o.swap<0?0:gain(s.staff[o.swap],s)))}원</small></button>`}))
    .concat(t.m.map((o,z)=>`<button data-a="doMerge" data-n="${z}"${!TUT.m&&z===0?' class="co"':''}>${coach('m','세 명을 합치면 직급이 올라 더 잘 법니다',z)}<b style="color:${IC[o.a]}">${IND[o.a]} ${RN[o.g]} 3명 합치기</b><small>${o.ids.map(name).join(', ')} → ${RN[o.g+1]} 1명</small></button>`))
    .concat(t.d.map(o=>`<button data-a="doOut" data-id="${o.id}" class="warn"><b>자리가 꽉 찼습니다 · ${name(o.id)} 내보내기</b><small>쓸 곳이 가장 적은 주민입니다. 다른 사람은 직접 골라 내보내세요</small></button>`));
  return `<section class="box"><h2>지금 할 수 있는 일 <small>누르면 바로 됩니다</small></h2>${n?`<div class="todo">${items.join('')}</div>`:`<p class="muted">${b.picked?'없습니다. 차례를 넘기세요.':'아직 없습니다. 시장에서 한 명을 데려오세요.'}</p>`}</section>`}
function placeH(){
  const x=selRes()[0],rows=BT.mine('me').filter(s=>canWork(x.c,s.i)).map(s=>{
    const free=s.staff.length<STAFF[s.g],old=free?null:s.staff[weakest(s)],g=gain(x,s),d=old?g-gain(old,s):g;
    return [d,`<button class="cand" data-a="place" data-i="${s.i}">${bimg(s.i,s.k,48,40)}<span><b>${BLD[s.i][s.k]}${wanted(x.c,s)?' ★':''}</b><small>${free?'빈자리':`지금 ${chName(old.c)}${wanted(old.c,s)?' ★':''} 하루 ${sg(gain(old,s))}원`} → ${chName(x.c)} ${sg(g)}원</small></span><em class="${d>0?'up':'down'}">${free?'넣기':'바꾸기'}<br>${sg(d)}원</em></button>`]}).sort((a,b)=>b[0]-a[0]);
  return `<section class="box info"><h3>${chName(x.c)}을(를) 넣을 수 있는 곳 <button class="mini x" data-a="clear">닫기</button></h3>${rows.length?`<div class="cands">${rows.map(r=>r[1]).join('')}</div>`:`<p>지금은 넣을 수 있는 내 건물이 없습니다. 적성(주 · 부)이 맞는 건물이 있어야 합니다.</p>`}</section>`}
function gameH(){
  const b=B(),day=Math.min(b.opt.days,Math.floor(b.n/C.perDay)+1),k=b.over?C.perDay:b.n%C.perDay+1,m=BT.score('me'),a=BT.score('ai'),dm=BT.dayScore('me'),da=BT.dayScore('ai'),ok=okSlots(),[ht,hg]=hint();
  const rs=hand().slice().sort((x,y)=>chApt(x.c)-chApt(y.c)||y.g-x.g||x.id-y.id);
  const pct=m+a>0?Math.max(4,Math.min(96,m/(m+a)*100)):50;
  // 칸을 골라 두면 그 칸에서 일할 수 있는 주민만 또렷하게 보입니다
  const ss=U.slot!=null&&!U.sel.length?b.slots[U.slot]:null,fit=x=>U.slot==null||U.sel.length||(ss&&ss.o==='ai')?'':canWork(x.c,U.slot)?' fit':' dim';
  return `<header class="top"><div class="trow"><b>${BT.CITY}${b.opt.camp?' · '+LV[b.opt.level]:''}</b><span>${day}일째 / ${b.opt.days}일 · 시장 ${k}/${C.perDay}${!b.over&&day>b.opt.days-3?' <i class="last">막판</i>':''}</span><button class="mini" data-a="help">규칙</button><button class="mini" data-a="quit">그만두기</button></div>
<div class="score"><div class="sc me"><small>나 · ${BT.mine('me').length}칸 · 대기 ${hand().length}명</small><b>${n0(m)}원</b><i>${BT.mine('me').length?`하루 ${sg(dm)}원`:'아직 건물 없음'}</i></div><div class="vs">vs</div><div class="sc ai"><small>${BT.AI_NAME} · ${BT.mine('ai').length}칸 · 대기 ${b.P.ai.rs.length}명</small><b>${n0(a)}원</b><i>${BT.mine('ai').length?`하루 ${sg(da)}원`:'아직 건물 없음'}</i></div><div class="bar" aria-hidden="true"><u style="width:${pct}%"></u></div></div></header>
${reduced()?'<div class="motionbar"><span>기기 설정 때문에 움직임 효과가 꺼져 있습니다</span><button data-a="opt" data-k="motion" data-v="on">효과 켜기</button></div>':''}
<section class="box">${b.hot!=null?`<div class="fxl"><i class="hot">잘되는 칸 · ${IND[b.hot]} ▲${PCT()}%</i><i class="cold">안되는 칸 · ${IND[b.cold]} ▼${PCT()}%</i>${BT.PERK_ON&&BT.PERK[BT.AI_STYLE]?`<i class="sty">사장님 특기 · ${BT.PERK[BT.AI_STYLE]}</i>`:''}</div>`:''}${boardH(ok)}</section>
${U.slot!=null?infoH(U.slot):''}
${!b.over&&U.sel.length===1?placeH():''}
${b.over||U.sel.length?'':todoH()}
<section class="box" id="handbox"><h2>내 주민 <small>${rs.length}/${C.cap}명 · 업종 순 · 길게 눌러 끌기</small></h2>${rs.length?`<div class="cards">${rs.map(x=>rcard(x,{cls:(U.sel.includes(x.id)?' on':'')+(x.id===fresh?' new'+(U.fx&&U.fx.late?' late':'')+(U.fx&&U.fx.glow===x.id?' glow':''):'')+fit(x),attrs:`data-a="card" data-id="${x.id}" aria-pressed="${U.sel.includes(x.id)}"`})).join('')}</div>`:'<p class="muted">대기 중인 주민이 없습니다.</p>'}<p class="hint${hg?' go':''}">${josa(ht)}</p></section>
${b.over?'':`<div class="dock">${U.sel.length?`<div><button class="btn sec" data-a="merge" ${BT.canMerge('me',U.sel)?'':'disabled'}>합치기</button><button class="btn sec" data-a="build" ${BT.buildInds('me',U.sel).length?'':'disabled'}>짓기</button><button class="btn sec" data-a="dismiss">내보내기</button><button class="btn sec" data-a="clear">선택 취소</button></div>`:`<div class="one">${U.undo?'<button class="btn sec undo" data-a="undo">되돌리기</button>':''}<button class="btn sec" data-a="auto" aria-pressed="${!!U.opt.auto}">자동 넘김 ${U.opt.auto?'켬':'끔'}</button>${b.picked?'<button class="btn pri" data-a="end">차례 넘기기</button>':'<button class="btn pri" data-a="market">인재 시장 열기</button>'}</div>`}</div>`}`}
// ----- 창 -----
const TYPE_NOTE=['누가 일해도 무난합니다','무난한 편입니다','보통입니다','좋은 직원이면 이득입니다','좋은 직원이 있어야 이득입니다'];
function offerH(i){
  const b=B(),R=selRes(),ks=BT.offer('me',i,R[0].g),g=0,old=null;
  const pool=b.P.me.rs.filter(x=>!U.sel.includes(x.id)&&canWork(x.c,i)).concat(old?old.staff:[]);
  return `<div class="sheet"><h2>${old?`${IND[i]} 칸 다시 짓기 (${GN[old.g]} → ${GN[g]})`:`${IND[i]} 칸에 지을 건물 고르기`}</h2>
<p>둘 중 하나를 고릅니다. 왼쪽일수록 무난하고, 오른쪽일수록 좋은 직원을 넣어야 남습니다. 재료 ${RN[R[0].g]} ${R.length}명(${R.map(x=>chName(x.c)).join(', ')})은 사라지고, 건물에는 직원이 한 명 들어갑니다.${old&&old.staff.length?' 일하던 직원은 그대로 남습니다.':''}</p>
<div class="offers">${ks.map(k=>{const nb={o:'me',i,k,g,staff:[]},stars=pool.filter(x=>wanted(x.c,nb)),best=pool.length?pool.reduce((a,x)=>BT.net(x,nb)>BT.net(a,nb)?x:a):null,up=C.UP[k]*C.GM[g];
    let est='직원 후보 없음';if(best){nb.staff=[best];est=n0(profit()?BT.bRev(nb)-BT.bCost(nb):BT.bRev(nb))+'원'}
    return `<div class="offer" style="--gc:${GC[g]}"><span class="pic">${bimg(i,k,96,80)}</span><b>${BLD[i][k]}</b><span class="chip">${TYPE[k]}</span><span class="tn">${TYPE_NOTE[k]}</span><ul><li><span>매출</span><b>${C.TR[k]}배</b></li><li><span>하루 유지비</span><b>${n0(up)}원</b></li><li><span>찾는 인재</span><b>${TRAIT[wantOf(i,k)]}</b></li><li><span>★ 주민</span><b>${stars.length?stars.map(x=>chName(x.c)).join(', '):'없음'}</b></li><li><span>${best?'지금 '+chName(best.c)+' 넣으면':'지금 넣으면'}</span><b>${est}</b></li><li><span>나중에 ★ 사원이면</span><b>${n0(C.base*C.TR[k]*BT.slotMul({o:'me',i})*C.RK[1]*(1+C.STAR)-(profit()?up+C.SALB*C.SALR*C.STARPAY:0))}원</b></li></ul>${best?'':`<span class="wn">넣을 직원이 없습니다. 직원이 없는 동안 ${up?`하루 ${sg(-up)}원`:'수입이 없습니다'}${up?'입니다':''}.</span>`}<button class="pickb" data-a="choose" data-k="${k}">이 건물로 짓기</button></div>`}).join('')}</div>
<div class="acts"><button class="btn sec" data-a="close">취소</button></div></div>`}
function celeH(){
  if(!U.cele)return '';const total=BT.BOSSES.reduce((n,_,i)=>n+starN(i),0),all=U.cele!=='map',cr=U.cele==='crown',CC=['#F5B400','#E03131','#5B4BDB','#0E9F6E','#FF7A4D','#2F80ED'];
  return `<div class="cele${all?' all':''}"><div class="conf" aria-hidden="true">${Array.from({length:28},(_,k)=>`<i style="left:${(k*37+11)%100}%;background:${CC[k%6]};animation-delay:${(k%7)*.18}s;animation-duration:${2.2+(k%5)*.3}s"></i>`).join('')}</div>
<b>${cr?'왕관 15개 완성!':all?'별 45개 완성!':'충남 정복!'}</b><span>${cr?'15개 시·군의 사장님을 특기까지 모두 꺾었습니다. 충남에는 더 오를 곳이 없습니다.':all?'15개 시·군을 쉬움, 보통, 어려움으로 모두 이겼습니다. 충남에서 가장 큰 회장님입니다.':'15개 시·군의 사장님을 모두 이겼습니다.'}</span>
<div class="cbos">${BT.BOSSES.map((x,i)=>`<i>${x.city.slice(0,2)}<u class="stars">${starH(i)}</u></i>`).join('')}</div>
<small>${all?'':`별 ${total}/45 · 남은 별 ${45-total}개는 더 높은 난이도에서 모을 수 있습니다.`}</small></div>`}
function resultH(){
  const b=B(),m=BT.score('me'),a=BT.score('ai'),o=b.opt.score==='rev'?'profit':'rev',m2=BT.score('me',o),a2=BT.score('ai',o),P=b.P;
  // 정복전: 이기면 클리어로 기록하고 새로 열린 도시를 알려 줌
  let campMsg='';if(b.opt.camp){const ci=b.opt.city,c=BT.bossOf(ci);
    if(m>a){const before=BT.BOSSES.map((_,i)=>isOpen(i)),st=starsOf(ci).slice(),fresh=!st[b.opt.level];st[b.opt.level]=true;if(fresh){CAMP.stars[ci]=st;campSave();cloudSync();U.just={star:[ci,b.opt.level]}}
      const openedI=BT.BOSSES.map((x,i)=>!before[i]&&isOpen(i)?i:-1).filter(i=>i>=0),opened=openedI.map(i=>BT.BOSSES[i].city),cities=BT.BOSSES.filter((_,i)=>isWon(i)).length,total=BT.BOSSES.reduce((n,_,i)=>n+starN(i),0);
      if(fresh&&U.just)U.just.open=openedI;
      // 처음으로 15개 도시를 다 이겼거나 별 45개를 다 모은 순간에만 축하 화면을 띄움
      if(fresh&&(b.opt.level===3?crownN()>=15:total>=45||(cities>=15&&st.filter(Boolean).length===1))){U.cele=b.opt.level===3?'crown':total>=45?'all':'map';if(!calm())setTimeout(()=>seq([523,659,784,1047,784,1047,1319],.13),500)}
      campMsg=`<p class="story" style="color:var(--me)">${c.city} ${LV[b.opt.level]} 클리어! <span class="stars">${starH(ci)}</span>${opened.length?` 새로 열린 도시: ${opened.join(', ')}.`:''}</p>`+celeH()}
    else campMsg=`<p class="story">${c.city}은(는) 아직 ${BT.fullOf(c)}의 땅입니다. 다시 도전해 보세요.</p>`}
  const v=m>a?['승리','win']:m<a?['패배','lose']:['무승부',''],gap=Math.min(m,a)>0?`점수 차이는 ${(Math.max(m,a)/Math.min(m,a)).toFixed(2)}배입니다.`:`점수 차이는 ${n0(Math.abs(m-a))}원입니다.`;
  const up=w=>BT.mine(w).reduce((n,s)=>n+s.staff.filter(x=>x.g>0).length,0);
  // 날짜별 점수 그래프와 승부처
  const H=b.hist||[],W=320,GH=110,mx=Math.max(1,...H.map(h=>Math.max(h[0],h[1]))),mn=Math.min(0,...H.map(h=>Math.min(h[0],h[1])));
  const X=d=>H.length>1?8+d*(W-16)/(H.length-1):W/2,Y=v=>GH-8-(v-mn)/(mx-mn)*(GH-16),line=k=>H.map((h,d)=>`${X(d).toFixed(1)},${Y(h[k]).toFixed(1)}`).join(' ');
  let flipDay=-1;for(let d=1;d<H.length;d++){const p=Math.sign(H[d-1][0]-H[d-1][1]),q=Math.sign(H[d][0]-H[d][1]);if(p&&q&&p!==q)flipDay=d}
  const story=!H.length?'':flipDay<0?(m>a?'처음부터 끝까지 앞섰습니다.':m<a?'한 번도 앞서지 못했습니다. 초반에 칸을 더 빨리 잡아 보세요.':''):`승부처는 ${flipDay+1}일째입니다. 그날 ${H[flipDay][0]>H[flipDay][1]?'내가 역전했고':'상대가 역전했고'}, 그 뒤로 뒤집히지 않았습니다.`;
  const graph=H.length>1?`<svg class="graph" viewBox="0 0 ${W} ${GH}" role="img" aria-label="날짜별 점수 그래프. 보라색이 나, 주황색이 상대">${flipDay>=0?`<line x1="${X(flipDay)}" y1="4" x2="${X(flipDay)}" y2="${GH-4}" stroke="#A4AABB" stroke-dasharray="3 3"/>`:''}<polyline points="${line(1)}" fill="none" stroke="#E0672A" stroke-width="2.5" stroke-linejoin="round"/><polyline points="${line(0)}" fill="none" stroke="#5B4BD6" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${X(H.length-1)}" cy="${Y(H[H.length-1][0])}" r="4" fill="#5B4BD6"/><circle cx="${X(H.length-1)}" cy="${Y(H[H.length-1][1])}" r="4" fill="#E0672A"/></svg><p class="gcap"><i style="background:#5B4BD6"></i>나 <i style="background:#E0672A"></i>${BT.AI_NAME} · 1일째부터 ${H.length}일째까지</p>`:'';
  return `<div class="sheet"><p class="verdict ${v[1]}">${v[0]}</p><p>${b.opt.days}일 동안의 ${profit()?'이익(매출 − 급여·유지비)':'매출'}으로 겨뤘습니다. ${gap}</p>
${josa(campMsg)}
<div class="qrow">${kface(KI(),52)}<p class="quote">“${any(m>a?TALK.win:m<a?TALK.lose:TALK.draw)}” <small>— ${BT.AI_FULL}</small></p></div>
${graph}${story?`<p class="story">${story}</p>`:''}
<div class="res"><span></span><b class="h me">나</b><b class="h ai">${BT.AI_NAME}</b>
<span>매출 합계</span><b>${n0(P.me.rev)}</b><b>${n0(P.ai.rev)}</b>
<span>급여·유지비</span><b>${n0(P.me.cost)}</b><b>${n0(P.ai.cost)}</b>
<span>차지한 칸</span><b>${BT.mine('me').length}칸</b><b>${BT.mine('ai').length}칸</b>
<span>사원 이상 직원</span><b>${up('me')}명</b><b>${up('ai')}명</b>
<span class="tot">점수</span><b class="tot" data-n="${m}">${n0(m)}</b><b class="tot" data-n="${a}">${n0(a)}</b></div>
<div class="acts"><button class="btn sec" data-a="${b.opt.camp&&m>a?'again':'tostart'}">${b.opt.camp?(m>a?'한 판 더':'지도로'):'처음 화면으로'}</button><button class="btn pri" data-a="${b.opt.camp&&m>a?'tostart':'again'}">${b.opt.camp?(m>a?'지도에서 다음 고르기':'다시 도전'):'같은 설정으로 다시'}</button></div></div>`}
// 차례 창: 상대가 한 일 → 정산 → 다음 시장의 세 명을 한 줄씩 차례대로 보여 주고, 여기서 바로 데려옵니다
function turnH(items){
  let n=0;const b=B(),still=U.shownN===b.n&&!b.over,row=(h,c,k)=>`<div class="tl ${c}" style="--n:${n++}" data-k="${k||''}">${h}</div>`,out=[];
  const face=e=>e.t==='build'||e.t==='staff'?bimg(e.i,e.t==='build'?e.k:b.slots[e.i]?b.slots[e.i].k:0,48,40):e.c!=null?pimg(e.c,32,40):'';
  if(b.n===0)out.push(row(`${BT.CITY}의 경쟁사 · <b>${BT.AI_FULL}</b><br><span class="say">“${BT.AI_LINE}”</span>${BT.STYLE[BT.AI_STYLE]?`<br><span class="sty2">${BT.STYLE[BT.AI_STYLE][0]} · ${BT.STYLE[BT.AI_STYLE][1]}</span>`:''}`,'hd ai','hd'));
  if(b.n===0&&b.hot!=null)out.push(row(`<b>이번 판의 칸</b><span class="mm5">${INDS.map(i=>`<i class="${i===b.hot?'hot':i===b.cold?'cold':''}">${IS[i]}${i===b.hot?`<u>▲${PCT()}%</u>`:i===b.cold?`<u>▼${PCT()}%</u>`:''}</i>`).join('')}</span><span class="cap"><b style="color:#E03131">${IND[b.hot]}</b> 칸은 매출이 ${PCT()}% 많고, <b style="color:#5C7C99">${IND[b.cold]}</b> 칸은 ${PCT()}% 적습니다.</span>`,'day','day'));
  if(items.length&&items[0].s)out.push(row(`<b>${BT.AI_NAME}</b>의 차례`,'hd ai','hd'));
  for(const e of items){
    if(e.t==='market'){const k=b.n%C.perDay+1,d=Math.floor(b.n/C.perDay)+1;out.push(row(`${d}일째 시장 ${k}/${C.perDay}${d>b.opt.days-3?' · <b style="color:var(--red)">막판</b>':''} · `+(e.first==='ai'?`<b>${BT.AI_NAME}</b>가 먼저 고릅니다`:'<b>내가 먼저</b> 고릅니다'),`hd ${e.first}`,'hd'))}
    else if(e.t==='day'){const f=w=>profit()?e[w].rev-e[w].cost:e[w].rev;out.push(row(`<b>${e.day}일째 정산</b><span class="settle"><span class="me"><small>나</small><b><i data-cu="${Math.round(f('me'))}">+0</i>원</b></span><span class="ai"><small>상대</small><b><i data-cu="${Math.round(f('ai'))}">+0</i>원</b></span></span>`,'day','day'))}
    else if(e.s)out.push(row(`<span class="fc">${face(e)}</span><span>${e.s}</span>`,'ev'+(e.t==='build'?' big':''),e.t==='build'?'aib':'ai'))}
  if(b.over){out.push(row('<b>대전이 끝났습니다</b>','hd','hd'));out.push(row('<button class="btn pri" data-a="turnok">결과 보기</button>','acts'))}
  else{const full=hand().length>=C.cap;
    out.push(row(`<span class="pickme">${full?`주민이 ${C.cap}명이라 데려올 수 없습니다. 먼저 합치거나, 짓거나, 내보내세요.`:'데려올 한 명을 누르세요.'}</span>`,'ask'+(full?' bad':''),'deal'));
    out.push(row(marketCards(still||U.opt.pace==='off'),'mk','mk'));
    out.push(row(`<button class="btn sec" data-a="peek">${full?'주민 정리하러 가기':'판 먼저 보기'}</button>${BT.REHIRE[b.opt.level]?`<button class="btn sec rh" data-a="rehire" ${b.rr>0?'':'disabled'}>재고용 <small>${b.rr>0?b.rr+'번 남음':'다 씀'}</small></button>`:''}`,'acts'))}
  return `<div class="sheet turn${still?' still':''}" style="--step:${still||U.opt.pace==='off'?0:STEP()}ms">${out.join('')}</div>`}
let turnT=[];
const stopShow=()=>{turnT.forEach(clearTimeout);turnT=[]};
function startTurnShow(){
  stopShow();const st=U.opt.pace==='off'?0:STEP(),rows=[...document.querySelectorAll('#modal .tl')];
  rows.forEach((r,i)=>{turnT.push(setTimeout(()=>{const k=r.dataset.k;if(st&&SND[k])SND[k]();r.querySelectorAll('[data-cu]').forEach(el=>st?countUp(el,+el.dataset.cu,Math.min(900,st*1.4)):el.textContent=sg(+el.dataset.cu))},i*st+60));
    // 상대가 먼저 고른 카드는 시장에 깔린 뒤 오른쪽 위로 채 갑니다
    if(r.dataset.k==='mk')turnT.push(setTimeout(()=>r.querySelectorAll('.card.byai').forEach(c=>{const im=c.querySelector('img');if(im&&!calm())fly(faceH({src:im.src}),c.getBoundingClientRect(),{left:innerWidth-70,top:6,width:50,height:50},{w:64,h:80,ms:420,endS:.45,fade:0,arc:40});c.classList.add('tookoff');SND.ai()}),i*st+60+650))})}
function modalH(){
  const m=U.modal,b=B();if(b&&b.over&&!m)return resultH();if(b&&!m&&!b.picked&&!U.peek)return turnH(b.news);if(!m)return '';
  if(m.t==='turn')return turnH(m.items);
  if(m.t==='offer')return offerH(m.i);
  if(m.t==='ind')return `<div class="sheet"><h2>어느 업종에 지을까요?</h2><p>고른 주민들이 일할 수 있는 업종이 여러 곳입니다.</p><div class="indlist">${m.inds.map(i=>`<button class="btn sec" data-a="ind" data-i="${i}">${IND[i]}${B().slots[i]?' (다시 짓기)':''}</button>`).join('')}</div><div class="acts"><button class="btn sec" data-a="close">취소</button></div></div>`;
  if(m.t==='code')return `<div class="sheet"><h2>4자리 번호 넣기</h2><p>무한 모드와 같은 번호입니다. 넣으면 정복전의 별이 서버에도 저장되어 다른 기기에서 이어집니다.</p><input id="codein" class="codein" type="tel" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="4자리 번호" ${m.busy?'disabled':''}>${m.msg?`<p class="codemsg">${m.msg}</p>`:''}<div class="acts"><button class="btn sec" data-a="close">취소</button><button class="btn pri" data-a="codeOk" ${m.busy?'disabled':''}>확인</button></div></div>`;
  if(m.t==='help')return `<div class="sheet"><h2>대전 규칙</h2>${RULES}<div class="acts"><button class="btn pri" data-a="close">닫기</button></div></div>`;
  if(m.t==='quit')return `<div class="sheet"><h2>이 판을 그만둘까요?</h2><p>지금까지의 진행이 지워지고 설정 화면으로 돌아갑니다.</p><div class="acts"><button class="btn sec" data-a="close">계속하기</button><button class="btn pri" data-a="tostart">그만두기</button></div></div>`;
  return ''}
// 새로 온 주민의 등장 움직임은 처음 그릴 때 한 번만 (화면을 다시 그릴 때마다 되풀이되지 않게)
let fresh=null,seen=null;
// 다시 그리기 전후로 칸과 주민 카드의 자리를 견주어, 자리가 바뀐 것은 예전 자리에서 미끄러져 오게 합니다
const POSQ='#root .slot[data-i],#root [data-a="card"][data-id]',posKey=e=>e.dataset.a==='card'?'c'+e.dataset.id:'s'+e.dataset.i;
const posOf=()=>{const m=new Map();if(calm()||!B())return m;document.querySelectorAll(POSQ).forEach(e=>m.set(posKey(e),e.getBoundingClientRect()));return m};
function slide(before){if(!before.size)return;document.querySelectorAll(POSQ).forEach(e=>{const a=before.get(posKey(e));if(!a)return;const r=e.getBoundingClientRect(),dx=a.left-r.left,dy=a.top-r.top,far=Math.abs(dx)+Math.abs(dy);
  if(far<3||far>900)return;e.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:'translate(0,0)'}],{duration:far>120?420:260,easing:'cubic-bezier(.3,1.15,.5,1)'})})}
function numUp(el,to,ms){const t0=performance.now(),st=t=>{const k=Math.min(1,(t-t0)/ms);el.textContent=n0(to*(1-Math.pow(1-k,3)));if(k<1&&el.isConnected)requestAnimationFrame(st)};requestAnimationFrame(st)}
function render(){
  const before=posOf();
  document.documentElement.classList.toggle('nomotion',reduced());
  {const g=B();document.documentElement.classList.toggle('lastdays',!!(g&&!g.over&&Math.floor(g.n/C.perDay)+1>g.opt.days-3))}
  U.todo=todo();
  const last=B()?B().last:null;fresh=last!==seen?last:null;seen=last;
  if(B())U.sel=U.sel.filter(id=>B().P.me.rs.some(x=>x.id===id));
  $('root').innerHTML=B()?gameH():startH();
  const h=modalH(),el=$('modal'),was=el.dataset.t||'';el.hidden=!h;el.innerHTML=h;
  const g=B(),now=U.modal?U.modal.t:g&&g.over?'result':g&&!g.picked&&!U.peek?'market':'';el.dataset.t=now;
  if((now==='turn'||now==='market')&&(U.shownN!==g.n||now==='turn'&&was!=='turn')){startTurnShow();U.shownN=g.over?-2:g.n}
  else if(now==='market')document.querySelectorAll('#modal [data-cu]').forEach(el=>el.textContent=sg(+el.dataset.cu));
  if(now==='result')document.querySelectorAll('.bubble,.banner').forEach(e=>e.remove()); // 결과 화면 위에 말풍선이 남지 않게
  if(now==='result'&&was!=='result'){const m=BT.score('me'),a=BT.score('ai');(m>=a?SND.win:SND.lose)()}
  if(now==='result'&&was!=='result'&&!calm())document.querySelectorAll('#modal .res .tot[data-n]').forEach(e=>numUp(e,+e.dataset.n,900));
  U.fx=null;
  while(AFTER.length){const f=AFTER.shift();try{f()}catch(e){}}
  slide(before);
  // 점수 막대는 예전 길이에서 새 길이로 늘어나게
  {const u=document.querySelector('#root .bar u');if(u){const p=parseFloat(u.style.width);if(U.barP!=null&&Math.abs(U.barP-p)>.4&&!calm())u.animate([{width:U.barP+'%'},{width:p+'%'}],{duration:520,easing:'ease-out'});U.barP=p}else U.barP=null}
  // 지도로 돌아왔을 때 새로 열린 도시와 새 별은 한 번만 움직임
  if(!g&&U.just){const j=U.just;U.just=null;if(!calm()&&j.open&&j.open.length)setTimeout(()=>seq([523,659,784],.1),350)}}
// ----- 누르기 -----
const ACT={
  opt(d){const v=d.v==='true'?true:d.v==='false'?false:isNaN(+d.v)?d.v:+d.v;U.opt[d.k]=v},
  city(d){U.city=+d.i;U.clv=null},clv(d){U.clv=+d.v},
  camp(d){const lv=+d.v;if(lv===3&&!starsOf(+d.i)[2]){toast('매우 어려움은 이 도시의 어려움을 깬 뒤에 열립니다.');return}ACT.start({city:+d.i,level:lv})},
  rehire(){const b=B();if(!BT.rehire()){toast(b.msg);return}U.undo=null;stopShow();U.fx={deal:true};seq([440,587,740],.07);toast(`시장의 주민을 새로 뽑았습니다. 재고용이 ${b.rr}번 남았습니다.`)},
  start(o){U.cele=null;const camp=o&&o.city!=null;BT.newBattle(Object.assign({},U.opt,camp?{city:o.city,level:o.level,camp:true}:{city:null,camp:false,hot:null,cold:null}));U.lead='';U.undo=null;U.sel=[];U.slot=null;U.modal=null;U.peek=false;U.shownN=-1;window.scrollTo(0,0);
    if(!calm()){U.peek=true;vsIntro(()=>{U.peek=false;render()})}},
  again(){const b=B();ACT.start(b&&b.opt.camp?{city:b.opt.city,level:b.opt.level}:null)},
  tostart(){U.cele=null;document.querySelectorAll('.banner,.bubble').forEach(e=>e.remove());const g=B();U.city=g&&g.opt.camp?g.opt.city:null;U.clv=null;BT.B=null;U.undo=null;U.sel=[];U.slot=null;U.modal=null},
  codeAsk(){U.modal={t:'code',msg:''};AFTER.push(()=>{const e=$('codein');if(e)e.focus()})},
  codeOk(){const v=(($('codein')||{}).value||'').trim();if(!/^\d{4}$/.test(v)){U.modal={t:'code',msg:'숫자 4자리를 넣어 주세요.'};return}U.modal={t:'code',busy:true,msg:'확인하는 중입니다.'};codeLogin(v)},
  help(){U.modal={t:'help'}},quit(){U.modal={t:'quit'}},close(){if(U.modal&&U.modal.auto)U.sel=[];U.modal=null},
  peek(){stopShow();U.peek=true},market(){U.peek=false},
  pick(d){const b=B(),pel=calm()?null:document.querySelector(`#modal [data-a="pick"][data-j="${d.j}"]`),pim=pel&&pel.querySelector('img'),psrc=pim?[{r:pel.getBoundingClientRect(),src:pim.src}]:[];
    if(!BT.pick(+d.j)){toast(b.msg);return}U.undo=null;stopShow();U.peek=false;SND.pick();
    const sl={};let shake=false;const day=b.news.find(e=>e.t==='day');
    for(const e of b.news)if(e.t==='build'){sl[e.i]={cls:'fxa',label:'상대 차지'};shake=true}else if(e.t==='staff'&&!sl[e.i])sl[e.i]={cls:'fxs',label:'상대 직원'};
    U.fx={slots:sl,late:psrc.length>0};flyTo(psrc,`[data-a="card"][data-id="${b.last}"]`,{ms:620,midS:1.3,endS:.8,fade:.9,arc:46},'.sc.me small');const was=U.lead,now=leadNow();U.lead=now;
    {const bd=b.news.filter(e=>e.t==='build'),d=Math.floor(b.n/C.perDay)+1,flip=was&&now&&was!==now,enter=d===b.opt.days-2&&b.n%C.perDay===0&&U.lastN!==b.n;
      if(enter){U.lastN=b.n;setTimeout(()=>{banner('막판 3일!','last');SND.warn()},flip?2300:day?1000:300)}
      const line=flip?any(now==='ai'?TALK.ahead:TALK.behind):enter?any(TALK.last):bd.length?any(bd.some(e=>e.i===b.hot)?TALK.hotBuilt:TALK.built):'';
      if(line)bossSay(line,flip?(day?1700:1000):enter?(day?1500:800):600);U.talk=line?1600:0}
    U.hold=(U.talk||0)+(calm()?0:(shake?700:0)+(day?1000:0)+(was&&now&&was!==now?1200:0)); // 효과와 말풍선이 보일 시간을 자동 넘김에 더함
    if(!calm())AFTER.push(()=>{
      if(shake){const bd=document.querySelector('.zone.ai');if(bd)bd.animate([{transform:'translateX(0)'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'translateX(0)'}],{duration:380,delay:250});setTimeout(SND.aib,250)}
      if(day){for(const w of['me','ai']){const tgt=document.querySelector(`.sc.${w} b`);if(!tgt)continue;const tr=tgt.getBoundingClientRect(),gain=profit()?day[w].rev-day[w].cost:day[w].rev;
          BT.mine(w).filter(x=>x.staff.length).forEach((x,z)=>{const el=document.querySelector(`.slot[data-i="${x.i}"]`);if(el)[0,1,2].forEach(q=>fly('<i class="coin"></i>',el.getBoundingClientRect(),tr,{w:14,h:14,delay:200+z*70+q*90,ms:560,endS:.8,fade:.9,arc:20+q*14}))});
          const sc=BT.score(w);tweenNum(tgt,sc-gain,sc,900)}
        setTimeout(SND.coin,650)}
      if(was&&now&&was!==now)setTimeout(()=>{banner(now==='me'?'역전!':'역전당했습니다',now==='me'?'me':'ai');(now==='me'?SND.lead:SND.behind)();const br=document.querySelector('.bar');if(br)br.animate([{filter:'brightness(1)'},{filter:'brightness(1.8)'},{filter:'brightness(1)'}],{duration:600})},day?900:200)});
    const x=hand().find(y=>y.id===B().last);toast(`${chName(x.c)}(${IND[chApt(x.c)]})을(를) 데려왔습니다.`)},
  card(d){const id=+d.id,i=U.sel.indexOf(id);if(i>=0)U.sel.splice(i,1);else if(U.sel.length>=5)toast('한 번에 5명까지 고를 수 있습니다.');else U.sel.push(id)},
  slot(d){const i=+d.i,R=selRes();
    if(R.length===1&&BT.seatOk('me',R[0],i)){const b=B().slots[i];BT.assign('me',R[0].id,i);U.sel=[];U.slot=i;toast(`${chName(R[0].c)}을(를) ${BLD[b.i][b.k]}에 넣었습니다.`+(wanted(R[0].c,b)?' 잘 맞는 자리입니다(★).':chApt(R[0].c)===b.i?'':' 부 적성이라 능력은 0.9배입니다.'))}
    else if(BT.buildInds('me',U.sel).includes(i))U.modal={t:'offer',i};
    else U.slot=U.slot===i?null:i},
  out(d){const b=B().slots[U.slot],x=b&&b.staff[+d.j];if(x&&BT.unassign('me',U.slot,+d.j))toast(`${chName(x.c)}을(를) 대기실로 돌려보냈습니다.`)},
  merge(){const g=selRes()[0].g,src=grab(U.sel),x=BT.merge('me',U.sel);if(x){U.sel=[];setTimeout(SND.merge,src.length?300:0);U.fx={late:src.length>0,glow:x.id};flyTo(src,`[data-a="card"][data-id="${x.id}"]`,{ms:460,endS:.5,fade:.5,arc:0},'.sc.me small');toast(`${RN[g]} 3명을 합쳐 ${RN[x.g]} ${chName(x.c)}(${IND[chApt(x.c)]})이(가) 되었습니다.`)}},
  build(){const inds=BT.buildInds('me',U.sel);if(inds.length===1)U.modal={t:'offer',i:inds[0]};else if(inds.length)U.modal={t:'ind',inds}},
  ind(d){U.modal={t:'offer',i:+d.i}},
  choose(d){const i=U.modal.i,g=B();
    const src=calm()?[]:U.sel.map(id=>{const el=document.querySelector(`[data-a="card"][data-id="${id}"]`),im=el&&el.querySelector('img');return el&&im?{r:el.getBoundingClientRect(),src:im.src}:null}).filter(Boolean);
    const b=BT.build('me',U.sel,i,+d.k);if(!b)return;
    U.sel=[];U.slot=i;U.modal=null;U.fx={slots:{[i]:{cls:'fxb',label:'차지!'+(i===g.hot?` ▲${PCT()}%`:'')}}};
    setTimeout(SND.build,src.length?380:0);
    AFTER.push(()=>{const to=document.querySelector(`.slot[data-i="${i}"]`);if(!to)return;const tr=to.getBoundingClientRect();
      src.forEach((s,z)=>{if(s.r.bottom>0&&s.r.top<innerHeight)fly(`<img class="px" src="${s.src}" width="64" height="80" alt="">`,s.r,tr,{w:64,h:80,delay:z*55,ms:460,endS:.3})})});
    bossSay(any(i===g.hot?TALK.hotLost:TALK.lost),900);
    toast(`${IND[i]} 칸에 ${BLD[i][b.k]}을(를) 지어 차지했습니다.`+(b.staff.length?'':' 직원을 넣어야 돈을 법니다.'))},
  dismiss(){const n=U.sel.length;dropOut(grab(U.sel));SND.out();U.sel.forEach(id=>BT.dismiss('me',id));U.sel=[];toast(`주민 ${n}명을 내보냈습니다.`)},
  undo(){if(!U.undo)return;clearTimeout(U.passT);U.busy=false;const keep=BT.B.offers,old=JSON.parse(U.undo);old.offers=Object.assign(old.offers||{},keep);BT.B=old;U.undo=null;U.sel=[];U.slot=null;U.modal=null;toast('방금 한 일을 되돌렸습니다.')},
  unslot(){U.slot=null},clear(){U.sel=[]},auto(){U.opt.auto=!U.opt.auto;toast(U.opt.auto?'할 일이 없으면 데려온 뒤 차례가 저절로 넘어갑니다.':'차례를 직접 넘깁니다.')},
  doBuild(d){tutDone('b');const o=todo().b.find(v=>v.i===+d.i);if(o){U.sel=o.ids.slice();U.modal={t:'offer',i:o.i,auto:true}}},
  put(d){const i=U.slot,s=B().slots[i],x=hand().find(y=>y.id===+d.id);if(!s||!x)return;let old=null;const src=d.nofly?[]:grab([x.id]);
    if(s.staff.length>=STAFF[s.g]){const j=weakest(s);old=s.staff[j];BT.unassign('me',i,j)}
    if(BT.assign('me',x.id,i)){SND.put();U.fx={slots:{[i]:{cls:'fxs',label:`하루 ${sg(gain(x,s))}원`}}};flyTo(src,`.slot[data-i="${i}"]`,{ms:380,endS:.35,fade:.5,arc:26})}
    if(s.staff.includes(x))toast(`${chName(x.c)}을(를) ${BLD[s.i][s.k]}에 넣었습니다.`+(old?` ${chName(old.c)}은(는) 대기실로 돌아왔습니다.`:wanted(x.c,s)?' 잘 맞는 자리입니다(★).':''))},
  place(d){const id=U.sel[0];U.slot=+d.i;ACT.put({id});U.slot=null;U.sel=[]},
  doStaff(d){tutDone('s');const o=todo().s[+d.n];if(!o)return;U.slot=o.i;ACT.put({id:o.id});U.slot=null},
  turnok(){stopShow();U.modal=null},
  doOut(d){const x=hand().find(y=>y.id===+d.id);if(x){dropOut(grab([x.id]));SND.out()}if(x&&BT.dismiss('me',x.id))toast(`${chName(x.c)}을(를) 내보냈습니다. 이제 시장에서 데려올 수 있습니다.`)},
  doMerge(d){tutDone('m');const o=todo().m[+d.n];if(!o)return;const src=grab(o.ids),x=BT.merge('me',o.ids);if(x){setTimeout(SND.merge,src.length?300:0);U.fx={late:src.length>0,glow:x.id};flyTo(src,`[data-a="card"][data-id="${x.id}"]`,{ms:460,endS:.5,fade:.5,arc:0},'.sc.me small')}if(x)toast(`${RN[o.g]} 3명을 합쳐 ${RN[x.g]} ${chName(x.c)}(${IND[chApt(x.c)]})이(가) 되었습니다.`)},
  end(){const b=B();if(!BT.endTurn()){toast(b.msg);return}U.undo=null;U.sel=[];U.slot=null;U.peek=false;if(b.over)U.modal={t:'turn',items:b.news.slice()}}
};
// 되돌리기: 합치기·내보내기·직원 넣기와 빼기·짓기를 직전 한 번 되돌립니다. 데려오기와 차례 넘기기는 되돌릴 수 없습니다
const UNDOABLE=new Set(['merge','doMerge','dismiss','doOut','put','place','doStaff','out','choose']);
const snap=()=>JSON.stringify(BT.B);
function keepUndo(before){if(before!==snap())U.undo=before}
// 자동 넘김: 데려온 뒤 할 수 있는 일이 하나도 없으면 차례를 저절로 넘깁니다
const PASS=new Set(['pick','choose','put','place','doStaff','doMerge','merge','dismiss','slot']);
function autoPass(){const b=B();if(!U.opt.auto||!b||b.over||!b.picked||U.modal||U.sel.length)return;const t=todo();if(t.b.length||t.s.length||t.m.length)return;
  if(U.opt.pace==='off'){ACT.end();return}
  U.busy=true;U.passT=setTimeout(()=>{U.busy=false;const c=B();if(c&&!c.over&&c.picked&&!U.modal&&!U.sel.length){ACT.end();save();render()}},STEP()+150+(U.undo?1300:0)+(U.hold||0));U.hold=0} // 되돌릴 수 있는 일을 한 직후에는 조금 더 기다림
// ----- 끌어다 놓기: 주민(내 주민·시장)을 길게 눌러 건물, 빈 칸, 아래 줄(내보내기)로 옮깁니다. 마우스는 바로 끌립니다 -----
let pend=null,drag=null,skipClick=false;
const tipEl=$('tip');
const dragRes=()=>drag.kind==='card'?hand().find(x=>x.id===drag.id):{c:B().market.cards[drag.j].c,g:0};
function dropInfo(el){
  if(!el)return null;const x=dragRes(),b=B();
  if(el.classList.contains('slot')){const i=+el.dataset.i,s=b.slots[i];
    if(s&&s.o==='me'&&canWork(x.c,i)){const full=s.staff.length>=STAFF[s.g],old=full?s.staff[weakest(s)]:null;
      return{t:'staff',i,label:full?`${chName(old.c)} 하루 ${sg(gain(old,s))}원 → ${chName(x.c)} ${sg(gain(x,s))}원 (바꾸면 ${sg(gain(x,s)-gain(old,s))}원)`:`${BLD[s.i][s.k]} 직원으로 넣기 · 하루 ${sg(gain(x,s))}원`}}
    if(!s&&canWork(x.c,i)&&x.g===0){const n=hand().filter(y=>y.g===0&&canWork(y.c,i)).length+(drag.kind==='pick'?1:0);return{t:'empty',i,label:n>=5&&BT.mine('me').length<C.maxSlots?`${IND[i]} 건물 짓기 (${n}명)`:`${IND[i]} 칸 · 지금 ${n}명`}}
    return null}
  if(drag.kind==='pick'&&el.id==='handbox')return{t:'pick',label:'놓으면 데려옵니다'};
  if(drag.kind==='card'&&el.classList.contains('dock'))return{t:'out',label:'놓으면 내보냅니다'};
  return null}
function beginDrag(){
  const el=pend.src,r=el.getBoundingClientRect(),gh=el.cloneNode(true);
  drag={kind:el.dataset.a,id:+el.dataset.id,j:+el.dataset.j,gh,w:r.width,h:r.height,src:el,hit:null,info:null};pend=null;
  gh.classList.add('ghost');gh.classList.remove('on','new','fit','dim');gh.style.width=r.width+'px';document.body.appendChild(gh);el.classList.add('lift');
  document.body.classList.add('dragging');if(drag.kind==='card')document.body.classList.add('outable');
  document.querySelectorAll('.slot').forEach(s=>{if(dropInfo(s))s.classList.add('can')});
  if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}}
function moveDrag(x,y){
  drag.gh.style.transform=`translate(${x-drag.w/2}px,${y-drag.h-14}px) scale(1.08)`;
  const under=document.elementFromPoint(x,y),hit=under&&under.closest('.slot,#handbox,.dock'),info=dropInfo(hit);
  if(drag.hit&&drag.hit!==hit)drag.hit.classList.remove('hover');
  drag.hit=info?hit:null;drag.info=info;if(drag.hit)drag.hit.classList.add('hover');
  tipEl.textContent=info?josa(info.label):'건물이나 칸 위에 놓으세요';tipEl.classList.add('on')}
function endDrag(cancel){
  const d=drag;drag=null;d.gh.remove();d.src.classList.remove('lift');tipEl.classList.remove('on');skipClick=true;
  document.body.classList.remove('dragging','outable');document.querySelectorAll('.slot.can,.hover').forEach(s=>s.classList.remove('can','hover'));
  const info=d.info;if(cancel||!info)return;
  let id=d.id;const before=snap();
  if(d.kind==='pick'){if(!BT.pick(d.j)){toast(B().msg);render();return}id=B().last}
  if(info.t==='staff'){U.slot=info.i;ACT.put({id,nofly:1});U.slot=null;U.sel=[]}
  else if(info.t==='empty'){if(todo().b.some(o=>o.i===info.i))ACT.doBuild({i:info.i});else U.slot=info.i}
  else if(info.t==='out'){const x=hand().find(y=>y.id===id);BT.dismiss('me',id);U.sel=[];SND.out();toast(`${chName(x.c)}을(를) 내보냈습니다.`)}
  if(d.kind==='card')keepUndo(before);autoPass();save();render()}
document.addEventListener('pointerdown',ev=>{
  skipClick=false;if(drag||ev.button||!B()||B().over||U.modal||U.busy)return;const src=ev.target.closest('[data-a="card"]');if(!src||src.disabled)return;
  pend={src,x:ev.clientX,y:ev.clientY,touch:ev.pointerType!=='mouse',timer:0};
  if(pend.touch)pend.timer=setTimeout(()=>{if(pend){const p=pend;beginDrag();moveDrag(p.x,p.y)}},170)});
document.addEventListener('pointermove',ev=>{
  if(drag){moveDrag(ev.clientX,ev.clientY);return}
  if(!pend)return;const far=Math.hypot(ev.clientX-pend.x,ev.clientY-pend.y);
  if(pend.touch){if(far>10){clearTimeout(pend.timer);pend=null}}
  else if(far>6){beginDrag();moveDrag(ev.clientX,ev.clientY)}});
const dropNow=c=>()=>{if(pend){clearTimeout(pend.timer);pend=null}if(drag)endDrag(c)};
document.addEventListener('pointerup',dropNow(false));document.addEventListener('pointercancel',dropNow(true));addEventListener('blur',dropNow(true));
document.addEventListener('touchmove',ev=>{if(drag)ev.preventDefault()},{passive:false});
document.addEventListener('contextmenu',ev=>{if(drag||pend)ev.preventDefault()});
document.addEventListener('click',e=>{if(skipClick){skipClick=false;return}if(U.busy&&!e.target.closest('[data-a="undo"]'))return;
  if(e.target.id==='modal'&&!U.modal&&B()&&!B().over&&!B().picked){ACT.peek();render();return}
  const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const a=el.dataset.a,f=ACT[a];if(!f)return;const before=UNDOABLE.has(a)&&B()?snap():null;f(el.dataset);if(before)keepUndo(before);if(PASS.has(a))autoPass();save();render()});
document.addEventListener('keydown',e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t&&t.tagName==='path'&&t.dataset&&t.dataset.a){e.preventDefault();t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='codein'){const b=document.querySelector('[data-a="codeOk"]');if(b)b.click()}});
render();cloudSync();
})();
