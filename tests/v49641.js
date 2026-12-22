/* v0.49.6.41 시험 (지시서 D-00 R96 · 결정 #52 · #20 · R95 표 #25) — 가짜 값만 (TESTIV01 · TESTIV02 · TESTBUYER · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.41 · 푸터 ✦ · r96 으로 되돌리면 v0.49.6.40 (7cc9f7a) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0 · 문구
   (a) loadRoots — 성공 · 404 = 옛 판과 같음 · 실패 = S.wip · S.old 옛 판과 같음 + S.rootErr41 · 다음 읽기 = 지움 · 열 때 다시 읽기 = 1 분 안 0 · 1 분 뒤 1 번
   (b) loadPo — 성공 · 404 = 옛 판과 같음 · 실패 = S.po 옛 판과 같음 + S.poErr · 1 분 안 = 다시 읽지 않음 · 1 분 뒤 = 다시 읽음 (옛 판 = 굳힘 재현) · 같은 바이어 = 1 번만
   (c) scanAiFor — 성공 · 404 = 옛 판과 같은 값 · 3 回目 / 保存 判読 실패 = 값 옛 판과 같음 + S.scanErr41[IV] · 성공 = 지움
   (d) aclRedoRun — 판독 실패 결과 = 1 분 뒤 다시 照合 (보존 0 · 그 사이 앞 결과 그대로) · 실패 없음 = 옛 판과 같음 (다시 0)
   (e) ng40Html · aclNg40 — 실패 없음 = 옛 판과 같은 HTML · 실패 = 赤 1 行 (같은 꼴)
   (f) 전수 grep — .catch(()=>[]/null) 14 곳 · 말 없는 try 22 곳 · 옛 판에서 없어진 것 = 이번 5 곳
   (g) 使い方 m31 (tool v0.49.6.41)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96a').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.42 (R96A): R96A 바뀜 되돌림 (保険 Goods の新しい規則 = v49642) */
const R96=require('./r96');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('7cc9f7a','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.41<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.41'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.41 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R96.html(HTML)===OLD,'r96 으로 되돌리면 v0.49.6.40 (7cc9f7a) 와 바이트 같음');
ok(!HG.test(R96.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  const WANT=['doc-app:aclCompareOne','doc-app:aclNg40','doc-app:aclRedoRun','doc-app:loadPo','doc-app:loadRoots','doc-app:ng40Html','doc-app:openCt','doc-app:scanAiFor'];
  const rest=changed.filter(k=>WANT.indexOf(k)<0);
  ok(WANT.every(k=>changed.indexOf(k)>=0),'바뀐 함수 = 읽기 3 (loadRoots · loadPo · scanAiFor) · 부르는 곳 (aclCompareOne · aclRedoRun · openCt) · 화면 (ng40Html · aclNg40)',changed);
  ok(rest.length===2&&rest.every(k=>{ const t=B[k]; return t.indexOf("if((!Object.keys(S.wip).length&&!S.rootErr41)||DOC.due40(S.rootErr41)) await loadRoots();")>=0&&R96.html(t)===A[k]; }),'그 밖 = 열 때 loadRoots 를 부르는 2 함수 (그 1 줄만)',rest);
  eq(added,[],'새 함수 0 (문구 = doc-core 상수 V49641 · ng41)'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainLoad|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|aclRerun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|dropLoad|blSave|blRecord|blChkSave|insSave\w*|insHoldSave|insHoldPut|insHoldBind|lrnPut|lrnOld|learnPut|siEditField|siRun|stateWrite|fdcRun|fdTbAi)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (aclRerun · spPut · fdTbAi · fdInsAi 포함)'); }
else ok(false,'7cc9f7a 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49641;
ok(V&&/「↻ 更新」を押してください$/.test(V.ROOT)&&/「↻ 更新」を押してください$/.test(V.PO)&&/もう一度照合してください$/.test(V.SCAN)&&/「Invoice フォルダ未作成」/.test(V.ROOT)&&/「PO 着」/.test(V.PO)&&/「読取対象外」/.test(V.SCAN),'문구 (실제 버튼 「↻ 更新」 · 다시 照合 · 화면에 보이는 낱말)');
ok((HTML.match(/REFRESH_BTN:'↻ 更新'/g)||[]).length===1,'「↻ 更新」 = 실제 버튼 이름');
ok(/>'\+\(fresh\?'再照合':'照合する'\)\+'</.test(HTML),'「照合」 = 실제 버튼 (照合する · 再照合)');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq(DOC.ng41('PO',{n:2, e:'SP 429'}),V.PO_N.replace('{n}','2')+'（SP 429）','ng41 一部 = 건수 + 이유');
eq(DOC.ng41('ROOT',{e:'Graph 503'}),V.ROOT+'（Graph 503）','ng41 = 이유');
eq(DOC.ng41('SCAN',{e:'形が違う'}),V.SCAN+'（形が違う）','ng41 SCAN (1 件)');

/* ─ 가짜 SharePoint (경로 → 차례대로 값 · Error = throw · undefined = 404) ─ */
const mkSp=plan=>{ const calls=[]; const take=p=>{ calls.push(p); const q=plan[p]||[]; const x=q.length>1?q.shift():q[0]; if(x instanceof Error) throw x; return x===undefined?null:x; };
  return {calls, spChildren:async p=>take('LS:'+p), spText:async p=>take(p)}; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const src=names.filter(n=>M['doc-app:'+n]).map(n=>M['doc-app:'+n]).join('\n');
  return new Function(...K, src+'\nreturn {'+names.filter(n=>M['doc-app:'+n]).join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const mapLimitOf=h=>new Function('return '+fnMap(h)['doc-app:mapLimit'])();
const strip=S=>{ const o=Object.assign({}, S); Object.keys(o).filter(k=>/Err(41)?$/.test(k)&&k!=='rootErr').forEach(k=>delete o[k]); return o; };
const ERRS=['SP 429','Graph 503','Failed to fetch'];
const tick=()=>new Promise(r=>setTimeout(r,5));

(async()=>{
console.log('(a) loadRoots — Invoice フォルダの置き場');
const W0=DOC.SRC.wip, O1=DOC.SRC.old+'/2026', O2=DOC.SRC.old+'/2025';
const WL=[{name:'TESTIV01', folder:{childCount:3}, lastModifiedDateTime:'2026-12-16T00:00:00Z', size:10, webUrl:'https://example.test/1'}], OL=[{name:'TESTIV02', folder:{childCount:1}, lastModifiedDateTime:'2026-11-01T00:00:00Z', size:5, webUrl:'https://example.test/2'}];
const mkRoot=(h, w, o1, o2)=>{ const sp=mkSp({['LS:'+W0]:w, ['LS:'+O1]:o1, ['LS:'+O2]:o2||[[]]}), S={today:'2026-12-16'}; return {S, calls:sp.calls, F:appFns(h, ['loadRoots'], {S, DOC:core(h), spChildren:sp.spChildren})}; };
{ const E=mkRoot(HTML,[WL],[OL]), O=mkRoot(OLD,[WL],[OL]); await E.F.loadRoots(); await O.F.loadRoots(); eq(strip(E.S), strip(O.S), '성공 = 옛 판과 같은 S (wip · old · rootErr)'); ok(E.S.rootErr41===null,'성공 = 赤 0'); }
{ const E=mkRoot(HTML,[undefined],[undefined],[undefined]), O=mkRoot(OLD,[undefined],[undefined],[undefined]); await E.F.loadRoots(); await O.F.loadRoots(); eq(strip(E.S), strip(O.S), '404 = 옛 판과 같음 (rootErr 글 그대로)'); ok(E.S.rootErr41===null,'404 = 赤 0 (없음 ≠ 읽기 실패)'); }
for(const err of ERRS){ const E=mkRoot(HTML,[new Error(err), WL],[OL]), O=mkRoot(OLD,[new Error(err), WL],[OL]); await E.F.loadRoots(); await O.F.loadRoots();
  eq(strip(E.S), strip(O.S), '書類作成中 실패 ('+err+') = 값 옛 판과 같음 (wip 빔 · old 그대로)'); ok(E.S.rootErr41&&E.S.rootErr41.e===err&&E.S.rootErr41.n===1,'실패 = S.rootErr41 {e, n}',E.S.rootErr41); ok(O.S.rootErr41===undefined,'옛 판 = 표시 0 (재현)');
  await E.F.loadRoots(); ok(E.S.rootErr41===null&&E.S.wip.TESTIV01,'다음 읽기 (↻ 更新 · loadAll) = 성공 · 赤 지움'); }
{ const E=mkRoot(HTML,[WL],[new Error('SP 503')]), O=mkRoot(OLD,[WL],[new Error('SP 503')]); await E.F.loadRoots(); await O.F.loadRoots();
  eq(strip(E.S), strip(O.S), '_OLD_DOC 만 실패 = 값 옛 판과 같음 (rootErr 글 = 옛 판과 같이 빈 글)'); ok(E.S.rootErr41&&E.S.rootErr41.n===1&&E.S.rootErr===''&&!E.S.old.TESTIV02,'_OLD_DOC 실패 = 赤 (옛 판은 rootErr 도 비어 알 수 없었음)'); }
{ const E=mkRoot(HTML,[{bad:1}],[OL]); E.S.today='2026-12-16'; const sp=mkSp({['LS:'+W0]:[new SyntaxError('x')], ['LS:'+O1]:[OL], ['LS:'+O2]:[[]]}); const F=appFns(HTML,['loadRoots'],{S:E.S, DOC, spChildren:sp.spChildren}); await F.loadRoots(); ok(E.S.rootErr41&&E.S.rootErr41.e==='形が違う','형 다름 = 「形が違う」'); }
/* 열 때 (Invoice) 의 다시 읽기 — 1 분 안 0 · 1 분 뒤 1 번 · 실패 없음 + 빈 wip = 옛 판과 같이 읽음 */
{ const gate=new Function('S','DOC','return (!Object.keys(S.wip).length&&!S.rootErr41)||DOC.due40(S.rootErr41);'); const t=Date.now();
  ok(gate({wip:{}, rootErr41:null}, DOC)===true,'wip 빔 + 실패 없음 = 읽음 (옛 판과 같음)'); ok(gate({wip:{a:1}, rootErr41:null}, DOC)===false,'wip 있음 = 안 읽음 (옛 판과 같음)');
  ok(gate({wip:{}, rootErr41:{at:t}}, DOC)===false,'실패 1 분 안 = 다시 두드림 0 (옛 판 = 열 때마다 읽음)'); ok(gate({wip:{}, rootErr41:{at:t-60001}}, DOC)===true&&gate({wip:{a:1}, rootErr41:{at:t-60001}}, DOC)===true,'실패 1 분 뒤 = 다시 읽음 (_OLD_DOC 만 실패도)'); }

console.log('(b) loadPo — バイヤーのフォルダ (PO)');
const D1=DOC.V15.BUYER_DIRS[0].replace('{buyer}','TESTBUYER'), D2=DOC.V15.BUYER_DIRS[1].replace('{buyer}','TESTBUYER');
const PO1=[{name:'PO TEST-2699A01.pdf', file:{}, lastModifiedDateTime:'2026-12-10T00:00:00Z'}], PO2=[{name:'PO_TEST-2699A02.pdf', file:{}, lastModifiedDateTime:'2026-12-11T00:00:00Z'}];
const mkPo=(h, p1, p2)=>{ const sp=mkSp({['LS:'+D1]:p1, ['LS:'+D2]:p2}), S={po:{}, poErr:{}, ct:{c1:{_cr49f_buyer_id_value:'b1', cr49f_sale_contract_no:'TEST-2699A01'}, c2:{_cr49f_buyer_id_value:'b1', cr49f_sale_contract_no:'TEST-2699A02'}, c3:{_cr49f_buyer_id_value:'bx', cr49f_sale_contract_no:'TEST-2699A03'}}, buyers:{b1:{cr49f_buyer:'TESTBUYER'}}};
  return {S, calls:sp.calls, F:appFns(h, ['loadPo'], {S, DOC:core(h), spChildren:sp.spChildren, mapLimit:mapLimitOf(h), PO_DIR:{}, PO_NG:{}})}; };
{ const E=mkPo(HTML,[PO1],[PO2]), O=mkPo(OLD,[PO1],[PO2]); await E.F.loadPo(['c1','c2','c3']); await O.F.loadPo(['c1','c2','c3']); eq(E.S.po, O.S.po, '성공 = 옛 판과 같은 S.po'); ok(E.S.po.c1&&E.S.po.c2&&E.S.po.c3===null,'PO 찾음 · 바이어 없음 = null',E.S.po); eq(E.S.poErr,{},'성공 = 赤 0'); ok(E.calls.length===2&&O.calls.length===2,'같은 바이어 = 폴더 2 개를 1 번씩 (옛 판과 같음)');
  const n=E.calls.length; await E.F.loadPo(['c1','c2']); ok(E.calls.length===n,'성공 뒤 = 다시 읽지 않음 (지금처럼)'); }
{ const E=mkPo(HTML,[undefined],[undefined]), O=mkPo(OLD,[undefined],[undefined]); await E.F.loadPo(['c1']); await O.F.loadPo(['c1']); eq(E.S.po, O.S.po, '404 = 옛 판과 같음 (null)'); eq(E.S.poErr,{},'404 = 赤 0'); }
for(const err of ERRS){ const E=mkPo(HTML,[PO1],[new Error(err), PO2]), O=mkPo(OLD,[PO1],[new Error(err), PO2]); await E.F.loadPo(['c1','c2']); await O.F.loadPo(['c1','c2']);
  eq(E.S.po, O.S.po, '★LC 폴더 실패 ('+err+') = S.po 옛 판과 같음 (읽은 쪽만으로)'); ok(E.S.po.c2===null&&E.S.poErr.c1&&E.S.poErr.c2&&E.S.poErr.c2.e===err,'실패 = S.poErr[契約] (그 바이어의 계약 모두)',E.S.poErr);
  ok(E.calls.length===2,'실패 = 같은 바이어 2 계약이어도 폴더마다 1 번');
  const n=E.calls.length; await E.F.loadPo(['c1','c2']); ok(E.calls.length===n,'1 분 안 = 다시 읽지 않음');
  E.S.poErr.c2.at-=60001; await E.F.loadPo(['c1','c2']); ok(E.calls.length===n+2,'1 분 뒤 = 그 바이어 폴더를 1 번 다시 (2 계약이어도)',E.calls.length-n); ok(E.S.po.c2&&E.S.po.c2.name==='PO_TEST-2699A02.pdf'&&!E.S.poErr.c1&&!E.S.poErr.c2,'다시 읽어 성공 = PO 찾음 · 赤 지움 (굳힘 0)',E.S);
  const m=O.calls.length; await O.F.loadPo(['c1','c2']); ok(O.calls.length===m&&O.S.po.c2===null,'옛 판 = 「PO なし」 를 계속 (다시 안 읽음 · 재현)'); }
{ const E=mkPo(HTML,[new SyntaxError('x')],[PO2]); await E.F.loadPo(['c1']); ok(E.S.poErr.c1&&E.S.poErr.c1.e==='形が違う','형 다름 = 「形が違う」'); }
{ const t=B['doc-app:openCt']; ok(t&&t.indexOf("if((S.po[id]===undefined||DOC.due40(S.poErr[id]))&&lcArrivalOf(id)==='no'")>=0&&R96.html(t)===A['doc-app:openCt'],'契約を開く = 1 분 뒤 다시 읽음 (그 1 줄만)'); }

console.log('(c) scanAiFor — スキャン ACL の AI 判読 (保存)');
const SHA='0123abcd', SD=DOC.SRC.acl+'/_scan_ai/'+SHA;
const J=JSON.stringify({schema:'acl_scan_ai/1', reads:[{a:1},{a:2}], model:'m', cost_usd:0, at:'2026-12-16T00:00:00Z'}), R3=JSON.stringify({schema:'acl_scan_r3/1', fields:{f1:{box:[1,2,3,4]}}});
const E0={scanApplyR3:true, SCAN_NOT_NACCS:'NACCS ではない', scanLayoutOk:m=>m.ok!==false, scanMerge:(a,b,o)=>({ok:true, ai:'ai', fields:{f1:{v:1}}, o})};
const mkScan=(h, plan, Eng)=>{ const sp=mkSp(plan), S={}; return {S, calls:sp.calls, F:appFns(h, ['scanAiFor'], {S, DOC:core(h), spText:sp.spText, sha256hex:async()=>SHA, SCAN_AI_DIR:DOC.SRC.acl+'/_scan_ai'})}; };
const sPlan=(j, r3, oj)=>({[SD+'.json']:j, [SD+'.r3.json']:r3, [SD+'.other.json']:oj||[undefined], [SD+'.other.r3.json']:[undefined]});
{ const E=mkScan(HTML, sPlan([J],[R3])), O=mkScan(OLD, sPlan([J],[R3])); eq(await E.F.scanAiFor(E0,'raw','SCAN','TESTIV01'), await O.F.scanAiFor(E0,'raw','SCAN'), '성공 = 옛 판과 같은 값'); eq(E.S.scanErr41,{},'성공 = 赤 0'); }
{ const E=mkScan(HTML, sPlan([undefined],[undefined])), O=mkScan(OLD, sPlan([undefined],[undefined])); eq(await E.F.scanAiFor(E0,'raw','SCAN','TESTIV01'), await O.F.scanAiFor(E0,'raw','SCAN'), '404 = 옛 판과 같음 (AI 判読なし)'); eq(E.S.scanErr41,{},'404 = 赤 0'); }
for(const err of ERRS){
  { const E=mkScan(HTML, sPlan([J],[new Error(err), R3])), O=mkScan(OLD, sPlan([J],[new Error(err), R3])); const a=await E.F.scanAiFor(E0,'raw','SCAN','TESTIV01'), b=await O.F.scanAiFor(E0,'raw','SCAN');
    eq(a, b, '3 回目 실패 ('+err+') = 값 옛 판과 같음 (3 回目 없이)'); ok(E.S.scanErr41.TESTIV01&&E.S.scanErr41.TESTIV01.e===err&&E.S.scanErr41.TESTIV01.n===1,'실패 = S.scanErr41[IV]',E.S.scanErr41);
    const c=await E.F.scanAiFor(E0,'raw','SCAN','testiv01'); ok(!E.S.scanErr41.TESTIV01&&c.m.o.r3,'다시 照合 = 읽어 성공 · 赤 지움 (Invoice 대문자)'); }
  { const E=mkScan(HTML, sPlan([new Error(err)],[R3])), O=mkScan(OLD, sPlan([new Error(err)],[R3])); const a=await E.F.scanAiFor(E0,'raw','SCAN','TESTIV02'), b=await O.F.scanAiFor(E0,'raw','SCAN');
    eq(a, b, '保存 判読 실패 ('+err+') = 값 옛 판과 같음 (「AI 判読を読めない」)'); ok(E.S.scanErr41.TESTIV02&&E.S.scanErr41.TESTIV02.e===err,'실패 = S.scanErr41[IV]'); } }
{ const E=mkScan(HTML, sPlan(['{bad'],[R3])); await E.F.scanAiFor(E0,'raw','SCAN','TESTIV01'); ok(E.S.scanErr41.TESTIV01.e==='形が違う','형 다름 = 「形が違う」'); }
{ const E=mkScan(HTML, sPlan([J],[new Error('SP 429')])); await E.F.scanAiFor(E0,'raw','SCAN'); ok(E.S.scanErr41===undefined,'Invoice 없이 부름 = S 바뀜 0'); const x=await E.F.scanAiFor(E0,'','SCAN','TESTIV01'); eq(x,{why:'AI 判読なし'},'raw 없음 = 옛 판과 같음'); }
{ const t=B['doc-app:aclCompareOne']; ok(t.indexOf('scanAiFor(E, pages.raw, fm.format, iv)')>=0&&R96.html(t)===A['doc-app:aclCompareOne'],'aclCompareOne = Invoice 를 넘김 (그 1 곳만)'); }

console.log('(d) aclRedoRun — もう一度照合 (保存なし)');
const mkRedo=(h, errOn)=>{ const S={}, log=[]; let n=0; const aclCompareOne=async iv=>{ n++; S.scanErr41=S.scanErr41||{}; if(errOn(n)) S.scanErr41[iv]={e:'SP 429', n:1, at:Date.now()}; else delete S.scanErr41[iv]; return {verdict:n===1?'読取対象外':'一致', n}; };
  const F=appFns(h, ['aclRedoRun'], {S, DOC:core(h), aclCompareOne, renderSoon:()=>log.push('r'), CFG:{version:'x'}, _aclRedoQ:Promise.resolve()}); return {S, F, cnt:()=>n}; };
{ const E=mkRedo(HTML, n=>n===1), O=mkRedo(OLD, n=>n===1); E.F.aclRedoRun('TESTIV01'); O.F.aclRedoRun('TESTIV01'); await tick(); eq(E.S.aclRedo.TESTIV01.result.verdict, O.S.aclRedo.TESTIV01.result.verdict, '첫 照合 = 옛 판과 같은 결과');
  E.F.aclRedoRun('TESTIV01'); await tick(); ok(E.cnt()===1,'1 분 안 = 다시 照合 0');
  E.S.scanErr41.TESTIV01.at-=60001; const keep=E.S.aclRedo.TESTIV01; E.F.aclRedoRun('TESTIV01'); ok(E.S.aclRedo.TESTIV01===keep,'다시 照合 중 = 앞 결과 그대로'); E.F.aclRedoRun('TESTIV01'); await tick();
  ok(E.cnt()===2&&E.S.aclRedo.TESTIV01.result.verdict==='一致'&&!E.S.scanErr41.TESTIV01,'1 분 뒤 = 1 번 다시 照合 · 성공 · 赤 지움',E.cnt());
  O.S.scanErr41.TESTIV01.at-=60001; O.F.aclRedoRun('TESTIV01'); await tick(); ok(O.cnt()===1,'옛 판 = 다시 照合 0 (「読取対象外」 계속 · 재현)'); }
{ const E=mkRedo(HTML, ()=>false), O=mkRedo(OLD, ()=>false); E.F.aclRedoRun('TESTIV01'); O.F.aclRedoRun('TESTIV01'); await tick(); E.F.aclRedoRun('TESTIV01'); O.F.aclRedoRun('TESTIV01'); await tick(); ok(E.cnt()===1&&O.cnt()===1,'판독 실패 없음 = 옛 판과 같음 (1 번만)'); }
{ const E=mkRedo(HTML, ()=>true); E.S.aclRedo={TESTIV01:{busy:true}}; E.S.scanErr41={TESTIV01:{at:0}}; E.F.aclRedoRun('TESTIV01'); await tick(); ok(E.cnt()===0,'照合 중 (busy) = 겹쳐 부름 0'); }

console.log('(e) ng40Html · aclNg40 — 表の上 · ACL タブ の 赤');
{ const S={}, MAILD={done:{}}; const F=appFns(HTML, ['ng40Html','aclNg40'], {S, MAILD, DOC, esc}), Fo=appFns(OLD, ['ng40Html','aclNg40'], {S, MAILD, DOC:core(OLD), esc});
  eq(F.ng40Html(), Fo.ng40Html(), '실패 없음 = 옛 판과 같은 HTML (\'\')'); eq(F.aclNg40('TESTIV01'), Fo.aclNg40('TESTIV01'), 'ACL タブ 실패 없음 = 옛 판과 같음');
  S.rootErr41={e:'SP 429', n:1, at:1}; S.poErr={c1:{e:'SP 503', n:1, at:1}, c2:{e:'SP 503', n:1, at:1}}; S.scanErr41={TESTIV01:{e:'形が違う', n:1, at:1}};
  const x=F.ng40Html(); ok(x.indexOf('<div class="dt-card" id="dtNg40">')===0&&(x.match(/class="av-concl av-ng"/g)||[]).length===3,'3 묶음 = 3 줄 (같은 꼴 · 같은 카드)',x);
  ok(x.indexOf(esc(DOC.ng41('ROOT',{e:'SP 429'})))>0&&x.indexOf(esc(V.PO_N.replace('{n}','2'))+'（SP 503）')>0&&x.indexOf(esc(V.SCAN_N.replace('{n}','1'))+'（形が違う）')>0,'문구 · 건수 · 이유');
  S.fdLatestErr={e:'z', at:1}; ok((F.ng40Html().match(/class="av-concl av-ng"/g)||[]).length===4&&F.ng40Html().indexOf('data-ng40="FD"')<F.ng40Html().indexOf('data-ng40="ROOT"'),'R95 줄 뒤에 이어 붙음');
  ok(F.aclNg40('TESTIV01')==='<div class="av-concl av-ng" id="dtAcl40">'+esc(V.SCAN)+'（形が違う）</div>'&&F.aclNg40('TESTIV02')==='','ACL タブ = 그 Invoice 만 赤 1 行'); }

console.log('(f) 전수 grep — 같은 꼴 (보고서 표)');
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
const C_NEW=['insHoldSave:graphJson:null','insHoldSave:spText:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','learnLoad:spChildren:[]','learnLoad:spChildren:[]','learnLoad:spChildren:[]','loadTodoBase:spText:null','lcCorrectNow:graphJson:null','lcReadNow:graphJson:null','autoTodayLoad:spText:null','autoUndoneLoad:spText:null','spMoveOld:graphJson:null'];
const T_NEW=['aclAllowLoad','aclAllowLoad','chainLoad','reqNotesLoad','reqNotesLoad','insCfgLoad','lcTextOf','fdTbAi','fdInsAi','dropLoad','cpTrialStatsModal','siLoadSaved','learnLoad','learnLoad','loadState','lcCtx','lcNeedRead','saveLogKeys','saveLogKeys','cpVersions','cpReportsModal','urgSend'];
eq(catches(HTML), C_NEW, '.catch(()=>[] / null) = 14 곳 (보고서 표 #A · 새 곳 = 표에 넣고 나눔 확인)'); eq(tries(HTML), T_NEW, '말 없는 try/catch (읽기) = 22 곳 (보고서 표 #B)');
if(OLD){ const c0=catches(OLD), t0=tries(OLD), gone=t0.slice(); T_NEW.forEach(x=>{ const i=gone.indexOf(x); if(i>=0) gone.splice(i,1); });
  eq(c0.filter(x=>C_NEW.indexOf(x)<0), ['loadPo:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null'], '옛 판에서 없어진 .catch = loadPo 1 · loadRoots 3 (이번 고침)');
  eq(gone, ['scanAiFor'], '옛 판에서 없어진 try = scanAiFor 1 곳 (이번 고침)'); ok(c0.length===18&&t0.length===23,'옛 판 = A 18 · B 23 (R95 표)'); }
ok(['loadPo','loadRoots','scanAiFor'].every(f=>C_NEW.concat(T_NEW).every(x=>x.split(':')[0]!==f)),'고친 3 함수 = 말 없는 catch 0');

console.log('(g) 使い方 m31');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m31 · tool v0.49.6.41',{v:MJ.version,t:MJ.tool});
  const s=JSON.stringify(MJ); ok(s.indexOf('Invoice フォルダの置き場（書類作成中 · _OLD_DOC）を読めませんでした')>0&&s.indexOf('バイヤーのフォルダ（PO）を読めませんでした')>0&&s.indexOf('スキャン ACL の AI 判読（保存したもの）を読めませんでした')>0,'새 줄 (화면 문구 그대로)'); ok(!HG.test(s),'매뉴얼 한글 0'); }

console.log(`v0.49.6.41 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e&&e.stack); process.exit(1); });
