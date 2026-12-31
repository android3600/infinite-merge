// 자동 플레이어: 실제 규칙 코드(game.js) 위에서 돕니다
const OPT={hq:process.env.HQ!=='0',years:+(process.env.YEARS||5),runs:+(process.env.RUNS||200)};
const handOf=(f)=>S.rs.filter(f);
function setTrayR(xs){S.tray=xs.map(x=>({t:'r',id:x.id}))}
function val(x,b){const t=b.staff;b.staff=t.concat([x]);const v=ability(x,b)*(1+(chTrait(x.c)&&chTrait(x.c).t===0?T_SELL[chTrait(x.c).s]:0));b.staff=t;return v}
let FOCUS=[];const FN=+(process.env.FOCUS||2);
const pg=i=>S.slots[i].b?S.slots[i].b.g:-1;
const holdOf=i=>Object.keys(S.bh).filter(k=>+k.split('-')[0]===i).reduce((s,k)=>s+S.bh[k]*Math.pow(3,+k.split('-')[2]),0);
function refocus(){
  FOCUS=FOCUS.filter(f=>pg(f.i)<=f.g&&pg(f.i)<4);
  while(FOCUS.length<FN){const c=[...Array(10).keys()].filter(i=>S.slots[i].open&&pg(i)<4&&!FOCUS.some(f=>f.i===i)).sort((a,b)=>(pg(a)-pg(b))||(holdOf(b)-holdOf(a)));if(!c.length)break;FOCUS.push({i:c[0],g:pg(c[0])})}
}
const inF=i=>FOCUS.some(f=>f.i===i);
const nonF=()=>Object.keys(S.bh).filter(k=>!inF(+k.split('-')[0])).reduce((s,k)=>s+S.bh[k],0);
// 열린 시·군을 차례로 돌며 관리. 주민·건물·옵션 카드는 모든 도시가 함께 쓰므로 앞 도시가 먼저 가져감
const EXPAND=+(process.env.EXPAND??2);const cmin=j=>{const s=citySlots(j);return s.every(x=>x.b)?Math.min(...s.map(x=>x.b.g)):-1};const FOC={};const cgoal=j=>citySlots(j).filter(s=>s.b&&s.b.g>=1).length;
function manage(){
  // 확장 방침 EXPAND: 앞 도시들의 10칸이 모두 이 등급 이상일 때만 다음 도시에 손을 댐 (-1 = 열리는 대로, 9 = 서산시만)
  let act=1;while(act<S.cities.length&&cmin(act-1)>=EXPAND)act++;
  for(let j=0;j<act;j++){goCity(j);FOCUS=FOC[j]||[];manageCity();FOC[j]=FOCUS}
  let t=0;for(let j=1;j<act;j++)if(cmin(j)<cmin(t)||(cmin(j)===cmin(t)&&cgoal(j)<cgoal(t)))t=j;goCity(t);FOCUS=FOC[t]||[]; // 뽑기는 가장 덜 자란 도시 기준
}
function manageCity(){refocus();
  if(legends()>=10&&!S.cities[S.ci].lm&&S.cash>=LM_COST*1.2)buildLM();
  for(let guard=0;guard<60;guard++){
    let did=false;
    // 칸 열기
    if(S.opened<10){const c=slotCost();if(S.cash>=c+(c?monthBill()+20000:0)){
      let best=-1,bs=-1;S.slots.forEach((s,i)=>{if(s.open)return;let sc=handOf(x=>chApt(x.c)===i).length;for(const k in S.bh){const p=k.split('-').map(Number);if(p[0]===i)sc+=100*(p[2]+1)}if(sc>bs){bs=sc;best=i}});
      S.sel=best;openSlot();S.sel=null;did=true}}
    // 건물 배치
    for(const key of Object.keys(S.bh)){const p=key.split('-').map(Number),s=S.slots[p[0]];if(s.open&&(!s.b||p[2]>s.b.g)){placeB(key);did=true}}
    // 건물 합치기 (배치된 건물 + 보관 2장도 회수해서 합침)
    for(let i=0;i<10;i++)for(let g=0;g<4;g++){
      const keys=[];for(let k=0;k<5;k++)for(let n=0;n<(S.bh[bk(i,k,g)]||0);n++)keys.push(bk(i,k,g));
      const s=S.slots[i];
      if(keys.length===2&&s.b&&s.b.g===g&&bldTotal()<bmax()){S.sel=i;recall();S.sel=null;keys.push(bk(i,s.b?0:0,g));did=true;continue}
      if(keys.length>=3){const cnt={};keys.forEach(k=>cnt[k]=(cnt[k]||0)+1);const same=Object.keys(cnt).find(k=>cnt[k]>=3);const pick=same?[same,same,same]:keys.slice(0,3);
        S.tray=[];pick.forEach(k=>tap('b',k));
        const plan=OPT.hq&&S.hq>=3&&!same&&S.cash>PLAN[g+1]*15;
        if(M(()=>plan?mergeB(S.tray[0].i):mergeB()))did=true}
    }
    // 보관함이 차 가면 업종을 섞어서라도 합침 (집중 업종이 아닌 것부터)
    if(bldTotal()>=bmax()-3){for(let g=0;g<4;g++){const ks=[];for(const k of Object.keys(S.bh)){if(+k.split('-')[2]===g)for(let n=0;n<S.bh[k];n++)ks.push(k)}
      ks.sort((a,b)=>(inF(+a.split('-')[0])?1:0)-(inF(+b.split('-')[0])?1:0));
      if(ks.length>=3){S.tray=[];ks.slice(0,3).forEach(k=>tap('b',k));if(M(()=>mergeB())){MIXB++;did=true}break}}}
    // 직원 배치와 교체
    for(let i=0;i<10;i++){const b=S.slots[i].b;if(!b)continue;
      while(b.staff.length<STAFF[b.g]){const c=handOf(x=>x.g<=b.g&&canWork(x.c,i)).sort((p,q)=>val(q,b)-val(p,b))[0];if(!c||val(c,b)<=0)break;assignTo(c.id,i);did=true}
      for(let j=0;j<b.staff.length;j++){const cur=b.staff[j],rest=b.staff.filter((_,z)=>z!==j),bb={...b,staff:rest};
        const c=handOf(x=>x.g<=b.g&&canWork(x.c,i)).sort((p,q)=>val(q,bb)-val(p,bb))[0];
        if(c&&val(c,bb)>val(cur,bb)*1.15){S.sel=i;unassign(j);S.sel=null;assignTo(c.id,i);did=true;break}}
    }
    // 건물 짓기
    for(let i=0;i<10&&bldTotal()<bmax();i++){const xs=handOf(x=>x.g===0&&chApt(x.c)===i).sort((p,q)=>chTier(p.c)-chTier(q.c));
      const h0=[0,1,2,3,4].reduce((s,k)=>s+(S.bh[bk(i,k,0)]||0),0)+(S.slots[i].b&&S.slots[i].b.g===0?1:0);
      if(xs.length>=5){
        setTrayR(xs.slice(0,5));const plan=OPT.hq&&S.hq>=3&&S.cash>PLAN[0]*15;if(plan)build(4,i);else build(undefined,i);did=true}
      else if(S.slots[i].open&&!S.slots[i].b&&h0===0){const ys=handOf(x=>x.g===0&&chApt(x.c)!==i&&canWork(x.c,i)&&!inF(chApt(x.c)));
        if(xs.length>=3&&xs.length+ys.length>=5){setTrayR(xs.concat(ys).slice(0,5));build(undefined,i);SUBB++;did=true}}}
    // 옵션: 궁합 좋은 빈 칸에 꽂고, 남는 같은 카드 3장은 합침
    for(const key of Object.keys(S.oh||{})){if(!(S.oh[key]>0))continue;const o=oparse(key);let best=-1,bf=0;
      S.slots.forEach((s,i)=>{const b=s.b;if(!b||o.i!==b.i||o.g>b.g||(b.opts||[]).length>=OSLOT[b.g])return;const f=fit(o,b)+b.g*.01;if(f>bf){bf=f;best=i}});
      if(best>=0){if(equip(key,best))did=true}
      else{ // 더 좋은 카드면 꽂힌 것과 바꿈
        let wi=-1,wj=-1,wv=1e9;S.slots.forEach((s,i)=>{const b=s.b;if(!b||o.i!==b.i||o.g>b.g)return;(b.opts||[]).forEach((q,j)=>{const v=(q.g+1)*fit(q,b);if(v<wv&&(o.g+1)*fit(o,b)>v*1.01){wv=v;wi=i;wj=j}})});
        if(wi>=0){S.sel=wi;unequip(wj);S.sel=null;equip(key,wi);did=true}}}
    // 꽂을 데 없는 옵션은 같은 등급 3장씩 합침: 같은 카드 > 같은 건물 > 같은 업종 > 아무거나
    for(let gr=0;gr<4;gr++){const inst=[];for(const k of Object.keys(S.oh)){const o=oparse(k);if(o.g===gr)for(let z=0;z<S.oh[k];z++)inst.push({k,z,o})}
      if(inst.length<3)continue;const by=f=>{const m={};inst.forEach(x=>{(m[f(x)]=m[f(x)]||[]).push(x)});return Object.values(m).find(a=>a.length>=3)};
      const pick=by(x=>x.k)||by(x=>x.o.i+'-'+x.o.k)||by(x=>x.o.i)||(optTotal()>=OMAX-3?inst:null);
      if(pick){S.tray=[];pick.slice(0,3).forEach(x=>tap('o',x.k,x.z));if(can().mergeO&&M(()=>mergeO())){OMERGE++;did=true}S.tray=[];break}}
    // 같은 직급 5명으로 짓기: 열린 칸의 건물보다 높은 등급이 나오면 바로 지음
    for(let g=4;g>=1&&bldTotal()<bmax();g--)for(let i=0;i<10;i++){if(!S.slots[i].open||pg(i)>=g)continue;
      const xs=handOf(x=>x.g===g&&canWork(x.c,i)).sort((p,q)=>(chApt(q.c)===i)-(chApt(p.c)===i)||chTier(p.c)-chTier(q.c));
      if(xs.length>=5){setTrayR(xs.slice(0,5));const m=S.week.build;build(undefined,i);S.tray=[];if(S.week.build>m){RANKB++;did=true}}}
    // 주민 합치기: 그 직급이 일할 건물이 있을 때
    const maxG=Math.max(-1,...S.slots.filter(s=>s.b).map(s=>s.b.g));
    for(let g=3;g>=0;g--){if(maxG<g+1)continue;
      for(let i=0;i<10;i++){const b=S.slots[i].b;if(!b||b.g<g+1)continue;const xs=handOf(x=>x.g===g&&chApt(x.c)===i);
        const keepI=g===0?5:0; // 인턴은 건물 지을 5명을 남김
        if(xs.length>=3+keepI||(g>0&&xs.length>=3)){xs.sort((p,q)=>chTier(p.c)-chTier(q.c));setTrayR(xs.slice(0,3));
          const tr=OPT.hq&&S.hq>=2&&S.cash>TRAIN[g+1]*15?xs.slice(0,3).sort((p,q)=>chTier(q.c)-chTier(p.c))[0]:null;
          if(M(()=>tr&&chTrait(tr.c)?trainMerge(tr.id):mergeRes()))did=true}}
      const any=handOf(x=>x.g===g);if(g>0&&any.length>=3){setTrayR(any.slice(0,3));if(M(()=>mergeRes()))did=true}
    }
    // 보관함이 차면
    if(resTotal()>=rmax()-1){let done=false;
      for(let g=4;g>=1&&!done&&bldTotal()<bmax();g--)for(let i=0;i<10&&!done;i++){const xs=handOf(x=>x.g===g&&canWork(x.c,i));
        if(xs.length>=5){setTrayR(xs.slice(0,5));const m=S.week.build;build(undefined,i);S.tray=[];if(S.week.build>m){RANKB++;done=did=true}}}
      for(let g=0;g<4&&!done;g++){const xs=handOf(x=>x.g===g);if(xs.length>=3){const cnt={};xs.forEach(x=>cnt[chApt(x.c)]=(cnt[chApt(x.c)]||0)+1);xs.sort((p,q)=>cnt[chApt(p.c)]-cnt[chApt(q.c)]);setTrayR(xs.slice(0,3));if(M(()=>mergeRes()))done=did=true}}
      if(!done){DISCR++;const x=S.rs.slice().sort((p,q)=>p.g-q.g)[0];discardCard('r',x.id);did=true}}
    
    // 본사
    if(OPT.hq){if(S.hq<6&&S.cash>=HQ[S.hq+1].cost*2){upgradeHQ();did=true}
      if(S.hq>=4&&S.sales<SALES_MAX&&S.cash>=salesCost(S.sales)*3){upgradeSales();did=true}}
    S.tray=[];S.fx=[];if(!did)break;
  }
}
function pickApt(){ // 인사팀: 고급이 아닌 칸의 업종을 지정해서 뽑음
  if(!OPT.hq||S.hq<1||S.cash<300000)return null;
  const c=[];S.slots.forEach((s,i)=>{if(!s.b||s.b.g<1)c.push(i)});if(!c.length){refocus();return FOCUS.length&&S.cash>PICK*200?FOCUS[S.n%FOCUS.length].i:null}
  c.sort((a,b)=>handOf(x=>x.g===0&&chApt(x.c)===b).length-handOf(x=>x.g===0&&chApt(x.c)===a).length);return c[0];
}
// 합치기는 돈이 모자라면 안 되므로, 실제로 합쳐졌는지 보고 진행 여부를 정함
const M=f=>{const m=S.week.merge;f();S.tray=[];return S.week.merge>m};
let RANKB=0;let DISCB=0,DISCR=0,MIXB=0,SUBB=0,OMERGE=0;
const med=a=>{a=a.filter(x=>x!=null).sort((x,y)=>x-y);return a.length?a[Math.floor(a.length/2)]:null};
const CP={'1달':84,'3달':252,'6달':504,'1년':1008,'2년':2016,'3년':3024,'5년':5040,'7년':7056,'10년':10080};
const out={cash:{},rev:{},bill:{},first:{city1won:[],city2won:[],city3won:[],city4won:[],city5won:[],lm2:[],opt:[],lm10:[],lmB:[],open10:[],won:[],g2:[],g3:[],g4:[],all4:[],hq1:[],hq2:[],hq3:[],hq4:[],hq5:[],hq6:[]},neg:0,negDraws:[],minCash:[],cityN:{},rev0:{},ptax:{},act:{},legAll:{},taxPaid:[],mfeePaid:[],optN:{},optMax:[],fame:[],wantedShare:[],subShare:[]};
out.leg={};for(const k in CP){out.leg[k]=[];out.optN[k]=[];out.cash[k]=[];out.rev[k]=[];out.bill[k]=[]}
const N=OPT.years*1008;
for(let r=0;r<OPT.runs;r++){
  newGame();S.help=false;FOCUS=[];for(const k in FOC)delete FOC[k];const f={};let neg=0,minC=1e18;
  manage();
  for(let n=1;n<=N;n++){
    const a=pickApt();draw(a==null?undefined:a);S.report=null;S.fx=[];manage();
    if(S.cash<0)neg++;minC=Math.min(minC,S.cash);
    const mg=Math.max(-1,...placed().map(b=>b.g)),leg0=citySlots(0).filter(s=>s.b&&s.b.g===4).length;
    const mark=(k,c)=>{if(c&&f[k]==null)f[k]=n};
    mark('opt',!!S.gotOpt);mark('lm10',leg0>=10);mark('lmB',!!S.cities[0].lm);mark('open10',citySlots(0).filter(s=>s.open).length>=10);mark('won',cgoal(0)===10);for(let j=1;j<6;j++)mark('city'+j+'won',S.cities.length>j&&cgoal(j)===10);mark('lm2',S.cities.length>1&&!!S.cities[1].lm);mark('g2',mg>=2);mark('g3',mg>=3);mark('g4',mg>=4);mark('all4',leg0===10);
    for(let h=1;h<=6;h++)mark('hq'+h,S.hq>=h);
    for(const k in CP)if(CP[k]===n){out.leg[k].push(leg0);(out.act[k]=out.act[k]||[]).push(S.cities.filter((c,j)=>citySlots(j).some(x=>x.b)).length);(out.legAll[k]=out.legAll[k]||[]).push(placed().filter(b=>b.g===4).length);(out.cityN[k]=out.cityN[k]||[]).push(S.cities.length);(out.rev0[k]=out.rev0[k]||[]).push(citySlots(0).reduce((s,x)=>s+(x.b?bRev(x.b):0),0));(out.ptax[k]=out.ptax[k]||[]).push(propTaxAll());out.optN[k].push(optTotal()+placed().reduce((s,b)=>s+(b.opts||[]).length,0));out.cash[k].push(S.cash);out.rev[k].push(dayRev());out.bill[k].push(monthBill())}
  }
  for(const k in out.first)out.first[k].push(f[k]??null);
  out.optMax.push(Math.max(-1,...placed().flatMap(b=>(b.opts||[]).map(o=>o.g)),...Object.keys(S.oh||{}).filter(k=>S.oh[k]>0).map(k=>oparse(k).g)));
  out.taxPaid.push(S.taxPaid||0);out.mfeePaid.push(S.mfeePaid||0);
  if(neg)out.neg++;out.negDraws.push(neg);out.minCash.push(minC);
  const st=placed().flatMap(b=>b.staff.map(x=>[x,b]));
  out.wantedShare.push(st.length?st.filter(([x,b])=>wanted(x.c,b)).length/st.length:0);
  out.subShare.push(st.length?st.filter(([x,b])=>chApt(x.c)!==b.i).length/st.length:0);
}
const days=n=>n==null?'—':Math.round(n/3)+'일('+(n/1008).toFixed(1)+'년)';
const RES={본사사용:OPT.hq,판수:OPT.runs,체크:{},최초:{},달성판수:{}};
for(const k in CP)if(out.cash[k].length)RES.체크[k]={옵션수:med(out.optN[k]),현금:Math.round(med(out.cash[k])),하루매출:Math.round(med(out.rev[k])),월지출:Math.round(med(out.bill[k]))};
for(const k in out.first){RES.최초[k]=days(med(out.first[k]));RES.달성판수[k]=out.first[k].filter(x=>x!=null).length}
RES.옵션최고등급중앙=med(out.optMax);RES.부적성짓기_판당=+(SUBB/OPT.runs).toFixed(1);RES.옵션합치기_판당=+(OMERGE/OPT.runs).toFixed(1);RES.섞어합치기_판당=+(MIXB/OPT.runs).toFixed(1);RES.버린건물_판당=+(DISCB/OPT.runs).toFixed(1);RES.버린주민_판당=+(DISCR/OPT.runs).toFixed(1);RES.적자경험판수=out.neg;RES.적자였던뽑기수중앙=med(out.negDraws);RES.최저현금중앙=Math.round(med(out.minCash));
RES.잘맞는건물직원비율=+(out.wantedShare.reduce((a,b)=>a+b,0)/OPT.runs).toFixed(2);RES.주적성아닌직원비율=+(out.subShare.reduce((a,b)=>a+b,0)/OPT.runs).toFixed(2);
console.log(JSON.stringify({expand:EXPAND,act:out.act,legAll:out.legAll,cityN:out.cityN,rev0:out.rev0,ptax:out.ptax,rankB:RANKB,first:out.first,leg:out.leg,rev:out.rev,cash:out.cash,bill:out.bill,optN:out.optN,optMax:out.optMax,negRuns:out.neg,negDraws:out.negDraws,minCash:out.minCash,taxPaid:out.taxPaid,mfeePaid:out.mfeePaid,discR:DISCR,mixB:MIXB,oMerge:OMERGE,subB:SUBB,runs:OPT.runs}));
