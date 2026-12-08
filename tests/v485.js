/* v0.48.5 시험 (지시서 D-00 R21 · REQ-5) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v485.js [html]
   詳細画面: (a) 왼쪽 목록 머리 밑 「印の順」 1 줄 (.v8-side-k) · 순서 = DOC.V28.ST_HEAD · 기호 = LEGEND · 12 px 이상 · 한글 0
   (b) .v8-ph · .dt-tabs · .v8-side-h = sticky (詳細画面 .dt-main.v8-split 안만) · 목록 화면 영향 0 (c) print = static
   (d) 契約 목록 설명 줄 = L/C · S/I (그리는 순서와 같음) (e) 쓰기 함수 · doc-core 문자 그대로 · 바뀐 함수 = renderSide · 머리 2 개 · 창 크기 줄만
   (가로 넘침 · 겹침 · 900 px · 테마 4 = Chromium 화면 시험 · relay staged\R21)
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML0=fs.readFileSync(HFILE,'utf8'), HTML=require('./r24').html(HTML0);   /* v0.48.8 (R24): 「印の順」 줄 → 見出しの行 (v488.js) 바뀜을 되돌린 꼴로 v0.48.5 시험 */
const HF24=require('path').join(require('os').tmpdir(),'doc_tool_r24_'+process.pid+'.html'); fs.writeFileSync(HF24,HTML); process.on('exit',()=>{ try{ fs.unlinkSync(HF24); }catch(e){} });
const X=require('./fake'), R21=require('./r21');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1489959:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/;

console.log('버전 · 푸터');
{ const HTML=require('./r22').html(HTML0);   /* v0.48.6 (R22): 판만 되돌린 꼴 */ ok(/<title>LEENAI D-00 書類ツール v0\.48\.5<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.5'/g)||[]).length===1,'버전 0.48.5 (title · CFG 1 곳)'); }
ok((HTML.match(/✦ Powered by LEENAI Automation System/g)||[]).length>=1,'푸터 ✦');

console.log('(b) (c) CSS');
const cssBlock=(()=>{ const i=HTML.indexOf('/* v0.48.5 (R21 · REQ-5): 詳細画面'), j=HTML.indexOf('@media print{.dt-main.v8-split',i); return i<0||j<0?'':HTML.slice(i,HTML.indexOf('\n',j)); })();
ok(cssBlock.length>0,'CSS 블록 있음');
const rules=cssBlock.split('\n').slice(1).filter(Boolean);
const sels=[]; rules.forEach(l=>{ const body=/^@media/.test(l)?l.replace(/^@media[^{]*\{/,'').replace(/\}$/,''):l; body.replace(/([^{}]+)\{[^{}]*\}/g,(m,s)=>{ s.split(',').forEach(x=>sels.push(x.trim())); return m; }); });
ok(sels.length>=10&&sels.every(s=>s.indexOf('.dt-main.v8-split')===0||s==='.v8-side-k'),'(b) 새 규칙 선택자 = .dt-main.v8-split 안만 (+ 새 클래스 .v8-side-k)',sels.filter(s=>s.indexOf('.dt-main.v8-split')!==0));
const has=(re,m)=>ok(re.test(cssBlock),m,re.source);
has(/\n\.dt-main\.v8-split \.v8-ph\{position:sticky;top:var\(--v20-top\);/,'(b) .v8-ph sticky · top = LEENAI 띠 높이');
has(/\n\.dt-main\.v8-split \.dt-tabs\{position:sticky;top:calc\(var\(--v20-top\) \+ var\(--v20-ph,46px\)\);[^}]*background:var\(--frame/,'(b) .dt-tabs sticky · top = 띠 + 머리줄 · 배경');
has(/\n\.dt-main\.v8-split \.v8-side\{top:var\(--v20-top\);/,'(b) 왼쪽 목록 top = LEENAI 띠 아래');
has(/\n\.dt-main\.v8-split \.v8-side-h\{position:sticky;top:0;[^}]*background:var\(--frame/,'(b) 목록 머리 sticky');
has(/\.dt-main\.v8-split \.dv\{top:calc\(var\(--v20-band\) \+ 8px\)\}/,'(b) PDF 보기 top = 띠 아래');
has(/\n\.v8-side-k\{font-size:12px;/,'(a) .v8-side-k 12 px');
const pr=(cssBlock.match(/@media print\{([^{]*)\{position:static\}\}/)||[])[1]||'';
ok(['.v8-ph','.dt-tabs','.v8-side','.v8-side-h','.dv'].every(c=>pr.split(',').map(s=>s.trim()).indexOf('.dt-main.v8-split '+c)>=0),'(c) print = 5 곳 static',pr);
ok(!/font-size:(\d|1[01])(\.\d+)?px/.test(cssBlock),'(a) 새 CSS 12 px 미만 0');
ok(!HANGUL.test(cssBlock.replace(/\/\*[\s\S]*?\*\//g,'')),'CSS 한글 0');

console.log('(a) (d) 가짜 화면');
const W=X.world(); const w=await X.page(W,{html:HF24, ls:{doc_tool_who:'all', doc_tool_board_v28:'main'}}); const d=w.document, ev=s=>w.eval(s);
await X.until(()=>d.querySelectorAll('#dtTable tbody tr.v8-r[data-row=iv]').length>0,10000);
const V=ev('DOC.V28'), KEY_IV='印の順: '+V.ST_HEAD.map(x=>x[1]).join(' · ')+'（'+V.LEGEND.map(x=>x[1]+' '+x[2]).join(' ')+' · マウスを乗せると理由）';
eq(KEY_IV,'印の順: 通関 · ACL · B/L · DEP · 保険 · RR · FD（✓ 済 ● 今やる ◆ 相違 · 期限切れ ◐ 相手待ち ○ まだ ― 対象外 · マウスを乗せると理由）','(a) 글 = 지시서 그대로 (ST_HEAD · LEGEND 에서 만듦)');
ok(!d.querySelector('.v8-side-k'),'(b) 목록 화면 = 설명 줄 없음');
ok(!d.getElementById('dtMain').classList.contains('v8-split'),'(b) 목록 화면 = .v8-split 아님 (새 CSS 안 걸림)');
const tr=d.querySelector('#dtTable tbody tr.v8-r[data-row=iv]'), iv0=tr.dataset.id; tr.querySelector('td[data-c=pol]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
await X.until(()=>ev('S.view')==='iv'&&ev('S.cur&&S.cur.iv')===iv0,5000); await X.sleep(200);
const ks=d.querySelectorAll('#dtSide .v8-side-k');
ok(ks.length===1&&ks[0].parentElement.classList.contains('v8-side-h'),'(a) 詳細画面 왼쪽 목록 머리 안 설명 1 줄',ks.length);
eq(ks[0]&&ks[0].textContent,KEY_IV,'(a) Invoice 설명 줄 = 印の順 …');
ok(ks[0]&&!HANGUL.test(ks[0].textContent),'(a) 한글 0');
{ const first=d.querySelector('#dtSide .v8-sr .mks'); const names=[...first.querySelectorAll('.mk')].map(m=>(m.getAttribute('title')||'').split(':')[0]);
  const order=V.ST_HEAD.map(x=>x[1]); ok(names.length>0&&names.every((n,i)=>i===0||order.indexOf(n)>order.indexOf(names[i-1])),'(a) 행의 印 순서 = 설명 줄 순서 (ST_HEAD)',names); }
ok(d.getElementById('dtSide').firstElementChild.className==='v8-side-h'&&/^すべて \d+ 件 — 押した行が右に開く/.test(d.querySelector('#dtSide .v8-side-h').textContent),'(a) 머리 「すべて n 件 …」 그대로 + 설명');
ok(d.getElementById('dtMain').classList.contains('v8-split'),'(b) 詳細画面 = .v8-split');
ok(/^\d+px$/.test(d.getElementById('dtMain').style.getPropertyValue('--ln-h')),'(b) v20Fit → --ln-h (머리띠 높이 · jsdom = 0px)',d.getElementById('dtMain').style.getPropertyValue('--ln-h'));
d.querySelector('#dtIvHead [data-v8close]').click(); await X.sleep(50);
ok(ev('S.view')==='list'&&!d.getElementById('dtMain').classList.contains('v8-split')&&d.getElementById('dtSide').hidden,'✕ = 표로 · 설명 줄 숨음');
d.getElementById('dtBCt').click(); await X.sleep(100);
const ctr=d.querySelector('#dtTable tbody tr.v8-r[data-row=ct]'); ctr.querySelector('td[data-c=country]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
await X.until(()=>ev('S.view')==='ct',8000).catch(()=>{}); await X.sleep(150);
const kc=d.querySelectorAll('#dtSide .v8-side-k');
eq(kc.length===1&&kc[0].textContent,'印の順: L/C · S/I（✓ 済 ● 今やる ◆ 相違 · 期限切れ ◐ 相手待ち ○ まだ ― 対象外 · マウスを乗せると理由）','(d) 契約 목록 설명 줄 = L/C · S/I');
{ const rows=[...d.querySelectorAll('#dtSide .v8-sr .mks')].filter(m=>m.children.length); const t=rows.map(m=>[...m.querySelectorAll('.mk')].map(x=>(x.getAttribute('title')||'').split(':')[0]).join('|'));
  ok(rows.length>0&&t.every(x=>x==='L/C|S/I'),'(d) 契約 행의 印 = L/C · S/I 순서 그대로',t.slice(0,3)); }
d.querySelector('#dtCtHead [data-v8close]').click(); await X.sleep(30); d.getElementById('dtBIv').click(); await X.sleep(30);
ok(!W.req.some(r=>/^(POST|PATCH|PUT|DELETE) .*(messages|sendMail)/.test(r)),'메일 · 下書き 0 (메일함 쓰기 0)',W.req.filter(r=>/messages/.test(r)&&!/^GET/.test(r)).slice(0,3));
ok(W.writes.every(x=>/doc_tool\//.test(decodeURIComponent(x.url))),'쓰기 = doc_tool 기록만 (열기 · 닫기)',W.writes.map(x=>x.method+' '+decodeURIComponent(x.url).slice(-60)));
w.close();

console.log('(e) 함수 문자 대조 (v0.48.4 1489959 ↔ v0.48.5)');
if(OLD){ const acorn=require('acorn');   /* v0.48.6 (R22): THE の判定 바뀜은 먼저 되돌림 (r22.js · v486.js) */ const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const H22=require('./r22').html(HTML), A=fns(OLD), B=fns(H22), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq({changed,gone,added},{changed:['doc-app:renderSide','doc-app:startPage','doc-app:v8CtPanelHead','doc-app:v8IvPanelHead'],gone:[],added:['doc-app:v20Fit','doc-app:v485Key']},'바뀐 함수 = renderSide · 머리 2 · startPage (창 크기 줄) · 새 = v20Fit · v485Key');
  changed.forEach(k=>ok(R21.fn(B[k])===A[k],'바뀜 = R21 허용 줄뿐: '+k));
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','openSettings','autoSaveRun','svAutoRun']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  ok(Object.keys(A).filter(k=>/:guard/.test(k)).every(k=>A[k]===B[k]),'guard* = 문자 그대로');
  const core=h=>h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]; ok(core(OLD)===core(H22),'doc-core = 문자 그대로 (ST_HEAD · LEGEND · 판정)');
  ok(R21.html(HTML)===OLD,'index.html 전체 = v0.48.4 + R21 허용 바뀜뿐');
  eq(H22.split('\n').length-OLD.split('\n').length,17,'줄 수 = +17 (CSS 10 · JS 7)'); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v485 — pass '+pass+' fail '+fail:'PASS v485 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v485 — 예외',e&&e.stack||e); process.exit(1); });
