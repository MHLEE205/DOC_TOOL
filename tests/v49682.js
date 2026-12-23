/* v0.49.6.82 시험 (지시서 D-00 R96J5 · 미츠나리 M-152 · M-154 · 결정 #20 · #52) — 가짜 값만 (LRS-2699TST1 · TESTLC00001 · TESTLC0001 · TESTBUYER) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.82 · 푸터 ✦ · r96j5 로 되돌리면 v0.49.6.81 (caf74e8) 와 바이트 같음 · 바뀐 함수 = siLines71 · blkList 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 바뀜 0 (m64 · 화면 문구 바뀜 0)
   (a) siLines71 — 판독 머리 (「=」 60 자 선 앞 · 「=== 書類の名前.pdf ===」) 에만 있는 S/I 조각 = 「L/C にある」 아님 → 빠짐 (옛 판 = 남음 · 되돌림 쌍) · 본문에 있는 조각 = 남음 · 본문 0 = body0 그대로 · 머리 없는 글 = 옛 판과 같음
   (b) blkList — S/I B/L 줄이 머리에만 있음 = 체크 행 없음 (옛 판 = 행 있음) · 본문에 있음 = 행 그대로 · 머리 없는 글 = 옛 판과 같음
   (c) 엔진 고정 A1_ENGINE = CONTRACT_SEND e4ae38a · a1_bench v0.17 · sha256 = git 의 그 파일 · BL · ACL · FD 고정 그대로 · 고정한 엔진 lcSectionText = Amend 46B 반영 블록 + 원문 · 46B 없음 = v0.16 (cf20d7c) 와 같은 글
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),vm=require('vm'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j6').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.83 (R96J6): R96J6 바뀜 되돌림 (새 판은 v49683) */
const R=require('./r96j5');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','caf74e8:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const ODOC=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'../../CONTRACT_SEND'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.82<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.82'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.82 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j5 로 되돌리면 v0.49.6.81 (caf74e8) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const H=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; }, A=H(fnMap(OLD)), B=H(fnMap(HTML));
  eq(Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(),['doc-core:blkList','doc-core:siLines71'],'바뀐 함수 (선언) = blkList · siLines71 만');
  eq([Object.keys(A).filter(k=>!(k in B)), Object.keys(B).filter(k=>!(k in A))],[[],[]],'없어진 · 새 함수 0');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')',wf.filter(k=>A[k]!==B[k]));
  ['doc-core:lcBody55','doc-core:lcSpan','doc-core:reqNoteCheck','doc-app:siLineApply71','doc-app:siLcCtx','doc-app:lcTextOf','doc-core:blkRunSi'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로')); }
{ const MJ=require('./r96j7').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.84 (R96J7): m65 → m64 */ eq([MJ.version,MJ.tool],['m64','v0.49.6.81'],'使い方 바뀜 0 (m64 · 화면 문구 바뀜 0)'); eq(R.manual(MJ),MJ,'r96j5.manual = 그대로'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49682\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[2-9]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49682 · check.js 판 0.49.6.82'); }

console.log('(a) siLines71 = L/C 본문만');
const HEAD='\ufeff【LC 판독 결과 — 0 복원 후 · HEX→# 정규화 0곳 · 전문 700(1/1)】\nLC 번호: TESTLC00001 / 발행은행 키: BIC:TESTBKXX (700:INPUT HEADER)\n:20: DOCUMENTARY CREDIT NUMBER = TESTLC00001\n:47A: ADDITIONAL CONDITIONS = HEAD ONLY RESTATED CLAUSE EXAMPLE\n\n'+'='.repeat(60)+'\n';
const BODY='=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\nFORM OF DOCUMENTARY CREDIT :40A  IRREVOCABLE\nDESCRIPTION OF GOODS :45A  TEST PULP GRADE A\n+ ORIGIN: JAPAN\nDOCUMENTS REQUIRED :46A  SIGNED COMMERCIAL INVOICE IN 3 COPIES\n';
const ALL='+ ORIGIN: JAPAN\n+ HEAD ONLY RESTATED CLAUSE EXAMPLE\n+ TEST PULP GRADE A';
const mkRes=(o)=>Object.assign({no:'LRS-2699TST1', id:'id-tst1', at:'2026-12-21T06:00:00.000Z', engine:'a1_bench test', firstBank:false, lc:{lcNo:'TESTLC00001', image:false},
  rec:{sinos:{'1':{crcf9_all:ALL, crcf9_po_vo:'PO-TST1'}}, basis:{}}, prevSi:{no:'LRS-2698TST1', sinos:{'1':{crcf9_all:'+ ORIGIN: JAPAN', crcf9_po_vo:'PO-TST0'}}}}, o||{});
const sig=r=>({skip:r.skip, body0:!!r.body0, drops:r.drops.map(d=>d.sn+' '+d.col+' '+JSON.stringify(d.lines))});
{ const res=mkRes(), n=DOC.siLines71(res,{lcText:HEAD+BODY});
  eq(sig(n),{skip:'', body0:false, drops:['1 crcf9_all ["+ HEAD ONLY RESTATED CLAUSE EXAMPLE"]']},'머리에만 있는 줄 = 빠짐 (L/C 원문 아님)');
  eq(res.rec.sinos['1'].crcf9_all,'+ ORIGIN: JAPAN\n+ TEST PULP GRADE A','본문의 줄 (TEST PULP GRADE A) · 前回 줄 = 남음');
  if(ODOC){ const o=ODOC.siLines71(mkRes(),{lcText:HEAD+BODY}); eq(sig(o).drops,[],'옛 판 = 머리 글자를 L/C 로 봐 남겼음 (되돌림 쌍)'); } }
{ const n=DOC.siLines71(mkRes(),{lcText:BODY}); eq(sig(n).drops,['1 crcf9_all ["+ HEAD ONLY RESTATED CLAUSE EXAMPLE"]'],'머리 없는 글 = 같은 결과');
  if(ODOC) eq(sig(n),sig(ODOC.siLines71(mkRes(),{lcText:BODY})),'머리 없는 글 = 옛 판과 같음'); }
{ const mk=()=>mkRes({rec:{sinos:{'1':{crcf9_all:'+ LRS-2699TST1 TESTLC00001\n+ TEST PULP GRADE A', crcf9_po_vo:'PO-TST1'}}, basis:{}}});
  const B20=BODY.replace('FORM OF DOCUMENTARY CREDIT','DOCUMENTARY CREDIT NUMBER :20  TESTLC00001\nFORM OF DOCUMENTARY CREDIT');
  eq(DOC.siLines71(mk(),{lcText:HEAD+B20}).drops.length,1,'본문에 L/C 번호만 있고 「계약+L/C」 이어진 글은 書類の名前 에만 = 빠짐 (L/C 원문 아님)');
  eq(sig(DOC.siLines71(mk(),{lcText:HEAD+BODY})).drops,['1 crcf9_all ["+ LRS-2699TST1 TESTLC00001"]'],'L/C 번호가 머리 · 書類の名前 에만 = 그 줄 빠짐 (L/C 원문 아님 · 엄격)');
  if(ODOC) eq(ODOC.siLines71(mk(),{lcText:HEAD+BODY}).drops.length,0,'옛 판 = 머리 · 書類の名前 의 번호로 남겼음'); }
{ const IMG0=HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n', n=DOC.siLines71(mkRes(),{lcText:IMG0});
  eq(sig(n),{skip:'nolc', body0:true, drops:[]},'본문 0 = body0 그대로 (줄 안 뺌)'); if(ODOC) eq(sig(n),sig(ODOC.siLines71(mkRes(),{lcText:IMG0})),'본문 0 = 옛 판과 같음'); }
{ eq(sig(DOC.siLines71(mkRes(),{lcText:''})),{skip:'nolc', body0:false, drops:[]},'L/C 글 없음 = nolc (body0 아님 · 옛 판과 같음)');
  if(ODOC) eq(sig(DOC.siLines71(mkRes(),{lcText:''})),sig(ODOC.siLines71(mkRes(),{lcText:''})),'L/C 글 없음 = 옛 판과 같음');
  const tt=DOC.siLines71(mkRes({kind:'tt'}),{lcText:''}); ok(tt.skip!=='nolc','T/T = L/C 없이 前回 만 (그대로)',tt); }

console.log('(b) blkList = L/C 본문만');
{ const base=x=>({lc:{}, lcText:x, si:{crcf9_bl_text1:'HEAD ONLY RESTATED CLAUSE EXAMPLE', crcf9_bl_text2:'SIGNED COMMERCIAL INVOICE IN 3 COPIES'}, kind:'si', cp:{}});
  const ids=a=>a.filter(x=>/^si_/.test(x.id)).map(x=>x.id+'|'+x.quote);
  const n=ids(DOC.blkList(base(HEAD+BODY)));
  eq(n,['si_crcf9_bl_text2|SIGNED COMMERCIAL INVOICE IN 3 COPIES'],'B/L 줄: 머리에만 있음 = 행 없음 · 본문에 있음 = 행');
  if(ODOC){ eq(ids(ODOC.blkList(base(HEAD+BODY))),['si_crcf9_bl_text1|HEAD ONLY RESTATED CLAUSE EXAMPLE','si_crcf9_bl_text2|SIGNED COMMERCIAL INVOICE IN 3 COPIES'],'옛 판 = 머리 줄도 행 (되돌림 쌍)');
    eq(ids(DOC.blkList(base(BODY))),ids(ODOC.blkList(base(BODY))),'머리 없는 글 = 옛 판과 같음'); }
  eq(ids(DOC.blkList(base(HEAD+'=== LRS-2699TST1_TESTLC00001.pdf ===\n'))),[],'본문 0 = S/I B/L 행 없음'); }

console.log('(c) 엔진 고정 A1_ENGINE = a1_bench v0.17');
const pin=k=>{ const m=HTML.match(new RegExp('const '+k+' = \\{commit:\'([0-9a-f]{40})\', sha256:\'([0-9a-f]{64})\', ver:\'([\\d.]+)\'\\}')); return m?{commit:m[1],sha256:m[2],ver:m[3]}:null; };
const C='e4ae38a563457765a5ac5780e466e12658c4cd87', H='bd7c5a383af3013542d172c700a8d25d5221e57f2b27a6e9ad4fc2c748312b63';
eq(pin('A1_ENGINE'),{commit:C,sha256:H,ver:'0.17'},'A1_ENGINE = e4ae38a · a1_bench v0.17');
if(OLD) ['BL_ENGINE','ACL_ENGINE','FD_ENGINE','LC_LIB'].forEach(k=>{ const o=OLD.match(new RegExp('const '+k+' = [^\\n]*')), n=HTML.match(new RegExp('const '+k+' = [^\\n]*')); ok(!o&&!n||(!!o&&!!n&&o[0]===n[0]),k+' 줄 그대로'); });
const SRC=git(C,'a1_bench.html');
if(SRC){ ok(crypto.createHash('sha256').update(Buffer.from(SRC,'utf8')).digest('hex')===H,'A1_ENGINE sha256 = git e4ae38a:a1_bench.html'); ok(/version:'0\.17'/.test(SRC),'고정 파일 판 0.17');
  const load=h=>{ const c={console}; vm.createContext(c); vm.runInContext(h.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';this.A1C=A1C;',c); return c.A1C; };
  const N=load(SRC), OS=git('cf20d7c','a1_bench.html'), O=OS?load(OS):null;
  const L46=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' DOCUMENTS REQUIRED            :46A','  1. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS.','  2. PACKING LIST IN 2 ORIGINALS.'];
  const A46=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTS REQUIRED            :46B','  /REPALL/','  .','  UNDER FIELD 46A POINT 1, AMENDED TO :','  SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS','  .','  PLEASE DELETE 46A POINT 2'];
  const t=N.lcSectionText(L46.concat(A46).join('\n'));
  ok(/:46A: DOCUMENTS REQUIRED \(Amend 46B 反映\)\n1\. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS\n2\. DELETED BY AMENDMENT\n\n:46A: DOCUMENTS REQUIRED\n1\. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS\./.test(t),'고정 엔진: 46B 반영 블록 + 원문 46A',t);
  if(O){ ok(O.lcSectionText(L46.concat(A46).join('\n')).indexOf('反映')<0,'옛 고정 (cf20d7c) = 반영 없음'); ok(O.lcSectionText(L46.join('\n'))===N.lcSectionText(L46.join('\n')),'46B 없음 = 옛 고정과 같은 글'); } }
else console.log('  (CONTRACT_SEND 클론 없음 — sha 대조 건너뜀)');

console.log(`\nv49682 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
