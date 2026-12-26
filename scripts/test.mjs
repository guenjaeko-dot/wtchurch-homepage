// 앱을 실제 브라우저로 열어 주요 동작을 확인합니다. (playwright 필요)
import {createRequire} from 'node:module';import http from 'node:http';import fs from 'node:fs';import assert from 'node:assert/strict';
const {chromium}=createRequire('/')('playwright');const root=new URL('../public/qt/',import.meta.url),out=process.env.SHOTS;
const T={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=q.url.split('?')[0].slice(1)||'index.html';try{const b=fs.readFileSync(new URL(f,root));r.setHeader('content-type',T[f.split('.').pop()]||'');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(0);
const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch();
const open=async(now,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',permissions:['clipboard-read','clipboard-write'],...o}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.clock.setFixedTime(new Date(now));if(o.init)await p.addInitScript(o.init);await p.goto(url);await p.waitForSelector('#nav button');return p};
const shot=(p,n)=>out&&p.screenshot({path:`${out}/${n}.png`});
let p=await open('2026-12-27T06:00:00+09:00');assert.match(await p.innerText('#app'),/1월 1일에 함께 시작/);
p=await open('2027-01-01T05:30:00+09:00');assert.equal(await p.innerText('h1'),'우리의 날을 세는 지혜');await shot(p,'1home');
await p.click('text=오늘 큐티 시작하기');await shot(p,'2open');
await p.click('text=다음: 말씀 읽기');let h=await p.getAttribute('a[data-link]','href');assert.match(h,/version=GAE&book=psa&chap=90$/);
await p.click('button:text-is("공동번역")');h=await p.getAttribute('a[data-link]','href');assert.match(h,/version=COGNEW/);await shot(p,'3word');
await p.click('text=다음: 배경과 해설');assert.match(await p.innerText('#app'),/말씀의 배경/);await shot(p,'4back');
await p.click('text=다음: 묵상과 적용');await p.fill('#n-a','<b>대대로</b> 거처이신 하나님');await shot(p,'5note');
await p.click('text=다음: 기도');await shot(p,'6pray');await p.click('text=오늘 말씀 나누기');assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/시편 90:1-17/);
await p.click('text=오늘 큐티 마치기');assert.match(await p.innerText('#app'),/함께 걸은 날 1일/);
await p.reload();await p.click('nav >> text=기록');assert.match(await p.innerText('#app'),/<b>대대로<\/b> 거처이신/);await shot(p,'7rec');
await p.click('nav >> text=달력');assert.equal(await p.locator('.cal .dn').count(),1);await p.fill('#q','성탄주일');assert.equal(await p.locator('#rl li').count(),1);await p.fill('#q','');await shot(p,'8cal');
await p.click('nav >> text=설정');await p.click('text=아주 크게');await shot(p,'9set');assert.deepEqual(p.errs,[]);
for(const[t,k,s]of[['2027-03-28','부활주일','easter'],['2027-12-25','성탄절','xmas'],['2027-12-26','성탄주일','xsun'],['2027-03-26','성금요일','fri'],['2027-05-16','성령강림','pent'],['2027-11-28','대림절','adv']]){p=await open(t+'T06:00:00+09:00');assert.match(await p.innerText('#app'),new RegExp(k));await shot(p,'s-'+s);if(/3-28|12-2/.test(t)){await p.click('.b');assert.match(await p.innerText('#app'),/가정예배/);if(s=='easter')await shot(p,'s-family')}assert.deepEqual(p.errs,[])}
// 365일 모든 화면이 오류나 가로 넘침 없이 열리는지
p=await open('2027-01-01T06:00:00+09:00',{viewport:{width:340,height:700}});
const bad=await p.evaluate(async()=>{const o=[];for(const r of PLAN)for(let n=0;n<5;n++){location.hash=`d-${r[0].slice(5).replace('-','')}-${n}`;await new Promise(f=>addEventListener('hashchange',f,{once:true}));const t=document.getElementById('app').innerText;if(/undefined|null|NaN/.test(t)||document.documentElement.scrollWidth>innerWidth)o.push(location.hash)}return o});assert.deepEqual(bad,[]);assert.deepEqual(p.errs,[]);
// 공동번역 절 번호가 다른 곳
await p.evaluate(()=>{location.hash='d-1212-1'});await p.click('button:text-is("공동번역")');assert.match(await p.innerText('#app'),/1절부터 4절까지/);
// 어두운 화면
p=await open('2027-01-01T06:00:00+09:00',{colorScheme:'dark'});await p.click('.b');await p.click('text=다음: 말씀 읽기');await shot(p,'dark');
// 설치형 앱 흉내: 알림 예약이 60개, 첫 알림이 내일 아침인지
p=await open('2027-01-01T06:00:00+09:00',{init:`window.webkit={messageHandlers:{bridge:{}}};window.calls=[];window.addEventListener('DOMContentLoaded',()=>{});Object.defineProperty(window,'capacitorExports',{configurable:true,set(){},get:()=>({registerPlugin:n=>new Proxy({},{get:(_,m)=>async a=>{calls.push([n,m,a]);return m=='getPending'?{notifications:[]}:m=='requestPermissions'?{display:'granted'}:m=='get'?{value:null}:{}}})})})
Object.defineProperty(window,'Capacitor',{get:()=>({isNativePlatform:()=>true}),set(){}});`});
await p.click('nav >> text=설정');await p.click('button:text-is("켜기")');await p.waitForFunction(()=>calls.some(c=>c[1]=='schedule'));
const n=await p.evaluate(()=>{const L=calls.find(c=>c[1]=='schedule')[2].notifications;return[L.length,L[0].schedule.at.toString(),L[0].title]});assert.equal(n[0],60);assert.match(n[1],/Jan 02 2027 05:30/);assert.equal(n[2],'태초에 하나님이');assert.deepEqual(p.errs,[]);
console.log('모든 확인 통과');await b.close();srv.close();
