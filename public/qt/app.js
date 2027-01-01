{
const $=i=>document.getElementById(i),app=$('app'),esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const BOOK={창:['창세기','gen'],출:['출애굽기','exo'],신:['신명기','deu'],룻:['룻기','rut'],시:['시편','psa'],전:['전도서','ecc'],사:['이사야','isa'],미:['미가','mic'],슥:['스가랴','zec'],말:['말라기','mal'],마:['마태복음','mat'],막:['마가복음','mrk'],눅:['누가복음','luk'],요:['요한복음','jhn'],행:['사도행전','act'],롬:['로마서','rom'],갈:['갈라디아서','gal'],빌:['빌립보서','php'],골:['골로새서','col'],살전:['데살로니가전서','1th'],벧전:['베드로전서','1pe'],요일:['요한일서','1jn'],계:['요한계시록','rev']};
const VER={HAN:'개역한글',GAE:'개역개정',COGNEW:'공동번역'},W='일월화수목금토',TAB=[['w','본문 말씀'],['x','배경과 해설'],['m','묵상 쓰기'],['g','기도']],SIZE=[1,1.15,1.32,1.5];
const D=PLAN.map(([date,b,c,v,c2,v2,t,m])=>{const[y,mo,d]=date.split('-').map(Number);return{k:date.slice(5),mo,d,w:new Date(y,mo-1,d).getDay(),b,c,v,c2,v2,t,m,ref:`${BOOK[b][0]} ${c}:${v}-${c2!=c?c2+':':''}${v2}`}}),IX=Object.fromEntries(D.map((d,i)=>[d.k,i]));
const p2=n=>String(n).padStart(2,'0');
let S={notes:{},done:{},size:1,theme:'auto',ver:'HAN',alarm:false,time:'05:30'},mon=1,q='';
const save=()=>Native.save(S);
const today=()=>{const n=new Date(),y=n.getFullYear();return y<2027?-1:y>2027?365:IX[p2(n.getMonth()+1)+'-'+p2(n.getDate())]};
const cur=()=>D[Math.min(364,Math.max(0,today()))];
const dn=d=>`${d.mo}월 ${d.d}일 ${W[d.w]}요일`;
const I={sun:'<path d="M3 18h18M7 18a5 5 0 0 1 10 0M12 4v4M4.5 9l2 2M19.5 9l-2 2"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',pen:'<path d="M5 19l1-4L16 5l3 3L9 18zM14 7l3 3"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',l:'<path d="M15 5l-7 7 7 7"/>',r:'<path d="M9 5l7 7-7 7"/>',ok:'<path d="M5 13l4 4 10-10"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',out:'<path d="M9 7h8v8M17 7L7 17"/>',am:'<path d="M12 20C5 15 3 12 3 9a4.5 4.5 0 0 1 9-1.5A4.5 4.5 0 0 1 21 9c0 3-2 6-9 11z"/>',sh:'<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const toast=t=>{$('toast').textContent=t;$('toast').classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>$('toast').classList.remove('on'),2600)};
// 절기마다 하늘빛과 언덕 위의 그림이 달라집니다.
const season=k=>k<'02-10'?'new':k<'03-21'?'lent':k<'03-28'?'holy':k<'05-16'?'easter':k<'07-04'?'pent':k<'11-28'?'ord':k<'12-25'?'adv':'xmas';
const ART={new:['#f8dfa8','#f2b56b','#dd8a3c','#4f7a66','#234236'],lent:['#d9c3e0','#b48cc2','#8a559c','#5b3a6b','#2c1d3a'],holy:['#6b4a7c','#8a5f8f','#c98a8a','#3f2a50','#1c1228'],easter:['#fff0b3','#ffd24a','#ffb52e','#5f9468','#1f5140'],pent:['#ffb99a','#ff7f50','#e5482d','#8c2f24','#451712'],ord:['#cfe8c8','#ffe08a','#ffc23d','#4f8a5b','#1f4a37'],adv:['#3a3565','#5c4f8f','#f0c75e','#2a2750','#151432'],xmas:['#14304a','#24506e','#ffd24a','#dfe9ec','#f7fafb']};
const art=d=>{const s=season(d.k),[a,b,c,e,f]=ART[s],cy={new:128,lent:140,holy:170,easter:112,pent:125,ord:118,adv:190,xmas:260}[s];
const cross=(x,y,h)=>`<path fill="${f}" d="M${x-3} ${y}h6v${h}h-6zM${x-h*.24} ${y+h*.24}h${h*.48}v6h${-h*.48}z"/>`,star=(x,y,r)=>`<path fill="${c}" d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}"/>`;
const more={holy:cross(200,62,92)+cross(140,92,62)+cross(262,94,62),easter:`<path fill="#d8d0b8" d="M250 176a46 46 0 0 1 92 0z"/><path fill="#12343b" d="M276 176a20 24 0 0 1 40 0z"/><circle cx="342" cy="160" r="17" fill="#b9ae90"/>`,pent:`<path fill="#fff0b3" d="M200 48q24 30 0 58q-24-28 0-58M150 72q16 20 0 40q-16-20 0-40M250 72q16 20 0 40q-16-20 0-40"/>`,adv:star(290,52,24)+star(90,72,9)+star(180,38,7),xmas:star(200,56,34)+star(70,42,8)+star(330,88,9)+star(118,96,6)}[s]||'';
return`<svg class="art" viewBox="0 0 400 210" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path fill="${a}" d="M-400-300h1200v600h-1200z"/><circle cx="200" cy="${cy}" r="105" fill="${b}"/><circle cx="200" cy="${cy}" r="72" fill="${c}"/><path fill="${e}" d="M-400 170Q-120 130 40 158T260 146Q400 120 800 160V210H-400z"/>${more}<path fill="${f}" d="M-400 190Q-60 150 120 184T420 172Q560 160 800 190V211H-400z"/></svg>`};
const link=(d,ver,ch)=>`https://www.bskorea.or.kr/bible/korbibReadpage.php?version=${ver}&book=${BOOK[d.b][1]}&chap=${ch}`;
// 공동번역은 절 번호가 개역개정과 다른 곳이 있습니다. [시작 장,절,끝 장,절]
const ALT={'창31:43':[31,43,32,1],'창32:1':[32,2,32,13],'창32:13':[32,14,32,33],'출8:1':[7,26,8,11],'출8:16':[8,12,8,28],'사9:1':[8,23,9,6],'사64:1':[63,19,64,11],'미5:2':[5,1,5,4]};
const rng=(d,ver)=>{const a=ver=='COGNEW'&&ALT[`${d.b}${d.c}:${d.v}`];return a?{...d,c:a[0],v:a[1],c2:a[2],v2:a[3],alt:1}:d};
const full=(d,ver)=>!!window.BIBLE?.[ver]?.[BOOK[d.b][1]]?.[d.c2];
// 그날 책의 본문 파일을 한 번만 불러옵니다.
const got={},on={},load=b=>got[b]=got[b]||new Promise((ok,no)=>{const s=document.createElement('script');s.src=b+'.js';s.onload=()=>{on[b]=1;ok()};s.onerror=()=>{delete got[b];s.remove();no()};document.head.append(s)});
const text=(d,ver)=>{const B=BIBLE[ver][BOOK[d.b][1]],q=QT[d.k],two=d.c!=d.c2;let h='',n=0;for(let c=d.c;c<=d.c2;c++){const L=B[c],z=c==d.c2?d.v2:L.length;for(let v=c==d.c?d.v:1;v<=z;v++){
if(q&&q.e[n]&&q.e[n][2]==c&&q.e[n][3]==v){h+=`<h3>${q.g[n]} <span>${seg0(q.e[n],d)}</span></h3>`;n++}
if(L[v-1]===null)continue;let e=v;while(L[e]===null)e++;h+=`<p><b>${two&&v==1?c+':':''}${v}${e>v?'-'+e:''}</b><span>${esc(L[v-1])}</span></p>`}}return h};
const seg0=(e,d)=>/^\d+:/.test(e[0])?e[0]:`${e[2]}:${e[0]}`;
const nt=d=>S.notes[d.k]||{},has=d=>Object.values(nt(d)).some(x=>x&&x.trim());

// 교회 홈페이지 안(/qt/)에서 열렸을 때만 돌아가는 길을 보여 줍니다.
const back=()=>!Native.on&&/\/qt\/(index\.html)?$/.test(location.pathname)?`<a class="hm" href="../">${ic('l')}함께걷는교회 홈페이지</a>`:'';
const home=()=>day(cur(),1);
const row=d=>`<li><button data-go="d-${d.k.replace('-','')}-0"><span class="s">${d.mo}/${d.d} ${W[d.w]}</span><span>${d.m?`<em>${d.m}</em>`:''}<b>${d.t}</b><span class="s">${d.ref}</span></span>${S.done[d.k]?ic('ok'):'<i></i>'}</button></li>`;

const day=(d,first)=>{const q=QT[d.k],add=t=>t?`<p>${t}</p>`:'',f=FAMILY[d.k],N=nt(d),t=today(),i=IX[d.k],P=D[i-1],X=D[i+1],id=d=>`d-${d.k.replace('-','')}-0`,ver=VER[S.ver]&&full(d,S.ver)?S.ver:'HAN',chs=[];for(let c=d.c;c<=d.c2;c++)chs.push(c);
const alt=rng(d,'COGNEW'),nav=`<div class="dt">${P?`<button data-go="${id(P)}" aria-label="전날, ${dn(P)}">${ic('l')}${P.mo}.${P.d}</button>`:'<i></i>'}<b>2027.${d.mo}.${d.d} (${W[d.w]})</b>${X?`<button data-go="${id(X)}" aria-label="다음 날, ${dn(X)}">${X.mo}.${X.d}${ic('r')}</button>`:'<i></i>'}</div>`;
const area=(k,l,ph)=>`<label for="n-${k}">${l}</label><textarea id="n-${k}" data-n="${k}" data-k="${d.k}" placeholder="${ph}">${esc(N[k])}</textarea>`;
const out=v=>(v=='COGNEW'&&alt.alt?[alt.c,alt.c2].filter((c,i,a)=>a.indexOf(c)==i):chs).map((c,_,a)=>`<a data-link target="_blank" rel="noopener" href="${link(d,v,c)}">${VER[v]}${a.length>1?` ${c}장`:''}${ic('out')}</a>`).join('');
app.innerHTML=art(d)+`<div class="p day">${back()}${first&&t<0?'<p class="mk c">2027년 1월 1일에 함께 시작합니다</p>':first&&t>364?'<p class="mk c">2027년 한 해를 완주했습니다</p>':''}${nav}
<header>${d.m?`<p class="mk">${d.m}</p>`:''}<h1>${d.ref}</h1><p class="tt">${d.t}</p></header>
<div class="tabs"><div>${TAB.map(([k,v])=>`<button data-jump="${k}">${v}</button>`).join('')}</div><div class="fz" role="group" aria-label="글자 크기"><button data-fz="-1" aria-label="글자 작게">가</button><button data-fz="1" aria-label="글자 크게">가</button></div></div>
<section id="s-w">${q?`<div class="card"><h2>오늘의 찬송</h2><p>${q.h.replace(' ','장 ')}</p></div>`:''}
<div class="vs"><span>역본</span>${Object.keys(VER).map(v=>v=='HAN'||full(d,v)?`<button data-ver="${v}" aria-pressed="${ver==v}">${VER[v]}</button>`:out(v)).join('')}</div>${alt.alt&&!full(d,'COGNEW')?`<p class="s">공동번역은 절 번호가 달라 ${alt.c}장 ${alt.v}절부터 ${alt.c2!=alt.c?alt.c2+'장 ':''}${alt.v2}절까지가 같은 말씀입니다.</p>`:''}
<div class="v" id="vs"><p class="s">본문을 불러오는 중입니다.</p></div>
<div class="two"><button class="b${S.done[d.k]?'':' l'}" data-done="${d.k}" aria-pressed="${!!S.done[d.k]}">${ic('am')}${S.done[d.k]?'아멘했습니다':'아멘하기'}</button><button class="b l" data-jump="m">${ic('pen')}묵상 쓰기</button></div>
<p class="cr">성경전서 ${VER[ver]}판, 대한성서공회</p></section>
<section id="s-x">${q?`<div class="card"><h2>묵상 도우미</h2><ul>${q.w.map(w=>`<li><b>${w[1]}</b>(${w[0]}절) ${w[2]}</li>`).join('')}</ul></div><h2>배경 설명</h2><p>${q.b}</p>${add(q.c)}<h2>본문 이해</h2><p class="key">${q.s}</p>${add(q.f)}${q.e.map((e,i)=>`<div class="sg"><h3>${q.g[i]} <span>${seg0(e,d)}</span></h3><p>${e[1]}</p></div>`).join('')}`:'<div class="card"><h2>해설을 준비하고 있습니다</h2><p>해설과 묵상 도우미는 분기마다 묶어 올립니다. 본문을 읽고 아래 질문으로 묵상을 이어 가실 수 있습니다.</p></div>'}<h2>적용</h2>${q?add(q.l):''}<p class="card">${q?q.d:'오늘 할 수 있는 구체적인 일 한 가지를 정합니다.'}</p></section>
<section id="s-m"><h2>묵상 쓰기</h2><p class="s">적은 글은 지금 쓰시는 기기에만 저장됩니다.</p>${area('v','마음에 머문 구절','한 절을 옮겨 적어 보세요')}${area('a','하나님은 어떤 분으로 나타나십니까?','여기에 적어 보세요')}${area('b',q?q.q:'하나님께서 내게 주시는 교훈은 무엇입니까?','여기에 적어 보세요')}${area('c',q?q.a:'이 말씀은 지금 내 삶의 어디를 비추고 있습니까?','여기에 적어 보세요')}</section>
<section id="s-g"><div class="card"><h2>오늘의 기도</h2><p>${q?q.p:'하나님, 오늘 말씀을 주셔서 감사합니다. 들은 말씀을 마음에 품고 하루를 살게 하소서.'} 예수님의 이름으로 기도합니다. 아멘.</p></div>${area('p','나의 기도','오늘 하나님께 드리는 기도')}${f?`<div class="card"><h2>${f.t}</h2>${f.o.map((x,i)=>`<p><b>${i+1}. ${x[0]}</b><br>${x[1]}</p>`).join('')}</div>`:''}<button class="b" data-share="${d.k}">오늘 말씀 나누기</button></section>${nav}</div>`;
const put=()=>{const e=$('vs');if(e&&e.closest('main').dataset.k==d.k)e.innerHTML=text(d,ver)};app.dataset.k=d.k;
if(full(d,ver))put();else load('bible/'+BOOK[d.b][1]).then(put,()=>{const e=$('vs');if(e&&app.dataset.k==d.k)e.innerHTML='<p>본문을 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.</p><button class="b l" data-re>다시 불러오기</button>'})};

const cal=()=>{const L=D.filter(d=>d.mo==mon),t=today(),T=D[t]?.k;
app.innerHTML=`<div class="p top"><div class="mo"><button class="ic" id="pm" aria-label="지난달" ${mon==1?'disabled style="opacity:.3"':''}>${ic('l')}</button><h1>2027년 ${mon}월</h1><button class="ic" id="nm" aria-label="다음 달" ${mon==12?'disabled style="opacity:.3"':''}>${ic('r')}</button></div><div class="cal">${[...W].map(x=>`<span>${x}</span>`).join('')}${'<i></i>'.repeat(L[0].w)}${L.map(d=>`<button data-go="d-${d.k.replace('-','')}-0" class="${S.done[d.k]?'dn ':''}${d.k==T?'to ':''}${d.m||!d.w?'fe':''}" aria-label="${dn(d)} ${d.ref}${S.done[d.k]?' 마침':''}">${d.d}</button>`).join('')}</div><label for="q">본문과 절기 찾기</label><input type="search" id="q" value="${esc(q)}" placeholder="예: 로마서, 부활주일, 성탄"><ul class="list" id="rl" style="margin-top:10px"></ul></div>`;find()};
const find=()=>{const s=q.trim(),L=s?D.filter(d=>(d.ref+d.t+(d.m||'')).includes(s)):D.filter(d=>d.mo==mon);$('rl').innerHTML=L.length?L.map(row).join(''):'<li class="s" style="padding:16px 0">찾는 본문이 없습니다. 다른 말로 찾아보세요.</li>'};
const QN={v:'마음에 머문 구절',a:'하나님은 어떤 분',b:'주시는 교훈',c:'내 삶에 비추어',p:'나의 기도'};
const plain=d=>`${dn(d)} ${d.ref}\n${d.t}\n`+Object.keys(QN).filter(k=>nt(d)[k]?.trim()).map(k=>`\n[${QN[k]}]\n${nt(d)[k].trim()}\n`).join('');
const rec=()=>{const L=D.filter(has).reverse(),n=Object.keys(S.done).length;app.innerHTML=`<div class="p top"><h1>나의 묵상 기록</h1><p>함께 걸은 날 <b>${n}일</b>, 적은 묵상 <b>${L.length}편</b></p>${L.length?`<button class="b l" id="ex">기록 모두 내보내기</button>`+L.map(d=>`<div class="sg"><p class="s">${dn(d)}, ${d.ref}</p><h2 style="margin-top:0">${d.t}</h2>${Object.keys(QN).filter(k=>nt(d)[k]?.trim()).map(k=>`<h3>${QN[k]}</h3><p style="white-space:pre-wrap">${esc(nt(d)[k])}</p>`).join('')}<button class="b l" data-go="d-${d.k.replace('-','')}-3">이어서 쓰기</button></div>`).join(''):`<div class="card"><p>큐티하며 적은 글이 이곳에 모입니다.</p></div><button class="b" data-go="d-${cur().k.replace('-','')}-0">큐티 시작하기</button>`}</div>`};
const seg=(k,o)=>`<div class="seg" role="group">${o.map(([v,t])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${String(S[k])==String(v)}">${t}</button>`).join('')}</div>`;
const set=()=>{app.innerHTML=`<div class="p top"><h1>설정</h1><div class="set"><h3>글자 크기</h3>${seg('size',[[1,'보통'],[1.15,'크게'],[1.32,'더 크게'],[1.5,'아주 크게']])}</div>${Native.on?`<div class="set"><h3>아침 알림</h3>${seg('alarm',[[true,'켜기'],[false,'끄기']])}<label for="tm">알림 시각</label><input type="time" id="tm" value="${S.time}"></div>`:'<div class="set"><h3>휴대전화 첫 화면에 두기</h3><p><b>아이폰</b><br>사파리에서 연 뒤 공유 단추를 누르고 ‘홈 화면에 추가’를 고릅니다.</p><p><b>안드로이드</b><br>크롬에서 연 뒤 오른쪽 위 점 세 개를 누르고 ‘홈 화면에 추가’를 고릅니다.</p></div>'}<div class="set"><h3>화면 밝기</h3>${seg('theme',[['auto','자동'],['light','밝게'],['dark','어둡게']])}</div><div class="set"><h3>이 앱에 대하여</h3><p>함께걷는교회가 만드는 2027년 매일 큐티입니다. 묵상 글은 지금 쓰시는 기기 밖으로 보내지 않습니다. ${Native.on?'앱을 지우면 기록도 지워지니':'기록은 처음 연 브라우저에 저장되니 늘 같은 방법으로 열어 주세요. 브라우저 기록을 지우면 묵상도 지워지니'} 기록 화면에서 미리 내보내 두세요.</p><p class="s">화면에 실린 본문은 저작재산권 보호기간이 끝난 성경전서 개역한글판입니다. 개역개정과 공동번역은 대한성서공회 성경 읽기로 연결합니다. 글꼴은 본명조와 고운바탕(SIL OFL)입니다.</p></div></div>`};
const look=()=>{document.documentElement.style.setProperty('--k',S.size);S.theme=='auto'?delete document.documentElement.dataset.theme:document.documentElement.dataset.theme=S.theme};
const alarm=async()=>{if(!Native.on)return;const[h,m]=S.time.split(':').map(Number),L=!S.alarm?[]:D.map((d,i)=>({id:i+1,day:d.k,title:d.t,body:`${d.m?d.m+', ':''}${d.ref}. 오늘의 큐티를 시작해 보세요.`,at:new Date(2027,d.mo-1,d.d,h,m)})).filter(x=>x.at>Date.now());
try{if(!await Native.schedule(L)&&S.alarm){S.alarm=false;save();toast('휴대전화 설정에서 알림을 허용해 주세요');if(location.hash=='#settings-view')set()}}catch{toast('알림을 설정하지 못했습니다. 다시 시도해 주세요')}};
let at=null;const go=h=>{if(location.hash!='#'+h)location.hash=h;route()};
const route=()=>{at=location.hash;const h=location.hash.slice(1),m=h.match(/^d-(\d\d)(\d\d)(?:-([0-4]))?$/),d=m&&D[IX[m[1]+'-'+m[2]]],v=d?'day':h=='calendar'?'calendar':h=='notes'?'notes':h=='settings-view'?h:'today';
$('nav').innerHTML=[['today','오늘','sun'],['calendar','달력','cal'],['notes','기록','pen'],['settings-view','설정','set']].map(x=>`<button data-go="${x[0]}" ${v==x[0]||d&&d==cur()&&x[0]=='today'?'aria-current="page"':''}>${ic(x[2])}${x[1]}</button>`).join('');
const show=()=>{d?day(d):v=='calendar'?cal():v=='notes'?rec():v=='settings-view'?set():home();scrollTo(0,0);if(d&&+m[3])jump(['','w','x','m','g'][m[3]])};
// 해설은 분기마다 한 파일(q1.js~q4.js)이라 여는 날의 분기만 불러옵니다.
const x=d||v=='today'&&cur(),f=x&&'q'+Math.ceil(x.mo/3),was=at;if(!f||on[f])return show();
load(f).then(()=>{if(at==was)show()},()=>{if(at!=was)return;delete app.dataset.k;app.innerHTML='<div class="p top"><p>큐티를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.</p><button class="b l" data-re>다시 불러오기</button></div>'})};
const jump=k=>$('s-'+k)?.scrollIntoView();
document.addEventListener('click',async e=>{const b=e.target.closest('button,a');if(!b)return;const x=b.dataset;
if(x.go){if(x.go=='calendar'){q='';mon=cur().mo}go(x.go)}
else if(x.jump)jump(x.jump);
else if('re'in x)route();
else if(x.ver){S.ver=x.ver;save();const y=scrollY;route();scrollTo(0,y)}
else if(x.fz){const i=Math.max(0,SIZE.indexOf(S.size))+ +x.fz;if(SIZE[i]){S.size=SIZE[i];save();look()}else toast(x.fz>0?'가장 큰 글자입니다':'가장 작은 글자입니다')}
else if(x.set){S[x.set]=x.set=='size'?+x.v:x.set=='alarm'?x.v=='true':x.v;save();look();const y=scrollY;set();scrollTo(0,y);if(x.set=='alarm')alarm()}
else if(x.done){const y=!S.done[x.done];y?S.done[x.done]=new Date().toISOString():delete S.done[x.done];const ok=save();b.classList.toggle('l',!y);b.setAttribute('aria-pressed',y);b.innerHTML=ic('am')+(y?'아멘했습니다':'아멘하기');toast(!ok?'이 화면에서는 기록이 저장되지 않습니다':y?`아멘. 함께 걸은 날 ${Object.keys(S.done).length}일`:'아멘을 취소했습니다')}
else if(x.share){const d=D[IX[x.share]],Q=QT[d.k],r=await Native.share(d.t,`[함께걷는 큐티] ${dn(d)}\n${d.t}\n${d.ref}\n${Q?`\n${Q.s}\n\n기도: ${Q.p} 아멘.\n`:''}${/^https?:$/.test(location.protocol)&&back()?`\n${location.origin+location.pathname}#d-${d.k.replace('-','')}-0`:''}`);if(r!='shared')toast(r=='copied'?'나눌 글을 복사했습니다. 단톡방에 붙여 넣으세요':'복사하지 못했습니다')}
else if(b.id=='ex'){const r=await Native.share('나의 묵상 기록',D.filter(has).map(plain).join('\n----------\n\n'));if(r!='shared')toast(r=='copied'?'기록을 복사했습니다. 메모장에 붙여 넣으세요':'복사하지 못했습니다')}
else if(b.id=='pm'||b.id=='nm'){mon+=b.id=='nm'?1:-1;q='';cal()}
else if('link'in x&&Native.on){e.preventDefault();Native.open(b.href).catch(()=>toast('인터넷 연결을 확인해 주세요'))}});
document.addEventListener('input',e=>{const t=e.target,k=t.dataset.k;if(t.dataset.n&&k){(S.notes[k]=S.notes[k]||{})[t.dataset.n]=t.value;save()}else if(t.id=='q'){q=t.value;find()}});
document.addEventListener('change',e=>{if(e.target.id=='tm'&&e.target.value){S.time=e.target.value;save();alarm()}});
addEventListener('hashchange',()=>{if(location.hash!=at)route()});
Native.load().then(o=>{Object.assign(S,o||{});look();mon=cur().mo;route();if(S.alarm)alarm()});
Native.onNotify(k=>k&&go(`d-${k.replace('-','')}-0`));
// 자정이 지나면 열어 둔 화면도 새날로 바뀝니다. 2분 안에 만졌으면 기다리고, 묵상을 쓰던 중이면 손을 뗀 지 한 시간이 지나야 바꿉니다. 일부러 고른 다른 날은 그대로 둡니다.
let seen=today(),touch=Date.now();for(const t of['pointerdown','touchmove','wheel','keydown','input'])addEventListener(t,()=>{touch=Date.now()},{passive:true});
const turn=()=>{if(today()==seen||Date.now()-touch<(document.activeElement?.tagName=='TEXTAREA'?60:2)*6e4)return;const id=i=>'d-'+D[Math.min(364,Math.max(0,i))].k.replace('-',''),old=id(seen);seen=today();if(location.hash.startsWith('#'+old))go(id(seen)+'-0');else if(!/^#d-/.test(location.hash))route();else return;
// 화면을 연 뒤에 올라온 해설이면 새로 받습니다
load('q'+Math.ceil(cur().mo/3)).then(()=>{if(!QT[cur().k]&&navigator.onLine)location.reload()},()=>{})};
Native.onResume(turn);setInterval(turn,5000);
}
