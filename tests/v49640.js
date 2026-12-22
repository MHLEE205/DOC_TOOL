/* v0.49.6.40 시험 (지시서 D-00 R95 · 결정 #52 · #20) — 가짜 값만 (TESTIV01 · TESTIV02 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.40 · 푸터 ✦ · r95 로 되돌리면 v0.49.6.39 (c722322) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0 · 문구
   (a) fdLatestLoad — 성공 · 404 = 옛 판과 같음 · 실패 = 값 {} (옛 판과 같음) + S.fdLatestErr · 1 분 안 = 다시 읽지 않음 · 1 분 뒤 = 다시 읽음 (옛 판 = {} 를 계속 · 재현) · 부르는 곳 2
   (b) chainActiveLoad — 목록 실패 · 一部 실패 = 값 옛 판과 같음 + S.chainErr (건수) · 다음 부름 = 다시 읽어 지움
   (c) blLatestLoad · blPrevLoad · blTabHtml · blTabAfter — 실패 = 값 옛 판과 같음 (null) + 赤 1 行 · blPrevLoad 1 분 뒤 다시 읽음 (옛 판 = null 계속)
   (d) loadAclLocal · aclOlderLoad · aclNg40 — 실패 = 값 옛 판과 같음 (전체照合) + 赤 1 行 (ACL タブ · 목록 위) · aclOlderLoad 1 분 뒤 다시 읽음
   (e) mailDoneLoad — 실패 = MAILD.done 옛 판과 같음 + MAILD.err · 1 분 뒤 다시 읽음 (옛 판 = 다시 안 읽음 · 재현)
   (f) ng40Html · v8Top · renderTodo — 실패 없음 = '' (옛 판과 같은 HTML) · 실패 = 맨 위 赤 (cpBanner 다음)
   (g) 전수 grep — .catch(()=>[]/null) 18 곳 · 말 없는 try/catch 23 곳 = 보고서 표 (새 곳 = FAIL) · 옛 판에서 없어진 것 = 이번 8 곳
   (h) 使い方 m30 (tool v0.49.6.40)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.41 (R96): R96 바뀜 되돌림 */
const R95=require('./r95');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('c722322','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.40<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.40'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.40 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R95.html(HTML)===OLD,'r95 로 되돌리면 v0.49.6.39 (c722322) 와 바이트 같음');
ok(!HG.test(R95.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclOlderLoad','doc-app:aclTabHtml','doc-app:blLatestLoad','doc-app:blPrevLoad','doc-app:blTabAfter','doc-app:blTabHtml','doc-app:chainActiveLoad','doc-app:fdLatestLoad','doc-app:loadAclLocal','doc-app:mailDoneLoad','doc-app:renderIvTable','doc-app:renderTodo','doc-app:v8Top'],'바뀐 함수 = 읽기 7 · 부르는 곳 (renderIvTable · renderTodo · blTabAfter) · 화면 (aclTabHtml · blTabHtml · v8Top)');
  eq(added,['doc-app:aclNg40','doc-app:ng40Html'],'새 함수 = aclNg40 · ng40Html (화면의 赤 1 行)'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainLoad|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|dropLoad|blSave|blRecord|blChkSave|insSave\w*|insHoldSave|insHoldPut|insHoldBind|lrnPut|lrnOld|learnPut|siEditField|siRun|stateWrite|fdcRun)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (fdRun · aclAutoDraftRun · blSave · chainUpdate · mailDraftLog · spPut 포함)'); }
else ok(false,'c722322 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49640;
ok(V&&V.RETRY_MS===60000&&/「↻ 更新」を押してください$/.test(V.FD)&&/「なし」ではありません/.test(V.BLPREV)&&/全体照合の結果で表示しています/.test(V.ACL)&&/「下書き作成済」が出ていないことがあります/.test(V.MAIL),'문구 (실제 버튼 「↻ 更新」 · 다시 열기 · 1 분)');
ok((HTML.match(/REFRESH_BTN:'↻ 更新'/g)||[]).length===1,'「↻ 更新」 = 실제 버튼 이름');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq(DOC.ng40('CHAIN',{n:2, e:'SP 429'}),'チェックの流れ（鎖）の記録 2 件を読めませんでした — 少し待って 「↻ 更新」を押してください（SP 429）','ng40 一部 = 건수 + 이유');
eq(DOC.ng40('FD',{e:'Graph 503', n:0}),V.FD+'（Graph 503）','ng40 = 이유');
eq(DOC.ng40('BLPREV',{e:'x', n:3}),V.BLPREV+'（x）','ng40 _N 없는 문구 = 그 문구');
ok(DOC.er40(new SyntaxError('x'))==='形が違う'&&DOC.er40(new Error('SP 429'))==='SP 429','er40 (형 다름 · 이유)');
ok(!DOC.due40(null)&&!DOC.due40({at:1000},1000+59999)&&DOC.due40({at:1000},1000+60000),'due40 = 1 분');

/* ─ 가짜 SharePoint (경로 → 차례대로 값 · Error = throw · undefined = 404) ─ */
const mkSp=plan=>{ const calls=[]; const take=p=>{ calls.push(p); const q=plan[p]||[]; const x=q.length>1?q.shift():q[0]; if(x instanceof Error) throw x; return x===undefined?null:x; };
  return {calls, spChildren:async p=>take('LS:'+p), spText:async p=>take(p)}; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const src=names.filter(n=>M['doc-app:'+n]).map(n=>M['doc-app:'+n]).join('\n');
  return new Function(...K, src+'\nreturn {'+names.filter(n=>M['doc-app:'+n]).join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mapLimitOf=h=>new Function('return '+fnMap(h)['doc-app:mapLimit'])();
const strip=S=>{ const o=Object.assign({}, S); Object.keys(o).filter(k=>/Err$/.test(k)).forEach(k=>delete o[k]); return o; };
const ERRS=['SP 429','Graph 503','Failed to fetch'];

(async()=>{
console.log('(a) fdLatestLoad — FD 確認の結果 (今日やること の印)');
const FDD=DOC.V21.FD_DIR.replace(/\/$/,''), FDL=[{name:'TESTIV01_20261216-010000_d2_h0123abcd.json'},{name:'TESTIV01_20261216-020000_d0.json'},{name:'TESTIV02_20261216-010000_d1.json'},{name:'readme.txt'}];
const mkFd=(h, ls, S0)=>{ const sp=mkSp({['LS:'+FDD]:ls}), S=Object.assign({}, S0||{}); return {S, calls:sp.calls, F:appFns(h, ['fdLatestLoad'], {S, DOC:core(h), spChildren:sp.spChildren})}; };
{ const E=mkFd(HTML,[FDL]), O=mkFd(OLD,[FDL]); eq(await E.F.fdLatestLoad(), await O.F.fdLatestLoad(), '성공 = 옛 판과 같은 값'); ok(!E.S.fdLatestErr,'성공 = 赤 0'); const n=E.calls.length; await E.F.fdLatestLoad(); ok(E.calls.length===n,'성공 뒤 = 다시 읽지 않음 (지금처럼)'); }
{ const E=mkFd(HTML,[undefined]), O=mkFd(OLD,[undefined]); eq(await E.F.fdLatestLoad(), await O.F.fdLatestLoad(), '404 = {} (옛 판과 같음)'); ok(!E.S.fdLatestErr,'404 = 赤 0'); }
for(const err of ERRS){
  const E=mkFd(HTML,[new Error(err), FDL]), O=mkFd(OLD,[new Error(err), FDL]); const a=await E.F.fdLatestLoad(), b=await O.F.fdLatestLoad();
  eq(a, b, '실패 ('+err+') = 값 {} (옛 판 실패 때와 같음 · 印 없음)'); ok(E.S.fdLatestErr&&E.S.fdLatestErr.e===err,'실패 = S.fdLatestErr (이유)',E.S.fdLatestErr);
  const n=E.calls.length; await E.F.fdLatestLoad(); ok(E.calls.length===n,'1 분 안 = 다시 읽지 않음 (Graph 를 두드리지 않음 · fdRun 이 불러도 {} = 옛 판과 같음)');
  E.S.fdLatestErr.at-=60001; const c=await E.F.fdLatestLoad(); ok(c.TESTIV01&&c.TESTIV01.diff===0&&c.TESTIV02.diff===1&&!E.S.fdLatestErr,'1 분 뒤 = 다시 읽어 성공 · 赤 지움 (굳힘 0)',c);
  const m=O.calls.length; await O.F.fdLatestLoad(); ok(O.calls.length===m&&JSON.stringify(O.S.fdLatest)==='{}','옛 판 = {} 를 계속 (다시 읽지 않음 · 재현)'); }
{ const E=mkFd(HTML,[new Error('SP 429'), new Error('SP 503')]); await E.F.fdLatestLoad(); E.S.fdLatest.TESTIV09={diff:1, session:true}; E.S.fdLatestErr.at-=60001; await E.F.fdLatestLoad();
  ok(E.S.fdLatest.TESTIV09&&E.S.fdLatestErr&&E.S.fdLatestErr.e==='SP 503','다시 읽기도 실패 = 이 창에서 더한 값 (fdRun) 을 지우지 않음 · 이유 새로'); }
{ const r=B['doc-app:renderIvTable'], t=B['doc-app:renderTodo'];
  ok(r.indexOf("if(S.fdLatest===undefined||DOC.due40(S.fdLatestErr)) fdLatestLoad().then(()=>render())")>=0&&t.indexOf("if(S.fdLatest===undefined||DOC.due40(S.fdLatestErr)) fdLatestLoad().then(()=>renderTodo())")>=0,'부르는 곳 2 (표 · 今日やること) = 1 분 뒤 다시 읽음');
  ok(B['doc-app:fdRun']===A['doc-app:fdRun']&&/await fdLatestLoad\(\)/.test(B['doc-app:fdRun']),'fdRun (쓰기) = 글자 그대로 (실패 때 받는 값 {} = 옛 판과 같음)'); }

console.log('(b) chainActiveLoad — 鎖');
const CHD=DOC.OUT_ROOT+DOC.V40.DIR.replace(/\/$/,''), CHR=iv=>JSON.stringify({schema:'chain/1', invoice:iv, rows:[]});
const BK=[{cr49f_invoice_no:'TESTIV01'},{cr49f_invoice_no:'TESTIV02'}], CHL=[{name:'TESTIV01.json', file:{}},{name:'TESTIV02.json', file:{}}];
const mkCh=(h, plan, S0)=>{ const sp=mkSp(plan), S=Object.assign({bk:BK, chain:{}, loadSeq:1}, S0||{}), log=[]; const D=core(h);
  return {S, log, calls:sp.calls, F:appFns(h, ['chainActiveLoad'], {S, DOC:D, spChildren:sp.spChildren, spText:sp.spText, mapLimit:mapLimitOf(h), v29NeedIv:()=>true, renderSoon:()=>log.push('renderSoon')})}; };
const chPlan=(ls, f1, f2)=>({['LS:'+CHD]:ls, [DOC.chainPath('TESTIV01')]:f1||[CHR('TESTIV01')], [DOC.chainPath('TESTIV02')]:f2||[CHR('TESTIV02')]});
{ const E=mkCh(HTML, chPlan([CHL])), O=mkCh(OLD, chPlan([CHL])); await E.F.chainActiveLoad(1); await O.F.chainActiveLoad(1); eq(E.S.chain, O.S.chain, '성공 = 옛 판과 같은 S.chain'); eq(E.log, O.log, '성공 = 같은 그리기'); ok(!E.S.chainErr,'성공 = 赤 0'); }
{ const E=mkCh(HTML, chPlan([undefined])), O=mkCh(OLD, chPlan([undefined])); await E.F.chainActiveLoad(1); await O.F.chainActiveLoad(1); eq([E.S.chain, E.log], [O.S.chain, O.log], '404 = 옛 판과 같음'); ok(!E.S.chainErr,'404 = 赤 0'); }
for(const err of ERRS){ const E=mkCh(HTML, chPlan([new Error(err), CHL])), O=mkCh(OLD, chPlan([new Error(err), CHL])); await E.F.chainActiveLoad(1); await O.F.chainActiveLoad(1);
  eq(E.S.chain, O.S.chain, '목록 실패 ('+err+') = S.chain 옛 판과 같음 (빈 값으로 기억 0)'); ok(E.S.chainErr&&E.S.chainErr.e===err&&E.S.chainErr.n===0,'목록 실패 = S.chainErr',E.S.chainErr); ok(!O.S.chainErr,'옛 판 = 알림 0 (재현)');
  await E.F.chainActiveLoad(1); ok(!E.S.chainErr&&E.S.chain.TESTIV01&&E.S.chain.TESTIV02,'다음 부름 = 다시 읽어 성공 · 赤 지움'); }
{ const P=()=>chPlan([CHL], [new Error('SP 503'), CHR('TESTIV01')]); const E=mkCh(HTML, P()), O=mkCh(OLD, P()); await E.F.chainActiveLoad(1); await O.F.chainActiveLoad(1);
  eq(E.S.chain, O.S.chain, '一部 실패 = 값 옛 판과 같음 (읽은 것 · 못 읽은 것은 기억 0)'); ok(E.S.chainErr&&E.S.chainErr.n===1&&E.S.chainErr.e==='SP 503','一部 = 건수 1',E.S.chainErr);
  await E.F.chainActiveLoad(1); ok(!E.S.chainErr&&E.S.chain.TESTIV01,'다음 부름 = 못 읽은 것만 다시 읽음'); }
{ const E=mkCh(HTML, chPlan([CHL], ['{bad'])); await E.F.chainActiveLoad(1); ok(E.S.chainErr&&E.S.chainErr.e==='形が違う'&&E.S.chain.TESTIV01===undefined,'형 다름 = 「形が違う」 · 기억 0'); }
{ const E=mkCh(HTML, chPlan([new Error('SP 429')]), {loadSeq:2}); await E.F.chainActiveLoad(1); ok(!E.S.chainErr,'옛 읽기 (seq 다름) = 赤 0 (지금 화면 아님)'); }

console.log('(c) blLatestLoad · blPrevLoad — 保存した B/L 照合 · 前回の照合');
const BLD=DOC.BL_RESULT_DIR.replace(/\/$/,''), BLN='TESTIV01_20261216-010000.json', BLL=[{name:BLN, file:{}}], BLR=JSON.stringify({schema:'bl/1', invoice:'TESTIV01', verdict:'一致', at:'2026-12-16T01:00:00Z'});
const mkBl=(h, plan, S0)=>{ const sp=mkSp(plan), S=Object.assign({bk:BK, loadSeq:1}, S0||{}), log=[];
  return {S, log, calls:sp.calls, F:appFns(h, ['blLatestLoad','blPrevLoad'], {S, DOC:core(h), spChildren:sp.spChildren, spText:sp.spText, mapLimit:mapLimitOf(h), v29NeedIv:()=>true, renderSoon:()=>log.push('renderSoon')})}; };
const blPlan=(ls, f)=>({['LS:'+BLD]:ls, [DOC.BL_RESULT_DIR+BLN]:f||[BLR]});
{ const E=mkBl(HTML, blPlan([BLL])), O=mkBl(OLD, blPlan([BLL])); await E.F.blLatestLoad(1); await O.F.blLatestLoad(1); eq(E.S.blPrev, O.S.blPrev, 'blLatestLoad 성공 = 옛 판과 같음'); ok(!E.S.blLatestErr,'성공 = 赤 0'); }
{ const E=mkBl(HTML, blPlan([undefined])), O=mkBl(OLD, blPlan([undefined])); await E.F.blLatestLoad(1); await O.F.blLatestLoad(1); eq([E.S.blPrev, E.log], [O.S.blPrev, O.log], 'blLatestLoad 404 = 옛 판과 같음'); ok(!E.S.blLatestErr,'404 = 赤 0'); }
for(const err of ERRS){ const E=mkBl(HTML, blPlan([new Error(err), BLL])), O=mkBl(OLD, blPlan([new Error(err), BLL])); let te='', to='';
  await E.F.blLatestLoad(1).catch(e=>{ te=e.message; }); await O.F.blLatestLoad(1).catch(e=>{ to=e.message; });
  ok(te===err&&to===err,'blLatestLoad 목록 실패 ('+err+') = 던짐 (옛 판과 같음 · loadAll 이 받음)'); eq(E.S.blPrev, O.S.blPrev, '실패 = 값 옛 판과 같음'); ok(E.S.blLatestErr&&E.S.blLatestErr.e===err,'실패 = S.blLatestErr');
  await E.F.blLatestLoad(1); ok(!E.S.blLatestErr&&E.S.blPrev.TESTIV01,'다음 부름 = 다시 읽어 성공 · 赤 지움'); }
{ const E=mkBl(HTML, blPlan([BLL], [new Error('SP 503'), BLR])), O=mkBl(OLD, blPlan([BLL], [new Error('SP 503'), BLR])); await E.F.blLatestLoad(1); await O.F.blLatestLoad(1);
  eq(E.S.blPrev, O.S.blPrev, 'blLatestLoad 一部 실패 = 값 옛 판과 같음 (기억 0)'); ok(E.S.blLatestErr&&E.S.blLatestErr.n===1,'一部 = 건수 1'); }
/* blPrevLoad */
{ const E=mkBl(HTML, blPlan([BLL])), O=mkBl(OLD, blPlan([BLL])); eq(await E.F.blPrevLoad('TESTIV01'), await O.F.blPrevLoad('TESTIV01'), 'blPrevLoad 성공 = 옛 판과 같음'); ok(!(E.S.blPrevErr||{}).TESTIV01,'성공 = 赤 0');
  eq(await E.F.blPrevLoad('TESTIV02'), await O.F.blPrevLoad('TESTIV02'), 'blPrevLoad 이 Invoice 없음 = null (옛 판과 같음)'); ok(!E.S.blPrevErr.TESTIV02,'없음 = 赤 0'); }
for(const [ls, f, why] of [[[new Error('SP 429'), BLL], null, 'SP 429'], [[BLL], [new Error('Graph 503'), BLR], 'Graph 503'], [[BLL], ['{bad', BLR], '形が違う']]){
  const E=mkBl(HTML, blPlan(ls.slice(), f&&f.slice())), O=mkBl(OLD, blPlan(ls.slice(), f&&f.slice())); const a=await E.F.blPrevLoad('TESTIV01'), b=await O.F.blPrevLoad('TESTIV01');
  ok(a===null&&b===null,'blPrevLoad 실패 ('+why+') = null (옛 판 실패 때와 같은 값 · 「なし」)'); ok(E.S.blPrevErr.TESTIV01&&E.S.blPrevErr.TESTIV01.e===why,'실패 = S.blPrevErr[iv] (이유)',E.S.blPrevErr);
  const n=E.calls.length; await E.F.blPrevLoad('TESTIV01'); ok(E.calls.length===n,'1 분 안 = 다시 읽지 않음');
  E.S.blPrevErr.TESTIV01.at-=60001; const c=await E.F.blPrevLoad('TESTIV01'); ok(c&&c.rec&&c.rec.verdict==='一致'&&!E.S.blPrevErr.TESTIV01,'1 분 뒤 = 다시 읽어 성공 · 赤 지움 (굳힘 0)',c);
  const m=O.calls.length; await O.F.blPrevLoad('TESTIV01'); ok(O.calls.length===m&&O.S.blPrev.TESTIV01===null,'옛 판 = null 을 계속 (재현)'); }
{ const h=B['doc-app:blTabHtml'], t=B['doc-app:blTabAfter'];
  ok(h.indexOf(`if(S.blPrevErr&&S.blPrevErr[r.iv]) body+='<div class="av-concl av-ng" id="dtBlPrev40">'+esc(DOC.ng40('BLPREV', S.blPrevErr[r.iv]))+'</div>';`)>=0&&h.indexOf('dtBlPrev40')<h.indexOf('id="dtBlPrev"'),'blTabHtml = 「前回の照合」 바로 위 赤 1 行 (「なし」 과 다르게)');
  ok(/S\.blPrev\[r\.iv\]===undefined\|\|DOC\.due40\(S\.blPrevErr&&S\.blPrevErr\[r\.iv\]\)\) blPrevLoad\(r\.iv\)/.test(t),'blTabAfter = 1 분 뒤 열면 다시 읽음');
  eq(R95.html(h), A['doc-app:blTabHtml'], 'blTabHtml 그 밖 = 옛 판 그대로'); eq(R95.html(t), A['doc-app:blTabAfter'], 'blTabAfter 그 밖 = 옛 판 그대로'); }

console.log('(d) loadAclLocal · aclOlderLoad · aclNg40 — この TOOL の ACL 照合結果');
const ACD=DOC.OUT_ROOT+'acl', AN1='TESTIV01_20261216-020000.json', AN0='TESTIV01_20261216-010000.json', AN2='TESTIV02_20261216-020000.json';
const ACL_L=[{name:AN1, file:{}},{name:AN0, file:{}},{name:AN2, file:{}}], ARES=n=>JSON.stringify({verdict:'一致', n});
const aPlan=(ls, f1, f2, f0)=>({['LS:'+ACD]:ls, [ACD+'/'+AN1]:f1||[ARES(1)], [ACD+'/'+AN2]:f2||[ARES(2)], [ACD+'/'+AN0]:f0||[ARES(0)]});
const mkAcl=(h, plan, S0)=>{ const sp=mkSp(plan), S=Object.assign({bk:BK, acl:{runId:'全体 20261215-000000'}}, S0||{}), log=[];
  return {S, log, calls:sp.calls, F:appFns(h, ['loadAclLocal','aclOlderLoad','aclNg40'], {S, DOC:core(h), spChildren:sp.spChildren, spText:sp.spText, mapLimit:mapLimitOf(h), esc, renderSoon:()=>log.push('renderSoon')})}; };
{ const E=mkAcl(HTML, aPlan([ACL_L])), O=mkAcl(OLD, aPlan([ACL_L])); await E.F.loadAclLocal(); await O.F.loadAclLocal(); eq(strip(E.S), strip(O.S), '성공 = 옛 판과 같은 S (aclLocal · aclNames …)'); ok(E.S.aclLocalErr===null,'성공 = 赤 0'); eq(E.F.aclNg40('TESTIV01'),'','성공 = ACL タブ 赤 0'); }
{ const E=mkAcl(HTML, aPlan([undefined])), O=mkAcl(OLD, aPlan([undefined])); await E.F.loadAclLocal(); await O.F.loadAclLocal(); eq(strip(E.S), strip(O.S), '404 = 옛 판과 같음'); ok(E.S.aclLocalErr===null,'404 = 赤 0'); }
for(const err of ERRS){ const E=mkAcl(HTML, aPlan([new Error(err)])), O=mkAcl(OLD, aPlan([new Error(err)])); await E.F.loadAclLocal(); await O.F.loadAclLocal();
  eq(strip(E.S), strip(O.S), '목록 실패 ('+err+') = 값 옛 판과 같음 (aclLocal {} → 全体照合)'); ok(E.S.aclLocalErr&&E.S.aclLocalErr.e===err&&E.S.aclLocalErr.n===0,'실패 = S.aclLocalErr {e, n:0}',E.S.aclLocalErr); ok(O.S.aclLocalErr===err,'옛 판 = 글만 남김 (화면 0 · 재현)');
  ok(E.F.aclNg40('TESTIV02').indexOf('<div class="av-concl av-ng" id="dtAcl40">'+esc(V.ACL)+'（'+esc(err)+'）</div>')===0,'목록 실패 = 모든 Invoice 의 ACL タブ 赤 1 行'); }
{ const E=mkAcl(HTML, aPlan([new Error('SP 429'), ACL_L])); await E.F.loadAclLocal(); await E.F.loadAclLocal(); ok(E.S.aclLocalErr===null,'다음 읽기 (↻ 更新 · loadAll) = 성공 · 赤 지움'); }
{ const P=()=>aPlan([ACL_L], [new Error('SP 503'), ARES(1)]); const E=mkAcl(HTML, P()), O=mkAcl(OLD, P()); await E.F.loadAclLocal(); await O.F.loadAclLocal();
  eq(strip(E.S), strip(O.S), '一部 실패 = 값 옛 판과 같음 (못 읽은 IV = 全体照合)'); ok(E.S.aclLocalErr&&E.S.aclLocalErr.n===1&&E.S.aclLocalErr.ivs[0]==='TESTIV01','一部 = 건수 1 · 어느 IV',E.S.aclLocalErr);
  ok(E.F.aclNg40('TESTIV01').indexOf(esc(V.ACL)+'（SP 503）')>0&&E.F.aclNg40('TESTIV02')==='','一部 = 그 IV 의 ACL タブ 만 赤 (다른 IV = 0)'); }
/* aclOlderLoad */
const older=async(h, f0, S0)=>{ const X=mkAcl(h, aPlan([ACL_L], null, null, f0), S0); await X.F.loadAclLocal(); X.F.aclOlderLoad('TESTIV01'); await new Promise(r=>setTimeout(r,5)); return X; };
{ const E=await older(HTML), O=await older(OLD); eq(E.S.aclOld, O.S.aclOld, 'aclOlderLoad 성공 = 옛 판과 같음'); ok(!E.S.aclOldErr.TESTIV01&&E.F.aclNg40('TESTIV01')==='','성공 = 赤 0'); }
for(const [f0, why] of [[[new Error('SP 429'), ARES(0)], 'SP 429'], [['{bad', ARES(0)], '形が違う']]){
  const E=await older(HTML, f0.slice()), O=await older(OLD, f0.slice()); eq(E.S.aclOld, O.S.aclOld, 'aclOlderLoad 실패 ('+why+') = 값 옛 판과 같음 (읽은 것만)');
  ok(E.S.aclOldErr.TESTIV01&&E.S.aclOldErr.TESTIV01.n===1&&E.S.aclOldErr.TESTIV01.e===why,'실패 = S.aclOldErr[iv] (건수 · 이유)',E.S.aclOldErr);
  ok(E.F.aclNg40('TESTIV01').indexOf(esc(DOC.ng40('ACLOLD', E.S.aclOldErr.TESTIV01)))>0,'ACL タブ = 「前の ACL 照合結果 1 件を読めませんでした」');
  const n=E.calls.length; E.F.aclOlderLoad('TESTIV01'); await new Promise(r=>setTimeout(r,5)); ok(E.calls.length===n,'1 분 안 = 다시 읽지 않음');
  E.S.aclOldErr.TESTIV01.at-=60001; const keep=E.S.aclOld.TESTIV01; E.F.aclOlderLoad('TESTIV01'); ok(E.S.aclOld.TESTIV01===keep,'다시 읽는 동안 = 앞의 값 그대로 (null 로 만들지 않음)'); await new Promise(r=>setTimeout(r,5));
  ok(E.S.aclOld.TESTIV01.length===1&&!E.S.aclOldErr.TESTIV01,'1 분 뒤 = 다시 읽어 성공 · 赤 지움 (굳힘 0)',E.S.aclOld.TESTIV01);
  const m=O.calls.length; O.F.aclOlderLoad('TESTIV01'); await new Promise(r=>setTimeout(r,5)); ok(O.calls.length===m&&O.S.aclOld.TESTIV01.length===0,'옛 판 = 빠진 채 계속 (재현)'); }
{ const a=B['doc-app:aclTabHtml']; ok(a.indexOf('body=aclNg40(r.iv)+body;')>a.indexOf('dtAcl87')&&a.indexOf('body=aclNg40(r.iv)+body;')<a.indexOf('dtAclScan'),'aclTabHtml = 맨 위 赤 1 行 (L/C 줄보다 위)'); eq(R95.html(a), A['doc-app:aclTabHtml'], 'aclTabHtml 그 밖 = 옛 판 그대로');
  ok(B['doc-app:aclOf']===A['doc-app:aclOf']&&B['doc-app:aclRedoRun']===A['doc-app:aclRedoRun'],'aclOf · aclRedoRun (결과 고르기) = 글자 그대로'); }

console.log('(e) mailDoneLoad — 下書き作成済');
const MDD=DOC.OUT_ROOT+DOC.MAIL19.DIR.replace(/\/$/,''), ML=[{name:'TESTIV01_hon_20261216-010000.json', file:{}},{name:'TESTIV02_depo_20261216-020000.json', file:{}}];
const mkMail=(h, ls)=>{ const sp=mkSp({['LS:'+MDD]:ls}), MAILD={done:{}, loaded:false}; return {MAILD, calls:sp.calls, F:appFns(h, ['mailDoneLoad'], {MAILD, DOC:core(h), spChildren:sp.spChildren})}; };
{ const E=mkMail(HTML,[ML]), O=mkMail(OLD,[ML]); await E.F.mailDoneLoad(); await O.F.mailDoneLoad(); eq(E.MAILD.done, O.MAILD.done, '성공 = 옛 판과 같은 MAILD.done'); ok(E.MAILD.loaded&&!E.MAILD.err,'성공 = loaded · 赤 0'); }
{ const E=mkMail(HTML,[undefined]), O=mkMail(OLD,[undefined]); await E.F.mailDoneLoad(); await O.F.mailDoneLoad(); eq(E.MAILD.done, O.MAILD.done, '404 = 옛 판과 같음'); ok(E.MAILD.loaded&&!E.MAILD.err,'404 = 赤 0'); }
for(const err of ERRS){ const E=mkMail(HTML,[new Error(err), ML]), O=mkMail(OLD,[new Error(err), ML]); await E.F.mailDoneLoad(); await O.F.mailDoneLoad();
  eq(E.MAILD.done, O.MAILD.done, '실패 ('+err+') = MAILD.done 옛 판과 같음'); ok(!E.MAILD.loaded&&E.MAILD.err&&E.MAILD.err.e===err,'실패 = loaded 굳힘 0 · MAILD.err');
  const n=E.calls.length; await E.F.mailDoneLoad(); ok(E.calls.length===n,'1 분 안 = 다시 읽지 않음');
  E.MAILD.err.at-=60001; await E.F.mailDoneLoad(); ok(E.MAILD.loaded&&!E.MAILD.err&&E.MAILD.done['TESTIV01|acl'],'1 분 뒤 (다음 읽기) = 다시 읽어 성공 · 赤 지움');
  const m=O.calls.length; O.MAILD.err=null; await O.F.mailDoneLoad(); ok(O.calls.length===m&&!Object.keys(O.MAILD.done).length,'옛 판 = 다시 읽지 않음 (재현)'); }
ok(B['doc-app:aclAutoDraftRun']===A['doc-app:aclAutoDraftRun']&&B['doc-app:mailDraftLog']===A['doc-app:mailDraftLog'],'aclAutoDraftRun · mailDraftLog (쓰기) = 글자 그대로');

console.log('(f) ng40Html · v8Top · renderTodo — 표 위의 赤');
{ const S={}, MAILD={done:{}}; const F=appFns(HTML, ['ng40Html'], {S, MAILD, DOC, esc});
  eq(F.ng40Html(), '', '실패 없음 = 아무것도 안 그림 (옛 판과 같은 HTML)');
  S.fdLatestErr={e:'SP 429', at:1}; S.chainErr={e:'SP 503', n:2, at:1}; S.blLatestErr={e:'x', n:0, at:1}; S.aclLocalErr={e:'y', n:0, ivs:[], at:1}; MAILD.err={e:'z', at:1};
  const x=F.ng40Html(); ok(x.indexOf('<div class="dt-card" id="dtNg40">')===0&&(x.match(/class="av-concl av-ng"/g)||[]).length===5,'5 묶음 = 5 줄',x);
  ok(x.indexOf(esc(DOC.ng40('CHAIN', S.chainErr)))>0&&/記録 2 件を読めませんでした/.test(x)&&x.indexOf(esc(V.MAIL))>0,'건수 · 문구'); }
{ const v=B['doc-app:v8Top'], t=B['doc-app:renderTodo'];
  ok(v.indexOf("el.innerHTML=cpBannerHtml()+ng40Html()+")>=0&&t.indexOf("box.innerHTML=cpBannerHtml()+ng40Html()+")>=0,'표 (v8Top) · 今日やること (renderTodo) 맨 위 (cpBanner 다음)');
  eq(R95.html(v), A['doc-app:v8Top'], 'v8Top 그 밖 = 옛 판 그대로'); eq(R95.html(t), A['doc-app:renderTodo'], 'renderTodo 그 밖 = 옛 판 그대로'); eq(R95.html(B['doc-app:renderIvTable']), A['doc-app:renderIvTable'], 'renderIvTable 그 밖 = 옛 판 그대로'); }

console.log('(g) 전수 grep — 같은 꼴 (보고서 표)');
const walkAll=(h, fn)=>{ [...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].forEach(sm=>{ const body=sm[1]; let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022}); }catch(e){ return; } const st=[];
  (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration') st.push(n.id.name); fn(n, st[st.length-1], body); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } if(n.type==='FunctionDeclaration') st.pop(); })(ast); }); };
const RD=/^(spChildren|spText|graphJson)$/;
const catches=h=>{ const out=[]; walkAll(h,(n,f)=>{ if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='catch'&&n.arguments[0]&&n.arguments[0].type==='ArrowFunctionExpression'){
    let o=n.callee.object; while(o&&o.type==='CallExpression'&&o.callee.type==='MemberExpression'&&o.callee.property.name==='then') o=o.callee.object; const a=n.arguments[0], b=a.body, empty=(b.type==='Literal'&&b.value===null)||(b.type==='ArrayExpression'&&!b.elements.length);
    if(o&&o.type==='CallExpression'&&o.callee.type==='Identifier'&&RD.test(o.callee.name)&&!a.params.length&&empty) out.push(f+':'+o.callee.name+':'+(b.type==='Literal'?'null':'[]')); } }); return out; };
const tries=h=>{ const out=[]; const emp=e=>e&&((e.type==='Literal'&&(e.value===null||e.value===''))||(e.type==='ArrayExpression'&&!e.elements.length)||(e.type==='ObjectExpression'&&!e.properties.length));
  const has=n=>{ let f=false; (function w(x){ if(f||!x||typeof x!=='object') return; if(x.type==='CallExpression'&&x.callee.type==='Identifier'&&RD.test(x.callee.name)){ f=true; return; } for(const k in x){ const v=x[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v); } })(n); return f; };
  const silent=b=>b.body.every(s=>(s.type==='ExpressionStatement'&&s.expression.type==='AssignmentExpression'&&emp(s.expression.right))||(s.type==='ReturnStatement'&&(!s.argument||emp(s.argument))));
  walkAll(h,(n,f)=>{ if(n.type==='TryStatement'&&n.handler&&has(n.block)&&silent(n.handler.body)) out.push(f); }); return out; };
const C_NEW=['loadPo:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null','insHoldSave:graphJson:null','insHoldSave:spText:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','learnLoad:spChildren:[]','learnLoad:spChildren:[]','learnLoad:spChildren:[]','loadTodoBase:spText:null','lcCorrectNow:graphJson:null','lcReadNow:graphJson:null','autoTodayLoad:spText:null','autoUndoneLoad:spText:null','spMoveOld:graphJson:null'];
const T_NEW=['scanAiFor','aclAllowLoad','aclAllowLoad','chainLoad','reqNotesLoad','reqNotesLoad','insCfgLoad','lcTextOf','fdTbAi','fdInsAi','dropLoad','cpTrialStatsModal','siLoadSaved','learnLoad','learnLoad','loadState','lcCtx','lcNeedRead','saveLogKeys','saveLogKeys','cpVersions','cpReportsModal','urgSend'];
eq(catches(HTML), C_NEW, '.catch(()=>[] / null) = 18 곳 (보고서 표 #A · 새 곳 = 표에 넣고 나눔 확인)'); eq(tries(HTML), T_NEW, '말 없는 try/catch (읽기) = 23 곳 (보고서 표 #B)');
if(OLD){ const c0=catches(OLD), t0=tries(OLD), gone=t0.slice(); T_NEW.forEach(x=>{ const i=gone.indexOf(x); if(i>=0) gone.splice(i,1); });
  eq(c0.filter(x=>C_NEW.indexOf(x)<0), ['chainActiveLoad:spChildren:null'], '옛 판에서 없어진 .catch = chainActiveLoad 1 곳');
  eq(gone.sort(), ['aclOlderLoad','blLatestLoad','blPrevLoad','chainActiveLoad','fdLatestLoad','loadAclLocal','mailDoneLoad'], '옛 판에서 없어진 try = 7 곳 (이번 고침)'); }
ok(['fdLatestLoad','chainActiveLoad','blLatestLoad','blPrevLoad','loadAclLocal','aclOlderLoad','mailDoneLoad'].every(f=>C_NEW.concat(T_NEW).every(x=>x.split(':')[0]!==f)),'고친 7 함수 = 말 없는 catch 0');

console.log('(h) 使い方 m30');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m30 · tool v0.49.6.40',{v:MJ.version,t:MJ.tool});
  const s=JSON.stringify(MJ); ok(s.indexOf('FD 確認の結果を読めませんでした')>0&&s.indexOf('前回の照合を読めませんでした')>0&&s.indexOf('この TOOL の ACL 照合結果を読めませんでした')>0&&s.indexOf('作った下書きの記録を読めませんでした')>0,'새 줄 (화면 문구 그대로)'); ok(!HG.test(s),'매뉴얼 한글 0'); }

console.log(`v0.49.6.40 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e&&e.stack); process.exit(1); });
