# 성경전서 개역한글판(1961, 저작재산권 보호기간 소멸)에서 큐티에 쓰는 장만 뽑아 public/qt/bible/ 에 책마다 한 파일씩 만듭니다.
# 사용법: python3 scripts/bible-han.py <대한성서공회 성경 읽기 화면을 저장한 폴더>
import re,sys,json,html,pathlib
src=pathlib.Path(sys.argv[1]);B={}
for f in sorted(src.glob('*.html')):
    b,c=f.stem.rsplit('_',1);s=f.read_text(encoding='utf-8',errors='replace')
    s=s[s.index('id="tdBible1"'):]
    s=re.split(r'id="tdBible2"|<!--\s*//|</td>|<script|성경 단어 검색|id="footer"',s)[0]
    s=re.sub(r"(?s)<div id='D_[^>]*>.*?</div>",'',s)            # 난외주 풀이
    s=re.sub(r'(?s)<a class=comment.*?</a>','',s)                # 난외주 번호
    s=re.sub(r'(?s)<font class="(?:smallTitle|chapNum|bigTitle|midTitle)">.*?</font>','',s)
    V={}
    for m in re.finditer(r'(?s)<span class="number">\s*([\d-]+)(?:&nbsp;|\s)*</span>(.*?)(?=<span class="number">|\Z)',s):
        V[m[1]]=re.sub(r'\s+',' ',html.unescape(re.sub(r'<[^>]+>','',re.sub(r'<br\s*/?>',' ',m[2])))).strip()
    W={}
    for k,t in V.items():                                        # '25-26'처럼 묶인 절은 뒤 절을 null 로 둡니다
        a,_,z=k.partition('-');W[int(a)]=t
        for i in range(int(a)+1,int(z or a)+1):W[i]=None
        if z:print(f.name,'묶인 절',k)
        if t=='' or t.startswith('('):print(f.name,k,t or '(비어 있음)')
    assert list(W)==list(range(1,len(W)+1)),(f.name,list(W))
    V=W
    B.setdefault(b,{})[c]=list(V.values())
out=pathlib.Path(__file__).parent.parent/'public/qt/bible';out.mkdir(exist_ok=True)
for b,x in B.items():
    rows=',\n'.join(json.dumps(c)+':'+json.dumps(v,ensure_ascii=False) for c,v in sorted(x.items(),key=lambda y:int(y[0])))
    (out/f'{b}.js').write_text(f'// 성경전서 개역한글판(1961). 저작재산권 보호기간이 끝난 본문입니다.\nBIBLE.HAN[{json.dumps(b)}]={{\n{rows}\n}};\n',encoding='utf-8')
print(sum(len(x) for x in B.values()),'장',sum(len(v) for x in B.values() for v in x.values()),'절')
