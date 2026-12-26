// content/*.txt 원고와 plan.json 본문표를 public/qt/data.js 로 묶고, 빠진 항목을 검사합니다.
import fs from 'node:fs';
const dir=new URL('../content/',import.meta.url),out=new URL('../public/qt/',import.meta.url);
const plan=JSON.parse(fs.readFileSync(new URL('plan.json',dir)));
const qt={},fam={},err=[];
for(const f of fs.readdirSync(dir).filter(f=>/^q\d.*\.txt$/.test(f)).sort()){
  let d;
  for(const l of fs.readFileSync(new URL(f,dir),'utf8').split('\n').filter(Boolean)){
    if(l[0]=='@'){const[k,h]=l.slice(1).split('|');if(qt[k])err.push('겹친 날짜 '+k);d=qt[k]={h,e:[]};continue}
    const k=l[0].toLowerCase(),v=l.slice(2);
    if(!'sbeqadp'.includes(k)||l[1]!=' ')err.push(f+': '+l.slice(0,30));
    else if(k=='e'){const i=v.indexOf('|');d.e.push([v.slice(0,i),v.slice(i+1)])}else d[k]=v;
  }
}
let c;for(const l of fs.readFileSync(new URL('family.txt',dir),'utf8').split('\n').filter(Boolean)){
  const p=l.replace(/^@/,'').split('|');if(l[0]=='@')c=fam[p[0]]={t:p[1],o:[]};else c.o.push([p[1],p[2]])}
const days=new Set(plan.map(r=>r[0].slice(5)));
for(const[k,d]of Object.entries(qt)){
  if(!days.has(k))err.push('없는 날짜 '+k);
  for(const x of ['h','s','b','q','a','d','p'])if(!d[x])err.push(`${k} ${x} 없음`);
  // 해설 단락이 그날 본문을 처음부터 끝까지 빠짐없이 덮는지 검사
  const r=plan.find(r=>r[0].slice(5)==k);let ch=r[2],want=r[3],last;
  for(const[seg]of d.e){const m=seg.match(/^(?:(\d+):)?(\d+)(?:-(?:(\d+):)?(\d+))?$/);if(!m){err.push(k+' 절 표기 '+seg);continue}
    const sc=+(m[1]||ch),sv=+m[2];if(sc==ch?sv!=want:sv!=1)err.push(`${k} ${seg}: ${ch}:${want}부터여야 함`);
    ch=+(m[3]||sc);last=+(m[4]||m[2]);want=last+1}
  if(ch!=r[4]||last!=r[5])err.push(`${k} 끝 절 ${ch}:${last} ≠ ${r[4]}:${r[5]}`);
}
if(err.length){console.error(err.join('\n'));process.exit(1)}
const js=o=>JSON.stringify(o);
fs.writeFileSync(new URL('data.js',out),`window.PLAN=[\n${plan.map(js).join(',\n')}\n];\nwindow.QT={\n${Object.entries(qt).map(([k,v])=>js(k)+':'+js(v)).join(',\n')}\n};\nwindow.FAMILY=${js(fam)};\n`);
console.log(`본문 ${plan.length}일, 원고 ${Object.keys(qt).length}일`);
