// 앱을 실제 브라우저로 열어 주요 동작을 확인합니다. (playwright 필요)
import {createRequire} from 'node:module';import http from 'node:http';import fs from 'node:fs';import assert from 'node:assert/strict';
const {chromium}=createRequire('/')('playwright');const root=new URL('../public/qt/',import.meta.url),out=process.env.SHOTS;
const T={html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2'};
const srv=http.createServer((q,r)=>{const f=q.url.split('?')[0].slice(1)||'index.html';try{const b=fs.readFileSync(new URL(f,root));r.setHeader('content-type',T[f.split('.').pop()]||'');r.end(b)}catch{r.statusCode=404;r.end()}}).listen(0);
const url=`http://localhost:${srv.address().port}/`,b=await chromium.launch();
const open=async(now,o={})=>{const c=await b.newContext({viewport:{width:390,height:844},timezoneId:'Asia/Seoul',permissions:['clipboard-read','clipboard-write'],...o}),p=await c.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));await p.clock.setFixedTime(new Date(now));if(o.init)await p.addInitScript(o.init);await p.goto(url);await p.waitForSelector('#nav button');return p};
const shot=(p,n)=>out&&p.screenshot({path:`${out}/${n}.png`});
const D=t=>open(t+'T06:00:00+09:00'),app=p=>p.innerText('#app'),ready=p=>p.waitForSelector('#vs p b');
let p=await D('2026-12-27');assert.match(await app(p),/1월 1일에 함께 시작/);
// 첫날: 본문, 소제목, 도우미, 기도가 한 화면에 이어지는지
p=await D('2027-01-01');await ready(p);assert.equal(await p.innerText('h1'),'시편 90:1-17');assert.equal(await p.locator('#vs p').count(),17);assert.equal(await p.locator('#vs h3').count(),3);
assert.match(await app(p),/거처가 되셨나이다[\s\S]*묵상 도우미[\s\S]*배경 설명[\s\S]*본문 이해[\s\S]*적용[\s\S]*묵상 쓰기[\s\S]*오늘의 기도/);await shot(p,'1day');
if(out)await p.screenshot({path:out+'/1full.png',fullPage:true});
const L=await p.locator('.vs a').evaluateAll(a=>a.map(x=>x.href));assert.match(L[0],/version=GAE&book=psa&chap=90$/);assert.match(L[1],/version=COGNEW&book=psa&chap=90$/);
await p.click('[data-fz="1"]');assert.equal(await p.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue('--k')),'1.15');await p.click('[data-fz="-1"]');
await p.click('.tabs >> text=묵상 쓰기');assert.ok(await p.evaluate(()=>{const y=document.getElementById('s-m').getBoundingClientRect().top;return y>=0&&y<120}));await p.waitForTimeout(100);await shot(p,'2write');
await p.fill('#n-a','<b>대대로</b> 거처이신 하나님');await p.click('text=아멘하기');assert.match(await app(p),/아멘했습니다/);
await p.click('text=오늘 말씀 나누기');assert.match(await p.evaluate(()=>navigator.clipboard.readText()),/시편 90:1-17/);
await p.locator('.dt button').last().click();await ready(p);assert.equal(await p.innerText('h1'),'창세기 1:1-13');await p.locator('.dt button').first().click();await ready(p);assert.equal(await p.innerText('h1'),'시편 90:1-17');assert.equal(await p.locator('.dt').first().locator('button').count(),1);
await p.reload();await p.click('nav >> text=기록');assert.match(await app(p),/함께 걸은 날 1일[\s\S]*<b>대대로<\/b> 거처이신/);await shot(p,'7rec');await p.click('text=이어서 쓰기');assert.equal(await p.inputValue('#n-a'),'<b>대대로</b> 거처이신 하나님');
await p.click('nav >> text=달력');assert.equal(await p.locator('.cal .dn').count(),1);await p.fill('#q','성탄주일');assert.equal(await p.locator('#rl li').count(),1);await p.fill('#q','');await shot(p,'8cal');
await p.click('nav >> text=설정');await p.click('text=아주 크게');await shot(p,'9set');await p.click('nav >> text=오늘');await ready(p);await shot(p,'big');assert.deepEqual(p.errs,[]);
// 절기
await Promise.all([['03-28','부활주일','easter'],['12-25','성탄절','xmas'],['12-26','성탄주일','xsun'],['03-26','성금요일','fri'],['05-16','성령강림','pent'],['11-28','대림절','adv']].map(async([t,k,s])=>{const p=await D('2027-'+t);await ready(p);assert.match(await app(p),new RegExp(k));await shot(p,'s-'+s);if(/3-28|12-2/.test(t))assert.match(await app(p),/가정예배/);assert.deepEqual(p.errs,[])}));
// 365일이 모두 본문 끝 절까지, 오류나 가로 넘침 없이 열리는지 (네 창에서 나누어 확인)
const bad=(await Promise.all([0,1,2,3].map(async n=>{const p=await open('2027-01-01T06:00:00+09:00',{viewport:{width:340,height:700}});const o=await p.evaluate(async n=>{const o=[];for(let i=n;i<365;i+=4){const r=PLAN[i];location.hash=`d-${r[0].slice(5).replace('-','')}-0`;let k=0;do await new Promise(f=>setTimeout(f,5));while((document.getElementById('app').dataset.k!=r[0].slice(5)||!document.querySelector('#vs p b'))&&k++<600);
const t=document.getElementById('app').innerText,b=[...document.querySelectorAll('#vs p b')].map(x=>x.textContent),end=b.at(-1)?.split(/[-:]/).at(-1),q=QT[r[0].slice(5)];if(/undefined|null|NaN/.test(t)||document.documentElement.scrollWidth>innerWidth||+end!=r[5]||parseInt(b[0].split(':').at(-1))!=r[3]||q&&document.querySelectorAll('#vs h3').length!=q.e.length)o.push([r[0],b[0],end])}return o},n);assert.deepEqual(p.errs,[]);return o}))).flat();assert.deepEqual(bad,[]);
// 공동번역 절 번호가 다른 곳, 본문 파일을 못 불러온 때, 예전 주소
p=await D('2027-12-12');assert.match(await app(p),/5장 1절부터 4절까지/);
p=await D('2027-01-01');await p.context().route('**/bible/gen.js',r=>r.abort());await p.evaluate(()=>{location.hash='d-0102-1'});await p.waitForSelector('[data-re]');await p.context().unroute('**/bible/gen.js');await p.click('[data-re]');await ready(p);
// 해설은 오늘의 분기만 불러오고, 다른 분기는 그 날을 열 때, 못 불러오면 다시 불러오기
let got=[];const hear=r=>{const m=r.url().match(/\/(q\d)\.js/);m&&!got.includes(m[1])&&got.push(m[1])};p=await open('2027-02-10T06:00:00+09:00');p.on('request',hear);await p.reload();await ready(p);assert.deepEqual(got,['q1']);
await p.context().route('**/q2.js',r=>r.abort());await p.evaluate(()=>{location.hash='d-0510-0'});await p.waitForSelector('[data-re]');assert.match(await app(p),/큐티를 불러오지 못했습니다/);await shot(p,'qfail');await p.context().unroute('**/q2.js');await p.click('[data-re]');await ready(p);assert.match(await app(p),await p.evaluate(()=>!!QT['05-10'])?/본문 이해/:/해설을 준비하고 있습니다/);assert.match(await p.innerText('.dt b'),/2027.5.10/);
got=[];await p.reload();await ready(p);assert.deepEqual(got,['q2']);assert.deepEqual(p.errs,[]);
// 어두운 화면
p=await open('2027-01-01T06:00:00+09:00',{colorScheme:'dark'});await ready(p);await shot(p,'dark');
// 설치형 앱 흉내: 알림 예약이 60개, 첫 알림이 내일 아침인지
p=await open('2027-01-01T06:00:00+09:00',{init:`window.webkit={messageHandlers:{bridge:{}}};window.calls=[];window.addEventListener('DOMContentLoaded',()=>{});Object.defineProperty(window,'capacitorExports',{configurable:true,set(){},get:()=>({registerPlugin:n=>new Proxy({},{get:(_,m)=>async a=>{calls.push([n,m,a]);return m=='getPending'?{notifications:[]}:m=='requestPermissions'?{display:'granted'}:m=='get'?{value:null}:{}}})})})
Object.defineProperty(window,'Capacitor',{get:()=>({isNativePlatform:()=>true}),set(){}});`});
await p.click('nav >> text=설정');await p.click('button:text-is("켜기")');await p.waitForFunction(()=>calls.some(c=>c[1]=='schedule'));
const n=await p.evaluate(()=>{const L=calls.find(c=>c[1]=='schedule')[2].notifications;return[L.length,L[0].schedule.at.toString(),L[0].title]});assert.equal(n[0],60);assert.match(n[1],/Jan 02 2027 05:30/);assert.equal(n[2],'태초에 하나님이');assert.deepEqual(p.errs,[]);
console.log('모든 확인 통과');await b.close();srv.close();
