// 홈페이지 첫 화면의 오늘의 큐티 카드(public/qt/home.js)를 만듭니다.
import fs from 'node:fs';import vm from 'node:vm';
const w={};for(const f of['data','q1','q2','q3','q4'])vm.runInNewContext(fs.readFileSync(`public/qt/${f}.js`,'utf8'),{window:w});
const N=Object.fromEntries([...fs.readFileSync('public/qt/app.js','utf8').match(/const BOOK=\{(.*?)\};/s)[1].matchAll(/(\S+?):\['(.*?)'/g)].map(m=>[m[1].replace(/^.*,/,''),m[2]]));
const H=Object.fromEntries(w.PLAN.map(([d,b,c,v,c2,v2,t,m])=>{const k=d.slice(5);return[k,[t,`${N[b]} ${c}:${v}-${c2!=c?c2+':':''}${v2}`,w.QT[k]?.s||'',m]]}));
fs.writeFileSync('public/qt/home.js','const QT_HOME={\n'+Object.entries(H).map(([k,v])=>JSON.stringify(k)+':'+JSON.stringify(v)).join(',\n')+'\n};\n'+fs.readFileSync('scripts/home-card.js','utf8'));
console.log('홈페이지 카드 완성');
