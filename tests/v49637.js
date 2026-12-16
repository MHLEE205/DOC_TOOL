/* v0.49.6.37 시험 (지시서 D-00 R92 · REQ-28 · 결정 #52 · #20) — 가짜 값만 (TST-0001 · TESTLC0043 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.37 · 푸터 ✦ · r92 로 되돌리면 v0.49.6.36 (85b06dd) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0 · BL_ENGINE = bl_bench v0.12
   (a) reqLoad — 읽기 실패 (Failed to fetch · 429) = 覚えない (S.req 그대로 · S.reqErr) → 두 번째 부름에서 req · 404 = null 그대로 (다시 안 읽음) · lc_req 목록 실패도 覚えない · 옛 판 = null 로 굳음 (재현)
   (b) fdcRun — 실패 때 결과 맨 위 빨강 1 줄 (「FD チェック」 = 실제 버튼) + 문언 칸 1 줄 「不明」 (ok null) · 성공 때 문언 줄 = fdcDocReq 그대로 (옛 판과 같은 줄 수) · 옛 판 = 줄 0 · 알림 0 (재현)
   (c) 부르는 곳 6 곳 — blFormFor · reqAfter (reqHtml) · insTabAfter · flowReqAdd · fdcRun · gcRun (生成直後) 각 1 항목 + lcTextOf
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r93').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.38 (R93): R93 바뀜 되돌림 */
const R92=require('./r92');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('85b06dd','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.37<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.37'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.37 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R92.html(HTML)===OLD,'r92 로 되돌리면 v0.49.6.36 (85b06dd) 와 바이트 같음');
ok(!HG.test(R92.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
ok(/const BL_ENGINE = \{commit:'fba7442e1dbd95c5c9030f7d7ecb84710a4df4e7', sha256:'66c0ba1068e74b93644abcfa4e6d36a0f62d5dac05ddce140c88f0e65d330f15', ver:'0\.12'\}/.test(HTML),'BL_ENGINE = bl_bench v0.12 (fba7442 · sha256)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:blFormFor','doc-app:fdcHtml','doc-app:fdcRun','doc-app:flowReqAdd','doc-app:flowTabAfter','doc-app:flowTabHtml','doc-app:gcRender','doc-app:gcRun','doc-app:insRender','doc-app:insTabAfter','doc-app:lcTextOf','doc-app:reqAfter','doc-app:reqHtml','doc-app:reqLoad'],'바뀐 함수 = 부르는 곳 · 화면 · reqLoad · lcTextOf');
  eq(added,[],'새 함수 선언 0 (doc-core 는 const)'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0'); }
else ok(false,'85b06dd 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49637;
ok(V&&V.NG==='L/C の書類別の要件を読めませんでした — 少し待って「{b}」を押してください'&&V.AGAIN==='もう一度読む','문구 (지시서 꼴 · 버튼 이름 자리)');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq(DOC.reqNg37('FD チェック','SP 429'),'L/C の書類別の要件を読めませんでした — 少し待って「FD チェック」を押してください（SP 429）','reqNg37 = 버튼 이름 + 이유');
{ const r=DOC.fdcReqErr37('Failed to fetch'); ok(r.ok===null&&r.grp==='DOCS'&&r.key==='d_req_err'&&/不明/.test(r.why)&&r.req_err==='Failed to fetch','fdcReqErr37 = 문언 칸 1 줄 · ok null (不明) · req_err',r);
  const s=DOC.fdcSummary([r]); ok(s.unk===1&&s.n===0&&s.ng===0,'fdcSummary = 不明 1 (✓ 0)',s); }

/* ─ (a) reqLoad ─ */
const READ_DIR=DOC.V36.READ_DIR, CT='TST-0001';
const REQ={lc_no:'TESTLC0043', rows:[{id:'R010', source:'46A-1', topic:'iv_show:LC NO AND DATE', quote:'LC NO AND DATE', expect:['TESTLC0043','2026-11-06'], check:'has_text', severity:'相違', docs:['IV']},
  {id:'R012', source:'46A-4', topic:'bene_wording', quote:"BENEFICIARY'S CERTIFICATE CERTIFYING THAT COPIES HAVE BEEN SENT", expect:{certify:'COPIES OF DOCUMENTS HAVE BEEN SENT TO THE APPLICANT'}, check:'has_text', severity:'相違', docs:['BENE']},
  {id:'R015', source:'46A-1', topic:'po_contract_no', quote:'CONTRACT NUMBER (SAMPLE-1)', expect:['SAMPLE-1'], check:'has_text', severity:'相違', docs:['IV']}], by_doc:{IV:['R010','R015'], BENE:['R012']}};
const REC=JSON.stringify({schema:'lc_read/2', contract:CT, doc_requirements:REQ});
const mkReq=(h, plan, kids)=>{ const S={req:{}, reqList:null, reqErr:{}, lcText:{}}, calls={text:0, kids:0}, src=fnMap(h)['doc-app:reqLoad'];
  const spText=async p=>{ calls.text++; const x=plan.shift(); if(x instanceof Error) throw x; return x===undefined?null:x; };
  const spChildren=async()=>{ calls.kids++; const x=(kids||[]).shift(); if(x instanceof Error) throw x; return x||[]; };
  const reqLoad=new Function('S','DOC','spText','spChildren','lcTextOf',src+'\nreturn reqLoad;')(S, core(h), spText, spChildren, async()=>'' );
  return {S, calls, reqLoad}; };
(async()=>{
console.log('(a) reqLoad');
{ const E=mkReq(HTML, [new Error('Failed to fetch'), REC]);
  let e1=null; try{ await E.reqLoad(CT); }catch(e){ e1=e; }
  ok(e1&&/Failed to fetch/.test(e1.message),'1 번째 = 실패를 던짐 (삼키지 않음)');
  ok(E.S.req[CT]===undefined,'1 번째 실패 = S.req 에 넣지 않음 (굳힘 0)'); ok(E.S.reqErr[CT]==='Failed to fetch','S.reqErr = 이유');
  const r2=await E.reqLoad(CT); ok(r2&&r2.req&&r2.req.lc_no==='TESTLC0043'&&r2.src==='read','2 번째 부름 = 다시 읽어 req 가 돌아옴',r2&&r2.src);
  ok(E.S.reqErr[CT]===undefined,'읽은 뒤 S.reqErr 지움'); ok(E.calls.text===2,'spText 2 번',E.calls); }
{ const E=mkReq(HTML, [new Error('SP 429'), new Error('SP 503'), REC]); let n=0; for(let i=0;i<2;i++){ try{ await E.reqLoad(CT); }catch(e){ n++; } }
  ok(n===2&&E.S.req[CT]===undefined&&E.S.reqErr[CT]==='SP 503','429 · 503 = 두 번 다 覚えない'); ok(!!(await E.reqLoad(CT)),'3 번째 = 읽음'); }
{ const E=mkReq(HTML, [null]); const r=await E.reqLoad(CT); ok(r===null&&E.S.req[CT]===null,'404 (파일 없음) + lc_req 없음 = null (정말 없음 · 지금처럼)');
  const r2=await E.reqLoad(CT); ok(r2===null&&E.calls.text===1&&E.calls.kids===1,'404 = 覚える (다시 안 읽음)',E.calls); }
{ const E=mkReq(HTML, ['{broken']); let e1=null; try{ await E.reqLoad(CT); }catch(e){ e1=e; } ok(!!e1&&E.S.req[CT]===undefined&&!!E.S.reqErr[CT],'_READ 형이 깨짐 = 읽기 실패 (null 로 굳히지 않음)'); }
{ const E=mkReq(HTML, [null], [new Error('SP 502'), []]); let e1=null; try{ await E.reqLoad(CT); }catch(e){ e1=e; }
  ok(!!e1&&E.S.reqList===null&&E.S.req[CT]===undefined,'lc_req 목록 실패 = S.reqList 굳히지 않음 (옛 = [])'); }
{ const E=mkReq(HTML, [null, JSON.stringify(REQ)], [[{file:{}, name:CT+'_20261201T000000Z.json'}]]); const r=await E.reqLoad(CT); ok(r&&r.src==='trial'&&r.req.lc_no==='TESTLC0043','_READ 없음 → lc_req 시험 폴더 = 지금처럼'); }
{ const E=mkReq(OLD, [new Error('Failed to fetch'), REC]); const r1=await E.reqLoad(CT), r2=await E.reqLoad(CT);
  ok(r1===null&&r2===null&&E.calls.text===1,'옛 판 = 1 번 실패로 null 굳음 · 2 번째도 null (재현 · REQ-28)',E.calls); }

/* ─ (b) fdcRun ─ */
console.log('(b) fdcRun');
const IV='TST2612-01', TXT={IV:'COMMERCIAL INVOICE NO. '+IV+' TESTLC0043 2026-11-06 CONTRACT NUMBER SAMPLE-1 SAMPLE GOODS 99 BALES', BENE:"BENEFICIARY'S CERTIFICATE WE CERTIFY THAT COPIES OF DOCUMENTS HAVE BEEN SENT TO THE APPLICANT"};
const runFdc=async(h, reqLoad)=>{ const D=core(h), M=fnMap(h), S={fdc:{}, folders:{[IV]:{files:[{id:'fd', name:IV+'_FD.pdf', lastModified:'2026-12-16T00:00:00Z', webUrl:'https://example.test/fd'}]}}, blChk:{}, blChkPdf:{}, fdAi:{}, ins:{}, cur:null}, chains=[];
  const env={S, DOC:D, refreshFolder75:async()=>({ok:true}), loadBlEngine:async()=>({}), blChkPdf:async()=>({pages:2, L:[{p:1,x:0,y:0,t:TXT.IV},{p:2,x:0,y:0,t:TXT.BENE}]}),
    aclFetchCompass:async()=>({ok:true, lc:{lc_no:'TESTLC0043'}, meta:{contract:CT, pay:'LC'}, booking:{}, sis:[{}], details:{}, containers:[], pol:'', pod:''}), reqLoad, lsGet:()=>'', LS:{apikey:'k'}, oblRun:async()=>{},
    fdcBlIssued:async()=>null, loadFdEngine:async()=>{ throw new Error('no engine'); }, fdInsAi:async()=>({}), fdcIvAmount:()=>null, insTabAfter:async()=>{}, fdcBlOnBoard:()=>'', fdcIvDate:()=>'', ACLX:{pickBlSi:()=>null},
    lcTextOf:async()=>'', chainUpdate:async(iv, st, items, meta)=>{ chains.push({st, items, meta}); }, renderIv:()=>{}, jstHM:()=>'09:00', esc:s=>String(s)};
  const K=Object.keys(env); const f=new Function(...K, M['doc-app:fdcRun']+'\n'+M['doc-app:fdcHtml']+'\nreturn {fdcRun, fdcHtml};')(...K.map(k=>env[k]));
  await f.fdcRun(IV); return {X:S.fdc[IV], html:f.fdcHtml(IV), chains}; };
{ const E=mkReq(HTML, [new Error('Failed to fetch')]); const R=await runFdc(HTML, E.reqLoad), r=R.X.res;
  ok(!R.X.err&&r&&r.reqErr==='Failed to fetch','실패 = FD チェック 은 끝남 · 결과에 reqErr',R.X.err);
  const docs=r.items.filter(x=>x.grp==='DOCS'); ok(docs.length===1&&docs[0].ok===null&&/不明/.test(docs[0].why),'문언 칸 = 1 줄 「不明」 (ok null · ✓ 아님)',docs);
  ok(r.sum.unk>=1,'요약에 不明 셈',r.sum);
  const i=R.html.indexOf('dtFdcReq37'), j=R.html.indexOf('FD チェック — '); ok(i>0&&(j<0||i<j)&&R.html.indexOf('少し待って「FD チェック」を押してください')>0,'결과 맨 위 빨강 1 줄 · 버튼 이름 = 「FD チェック」 (실제 버튼)');
  ok(R.html.indexOf('data-fdc="'+IV+'"')>0&&R.html.indexOf('>FD チェック</button>')>0,'그 화면에 「FD チェック」 버튼이 실제로 있음');
  ok(R.chains.length===1&&R.chains[0].items.some(x=>x.key==='d_req_err'&&x.req_err==='Failed to fetch'),'鎖 fd 열 = req_err 행 1 개 (chainUpdate 인자 꼴 그대로)');
  ok(r.counts.length===0,'통수 표 = 없음 (요건 없음 · 지금처럼)'); }
let nOk=0;
{ const E=mkReq(HTML, [REC]); const R=await runFdc(HTML, E.reqLoad), r=R.X.res, docs=r.items.filter(x=>x.grp==='DOCS');
  const want=core(HTML).fdcDocReq(REQ, {IV:TXT.IV, BENE:TXT.BENE}, '', {lc_no:'TESTLC0043'}); nOk=docs.length;
  ok(!r.reqErr&&R.html.indexOf('dtFdcReq37')<0,'성공 = 빨강 줄 0'); eq(docs.map(x=>[x.id,x.ok]),want.map(x=>[x.id,x.ok]),'성공 = 문언 줄 = fdcDocReq 그대로 ('+want.length+' 줄)'); ok(docs.length>=3,'문언 줄 3 이상 ('+docs.length+')'); }
{ const E=mkReq(OLD, [REC]); const R=await runFdc(OLD, E.reqLoad), docs=R.X.res.items.filter(x=>x.grp==='DOCS'); ok(docs.length===nOk,'옛 판 성공 = 같은 줄 수 ('+docs.length+')');
  eq(R.X.res.items.map(x=>[x.id,x.ok]), (await runFdc(HTML, mkReq(HTML,[REC]).reqLoad)).X.res.items.map(x=>[x.id,x.ok]),'성공 = 모든 항목 옛 판과 같음 (판정 바뀜 0)'); }
{ const E=mkReq(OLD, [new Error('Failed to fetch')]); const R=await runFdc(OLD, E.reqLoad), docs=R.X.res.items.filter(x=>x.grp==='DOCS');
  ok(docs.length===0&&R.html.indexOf('読めませんでした')<0,'옛 판 실패 = 문언 줄 0 · 알림 0 (재현 · REQ-28 「文言 줄 통째로 없음」)'); }

/* ─ (c) 부르는 곳 6 곳 + lcTextOf ─ */
console.log('(c) 부르는 곳');
const src=k=>B['doc-app:'+k]||'', osrc=k=>A['doc-app:'+k]||'';
ok(/S\.req\[c\]=null/.test(osrc('blFormFor'))&&!/S\.req\[c\]=null/.test(src('blFormFor'))&&/V49637\.RETRY_MS/.test(src('blFormFor')),'① blFormFor — 실패 = null 굳힘 → 覚えない (1 분 뒤 다시)');
{ const S={req:{}, reqErr:{X1:'SP 429'}}; const h=new Function('S','DOC','esc',src('reqHtml')+'\nreturn reqHtml;')(S, DOC, s=>String(s))('X1');
  ok(/dtReqNg37/.test(h)&&/少し待って「もう一度読む」を押してください/.test(h)&&/data-reqagain>もう一度読む<\/button>/.test(h),'② reqAfter (S/I タブ 書類別の要件) — 빨강 1 줄 + 「もう一度読む」 버튼 (실제로 그림)');
  ok(!/S\.req\[DOC\.up\(no\)\]=null/.test(src('reqAfter'))&&/data-reqagain/.test(src('reqAfter')),'② reqAfter — null 굳힘 0 · 버튼 묶음'); }
ok(/reqErr/.test(src('insTabAfter'))&&/!S\.ins\[iv\]\.reqErr/.test(src('insTabAfter'))&&/dtInsReq37/.test(src('insRender'))&&/!X\.reqErr/.test(src('insRender'))&&/data-insreq/.test(src('insRender')),'③ insTabAfter (保険) — 실패 결과 다시 안 씀 · 빨강 1 줄 + 「もう一度読む」 · 鎖에 안 씀');
ok(/S\.flowReqNg\[k\]=Date\.now\(\)/.test(src('flowReqAdd'))&&/dtFlowReq37/.test(src('flowTabHtml'))&&/data-flowreq/.test(src('flowTabAfter')),'④ flowReqAdd (チェックの流れ) — 빨강 1 줄 + 「もう一度読む」 · 1 분 자동 다시 0 (되풀이 0)');
ok(/catch\(e=>\{ reqErr=/.test(src('fdcRun'))&&/fdcReqErr37/.test(src('fdcRun')),'⑤ fdcRun — 위 (b)');
ok(/rdErr=String/.test(src('gcRun'))&&/dtGcReq37/.test(src('gcRender'))&&/GC_BTN/.test(src('gcRender')),'⑥ gcRun (生成直後チェック) — 읽기 실패 ≠ 「L/C ではない」 · 빨강 1 줄 (D-03 「全体プレビュー」「全書類を生成」)');
ok(/D-03 で 「全体プレビュー」 か 「全書類を生成」 を押すと/.test(HTML),'⑥ 버튼 이름 = 生成直後チェック 안내에 이미 있는 D-03 버튼');
{ const S={lcText:{}}; let n=0; const f=new Function('S','spText',src('lcTextOf')+'\nreturn lcTextOf;')(S, async()=>{ n++; if(n===1) throw new Error('SP 429'); return 'LC TEXT'; });
  const a=await f({source:{lc_text:'p'}}), b=await f({source:{lc_text:'p'}}); ok(a===''&&b==='LC TEXT'&&n===2,'lcTextOf — 실패 = 이번만 빈 글 · 다음에 다시 읽음 (옛 = 빈 글 굳음)'); }
ok((HTML.match(/reqLoad\(/g)||[]).length===(OLD.match(/reqLoad\(/g)||[]).length,'reqLoad 부르는 곳 수 = 그대로 (빠진 곳 · 더한 곳 0)');
ok(!/S\.req\[[^\]]+\]=null/.test(HTML.replace(/return S\.req\[c\]=R;/,'')),'S.req[…]=null 굳힘 = 코드에 0');

console.log('v49637 pass', pass, 'fail', fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e.stack); process.exit(1); });
