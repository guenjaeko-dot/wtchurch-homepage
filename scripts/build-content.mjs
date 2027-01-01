// content/*.txt 원고와 plan.json 본문표를 public/qt/data.js(본문표)와 q1.js~q4.js(분기별 원고)로 묶고, 빠진 항목을 검사합니다.
import fs from 'node:fs';
const dir=new URL('../content/',import.meta.url),out=new URL('../public/qt/',import.meta.url);
const plan=JSON.parse(fs.readFileSync(new URL('plan.json',dir)));
const qt={},fam={},err=[];
for(const f of fs.readdirSync(dir).filter(f=>/^q\d.*\.txt$/.test(f)).sort()){
  let d;
  for(const l of fs.readFileSync(new URL(f,dir),'utf8').split('\n').filter(Boolean)){
    if(l[0]=='@'){const[k,h]=l.slice(1).split('|');if(qt[k])err.push('겹친 날짜 '+k);d=qt[k]={h,e:[]};continue}
    const k=l[0].toLowerCase(),v=l.slice(2);
    if(!'sbeqadpcfl'.includes(k)||l[1]!=' ')err.push(f+': '+l.slice(0,30));
    else if(k=='e'){const i=v.indexOf('|');d.e.push([v.slice(0,i),v.slice(i+1)])}else d[k]=v;
  }
}
// 소제목과 묵상 도우미
{let k;for(const l of fs.readFileSync(new URL('helper.txt',dir),'utf8').split('\n').filter(Boolean)){
  if(l[0]=='@'){k=l.slice(1);if(!qt[k])err.push('원고 없는 날짜의 도우미 '+k);else qt[k].w=[];continue}
  if(l[0]=='H')qt[k].g=l.slice(2).split('|');
  // 본문이 두 장에 걸친 날은 W 4:3 처럼 장을 함께 적습니다
  else{const m=l.match(/^W (?:(\d+):)?(\d+) ([^|]+)\|(.+)$/);m?qt[k].w.push([m[1]?`${m[1]}장 ${m[2]}`:+m[2],m[3],m[4]]):err.push('도우미 표기 '+l)}}}
let c;for(const l of fs.readFileSync(new URL('family.txt',dir),'utf8').split('\n').filter(Boolean)){
  const p=l.replace(/^@/,'').split('|');if(l[0]=='@')c=fam[p[0]]={t:p[1],o:[]};else c.o.push([p[1],p[2]])}
const days=new Set(plan.map(r=>r[0].slice(5)));
for(const[k,d]of Object.entries(qt)){
  if(!days.has(k))err.push('없는 날짜 '+k);
  for(const x of ['h','s','b','q','a','d','p'])if(!d[x])err.push(`${k} ${x} 없음`);
  // 배경 설명(C), 본문 이해(F), 적용(L) 글은 아직 없는 날도 있지만, 있으면 셋이 함께 있어야 합니다
  const t=[d.c,d.f,d.l].filter(x=>x?.trim()).length;if(t&&t<3)err.push(k+' C, F, L 가운데 빠진 글이 있음');
  // 해설 단락이 그날 본문을 처음부터 끝까지 빠짐없이 덮는지 검사
  const r=plan.find(r=>r[0].slice(5)==k);let ch=r[2],want=r[3],last;
  if(d.g?.length!=d.e.length||!d.w?.length)err.push(k+' 소제목이나 도우미 수가 맞지 않음');
  for(const E of d.e){const seg=E[0];const m=seg.match(/^(?:(\d+):)?(\d+)(?:-(?:(\d+):)?(\d+))?$/);if(!m){err.push(k+' 절 표기 '+seg);continue}
    const sc=+(m[1]||ch),sv=+m[2];if(sc==ch?sv!=want:sv!=1)err.push(`${k} ${seg}: ${ch}:${want}부터여야 함`);
    E.push(sc,sv);ch=+(m[3]||sc);last=+(m[4]||m[2]);want=last+1}
  const wn=(d.w||[]).map(w=>{const m=String(w[0]).match(/^(?:(\d+)장 )?(\d+)$/);return m[1]?m[1]*1e3+ +m[2]:+m[2]});
  if(d.w?.some(w=>(typeof w[0]=='string')!=(r[2]!=r[4]))||wn.some((n,i)=>n<wn[i-1]))err.push(k+' 도우미 절 순서나 장 표기');
  if(ch!=r[4]||last!=r[5])err.push(`${k} 끝 절 ${ch}:${last} ≠ ${r[4]}:${r[5]}`);
}
if(err.length){console.error(err.join('\n'));process.exit(1)}
const js=o=>JSON.stringify(o);
fs.writeFileSync(new URL('data.js',out),`window.PLAN=[\n${plan.map(js).join(',\n')}\n];\nwindow.QT=window.QT||{};\nwindow.FAMILY=${js(fam)};\n`);
for(const n of[1,2,3,4])fs.writeFileSync(new URL(`q${n}.js`,out),`Object.assign(window.QT=window.QT||{},{\n${Object.entries(qt).filter(([k])=>Math.ceil(k.slice(0,2)/3)==n).map(([k,v])=>js(k)+':'+js(v)).join(',\n')}\n});\n`);
console.log(`본문 ${plan.length}일, 원고 ${Object.keys(qt).length}일`);
