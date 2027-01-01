// 교회 홈페이지 첫 화면의 '오늘의 큐티' 카드. #qt-today 안에 오늘 본문을 채웁니다.
let qtDay='';
const qtToday=()=>{
  const box=document.getElementById('qt-today'),n=new Date(),y=n.getFullYear();
  const k=y<2027?'01-01':y>2027?'12-31':String(n.getMonth()+1).padStart(2,'0')+'-'+String(n.getDate()).padStart(2,'0');
  if(k+y==qtDay)return;qtDay=k+y;
  const r=QT_HOME[k];
  if(box&&r){
    const[m,d]=k.split('-').map(Number),w='일월화수목금토'[new Date(2027,m-1,d).getDay()],set=(s,t)=>{const e=box.querySelector(s);e.textContent=t;e.hidden=!t};
    set('.qt-date',y<2027?'1월 1일 금요일에 함께 시작합니다':`${m}월 ${d}일 ${w}요일`+(r[3]?' · '+r[3]:''));
    set('.qt-title',r[0]);set('.qt-ref',r[1]);set('.qt-sum',r[2]);
    const a=box.querySelector('.qt-go');a.href='qt/#d-'+k.replace('-','')+'-0';a.textContent=y<2027?'첫날 큐티 미리 보기':'오늘 큐티 시작하기';
  }
};
qtToday();
// 자정이 지나면 열어 둔 화면도 그날 본문으로 바뀝니다.
setInterval(qtToday,5000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)qtToday()});
