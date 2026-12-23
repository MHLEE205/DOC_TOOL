/* v0.49.6.79 시험 (지시서 D-00 R96J4 · 미츠나리 M-147 · M-148 · 결정 #52 · #20 · M-57) — 가짜 값만 (LRS-2699TST1 · TESTLC00001 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.79 · 푸터 ✦ · r96j4 로 되돌리면 v0.49.6.78 (1561d12) 와 바이트 같음 · 바뀐 함수 = reqNoteCheck · lcExpect (doc-core) · siDeadlineApply (doc-app) 만 · 쓰기 함수 (WRITE_FNS · guard* · reqNoteSave) 글자 그대로 · 使い方 바뀜 0
   (a) reqNoteCheck — ① 머리만 원문 + 파일 이름과 같은 「直す」 값 → 반영 안 함 ② 본문 있는 L/C + 파일 이름에만 있는 값 → 반영 안 함 ③ 본문에 있는 값 → 지금처럼 반영 (+ 행 quote 대조 그대로)
   (b) lcExpect → lcSpan — ④ 본문 안 값 = 옛 판과 같은 결과 · 머리 (파일 이름) 의 글꼴로는 맞추지 않음
   (c) siDeadlineApply — ⑤ IMG0 → readNg75 0 (빨간 줄 그대로) · 다른 이유 → 1 · 이유 없음 → 0
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x5').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.80 (R96X5): R96X5 바뀜 되돌림 (새 판은 v49680) */
const R=require('./r96j4');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1561d12:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const ODOC=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.79<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.79'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.79 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j4 로 되돌리면 v0.49.6.78 (1561d12) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
const hashes=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(MA), B=hashes(MB), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:siDeadlineApply','doc-core:lcExpect','doc-core:reqNoteCheck'],'바뀐 함수 (선언) = reqNoteCheck · lcExpect · siDeadlineApply 만'); eq(gone,[],'없어진 함수 0'); eq(added,[],'새 함수 선언 0');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 (reqNoteSave 포함 · 허용 줄을 쓰지 않음)',wf.filter(k=>A[k]!==B[k]));
  ['doc-app:reqNoteSave','doc-app:readNg75','doc-app:errLog','doc-core:lcSpan','doc-core:lcBody55','doc-app:siLineApply71','doc-app:siDeadlineApply0','doc-app:lcTextOf','doc-app:reqLoad','doc-core:siLines71','doc-core:siLcFix'].forEach(k=>ok(!!MA[k]&&MA[k]===MB[k],k+' 글자 그대로'));
  const s1=s=>s.split('\n').filter(l=>l.indexOf('const lt=lcEmpty76(lcText)')<0).join('\n').replace('reqCompact(lt)','reqCompact(lcText)');
  ok(s1(MB['doc-core:reqNoteCheck'])===MA['doc-core:reqNoteCheck'],'reqNoteCheck = 넘기는 글 1 줄 + 대조 글 이름만 바뀜');
  const s2=s=>s.split('\n').filter(l=>l.indexOf('const lt79=lcBody55(ctx.lcText)')<0).join('\n').replace('lcSpan(core, lt79)','lcSpan(core, ctx.lcText)');
  ok(s2(MB['doc-core:lcExpect'])===MA['doc-core:lcExpect'],'lcExpect = lcSpan 에 넘기는 글만 본문으로');
  const s3=s=>s.replace("if(ng.e!==DOC.V49670.IMG0) readNg75(","readNg75(").replace(/   \/\* v0\.49\.6\.79 \(R96J4[^\n]*?\*\//,'');
  ok(s3(MB['doc-app:siDeadlineApply'])===MA['doc-app:siDeadlineApply'],'siDeadlineApply = readNg75 앞 조건 1 개만'); }
else ok(false,'1561d12 를 읽지 못함');
{ const MJ=require('./r96l1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))))   /* v0.49.6.81 (R96L1): m64 → m63 */;
  const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1561d12:manual/manual.json'],{maxBuffer:1<<26}).toString());
  ok(MJ.version==='m63'&&MJ.tool==='v0.49.6.78'&&JSON.stringify(MJ)===JSON.stringify(M0),'使い方 바뀜 0 (m63 · 화면 문구 바뀜 0)'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49679\.js',/.test(t)&&/\[html,'0\.49\.6\.(79|80|81|82|83|84|85|86|87|88|89|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49679 · check.js 판 0.49.6.79 (v0.49.6.80 = v49680)'); }

console.log('(a) reqNoteCheck — L/C 본문만');
const HEAD='﻿【LC 판독 결과 — 0 복원 후 · 전문 】\nLC 번호: TESTLC00001\n\n'+'='.repeat(60)+'\n';
const FILE='=== LRS-2699TST1_TESTLC00001.pdf ===\n';
const H0=HEAD+FILE+'--- Page 1 ---\n\n--- Page 2 ---\n';
const HB=HEAD+FILE+'--- Page 1 ---\n:20: DOCUMENTARY CREDIT NUMBER\n:46A: DOCUMENTS REQUIRED\n+ SIGNED COMMERCIAL INVOICE IN 3 COPIES\n+ PACKING LIST IN 2 COPIES\n--- Page 2 ---\n:47A: ADDITIONAL CONDITIONS\n+ ALL DOCUMENTS MUST SHOW BENEFICIARY TEL 03-0000-0000\n';
const row={id:'r1', quote:'SIGNED COMMERCIAL INVOICE IN 3 COPIES'};
const fix=v=>({row:'r1', kind:'fix', value:v});
const NG={ok:false, apply:false, why:DOC.V41.NOT_LC}, AP={ok:true, apply:true};
for(const v of ['LRS-2699TST1','TESTLC00001','LRS-2699TST1_TESTLC00001.pdf','PAGE 1','PDF']){
  eq(DOC.reqNoteCheck(row, H0, fix(v)), NG, '① 머리만 원문 · 「直す」 = '+v+' → 반영 안 함');
  if(ODOC) eq(ODOC.reqNoteCheck(row, H0, fix(v)).apply, true, '① 옛 판 재현 = 머리 글자로 반영 ('+v+')'); }
for(const v of ['LRS-2699TST1','TESTLC00001','PAGE 2']){
  eq(DOC.reqNoteCheck(row, HB, fix(v)), NG, '② 본문 있는 L/C · 파일 이름 · 頁 印에만 있는 값 = '+v+' → 반영 안 함');
  if(ODOC) eq(ODOC.reqNoteCheck(row, HB, fix(v)).apply, true, '② 옛 판 재현 ('+v+')'); }
for(const v of ['PACKING LIST IN 2 COPIES','packing list in 2 copies','TEL 03-0000-0000','DOCUMENTARY CREDIT NUMBER']){
  eq(DOC.reqNoteCheck(row, HB, fix(v)), AP, '③ 본문에 있는 값 = '+v+' → 반영 (지금과 같음)');
  if(ODOC) eq(DOC.reqNoteCheck(row, HB, fix(v)), ODOC.reqNoteCheck(row, HB, fix(v)), '③ 옛 판과 같음 ('+v+')'); }
eq(DOC.reqNoteCheck(row, H0, fix('INVOICE IN 3 COPIES')), AP, '③ 머리만이어도 행 quote 에 있는 값 = 반영 (quote 대조 그대로)');
eq(DOC.reqNoteCheck(row, HB, fix('CERTIFICATE OF ORIGIN')), NG, '③ 어디에도 없는 값 = 반영 안 함 (그대로)');
eq([DOC.reqNoteCheck(row, '', fix('LRS-2699TST1')), DOC.reqNoteCheck(row, null, fix('INVOICE IN 3')), DOC.reqNoteCheck(null, HB, fix('X')), DOC.reqNoteCheck(row, HB, {row:'r1', kind:'ok'}), DOC.reqNoteCheck(row, HB, fix('  '))],
   [NG, AP, {ok:false, why:'row'}, {ok:true, apply:false}, {ok:true, apply:false}], '원문 없음 · 행 없음 · fix 아님 · 빈 값 = 옛 판과 같은 꼴');
{ const plain=':46A: DOCUMENTS REQUIRED\n+ PACKING LIST IN 2 COPIES\n'; eq(DOC.reqNoteCheck(row, plain, fix('PACKING LIST IN 2 COPIES')), AP, '머리 없는 원문 = 그대로 반영');
  if(ODOC) eq(DOC.reqNoteCheck(row, plain, fix('PACKING LIST')), ODOC.reqNoteCheck(row, plain, fix('PACKING LIST')), '머리 없는 원문 = 옛 판과 같음'); }

console.log('(b) lcExpect → lcSpan — 본문 글꼴로만');
{ const ctx={lcText:HB};
  eq(DOC.lcExpect('crcf9_all', 'packing  list in 2 copies', ctx), 'PACKING LIST IN 2 COPIES', '④ 본문 안 값 = 본문 글꼴로 맞춤');
  if(ODOC) eq(DOC.lcExpect('crcf9_all', 'packing  list in 2 copies#signed commercial invoice in 3 copies', ctx), ODOC.lcExpect('crcf9_all', 'packing  list in 2 copies#signed commercial invoice in 3 copies', ctx), '④ 본문 안 값 = 옛 판과 같은 결과');
  eq(DOC.lcExpect('crcf9_all', 'lrs-2699tst1_testlc00001', ctx), 'lrs-2699tst1_testlc00001', '④ 파일 이름에만 있는 글 = 맞추지 않음 (그대로)');
  if(ODOC) eq(ODOC.lcExpect('crcf9_all', 'lrs-2699tst1_testlc00001', ctx), 'LRS-2699TST1_TESTLC00001', '④ 옛 판 재현 = 머리 글꼴로 맞춤');
  eq(DOC.lcExpect('crcf9_all', 'packing list', {lcText:H0}), 'packing list', '머리만 원문 = 바뀜 0');
  eq(DOC.lcExpect('crcf9_all', 'x', {lcText:''}), null, '원문 없음 = null (그대로)'); }

console.log('(c) siDeadlineApply — IMG0 = err_log 0');
const runApply=async (h, D, e)=>{ const calls=[]; const S={siLcNg:{}, ct:{'id-tst1':{cr49f_sale_contract_no:'LRS-2699TST1'}}};
  const F=appFns(h,['siDeadlineApply'],{DOC:D, S, siDeadlineApply0:async()=>{}, siLineApply71:async(id,res,ng)=>{ if(e) ng.e=e; }, siBl96Run:async()=>{}, readNg75:(...a)=>{ calls.push(a); }});
  await F.siDeadlineApply('id-tst1', {at:'T1'}); return {calls, ng:S.siLcNg['id-tst1']||null}; };
{ const a=await runApply(HTML, DOC, DOC.V49670.IMG0); eq(a.calls.length, 0, '⑤ IMG0 → readNg75 0'); eq(a.ng, {e:DOC.V49670.IMG0, at:'T1'}, '⑤ IMG0 → 빨간 줄 (S.siLcNg) 그대로');
  if(OLD){ const o=await runApply(OLD, ODOC, ODOC.V49670.IMG0); eq(o.calls.length, 1, '⑤ 옛 판 재현 = IMG0 도 readNg75 1'); eq(o.ng, a.ng, '⑤ 빨간 줄 옛 판과 같음'); } }
for(const e of ['429 Too Many Requests','L/C 原文', DOC.V49670.IMG0+' ']){ const a=await runApply(HTML, DOC, e);
  eq([a.calls.length, a.calls[0]&&a.calls[0][0], a.calls[0]&&a.calls[0][1], a.calls[0]&&a.calls[0][2]], [1,'siDeadlineApply',e,{contract:'LRS-2699TST1'}], '⑤ 다른 이유 ('+e+') → readNg75 1 (옛 판과 같음)'); }
{ const a=await runApply(HTML, DOC, ''); eq([a.calls.length, a.ng], [0, null], '⑤ 이유 없음 → 0 · 빨간 줄 0'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exit(1); });
