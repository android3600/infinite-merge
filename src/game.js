// ===== 규칙 데이터 (숫자는 여기 한곳에서만 고칩니다) =====
const IND=['요식업','소매업','서비스업','농업','어업','제조업','숙박업','교육','오락','문화예술'];
// 건물 순서 = 알뜰형, 안정형, 표준형, 고급형, 대박형
const BLD=[['분식집','국밥집','치킨집','카페','중국집'],['꽃집','편의점','펫샵','옷가게','마트'],['세탁소','미용실','사진관','카센터','부동산'],['논','채소밭','과수원','양봉장','목장'],['염전','건어물 가게','고깃배','양식장','수산시장'],['방앗간','목공소','양조장','제과 공장','철공소'],['민박','게스트하우스','모텔','펜션','호텔'],['독서실','태권도장','유치원','피아노 학원','보습학원'],['오락실','당구장','노래방','PC방','볼링장'],['서점','공방','소극장','미술관','영화관']];
const TYPE=['알뜰형','안정형','표준형','고급형','대박형'],RM=[0.6,0.8,1,1.2,1.4],UM=[0.2,0.5,1,2,3.5];
const GN=['일반','고급','희귀','영웅','전설'],RN=['인턴','사원','주임','정직원','사장'];
const MULT=[1,1.5,2.2,3.3,5],SAL=[500,1500,4500,13500,40500];
const BASE=[3000,15000,75000,375000,1875000],UPK=[500,2500,12500,62500,312500],STAFF=[1,1,2,2,3];
const SLOTCOST=[0,0,5000,10000,20000,30000,50000,70000,100000,150000],DISC=[500,1500,4500,13500,40500];
// 세금: 한 해(336일) 동안 번 돈(건물 매출 − 월급·유지비)의 10%를 연말에 냄. 적자인 해는 0원
const TAX=0.1,YEAR=1008;const yr=()=>S.yr=S.yr||{rev:0,bill:0};const taxDue=()=>Math.floor(Math.max(0,yr().rev-yr().bill)*TAX);
// 재산세: 연말에 시·군마다 건물 등급에 따라 정액. 직원이 없어도 냄. 랜드마크를 지은 시·군은 면제
const PTAX=[100000,500000,2500000,12500000,62500000];
const propTax=j=>S.cities&&S.cities[j]&&S.cities[j].lm?0:citySlots(j).reduce((s,x)=>s+(x.b?PTAX[x.b.g]:0),0);
const propTaxAll=()=>(S.cities||[]).reduce((s,_,j)=>s+propTax(j),0);
const DRAW=1000,RMAX0=30,BMAX0=20,SAVE='hapseong-seosan-v2';
// 시·군을 넓히는 보상: 목표(10칸 고급 이상)를 달성한 시·군마다 전국 매출 +10%, 열린 시·군마다 주민 손패 +3 · 건물 보관 +2
const CITY_REV=0.1,CITY_R=3,CITY_B=2;
const ncity=()=>S&&S.cities?S.cities.length:1,wonN=()=>S&&S.cities?S.cities.filter((c,j)=>j===S.ci?S.won:c.won).length:(S&&S.won?1:0);
const rmax=()=>RMAX0+CITY_R*(ncity()-1),bmax=()=>BMAX0+CITY_B*(ncity()-1);
const rnd=n=>Math.floor(Math.random()*n);
// ===== 시·군 (충청남도 15곳, 서산에서 가까운 순서로 열림) =====
// S.slots / S.opened / S.won 은 지금 보고 있는 도시의 것이고, 전체는 S.cities 에 있습니다
const CITY=['서산시','당진시','태안군','홍성군','예산군','아산시','천안시','공주시','청양군','보령시','부여군','서천군','논산시','계룡시','금산군'];
const slotCost=()=>(S.ci>0&&S.opened===1?5000:SLOTCOST[S.opened])*Math.pow(2,S.ci); // 칸 비용은 도시마다 2배
function syncCity(){const c=S.cities[S.ci];c.slots=S.slots;c.opened=S.opened;c.won=!!S.won}
function linkCity(){const c=S.cities[S.ci];S.slots=c.slots;S.opened=c.opened;S.won=c.won}
function goCity(i){if(!S.cities[i]||i===S.ci)return;syncCity();S.ci=i;linkCity();S.sel=null}
function unlockNext(){syncCity();if(S.cities.length>=CITY.length)return false;S.cities.push({slots:IND.map(()=>({open:false,b:null})),opened:0,won:false});return true}
// 저장된 판을 불러온 뒤: 예전 저장에는 도시가 하나뿐이므로 채워 줍니다
function initCities(){if(!S.cities){S.cities=[{slots:S.slots,opened:S.opened,won:!!S.won}];S.ci=0}else linkCity();if(S.cities[S.cities.length-1].won||(S.ci===S.cities.length-1&&S.won))unlockNext()}
const iga=w=>(w.charCodeAt(w.length-1)-0xAC00)%28?'이':'가';
// 랜드마크: 그 도시 10칸이 모두 전설이면 지을 수 있고, 지으면 그 도시 건물 매출 +50%. 서산시 외의 이름은 임시
const LM=['해미읍성','왜목마을','꽃지 해변','홍주읍성','예당호 출렁다리','현충사','독립기념관','공산성','칠갑산 천문대','대천 해변','정림사지','국립생태원','관촉사','계룡산 전망대','인삼 시장'],LM_COST=1e10,LM_BONUS=0.5;
const citySlots=j=>j===S.ci?S.slots:S.cities[j].slots;
const legends=()=>S.slots.filter(s=>s.b&&s.b.g===4).length;
const lmOf=b=>S.cities.some((c,j)=>c.lm&&citySlots(j).some(s=>s.b===b));
function buildLM(){const c=S.cities[S.ci];if(c.lm||legends()<10)return false;if(!pay(LM_COST))return false;c.lm=true;fx({t:'win'});note(`${CITY[S.ci]}에 ${LM[S.ci]}${iga(LM[S.ci])==='이'?'을':'를'} 세웠습니다. 이 도시는 재산세가 면제되고 건물 매출이 50% 오릅니다.`);return true}
const cityGoal=c=>c.slots.filter(s=>s.b&&s.b.g>=1).length;
// ===== 본사: 돈을 내고 운을 줄이는 곳 =====
const HQ=[{name:'본사 없음',title:'알 거지',cost:0,open:''},{name:'옥탑 사무실',title:'구멍가게 사장',cost:5e5,open:'인사팀'},{name:'상가 사무실',title:'동네 사장',cost:5e6,open:'연수원'},{name:'소형 사옥',title:'대표',cost:5e7,open:'기획실'},{name:'본사 빌딩',title:'회장',cost:5e8,open:'영업본부'},{name:'그룹 타워',title:'재벌 회장',cost:1e10,open:'전국 매출 +10%'},{name:'초고층 본사',title:'조만장자 회장',cost:1e12,open:'전국 매출 +30%'}];
const PICK=5000,TRAIN=[0,5e4,3e5,2e6,1.5e7],PLAN=[3e4,2e5,1.5e6,1e7,1e8],SALES_MAX=10;
const salesCost=lv=>1e8*Math.pow(3,lv);
const gmul=()=>(1+CITY_REV*wonN())*(1+0.03*(S.sales||0))*((S.hq||0)>=6?1.3:(S.hq||0)>=5?1.1:1);
// ===== 주민 캐릭터 150명 (업종마다 15명) =====
// 번호 c = 업종×15 + 순번. 순번 0~4는 특기 없음(월급 저렴), 5~14는 특기 다섯 가지 × (보통, 고액)
// 이름은 임시입니다. 명단이 채워지면 chName만 바꾸면 됩니다.
const SUR=['김','이','박','최','정','강','조','윤','장','임'],GIV=['영수','미자','철수','순자','민호','지영','상철','은주','동현','수빈','재석','혜진','태호','보람','준서'];
const TRAIT=['장사꾼','살림꾼','선배','단짝','한 우물'];
const TDESC=[['건물 매출 +10%','건물 매출 +20%'],['건물 유지비 −20%','건물 유지비 −35%'],['직급이 낮은 동료의 능력 +15%','직급이 낮은 동료의 능력 +30%'],['동료가 있으면 능력 +15%','동료가 있으면 능력 +30%'],['부 적성이 없는 대신 주 적성에서 능력 +15%','부 적성이 없는 대신 주 적성에서 능력 +30%']];
const T_SELL=[.10,.20],T_SAVE=[.20,.35],T_SEN=[.15,.30],SUBF=0.7,T_PAL=[.15,.30],T_ONE=[.15,.30];
const SM=[0.7,1,1.4],SMN=['저렴','보통','고액'];
const chApt=c=>Math.floor(c/15),chName=c=>NAMES[chApt(c)][c%15];
// 업종이 드러나는 지어낸 별명식 이름 (임시). 명단이 채워지면 이 표만 바꾸면 됩니다
const NAMES=[["김뚝배","이국자","박수저","최양념","정간장","강된장","조미료","윤기름","장조림","임자탕","한사발","오이지","서리태","신김치","권반찬"],["나판매","고객님","계산대","진열장","봉투준","영수증","흥정왕","한아름","오천원","배달해","포장희","반품해","세일중","재고만","단골이"],["손빨래","가위손","김치즈","왕친절","정비공","고수리","민원실","예약해","다림질","파마해","염색희","광택나","기름칠","복덕방","도장찍"],["김매기","이삭줍","박수확","모내기","고구마","감자희","배추희","나락희","소몰이","양치기","꿀벌이","사과나","한우리","우유진","황토길"],["고등어","임연수","문어발","오징어","소금기","김양식","미역국","조개희","전복희","대게왕","선장님","한바다","파도야","등대지","꽃게탕"],["망치질","대패질","용접봉","나사못","톱질해","쇠붙이","방아찧","떡메치","누룩희","반죽해","오븐희","쿠키진","대장간","불꽃이","철근희"],["이불개","베개희","방열쇠","조식왕","체크인","하룻밤","온돌방","손님맞","짐꾼이","청소왕","수건희","민박집","바베큐","별밤이","컨시어"],["공부해","암기왕","백점이","연필희","지우개","칠판희","검은띠","태권이","도레미","건반희","숙제해","자습중","원장님","받아쓰","구구단"],["동전넣","한판더","스트라","큐대희","삼쿠션","마이크","고음불","탬버린","키보드","헤드셋","만렙이","터키희","거터볼","하이스","점수판"],["책벌레","책갈피","붓터치","물감희","도자기","물레희","무대위","대사희","조명희","앙코르","액자희","큐레이","팝콘희","필름희","엔딩크"]];
function chTrait(c){const j=c%15;return j<5?null:{t:(j-5)>>1,s:(j-5)&1}}
const chTier=c=>{const t=chTrait(c);return t?t.s+1:0};
const salary=x=>SAL[x.g]*SM[chTier(x.c)];
// 건물이 찾는 인재: 건물 50종마다 반기는 특기가 하나씩 있고, 그 특기를 가진 직원은 능력이 더 오릅니다
// (업종 안의 다섯 건물이 서로 다른 특기를 찾도록 배정. 바꾸려면 이 함수만 고치면 됩니다)
const WANT_BONUS=0.3,WANT_PAY=0.5; // 잘 맞는 건물: 능력 +30%, 월급 절반
const wantOf=(i,k)=>(i*2+k)%5;
const wanted=(c,b)=>{const t=chTrait(c);return !!t&&chApt(c)===b.i&&t.t===wantOf(b.i,b.k)}; // 주 적성 업종에서만
const salaryAt=(x,b)=>salary(x)*(wanted(x.c,b)?WANT_PAY:1)*(1-Math.min(.8,optSum(b,1)));
// 부 적성: 캐릭터마다 정해진 두 번째 업종. 한 우물 특기는 부 적성이 없습니다
function chSub(c){const t=chTrait(c);if(t&&t.t===4)return null;const a=chApt(c),j=c%15;return (a+1+(j*7+a*3)%9)%10}
// 그 업종 건물에서 일할 수 있는가: 주 적성 또는 부 적성
function canWork(c,i){return chApt(c)===i||chSub(c)===i}
// 주민 한 명이 그 건물에서 내는 능력
function ability(x,b){
  const t=chTrait(x.c);let v=MULT[x.g];
  if(chApt(x.c)===b.i){if(t&&t.t===4)v*=1+T_ONE[t.s]}
  else if(chSub(x.c)===b.i)v*=SUBF;
  else v=0;
  // 선배: 같은 건물에서 자기보다 직급이 높은 선배마다 능력이 오름
  for(const y of b.staff){const ty=chTrait(y.c);if(y!==x&&ty&&ty.t===2&&y.g>x.g)v*=1+T_SEN[ty.s]}
  if(t&&t.t===3&&b.staff.length>=2)v*=1+T_PAL[t.s];
  if(v>0&&wanted(x.c,b))v*=1+WANT_BONUS;
  return v;
}
const staffVal=b=>b.staff.reduce((s,x)=>s+ability(x,b),0);
const sellBonus=b=>b.staff.reduce((s,x)=>{const t=chTrait(x.c);return s+(t&&t.t===0?T_SELL[t.s]:0)},0);
const saveBonus=b=>Math.min(.7,b.staff.reduce((s,x)=>{const t=chTrait(x.c);return s+(t&&t.t===1?T_SAVE[t.s]:0)},0));
// 매출을 올리는 효과(장사꾼, 매출 옵션, 세트)는 모두 더한 뒤 한 번에 곱합니다
const bRev=b=>BASE[b.g]*RM[b.k]*staffVal(b)*(1+sellBonus(b)+optSum(b,0)+setBonus(b))*gmul()*(lmOf(b)?1+LM_BONUS:1)*(1+fameOf(b)),bUp=b=>UPK[b.g]*UM[b.k]*(1-Math.min(.8,saveBonus(b)+optSum(b,1)));
// ===== 옵션 카드: 건물마다 3종씩 150종. 건물의 옵션 칸에 꽂아 효과를 냅니다 =====
// 효과: 0 매출, 1 절약, 2 채용, 3 단골, 4 생산, 5 명성. 카드 열쇠는 '업종-건물-순번-등급'
const OPTN=[[["떡볶이","순대","튀김"],["설렁탕","순대국","해장국"],["양념치킨","후라이드치킨","반반치킨"],["아메리카노","카페라떼","에스프레소"],["짜장면","짬뽕","탕수육"]],[["장미","튤립","데이지"],["삼각김밥","컵라면","캔음료"],["고양이","강아지","앵무새"],["트레이닝복","정장","드레스"],["쌀","화장지","세제"]],[["드라이클리닝","다림질","이불빨래"],["긴머리","단발머리","대머리"],["증명사진","가족사진","단체사진"],["엔진오일","타이어","세차"],["원룸","아파트","상가"]],[["벼","밀","보리"],["배추","무","감자"],["사과","배","복숭아"],["꿀벌","밀랍","벌꿀"],["소","말","돼지"]],[["천일염","핑크솔트","죽염"],["마른오징어","멸치","김"],["고등어","오징어","꽃게"],["장어","연어","명태"],["활어회","조개","새우"]],[["참기름","떡","고춧가루"],["의자","책상","옷장"],["막걸리","소주","맥주"],["식빵","과자","케이크"],["못","철문","가마솥"]],[["온돌방","시골밥상","평상"],["도미토리","공용주방","파티"],["일반실","특실","욕조방"],["바비큐","수영장","복층방"],["스위트룸","조식 뷔페","룸서비스"]],[["문제집","형광펜","스탠드"],["흰띠","빨간띠","검은띠"],["동요","종이접기","낮잠시간"],["바이엘","체르니","소나티네"],["국어","영어","수학"]],[["격투게임","슈팅게임","인형뽑기"],["사구","포켓볼","쓰리쿠션"],["발라드","트로트","댄스곡"],["게이밍 의자","헤드셋","핫바"],["스트라이크","스페어","거터"]],[["소설","만화책","시집"],["도자기","가죽지갑","향초"],["연극","뮤지컬","마술쇼"],["유화","조각","사진전"],["액션영화","로맨스영화","공포영화"]]];
const OPTE=[[[0,1,5],[0,2,3],[0,4,2],[0,5,4],[0,3,1]],[[0,3,1],[0,2,3],[0,5,4],[0,4,2],[0,1,5]],[[0,1,5],[0,2,3],[0,3,1],[0,4,2],[0,5,4]],[[0,2,3],[0,1,5],[0,4,2],[0,5,4],[0,3,1]],[[0,4,2],[0,5,4],[0,2,3],[0,1,5],[0,3,1]],[[0,2,3],[0,4,2],[0,5,4],[0,1,5],[0,3,1]],[[0,2,3],[0,1,5],[0,4,2],[0,3,1],[0,5,4]],[[0,5,4],[0,3,1],[0,2,3],[0,4,2],[0,1,5]],[[0,2,3],[0,3,1],[0,1,5],[0,4,2],[0,5,4]],[[0,2,3],[0,1,5],[0,4,2],[0,3,1],[0,5,4]]];
const OEF=['매출','절약','채용','단골','생산','명성'];
const OV=[[.05,.10,.20,.35,.60],[.05,.10,.15,.20,.30],[1.1,1.2,1.35,1.5,1.8],[1.2,1.5,2,3,4],[.10,.20,.30,.40,.50],[.01,.02,.04,.07,.12]];
const OSLOT=[0,1,1,2,3],OMAX=30,OPTCH=.10,OPTCHMAX=.20,SETB=[.10,.20,.40,.70,1.20];
const okey=(i,k,j,g)=>i+'-'+k+'-'+j+'-'+g,oparse=key=>{const p=key.split('-').map(Number);return{i:p[0],k:p[1],j:p[2],g:p[3]}};
const optTotal=()=>Object.values(S.oh||{}).reduce((x,y)=>x+y,0);
// 궁합: 그 카드를 만든 건물에 꽂으면 2배, 같은 업종의 다른 건물 1.5배. 다른 업종 건물에는 꽂을 수 없습니다(optWhy)
const fit=(o,b)=>o.i===b.i&&o.k===b.k?2:o.i===b.i?1.5:1;
const optSum=(b,e)=>(b.opts||[]).reduce((s,o)=>s+(OPTE[o.i][o.k][o.j]===e?OV[e][o.g]*fit(o,b):0),0);
const optMul=(b,e)=>(b.opts||[]).reduce((s,o)=>s*(OPTE[o.i][o.k][o.j]===e?1+(OV[e][o.g]-1)*fit(o,b):1),1);
// 세트: 전설 건물에 제 카드 3종을 모두 꽂으면 가장 낮은 등급에 따라 매출이 더 오름
function setBonus(b){if(b.g<4)return 0;const own=(b.opts||[]).filter(o=>o.i===b.i&&o.k===b.k);if(new Set(own.map(o=>o.j)).size<3)return 0;return SETB[Math.min(...own.map(o=>o.g))]}
// 명성: 같은 도시 모든 건물의 매출 증가
function fameOf(b){const j=S.cities.findIndex((c,z)=>citySlots(z).some(s=>s.b===b));return j<0?0:citySlots(j).reduce((s,x)=>s+(x.b?optSum(x.b,5):0),0)}
function wpick(w){let t=w.reduce((a,b)=>a+b,0)*Math.random();for(let i=0;i<w.length;i++){t-=w[i];if(t<0)return i}return w.length-1}
// ===== 상태 =====
let S;
function newGame(){
  const i=rnd(10),k=rnd(5);
  S={v:2,cash:100000,n:0,nid:1,rs:[],bh:{},slots:IND.map(()=>({open:false,b:null})),opened:1,sel:i,tab:'r',tray:[],log:[],week:{rev:0,draw:0,merge:0,build:0,hq:0},report:null,won:false,help:true,page:'city',dexC:{},dexB:{},hq:0,sales:0,oh:{},dexO:{}};
  S.slots[i]={open:true,b:{i,k,g:0,staff:[{id:S.nid++,c:i*15+rnd(5),g:0}]}};S.sel=null;S.cities=[{slots:S.slots,opened:1,won:false}];S.ci=0;
  seenB(i,k,0);seenC(S.slots[i].b.staff[0].c,0);
  note(`${IND[i]} 칸에 ${BLD[i][k]}(${TYPE[k]})와 인턴 한 명으로 시작합니다. 칸 하나는 무료로 열 수 있습니다.`);
}
// 도감: 한 번이라도 가져 본 캐릭터와 건물, 그리고 도달한 가장 높은 등급
function seenC(c,g){S.dexC[c]=Math.max(S.dexC[c]??-1,g)}
function seenO(o){S.dexO=S.dexO||{};const key=o.i+'-'+o.k+'-'+o.j;S.dexO[key]=Math.max(S.dexO[key]??-1,o.g)}
function seenB(i,k,g){const key=i+'-'+k;S.dexB[key]=Math.max(S.dexB[key]??-1,g)}
function fx(o){(S.fx=S.fx||[]).push(o)}
// 받침에 맞춰 조사를 고름: 이(가), 을(를), 은(는), 와(과)
const josa=t=>String(t).replace(/([가-힣])(\([^()]*\))?(이\(가\)|을\(를\)|은\(는\))/g,(m,ch,par,p)=>ch+(par||'')+((ch.charCodeAt(0)-0xAC00)%28?p[0]:p[2])).replace(/([가-힣])\(으\)로/g,(m,ch)=>{const b=(ch.charCodeAt(0)-0xAC00)%28;return ch+(b&&b!==8?'으로':'로')});
function note(t){t=josa(t);S.log.unshift(t);if(S.log.length>30)S.log.length=30;S.toast=t}
const bk=(i,k,g)=>i+'-'+k+'-'+g;
const resTotal=()=>S.rs.length,bldTotal=()=>Object.values(S.bh).reduce((x,y)=>x+y,0);
function add(o,k,d){o[k]=(o[k]||0)+d;if(o[k]<=0)delete o[k];
  if(S&&S.lk){const L=o===S.bh?S.lk.b:o===S.oh?S.lk.o:null;if(L&&L[k]>(o[k]||0)){if(o[k])L[k]=o[k];else delete L[k]}}} // 장수가 줄면 잠금 수도 맞춤
// ===== 카드 잠금: 잠긴 카드는 합치기·짓기 재료와 버리기에서 빠짐. 배치와 옵션 끼우기는 됨 =====
// 주민은 카드마다 lock, 건물·옵션은 같은 카드 중 앞에서 몇 장이 잠겼는지를 S.lk 에 적음
const lockN=(t,key)=>t==='r'?0:Math.min((S.lk&&S.lk[t]&&S.lk[t][key])||0,(t==='o'?S.oh:S.bh)[key]||0);
const isLocked=(t,ref,n)=>t==='r'?!!(res(ref)&&res(ref).lock):(n||0)<lockN(t,ref);
const LOCKMSG='잠긴 카드입니다. 카드를 눌러 잠금을 풀 수 있습니다.';
function toggleLock(t,ref,n){
  if(t==='r'){const x=res(ref);if(!x)return false;x.lock=!x.lock;if(!x.lock)delete x.lock;else untrayCard('r',ref);return !!x.lock}
  if(!((t==='o'?S.oh:S.bh)[ref]>0))return false;S.lk=S.lk||{b:{},o:{}};const L=S.lk[t],c=lockN(t,ref),on=(n||0)>=c;
  L[ref]=c+(on?1:-1);if(!L[ref])delete L[ref];fixTray();return on}
const res=id=>S.rs.find(x=>x.id===id);
function addRes(c,g){const x={id:S.nid++,c,g};S.rs.push(x);seenC(c,g);return x}
function takeRes(id){const i=S.rs.findIndex(x=>x.id===id);return i<0?null:S.rs.splice(i,1)[0]}
const trayCount=key=>S.tray.filter(t=>t.key===key).length;
const placed=()=>S.cities.flatMap((c,j)=>j===S.ci?S.slots:c.slots).filter(s=>s.b).map(s=>s.b); // 모든 도시의 건물
const dayRev=()=>placed().reduce((s,b)=>s+bRev(b),0);
const monthBill=()=>28*placed().reduce((s,b)=>s+bUp(b)+b.staff.reduce((t,x)=>t+salaryAt(x,b),0),0);
const goal=()=>S.slots.filter(s=>s.b&&s.b.g>=1).length;
function dateOf(n){const d=Math.floor(n/3);return{y:Math.floor(d/336)+1,m:Math.floor(d/28)%12+1,w:Math.floor(d/7)%4+1,dow:'월화수목금토일'[d%7]}} // 3장을 뽑으면 하루가 지납니다 (아침·점심·저녁 표시는 없앰)
const who=x=>`${chName(x.c)}(${IND[chApt(x.c)]} ${RN[x.g]})`;
// ===== 행동 =====
// 본사 기능에 쓰는 돈: 모자라면 쓸 수 없습니다
// 합치기 비용: 결과물 등급에 따라 정액. 돈이 모자라면 합칠 수 없음. 연수 합치기와 지정 건축은 제 값만 받음
const MFEE_R=[0,1000,5000,25000,125000],MFEE_B=[0,5000,25000,125000,625000],MFEE_O=MFEE_R;
function payM(c){if(S.cash<c){fx({t:'deny'});note('돈이 모자라 합칠 수 없습니다. '+won(c)+'이 필요합니다.');return false}S.cash-=c;S.week.mfee=(S.week.mfee||0)+c;S.mfeePaid=(S.mfeePaid||0)+c;if(c)fx({t:'cash',v:-c});return true}
function pay(c){if(S.cash<c){fx({t:'deny'});note('돈이 모자랍니다. '+won(c)+'이 필요합니다.');return false}S.cash-=c;S.week.hq=(S.week.hq||0)+c;fx({t:'cash',v:-c});return true}
function upgradeHQ(){
  if(S.hq>=6)return;const n=HQ[S.hq+1];if(!pay(n.cost))return;S.hq++;fx({t:'win'});
  note(`본사가 ${n.name}이(가) 되었습니다. 이제 ${n.title}입니다.`+(S.hq<5?` ${n.open}이(가) 열렸습니다.`:S.hq===5?' 전국 매출이 10% 오릅니다.':' 전국 매출이 30% 오릅니다.'));
}
function upgradeSales(){if(S.hq<4||S.sales>=SALES_MAX)return;if(!pay(salesCost(S.sales)))return;S.sales++;note(`영업본부 ${S.sales}단계: 전국 매출 +${S.sales*3}%.`)}
// apt를 주면 인사팀의 지정 채용(그 업종에서 뽑기)
function draw(apt){
  if(S.report)return false;
  if(apt!=null&&(S.hq<1||resTotal()>=rmax()||!pay(PICK-DRAW)))return false;
  if(resTotal()>=rmax()){fx({t:'deny'});note('주민 보관함이 가득 찼습니다. 합치거나 건물을 짓거나 버려야 뽑을 수 있습니다.');return false}
  if(apt==null&&optTotal()<OMAX&&Math.random()<optChance()){drawOpt();S.cash-=DRAW;S.n++;S.week.draw++}else{
  const x=addRes((apt!=null?apt:wpick(IND.map((_,i)=>placed().reduce((s,b)=>s*(b.i===i?optMul(b,2):1),1))))*15+rnd(15),0);S.cash-=DRAW;S.n++;S.week.draw++;S.last=x.id;S.tab='r';S.sel=null; // 뽑으면 주민 탭으로 가고 건물 정보는 닫음
  S.toast=`${who(x)}이(가) 나왔습니다.`;fx({t:'card',k:'r',id:x.id,c:x.c,g:x.g})}
  if(S.n%3===0){const r=dayRev();S.cash+=r;S.week.rev+=r;yr().rev+=r;if(r){fx({t:'cash',v:r});fx({t:'rev',list:S.slots.map((s,i)=>s.b?[i,bRev(s.b)]:null).filter(x=>x&&x[1]>0)})}}
  let bill=0;
  if(S.n%84===0){bill=monthBill();S.cash-=bill;yr().bill+=bill;if(bill)fx({t:'cash',v:-bill});note(`월말 정산: 월급과 유지비 ${won(bill)}을(를) 냈습니다.`)}
  let tax=0,earned=0,ptax=0;
  if(S.n%YEAR===0){earned=Math.max(0,yr().rev-yr().bill);tax=taxDue();S.cash-=tax;S.taxPaid=(S.taxPaid||0)+tax;S.yr={rev:0,bill:0};ptax=propTaxAll();S.cash-=ptax;S.taxPaid+=ptax;if(tax+ptax)fx({t:'cash',v:-(tax+ptax)});note((tax?`연말 정산: 올해 번 돈 ${won(earned)}의 10%인 ${won(tax)}을(를) 세금으로 냈습니다.`:'연말 정산: 올해는 번 돈이 없어 소득세가 없습니다.')+(ptax?` 시청에 재산세 ${won(ptax)}도 냈습니다.`:''))}
  if(S.n%21===0){const d=dateOf(S.n-1);S.report={y:d.y,m:d.m,w:d.w,...S.week,bill,tax,ptax,earned,yearEnd:S.n%YEAR===0,cash:S.cash};S.week={rev:0,draw:0,merge:0,build:0,hq:0,mfee:0}}
  return true;
}
// 옵션 카드는 뽑기에서 나옵니다: 옵션 칸이 있는 건물(고급 이상)을 하나라도 놓은 뒤부터, 뽑기 한 장마다 10% 확률로 주민 대신 옵션 카드가 나옵니다.
// 나오는 것은 놓은 건물 가운데 옵션 칸이 있는 건물의 옵션 3종 중 하나(일반 등급). 옵션 30장이 꽉 차 있으면 주민이 나옵니다.
// "옵션 카드가 잘 나옴" 효과(4번)는 꽂힌 것을 모두 더해 확률을 올립니다(최대 20%). 예전에는 희귀 이상 건물이 한 채마다 주기적으로 만들어서, 건물이 늘면 쏟아졌습니다.
const optPool=()=>placed().filter(b=>OSLOT[b.g]>0);
const optChance=()=>optPool().length?Math.min(OPTCHMAX,OPTCH*(1+placed().reduce((s,b)=>s+optSum(b,4),0))):0;
function drawOpt(){const l=optPool(),b=l[rnd(l.length)],j=rnd(3),key=okey(b.i,b.k,j,0);add(S.oh,key,1);S.gotOpt=true;seenO({i:b.i,k:b.k,j,g:0});S.last=key;S.tab='o';S.sel=null;
  S.toast=josa(`옵션 카드 ${OPTN[b.i][b.k][j]}이(가) 나왔습니다.`);fx({t:'card',k:'o',key});return key}
// 이 옵션을 이 건물에 꽂을 수 없는 까닭. 꽂을 수 있으면 빈 글자 (업종이 같고, 건물 등급 이하여야 함)
const optWhy=(o,b)=>!OSLOT[b.g]?'일반 건물에는 옵션 칸이 없습니다':o.i!==b.i?`${IND[o.i]} 옵션은 ${IND[o.i]} 건물에만 꽂을 수 있습니다`:o.g>b.g?`${GN[o.g]} 옵션은 ${GN[b.g]} 건물에 꽂을 수 없습니다`:'';
// 옵션 카드를 지금 도시의 건물에 꽂기, 빼기
function equip(key,i){const b=S.slots[i]&&S.slots[i].b;if(!b||!(S.oh[key]>0))return false;b.opts=b.opts||[];const why=optWhy(oparse(key),b);if(why){fx({t:'deny'});note(why+'.');return false}
  if(b.opts.length>=OSLOT[b.g]){fx({t:'deny'});note('옵션 칸이 가득 찼습니다. 꽂힌 카드를 먼저 빼세요.');return false}
  add(S.oh,key,-1);const o=oparse(key);b.opts.push(o);fixTray();fx({t:'slot',i});note(`${BLD[b.i][b.k]}에 ${OPTN[o.i][o.k][o.j]}을(를) 꽂았습니다.`+(fit(o,b)>1?` 궁합 ${fit(o,b)}배.`:''));return true}
// 예전 저장에서 업종이 다르거나 건물보다 등급이 높은 옵션이 꽂혀 있으면 빼서 보관함으로 돌려보냅니다 (돌려보낸 장수를 돌려줌)
function dropBadOpts(){let n=0;for(const b of placed()){if(!b.opts)continue;for(let j=b.opts.length-1;j>=0;j--)if(optWhy(b.opts[j],b)){const o=b.opts.splice(j,1)[0];add(S.oh,okey(o.i,o.k,o.j,o.g),1);n++}}return n}
// 꽂혀 있는 옵션을 손에 있는 옵션으로 바꿔 꽂기 (뺀 옵션은 보관함으로)
const swapOOk=(key,i,j)=>{const b=S.slots[i]&&S.slots[i].b;return !!b&&S.oh[key]>0&&!!(b.opts&&b.opts[j])&&!optWhy(oparse(key),b)};
function swapO(key,i,j){if(!swapOOk(key,i,j))return false;const b=S.slots[i].b,o=oparse(key),old=b.opts[j];add(S.oh,key,-1);b.opts[j]=o;add(S.oh,okey(old.i,old.k,old.j,old.g),1);fixTray();fx({t:'slot',i});note(`${OPTN[old.i][old.k][old.j]}을(를) 빼고 ${OPTN[o.i][o.k][o.j]}을(를) 꽂았습니다.`+(fit(o,b)>1?` 궁합 ${fit(o,b)}배.`:''));return true}
// 옵션을 꽂거나(j 없음) 바꿨을 때 이 도시의 하루 매출·유지비·월급이 얼마나 달라지는지. 도시 전체에 붙는 효과가 있어 도시를 모두 더합니다
function previewOpt(b,o,j){const cur=b.opts||[],m=()=>S.slots.reduce((t,s)=>s.b?[t[0]+bRev(s.b),t[1]+bUp(s.b),t[2]+s.b.staff.reduce((q,y)=>q+salaryAt(y,s.b),0)]:t,[0,0,0]),a=m();b.opts=j==null?cur.concat([o]):cur.map((y,z)=>z===j?o:y);const n=m();b.opts=cur;return n.map((v,i)=>v-a[i])}
function unequip(j){const b=S.slots[S.sel]&&S.slots[S.sel].b;if(!b||!b.opts||!b.opts[j])return false;const o=b.opts.splice(j,1)[0];add(S.oh,okey(o.i,o.k,o.j,o.g),1);S.toast='옵션 카드를 뺐습니다.';return true}
// 옵션 합치기: 같은 등급 3장이면 무엇이든. 같은 카드면 그 카드, 같은 건물이면 그 건물 카드 중 하나, 같은 업종이면 그 업종 카드 중 하나, 섞이면 150종 중 하나
function mergeO(){const c=can();if(!c.mergeO||!payM(c.mfee))return;const how=c.oKind,T=takeTray(),a=T[0],g=a.g+1;let i=a.i,k=a.k,j=a.j;
  if(how==='bld')j=rnd(3);else if(how==='ind'){k=rnd(5);j=rnd(3)}else if(how==='mix'){i=rnd(10);k=rnd(5);j=rnd(3)}
  const key=okey(i,k,j,g);add(S.oh,key,1);seenO({i,k,j,g});fx({t:'card',k:'o',key,big:1});S.week.merge++;S.last=key;
  note(how==='same'?`${GN[a.g]} ${OPTN[i][k][j]} 3장을 합쳐 ${GN[g]} ${OPTN[i][k][j]}이(가) 되었습니다.`:`${GN[a.g]} 옵션 3장을 합쳐 ${GN[g]} ${OPTN[i][k][j]}이(가) 나왔습니다.`+(how==='bld'?` ${BLD[i][k]} 카드라 그 건물 카드로 나왔습니다.`:how==='ind'?` ${IND[i]} 카드라 그 업종 카드로 나왔습니다.`:''))}
// 작업대: 주민은 카드마다 고유 번호(id)로, 건물은 종류(key)와 그 묶음의 몇 번째 장(n)으로 기억합니다
function tap(type,ref,n){
  if(S.tray.length&&S.tray[0].t!==type)S.tray=[];
  if(type==='r'){
    if(!res(ref)||S.tray.some(x=>x.id===ref))return;
    if(res(ref).lock){fx({t:'deny'});S.toast=LOCKMSG;return}
    if(S.tray.length>=5){S.toast='작업대가 가득 찼습니다.';return}
    S.tray.push({t:'r',id:ref});return;
  }
  const have=(type==='o'?S.oh:S.bh)[ref]||0,lk=lockN(type,ref);
  if(n!=null&&n<lk){fx({t:'deny'});S.toast=LOCKMSG;return}
  if(trayCount(ref)>=have-lk)return;
  if(S.tray.length>=3){S.toast='작업대가 가득 찼습니다.';return}
  const used=new Set(S.tray.filter(t=>t.key===ref).map(t=>t.n));
  if(n==null||used.has(n)||n>=have){n=lk;while(used.has(n))n++}
  const p=ref.split('-').map(Number);S.tray.push(type==='o'?{t:'o',key:ref,n,i:p[0],k:p[1],j:p[2],g:p[3]}:{t:'b',key:ref,n,i:p[0],k:p[1],g:p[2]});
}
function fixTray(){
  const seen={},cnt={};
  S.tray=S.tray.filter(x=>{if(x.t==='r')return !!res(x.id)&&!res(x.id).lock;cnt[x.key]=(cnt[x.key]||0)+1;return cnt[x.key]<=((x.t==='o'?S.oh:S.bh)[x.key]||0)-lockN(x.t,x.key)});
  for(const x of S.tray){if(x.t==='r')continue;const have=(x.t==='o'?S.oh:S.bh)[x.key]||0,u=seen[x.key]=seen[x.key]||new Set();
    if(x.n==null||x.n>=have||x.n<lockN(x.t,x.key)||u.has(x.n)){let n=lockN(x.t,x.key);while(u.has(n))n++;x.n=n}u.add(x.n)}
}
function untrayCard(type,ref,n){const i=S.tray.findIndex(x=>type==='r'?x.id===ref:(x.key===ref&&x.n===n));if(i>=0)S.tray.splice(i,1)}
function untray(idx){S.tray.splice(idx,1)}
const trayRes=()=>S.tray.filter(x=>x.t==='r').map(x=>res(x.id)).filter(Boolean);
function can(){
  const T=S.tray,o={};if(!T.length)return o;
  if(T[0].t==='r'){
    const R=trayRes();
    o.merge=R.length===3&&R.every(x=>x.g===R[0].g)&&R[0].g<4;if(o.merge)o.mfee=MFEE_R[R[0].g+1];
    // 건물 짓기: 직급이 같은 5명 모두가 일할 수 있는(주 적성 또는 부 적성) 업종이 있으면 그 업종 건물을 지을 수 있음. 주 적성이 많은 업종이 앞
    // 건물 등급은 재료의 직급을 따름: 인턴 5명 = 일반, 사원 5명 = 고급 ... 사장 5명 = 전설
    o.sameG=R.length===5&&R.every(x=>x.g===R[0].g);o.bg=R.length?R[0].g:0;
    o.inds=o.sameG?[...Array(10).keys()].filter(i=>R.every(x=>canWork(x.c,i))).sort((a,b)=>R.filter(x=>chApt(x.c)===b).length-R.filter(x=>chApt(x.c)===a).length):[];
    o.build=o.inds.length>0;
    o.fee=R.reduce((s,x)=>s+DISC[x.g],0);
  }else if(T[0].t==='o'){
    o.mergeO=T.length===3&&T.every(x=>x.g===T[0].g)&&T[0].g<4;if(o.mergeO)o.mfee=MFEE_O[T[0].g+1];o.oKind=T.every(x=>x.key===T[0].key)?'same':T.every(x=>x.i===T[0].i&&x.k===T[0].k)?'bld':T.every(x=>x.i===T[0].i)?'ind':'mix';o.fee=T.reduce((s,x)=>s+DISC[x.g],0);
  }else{
    const same=f=>T.every(x=>f(x)===f(T[0]));
    o.mergeB=T.length===3&&same(x=>x.g)&&T[0].g<4;if(o.mergeB)o.mfee=MFEE_B[T[0].g+1]; // 업종이 달라도 합칠 수 있음
    o.fee=T.reduce((s,x)=>s+DISC[x.g],0);
  }
  return o;
}
function takeTray(){const T=S.tray;S.tray=[];return T.map(x=>x.t==='r'?takeRes(x.id):(add(x.t==='o'?S.oh:S.bh,x.key,-1),x)).filter(Boolean)}
function mergeRes(){
  const c0=can();if(!c0.merge||!payM(c0.mfee))return;const R=takeTray(),a=chApt(R[0].c),same=R.every(x=>chApt(x.c)===a),g=R[0].g+1;
  const x=addRes(same?a*15+rnd(15):rnd(150),g);S.week.merge++;S.last=x.id;fx({t:'card',k:'r',id:x.id,c:x.c,g,big:1});
  note(`${RN[g-1]} 3명을 합쳐 ${who(x)}이(가) 되었습니다.`);
}
// 연수원의 지정 합치기: 고른 캐릭터가 그대로 한 직급 오릅니다
function trainMerge(id){
  if(S.hq<2||!can().merge)return;const keep=trayRes().find(x=>x.id===id);if(!keep)return;const g=keep.g+1;
  if(!pay(TRAIN[g]))return;takeTray();const x=addRes(keep.c,g);S.week.merge++;S.last=x.id;fx({t:'card',k:'r',id:x.id,c:x.c,g,big:1});
  note(`연수원에서 ${who(x)}이(가) 되었습니다. 비용 ${won(TRAIN[g])}.`);
}
// kind를 주면 기획실의 지정 건축(주민 5명으로 지을 때는 건물 종류를 고름)
function build(kind,ind){
  const o=can();if(!o.build)return;if(ind==null)ind=o.inds[0];if(!o.inds.includes(ind))return;
  if(bldTotal()>=bmax()){fx({t:'deny'});note('건물 보관함이 가득 찼습니다. 건물을 합치거나 버려야 지을 수 있습니다.');return}
  const g=o.bg;if(kind!=null&&(S.hq<3||!pay(PLAN[g])))return;
  const R=takeTray(),i=ind,k=kind!=null?kind:rnd(5);add(S.bh,bk(i,k,g),1);seenB(i,k,g);S.week.build++;S.tab='b';S.last=bk(i,k,g);fx({t:'card',k:'b',key:bk(i,k,g),big:1});
  note(`${RN[g]} 5명으로 ${GN[g]} ${BLD[i][k]}(${TYPE[k]}) 한 채를 지었습니다.`);
}
// ind를 주면 기획실의 지정 건축: 올린 건물 3장의 업종 중 하나를 고르고, 그 업종 안에서 종류는 무작위
function mergeB(ind){
  const c0=can();if(!c0.mergeB)return;const plan=ind!=null;if(plan&&!S.tray.some(x=>x.i===ind))return;
  if(plan?(S.hq<3||!pay(PLAN[S.tray[0].g+1])):!payM(c0.mfee))return;
  const T=takeTray(),one=T.every(x=>x.i===T[0].i),i=plan?ind:one?T[0].i:rnd(10),g=T[0].g+1,idn=one&&T.every(x=>x.k===T[0].k),k=idn?T[0].k:(plan||one)?wpick([0,1,2,3,4].map(z=>placed().reduce((s,b)=>s*(b.i===i&&b.k===z?optMul(b,3):1),1))):rnd(5);
  add(S.bh,bk(i,k,g),1);seenB(i,k,g);S.week.merge++;S.last=bk(i,k,g);fx({t:'card',k:'b',key:bk(i,k,g),big:1});
  note(`${plan&&!one?'지정 건축으로 '+IND[i]+'을(를) 골라 ':''}${GN[g-1]} ${one?IND[i]+' ':''}건물 3장을 합쳐 ${GN[g]} ${BLD[i][k]}(${TYPE[k]})이 되었습니다.`+(idn?' 같은 건물 3장이라 종류가 확정되었습니다.':''));
}
// 건물 카드를 그 업종 칸에 놓기. 있던 건물은 보관함으로, 직원은 들어갈 수 있으면 남고 아니면 손패로 돌아옵니다
function placeB(key){
  const p=key.split('-').map(Number),s=S.slots[p[0]];if(!(S.bh[key]>0)||!s.open)return false;
  add(S.bh,key,-1);const old=s.b,nb={i:p[0],k:p[1],g:p[2],staff:[]};let back=0;
  if(old){
    // 들어갈 수 있는 직원은 직급 높은 순으로 남기고, 자리가 없거나 직급이 높아 못 들어가는 직원은 손패로 (30명을 넘어도 받아 주고, 넘는 동안은 뽑기만 막힘)
    for(const x of old.staff.slice().sort((a,b)=>b.g-a.g)){if(x.g<=nb.g&&nb.staff.length<STAFF[nb.g])nb.staff.push(x);else{S.rs.push(x);back++}}
    add(S.bh,bk(old.i,old.k,old.g),1);for(const o of old.opts||[])add(S.oh,okey(o.i,o.k,o.j,o.g),1); // 꽂혀 있던 옵션 카드는 보관함으로
  }
  s.b=nb;fixTray();fx({t:'slot',i:p[0]});note(`${IND[p[0]]} 칸에 ${GN[p[2]]} ${BLD[p[0]][p[1]]}을(를) 배치했습니다.`+(old?` 원래 건물은 보관함으로${back?', 들어갈 수 없는 주민 '+back+'명은 대기실로':''} 돌아왔습니다.`:'')+(resTotal()>rmax()?` 주민이 ${rmax()}명을 넘었습니다. 줄여야 다시 뽑을 수 있습니다.`:''));checkWin();return true;
}
function recall(){
  const s=S.slots[S.sel];if(!s||!s.b)return;
  if(bldTotal()>=bmax()){fx({t:'deny'});note('건물 보관함이 가득 차서 회수할 수 없습니다.');return}
  for(const x of s.b.staff)S.rs.push(x);for(const o of s.b.opts||[])add(S.oh,okey(o.i,o.k,o.j,o.g),1);add(S.bh,bk(s.b.i,s.b.k,s.b.g),1);
  note(`${BLD[s.b.i][s.b.k]}을(를) 보관함으로 회수했습니다. 일하던 주민도 대기실로 돌아왔습니다.`);s.b=null;
}
const seatOk=(x,i)=>{const b=S.slots[i].b;return !!b&&!!x&&b.staff.length<STAFF[b.g]&&x.g<=b.g&&canWork(x.c,i)};
// 손패의 주민을 그 칸의 건물에 배치
function assignTo(id,i){
  const x=res(id);if(!seatOk(x,i))return false;const b=S.slots[i].b;takeRes(id);b.staff.push(x);fixTray();fx({t:'slot',i});
  note(`${who(x)}을(를) ${BLD[b.i][b.k]}에 배치했습니다.`+(chApt(x.c)===b.i?'':chSub(x.c)===b.i?' 부 적성이라 능력은 0.7배입니다.':''));return true;
}
// 손패의 주민을 일하던 직원 자리에 바꿔 넣기 (원래 직원은 손패로)
const swapOk=(x,j)=>{const b=S.sel!=null&&S.slots[S.sel].b;return !!b&&!!x&&!!b.staff[j]&&x.g<=b.g&&canWork(x.c,S.sel)};
function swapIn(id,j){const x=res(id);if(!swapOk(x,j))return false;const b=S.slots[S.sel].b,old=b.staff[j];takeRes(id);b.staff[j]=x;S.rs.push(old);fixTray();fx({t:'slot',i:S.sel});note(`${who(old)} 자리에 ${who(x)}을(를) 넣었습니다. ${chName(old.c)}은(는) 대기실로 돌아왔습니다.`);return true}
// 배치를 바꾸면 하루 매출·유지비·월급이 얼마나 달라지는지 (j를 주면 그 자리와 교체, 없으면 빈 자리에 추가)
function previewStaff(b,x,j){const cur=b.staff,m=()=>[bRev(b),bUp(b),b.staff.reduce((s,y)=>s+salaryAt(y,b),0)],a=m();b.staff=j==null?cur.concat([x]):cur.map((y,z)=>z===j?x:y);const n=m();b.staff=cur;return n.map((v,i)=>v-a[i])}
function unassign(j){const b=S.slots[S.sel].b;if(!b||!b.staff[j])return null;const x=b.staff.splice(j,1)[0];S.rs.push(x);S.toast='주민을 대기실로 돌려보냈습니다.';return x}
// 카드를 칸에 바로 끌어다 놓았을 때
function dropSlot(type,ref,i){return type==='r'?assignTo(ref,i):type==='o'?equip(ref,i):(+ref.split('-')[0]===i&&placeB(ref))}
function discard(){const o=can();if(!S.tray.length)return;const n=S.tray.length;takeTray();S.cash-=o.fee;fx({t:'cash',v:-o.fee});note(`카드 ${n}장을 버렸습니다. 비용 ${won(o.fee)}.`)}
// 카드 한 장만 바로 버리기 (카드를 크게 본 화면에서)
function discardCard(type,ref,n){
  if(type==='r'?(res(ref)&&res(ref).lock):(n!=null?n<lockN(type,ref):((type==='o'?S.oh:S.bh)[ref]||0)-lockN(type,ref)<=0)){fx({t:'deny'});S.toast=LOCKMSG;return}
  let g;
  if(type==='r'){const x=takeRes(ref);if(!x)return;g=x.g}else if(type==='o'){if(!(S.oh[ref]>0))return;g=+ref.split('-')[3];add(S.oh,ref,-1)}else{if(!(S.bh[ref]>0))return;g=+ref.split('-')[2];add(S.bh,ref,-1)}
  const fee=DISC[g];S.cash-=fee;fx({t:'cash',v:-fee});fixTray();note(`카드 1장을 버렸습니다. 비용 ${won(fee)}.`);
}
function openSlot(){
  const s=S.slots[S.sel];if(!s||s.open||S.opened>=10)return;const c=slotCost();
  if(S.cash<0||S.cash<c){fx({t:'deny'});note('돈이 모자라 칸을 열 수 없습니다.');return}
  S.cash-=c;s.open=true;S.opened++;fx({t:'slot',i:S.sel});if(c)fx({t:'cash',v:-c});note(`${IND[S.sel]} 칸을 열었습니다.`+(c?` 비용 ${won(c)}.`:''));
}
function checkWin(){if(!S.won&&goal()===10){S.won=true;const ok=unlockNext();fx({t:'win'});note(`${CITY[S.ci]} 10칸이 모두 고급 이상입니다. 전국 매출이 10% 오릅니다.`+(ok?` ${CITY[S.cities.length-1]}${iga(CITY[S.cities.length-1])} 열렸습니다. 주민 대기실이 ${CITY_R}명, 건물 보관함이 ${CITY_B}장 늘었습니다. 지도나 도시 이름 옆 화살표로 들어갈 수 있습니다.`:' 충청남도의 시·군을 모두 열었습니다.'))}}
function won(n){return Math.round(n).toLocaleString('ko-KR')+'원'}
// ===== 달성 기록: 고비를 처음 넘으면 축하와 함께 무작위 카드 한 장 =====
const ACH=[
  {id:'rev',name:'일매출',unit:'원',steps:[1e4,1e5,1e6,1e7,1e8,1e9],val:()=>dayRev()},
  {id:'emp',name:'임직원',unit:'명',steps:[3,5,10,15,20,30,50],val:()=>placed().reduce((s,b)=>s+b.staff.length,0)},
  {id:'biz',name:'사업장',unit:'곳',steps:[3,5,10,15,20,30],val:()=>placed().length},
  {id:'cash',name:'자산',unit:'원',steps:[1e8,1e9,1e10,1e11,1e12],val:()=>S.cash}];
const ACH1=[ // 한 번뿐인 일. g는 보상 카드 등급
  {id:'opt',name:'첫 옵션 카드',g:0,ok:()=>optTotal()>0||placed().some(b=>(b.opts||[]).length)},
  {id:'b2',name:'첫 희귀 건물',g:1,ok:()=>placed().some(b=>b.g>=2)},
  {id:'city2',name:'두 번째 도시 진출',g:1,ok:()=>S.cities.length>=2},
  {id:'b3',name:'첫 영웅 건물',g:2,ok:()=>placed().some(b=>b.g>=3)},
  {id:'b4',name:'첫 전설 건물',g:3,ok:()=>placed().some(b=>b.g>=4)},
  {id:'boss',name:'첫 사장 탄생',g:3,ok:()=>S.rs.some(x=>x.g>=4)||placed().some(b=>b.staff.some(x=>x.g>=4))},
  {id:'lm',name:'첫 랜드마크',g:3,ok:()=>S.cities.some(c=>c.lm)}];
const achG=k=>k<2?0:k<4?1:k<5?2:3; // 단계가 오를수록 보상 등급이 오름
const bigN=n=>n>=1e12?n/1e12+'조':n>=1e8?n/1e8+'억':n>=1e4?n/1e4+'만':String(n);
const achLabel=(a,k)=>a.unit==='원'?`${a.name} ${bigN(a.steps[k])} 원`:`${a.name} ${a.steps[k]}${a.unit}`;
const ACH_FROM=['이웃 상인 일동','단골손님 일동','옆 가게 사장님','동네 주민 일동','거래처 일동','옆 도시 사장님 모임','임직원 일동','주거래 은행 지점장'];
const ACH_MSG=['귀사의 무궁한 발전을 기원합니다','날로 번창하시길 기원합니다','더 큰 성공을 기원합니다','앞날에 좋은 일만 가득하시길 빕니다','대박 나세요'];
// 보상 카드 한 장: 주민·건물 중 무작위, 옵션 카드를 직접 얻어 본 뒤로는 옵션도. 보관함이 가득 차도 받음
function achReward(g){
  const ts=['r','b'];if(S.ach&&S.ach.opt!=null)ts.push('o');const t=ts[rnd(ts.length)];
  if(t==='r'){const x=addRes(rnd(150),g);return{t,id:x.id,c:x.c,g}}
  const i=rnd(10),k=rnd(5);if(t==='b'){add(S.bh,bk(i,k,g),1);seenB(i,k,g);return{t,key:bk(i,k,g)}}
  const j=rnd(3);add(S.oh,okey(i,k,j,g),1);S.gotOpt=true;seenO({i,k,j,g});return{t,key:okey(i,k,j,g)}}
// 새로 넘은 고비를 찾아 기록하고, 보상을 넣고, 축하할 목록(S.achQ)에 올림. 새로 넘은 수를 돌려줌
function checkAch(){
  S.ach=S.ach||{};S.achQ=S.achQ||[];let n=0;
  const hit=(key,title,g)=>{if(S.ach[key]!=null)return;const z=Object.keys(S.ach).length;S.ach[key]=S.n;S.achQ.push({key,title,from:ACH_FROM[z%ACH_FROM.length],msg:ACH_MSG[z%ACH_MSG.length],r:achReward(g)});n++};
  for(const a of ACH){const v=a.val();a.steps.forEach((s,k)=>{if(v>=s)hit(a.id+k,achLabel(a,k)+' 달성',achG(k))})}
  for(const a of ACH1)if(a.ok())hit(a.id,a.name,a.g);
  return n}
if(typeof module!=='undefined')module.exports={ACH,ACH1,checkAch,achG,achLabel,bigN,lockN,isLocked,toggleLock,rmax,bmax,wonN,CITY_REV,MFEE_R,MFEE_B,MFEE_O,PTAX,propTax,propTaxAll,TAX,YEAR,taxDue,seenO,josa,OPTN,OPTE,OV,OSLOT,OMAX,okey,optTotal,fit,optSum,setBonus,equip,swapO,swapOOk,previewOpt,unequip,mergeO,optChance,optPool,drawOpt,dropBadOpts,optWhy,OPTCH,OPTCHMAX,bRev,bUp,fameOf,swapIn,swapOk,previewStaff,LM,LM_COST,buildLM,legends,lmOf,CITY,goCity,syncCity,linkCity,initCities,slotCost,cityGoal,checkWin,salaryAt,WANT_PAY,get S(){return S},set S(v){S=v},newGame,draw,tap,can,mergeRes,build,mergeB,placeB,recall,assignTo,unassign,discard,openSlot,dropSlot,discardCard,fixTray,untrayCard,dayRev,monthBill,resTotal,bldTotal,goal,dateOf,IND,BLD,SLOTCOST,untray,addRes,ability,bRev,bUp,salary,chTrait,chApt,chSub,canWork,wantOf,wanted,upgradeHQ,upgradeSales,trainMerge,HQ,PLAN,TRAIN,PICK,salesCost};
