/* v0.48.1 시험 (지시서 D-00 R4 · 결정 #13 K1~K6) — 가짜 거래처 (example.test · TEST) · 네트워크 없음. node v481.js [html]
   AI相談 창 표시만: 「一緒に送る内容」 見出し = 일본어 (안쪽 이름 next · why · cells … 0 · 보내는 JSON 그대로) · 이유 칸 높이 · 이유 없음 = 빨강
   쓰기 함수 문자 대조 (v0.48 06cabc6 ↔ v0.48.1) — 바뀐 함수 = askLines · urgOpen 만 · 새 함수 0 · 쓰기 함수 그대로
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const X=require('./fake');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };

console.log('버전 · 푸터');
ok((V=>V.ge(V.title(HTML),'0.48.1'))(require('./ver'))&&(V=>(HTML.match(/version:'[\d.]+'/g)||[]).filter(x=>V.ge(x.slice(9,-1),'0.48.1')).length===1)(require('./ver'))&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.48.1 이상 (title · CFG 1 곳) · 푸터 (v0.48.2 = v482.js)');

console.log('쓰기 함수 문자 대조 (v0.48 06cabc6 ↔ v0.48.1)');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','06cabc6:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(old), B=require('./r9').fns(fns(require('./r21').html(HTML)))   /* v0.48.5 (R21): 詳細画面 위 띠 · 印の順 바뀜은 먼저 되돌림 (v485.js) */
  , changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined);
  ok(JSON.stringify(changed)===JSON.stringify(['doc-app:askLines','doc-app:urgOpen'])&&!gone.length&&!added.length,'바뀐 함수 = askLines · urgOpen 만 · 새 · 없어진 함수 0',{changed,gone,added});
  ['askPut','urgentPut','improvePut','urgSend','askSend','askWait','askShow','askBtnGo','askOpen','siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','ptSaveTs','graphMail','mail30Create','chainUpdate','spPut','stateWrite','manDoneWrite','autoRecord','spMoveOld','blChkSave','dropSave','learnSave','graphFetch','spText','spChildren']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  ['guardAsk','guardUrg','guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','guardLearn','guardUndo','askMake','urgMake','judgeIv','todoRow'].forEach(n=>ok(A['doc-core:'+n]===undefined||B['doc-core:'+n]===A['doc-core:'+n],'같음 = '+n));
  const strip=h=>h.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"`])\/\/[^\n]*/g,'$1');
  ok(strip(HTML).split('\n').filter(l=>/method:'PUT'/.test(l)&&!/^async function (?:insHoldPut|idxPut98)\(/.test(l)).length===strip(old).split('\n').filter(l=>/method:'PUT'/.test(l)).length,'PUT 줄 = 전과 같음 (v0.49.1 insHoldPut 은 v491 시험)');
  const core=h=>h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1];
  ok(core(old)===require('./r9').core(core(require('./r21').html(HTML))),'doc-core (판정 · 문지기) = 문자 그대로 (v0.48.2 AUTO_KEY 새 키만 · v482.js)'); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log('화면 — 가짜 세계 (example.test)');
const W=X.world(); const w=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s); const I1=W.bookings[0].cr49f_invoice_no;
ev('DOC.V48.POLL_MS=30');
/* ① 一緒に送る内容 — 見出し = 일본어 · 안쪽 이름 0 */
const card={iv:'TST2611-01', next:'B/L Draft を確認', why:'Draft 到着', due:'12/05', more:['A','B'], contract:'TEST-CT-01', etd:'2026-12-04', cells:['通関: 済','ACL: 相違'], row:'B/L チェック', line:'✗ Consignee', lc_quote:'TO ORDER', source:'46A', bl_near:'TO ORDER OF', cls:'order', file:'TEST_BL.pdf', zzz:'x'};
w.__card=card; ev('askOpen({scope:"iv", iv:"TST2611-01", tab:"bl", card:window.__card})'); await X.sleep(5);
const det=d.querySelector('#dtModalBox details'); ok(!!det,'一緒に送る内容 (details) 있음');
const heads=[...det.querySelectorAll('div > span.dt-note')].map(s=>s.textContent);
ok(JSON.stringify(heads)===JSON.stringify(['次にやること','理由','期限','ほかにやること','契約','ETD','段階','行','判定','L/C の文','出所','B/L のいちばん近い文','種類','ファイル','その他']),'見出し = 일본어 (모르는 이름 = その他)',heads);
const dt=det.textContent;
ok(!/\b(next|why|due|more|contract|cells|row|line|lc_quote|source|bl_near|cls|file|zzz)\b/.test(dt),'안쪽 이름 (next · why · cells …) 화면에 0',dt.slice(0,300));
ok(/通関: 済/.test(dt)&&/ACL: 相違/.test(dt)&&det.querySelectorAll('br').length>=2,'목록 = 줄 바꿈 (값 그대로)');
w.__card2={iv:'TST2611-01', why:'<b>x</b>'}; ev('askOpen({scope:"iv", iv:"TST2611-01", tab:"", card:window.__card2})'); await X.sleep(5);
ok(!d.querySelector('#dtModalBox details b')&&/<b>x<\/b>/.test(d.querySelector('#dtModalBox details').textContent),'값 = 이스케이프 (태그 0)');
ev('closeModal()');
/* ② 보내는 JSON = card 그대로 (영어 이름 그대로 · 화면만 일본어) */
const putsOf=()=>W.writes.filter(x=>x.method==='PUT'&&/_actions\/ask\//.test(decodeURIComponent(x.url)));
ev('askOpen({scope:"iv", iv:"'+I1+'", tab:"", card:askCardIv("'+I1+'")})'); await X.sleep(5);
d.getElementById('dtAskQ').value='[TEST] 次は何ですか'; d.getElementById('dtAskSend').click();
await X.until(()=>putsOf().length===1);
const pb=putsOf()[0], body=JSON.parse(typeof pb.body==='string'?pb.body:await pb.body.text());
ok(body.card&&body.card.iv===I1&&!Object.keys(body.card).some(k=>/[^\x00-\x7f]/.test(k)),'보내는 card = 안쪽 이름 그대로 (엔진 쪽 변화 0)',Object.keys(body.card||{}));
ok(/^0\.(?:48\.[1-9]\d*|49(?:\.\d+){1,2})$/.test(body.tool_version),'질문 JSON 판 = 0.48.1 이상',body.tool_version);
/* ③ 이유 칸 · 이유 없음 = 빨강 · 다시 누르면 지움 */
const urgPuts=()=>W.writes.filter(x=>x.method==='PUT'&&/_actions\/(?:urgent|improve)\//.test(decodeURIComponent(x.url)));
const n0=urgPuts().length, wq=W.writes.length;
d.getElementById('dtAskUrgent').click(); await X.sleep(5);
const inp=d.getElementById('dtUrgReason'); ok(inp&&/height:\s*34px/.test(inp.getAttribute('style')||'')&&/font-size:\s*14px/.test(inp.getAttribute('style')||''),'이유 칸 높이 34 px · 글자 14 px');
d.getElementById('dtUrgGo').click(); await X.sleep(5);
const st=d.getElementById('dtUrgSt');
ok(/理由を 1 行で/.test(st.textContent)&&/dt-c-diff/.test(st.className)&&W.writes.length===wq,'이유 없음 = 빨강 경고 · 쓰기 0',st.className);
inp.value='[TEST] 今日 CUT の S/I が開けない'; d.getElementById('dtUrgGo').click();
ok(!/dt-c-diff/.test(st.className),'이유 넣고 다시 = 빨강 지움',st.className);
await X.until(()=>urgPuts().length===n0+1); await X.until(()=>/急ぎ依頼を受け付けました/.test(st.textContent));
ok(!/dt-c-diff/.test(st.className)&&/管理者が確認します/.test(st.textContent),'접수 글 = 보통 색');
const ub=urgPuts()[n0], b1=JSON.parse(typeof ub.body==='string'?ub.body:await ub.body.text());
ok(b1.kind==='urgent_request'&&b1.reason==='[TEST] 今日 CUT の S/I が開けない'&&/^0\.(?:48\.[1-9]\d*|49(?:\.\d+){1,2})$/.test(b1.tool_version),'급한 의뢰 JSON (이유 · 판)',b1);
/* ④ 화면 글자 한글 0 (새 見出し) */
const hj=/[가-힣]/; ok(!hj.test((HTML.match(/const ASK_CARD_JA = \{[^\n]*\};/)||[''])[0])&&!!(HTML.match(/const ASK_CARD_JA = \{[^\n]*\};/)),'ASK_CARD_JA 한글 0');
ev('closeModal()');
console.log((fail?'FAIL':'PASS')+' v481 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })().catch(e=>{ console.log('FAIL v481 —',e&&e.stack||e); process.exit(1); });
