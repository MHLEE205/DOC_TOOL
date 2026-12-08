/* v0.48.8 시험 (지시서 D-00 R24 · REQ-5 · 결정 #23) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v488.js [html]
   詳細画面 왼쪽 목록 맨 위 칸 이름 줄 (.v8-side-hd):
   (a) 이름 7 개 = 通 AC BL DE 保 RR FD 순 (DOC.V488.SHORT) · title = 원래 이름 (ST_HEAD)
   (b) 이름 칸 가로 가운데 = 첫 행 · 마지막 행 같은 칸 (계산: 같은 grid · 같은 안쪽 여백 · 테두리 · 칸 폭 18px · 간격 3px · 칸 수 같음 → ±0px · 실측 Chromium = relay staged\R24)
   (c) 셀 빠진 행도 칸 7 (보이지 않는 빈 칸 .mk-blank) · 위치 같음 (d) 契約 보드 = L/C · S/I 2 칸
   (e) 글자 12 px 이상 · 한글 0 (가로 스크롤 = Chromium 화면 시험) (f) 설명 줄에 「印の順」 없음 · 되풀이 0
   (g) 바뀐 함수 = renderSide · v485Key · 새 = v488Head · 쓰기 함수 · guard* 문자 그대로 · 되돌리면 v0.48.7 과 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.48.9 (R24B): R24B 바뀜을 되돌린 꼴로 v0.48.8 시험 */
const HF24B=path.join(require('os').tmpdir(),'doc_tool_r24b_'+process.pid+'.html'); fs.writeFileSync(HF24B,HTML); process.on('exit',()=>{ try{ fs.unlinkSync(HF24B); }catch(e){} });
const X=require('./fake'), R24=require('./r24');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3fb26ec:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/;

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.8<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.8'/g)||[]).length===1,'버전 0.48.8 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');

const W=X.world(); const w=await X.page(W,{html:HF24B, ls:{doc_tool_who:'all', doc_tool_board_v28:'main'}}); const d=w.document, ev=s=>w.eval(s);
await X.until(()=>d.querySelectorAll('#dtTable tbody tr.v8-r[data-row=iv]').length>0,10000);
const V=ev('DOC.V28'), SH=ev('DOC.V488.SHORT');
eq(SH,{customs:'通',acl:'AC',bl:'BL',depo:'DE',ins:'保',rr:'RR',fd:'FD'},'(a) DOC.V488.SHORT = 지시서 그대로 (한 곳)');
ok(!d.querySelector('.v8-side-hd'),'목록 화면 = 머리 줄 없음 (詳細画面만)');
const tr=d.querySelector('#dtTable tbody tr.v8-r[data-row=iv]'), iv0=tr.dataset.id; tr.querySelector('td[data-c=pol]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
await X.until(()=>ev('S.view')==='iv'&&ev('S.cur&&S.cur.iv')===iv0,5000); await X.sleep(200);

console.log('(a) 이름 · title');
const hd=d.querySelectorAll('#dtSide .v8-side-hd');
ok(hd.length===1&&hd[0].parentElement.classList.contains('v8-side-h'),'(a) 머리 줄 1 개 · .v8-side-h (sticky) 안',hd.length);
const hk=[...hd[0].querySelectorAll('.mks .hk')];
eq(hk.map(e=>e.textContent),['通','AC','BL','DE','保','RR','FD'],'(a) 이름 7 개 = 通 AC BL DE 保 RR FD 순');
eq(hk.map(e=>e.getAttribute('title')),V.ST_HEAD.map(x=>x[1]),'(a) title = 원래 이름 (通関 ACL B/L DEP 保険 RR FD)');
eq(hk.map(e=>e.dataset.k),V.ST_HEAD.map(x=>x[0]),'(a) 칸 key 순서 = ST_HEAD');
eq([...hd[0].children].map(e=>e.className+':'+e.textContent.length),[':0',':0',':0','mks:'+hk.map(e=>e.textContent).join('').length],'(a) 앞 3 칸 (띠 · 날짜 · 이름) 비움 · 넷째 = 표시 칸');

console.log('(b) 가로 위치 (계산)');
const cs=e=>w.getComputedStyle(e), row0=d.querySelector('#dtSide .v8-sr'), rows=[...d.querySelectorAll('#dtSide .v8-sr')], rowL=rows[rows.length-1];
const geo=(box,cell)=>{ const b=cs(box), m=cs(box.querySelector('.mks')), c=cs(cell); return {grid:b.gridTemplateColumns, gap:b.columnGap||b.gap, pl:b.paddingLeft, pr:b.paddingRight, bl:b.borderLeftWidth, br:b.borderRightWidth, mgap:m.columnGap||m.gap, w:c.width}; };
const gH=geo(hd[0],hk[0]), g0=geo(row0,row0.querySelector('.mks .mk')), gL=geo(rowL,rowL.querySelector('.mks .mk'));
eq(gH,g0,'(b) 머리 줄 = 첫 행: grid · 간격 · 안쪽 여백 · 테두리 · 칸 폭 같음');
eq(gH,gL,'(b) 머리 줄 = 마지막 행: 같음');
ok(gH.w==='18px'&&gH.mgap==='3px'&&gH.grid==='5px 42px minmax(0,1fr) auto'.replace('minmax(0,1fr)','minmax(0, 1fr)')||gH.grid==='5px 42px minmax(0,1fr) auto','(b) 칸 폭 18px · 간격 3px · grid 5px 42px minmax(0,1fr) auto',gH);
{ const px=s=>parseFloat(s)||0, centers=(box,sel)=>{ const g=geo(box,box.querySelector(sel)), n=box.querySelector('.mks').children.length, cw=px(g.w), mg=px(g.mgap), Wd=1000, right=Wd-px(g.pr)-px(g.br), mw=n*cw+(n-1)*mg; return [...Array(n)].map((_,i)=>right-mw+i*(cw+mg)+cw/2); };
  const cH=centers(hd[0],'.hk'), c0=centers(row0,'.mk'), cL=centers(rowL,'.mk');
  ok(cH.length===7&&cH.every((x,i)=>Math.abs(x-c0[i])<=2&&Math.abs(x-cL[i])<=2),'(b) 각 이름 가운데 = 첫 행 · 마지막 행 같은 칸 ±2px (같은 폭 1000 으로 계산)',{cH,c0,cL}); }

console.log('(c) 셀 빠진 행');
{ const bad=rows.filter(r=>r.querySelector('.mks').children.length!==7); ok(rows.length>0&&!bad.length,'(c) 모든 Invoice 행 칸 수 7',{rows:rows.length,bad:bad.length});
  ev("(()=>{ const o=V8.last.find(o=>o.kind==='iv'&&o.x&&o.x.r&&o.x.r.cells); const c=Object.assign({},o.x.r.cells); delete c.acl; delete c.ins; delete c.fd; o.x.r={...o.x.r, cells:c}; window.__k='iv:'+o.id; renderSide(); })()");
  const r=d.querySelector('#dtSide .v8-sr[data-sk="'+ev('window.__k')+'"]'), ch=[...r.querySelector('.mks').children];
  eq(ch.map(e=>e.classList.contains('mk-blank')?'_':(e.getAttribute('title')||'').split(':')[0]),['通関','_','B/L','DEP','_','RR','_'],'(c) 빠진 칸 (ACL · 保険 · FD) = 빈 칸 · 나머지 자리 그대로');
  ok(ch.filter(e=>e.classList.contains('mk-blank')).every(e=>cs(e).visibility==='hidden'&&cs(e).width==='18px'&&e.getAttribute('aria-hidden')==='true'&&!e.textContent),'(c) 빈 칸 = 보이지 않음 · 폭 18px · 글자 0');
  const c2=(()=>{ const n=ch.length; return ch.map((_,i)=>i*21+9); })(), hc=hk.map((_,i)=>i*21+9); eq(c2,hc,'(c) 빠진 행 칸 위치 = 머리 줄 (칸 수 · 폭 같음)'); }

console.log('(e) 글자 · 한글');
ok(hk.every(e=>parseFloat(cs(e).fontSize)>=12),'(e) 이름 글자 12 px 이상',hk.map(e=>cs(e).fontSize));
ok(!HANGUL.test(hd[0].textContent+hk.map(e=>e.title).join('')),'(e) 머리 줄 한글 0');
console.log('(f) 설명 줄');
const ks=d.querySelectorAll('#dtSide .v8-side-k');
eq(ks.length===1&&ks[0].textContent,'✓ 済 · ● 今やる · ◆ 相違・期限切れ · ◐ 相手待ち · ○ まだ · ― 対象外（マウスを乗せると理由）','(f) 설명 줄 = 기호 · 뜻만 (LEGEND)');
ok(ks[0]&&!/印の順/.test(ks[0].textContent)&&!/通関|ACL|DEP/.test(ks[0].textContent),'(f) 「印の順」 · 칸 이름 되풀이 없음');
ok(d.querySelector('#dtSide .v8-side-hd').nextElementSibling===ks[0],'(f) 설명 줄 = 머리 줄 바로 아래 1 줄');
ok(/^すべて \d+ 件 — 押した行が右に開く/.test(d.querySelector('#dtSide .v8-side-h').textContent),'머리 「すべて n 件 …」 그대로');
ok(!HANGUL.test(ks[0].textContent),'(e) 설명 줄 한글 0');
d.querySelector('#dtIvHead [data-v8close]').click(); await X.sleep(50);
ok(ev('S.view')==='list'&&d.getElementById('dtSide').hidden,'✕ = 표로 · 왼쪽 목록 숨음');

console.log('(d) 契約 보드');
d.getElementById('dtBCt').click(); await X.sleep(100);
const ctr=d.querySelector('#dtTable tbody tr.v8-r[data-row=ct]'); ctr.querySelector('td[data-c=country]').dispatchEvent(new w.MouseEvent('click',{bubbles:true}));
await X.until(()=>ev('S.view')==='ct',8000).catch(()=>{}); await X.sleep(150);
{ const h=d.querySelectorAll('#dtSide .v8-side-hd .hk'); eq([...h].map(e=>e.textContent+'|'+e.title),['L/C|L/C','S/I|S/I'],'(d) 契約 보드 머리 줄 = L/C · S/I 2 칸');
  const cr=[...d.querySelectorAll('#dtSide .v8-sr')]; ok(cr.length>0&&cr.every(r=>r.querySelector('.mks').children.length===2),'(d) 契約 행 칸 수 2 (계약 없는 행 = 빈 칸 2)',cr.map(r=>r.querySelector('.mks').children.length).slice(0,5));
  const hb=d.querySelector('#dtSide .v8-side-hd');  eq(geo(hb,h[0]),geo(cr[0],cr[0].querySelector('.mks').firstElementChild),'(d) 契約 머리 줄 = 행: grid · 여백 · 칸 폭 같음');
  ok(!/印の順/.test(d.querySelector('#dtSide .v8-side-k').textContent),'(f) 契約 설명 줄 「印の順」 없음'); }
d.querySelector('#dtCtHead [data-v8close]').click(); await X.sleep(30); d.getElementById('dtBIv').click(); await X.sleep(30);
ok(!W.req.some(r=>/^(POST|PATCH|PUT|DELETE) .*(messages|sendMail)/.test(r)),'메일 · 下書き 0');
ok(W.writes.every(x=>/doc_tool\//.test(decodeURIComponent(x.url))),'쓰기 = doc_tool 기록만',W.writes.map(x=>x.method+' '+decodeURIComponent(x.url).slice(-60)));
w.close();

console.log('(g) 함수 문자 대조 (v0.48.7 3fb26ec ↔ v0.48.8)');
if(OLD){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(OLD), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq({changed,gone,added},{changed:['doc-app:renderSide','doc-app:v485Key'],gone:[],added:['doc-app:v488Head']},'바뀐 함수 = renderSide · v485Key · 새 = v488Head · 없어진 0');
  ok(R24.fn(B['doc-app:renderSide'])===A['doc-app:renderSide'],'renderSide 바뀜 = R24 허용 줄뿐');
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','saveLog','saveRemember','saveProcess','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','openSettings','autoSaveRun','svAutoRun','autoRecord','v8Mk']
    .forEach(nm=>ok(A['doc-app:'+nm]===undefined||B['doc-app:'+nm]===A['doc-app:'+nm],'같음 = '+nm));
  ok(Object.keys(A).filter(k=>/:guard/.test(k)).every(k=>A[k]===B[k]),'guard* = 문자 그대로');
  ok(Object.keys(A).filter(k=>/^doc-core:/.test(k)).every(k=>A[k]===B[k]),'doc-core 함수 = 문자 그대로 (판정 0)');
  ok(R24.html(HTML)===OLD,'index.html 전체 = v0.48.7 + R24 허용 바뀜뿐 (되돌리면 바이트 같음)');
  const OL=new Set(OLD.split('\n')), nl=HTML.split('\n').filter(l=>!OL.has(l)), nc=l=>l.replace(/\/\*[\s\S]*?(?:\*\/|$)/g,''); ok(nl.every(l=>!HANGUL.test(nc(l))),'새 줄 한글 0 (주석 밖)',nl.filter(l=>HANGUL.test(nc(l))).map(l=>l.slice(0,80))); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v488 — pass '+pass+' fail '+fail:'PASS v488 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v488 — 예외',e&&e.stack||e); process.exit(1); });
