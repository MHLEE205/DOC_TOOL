/* v0.49.6.110 시험 (지시서 D-00 R99ZI · REQ-71 · 미츠나리 M-254 · M-255 · 결정 #95 · #76 · #52 · #20) — 가짜 값만 (TESTLC2699ZI · TSTPO-4501 · EXAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.110 · 푸터 ✦ · r99zi 로 되돌리면 v0.49.6.109 (f84aa89) 와 바이트 같음 · 바뀐 함수 = insPlan · insRender · insTabAfter · 더한 함수 = insNoNum99ZI · insPo99ZI · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m85
   (가) 실제 꼴 (R034: code 행 · expect [PO, L/C] · 인용에 번호 없음 · 번호는 45A 원문 「PO NO : …」 · COMPASS PO 없음) → 「PURCHASE ORDER 값」 1 줄 (L/C NO. 다음 · HS 앞 · ref:po) · 옛 판 = 줄 없음 (재현)
   (나) AI 행 (expect 「PO number」) + 판독 po (L/C 원문에 글자 그대로) → PO 줄 · 판독 po 가 원문에 없음 → 빨강
   (다) 주소 행 (R085 꼴 「FIELD 50, APPLICANT ADDRESS : … 10350, INDONESIA」) → Goods 에 없음 · 詳細 (todo) 에 있음 · 옛 판 = Goods 에 들어감 (재현)
   (라) 값이 원문에 없음 · PO 두 개 · L/C 번호와 같은 값 → 빨강 1 줄 (✗) · AI 값으로 채우지 않음
   (마) ctx.po 있음 · 保険証 제외 L/C · 입れない 규칙 · 47A 가 PO 를 이미 원문 값으로 줌 = 옛 판과 같은 Goods (빨강 0)
   (바) 번호 값 행 (IMPORT LICENCE · 번호만 · 동사 있는 주소 · L/C 번호) = 옛 판과 같음 (느슨해짐 0)
   OLDCODE=1 node r99zi_test.js = 옛 판 (f84aa89) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('f84aa89','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zj').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.111 (R99ZJ): R99ZJ 바뀜 먼저 되돌림 */
const R=require('./r99zi');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD); if(!D.insNoNum99ZI) D.insNoNum99ZI=()=>null;   /* OLDCODE = 새 함수 없음 → FAIL 로 셈 */
const A=fnMap(OLD), B=fnMap(HTML);
const PO_NG='L/C 47A が PO 番号を求めていますが 値を L/C 原文に見つけられません — Goods に PO 番号を入れてください';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.110<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.110'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.110 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zi 로 되돌리면 v0.49.6.109 (f84aa89) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
ok(HTML.indexOf("PO_NG:'"+PO_NG+"'")>=0,'빨강 문구 = 지시서 그대로');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), add=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['insPlan','insRender','insTabAfter'],'바뀐 함수 = insPlan · insRender · insTabAfter 만'); eq(add,['insNoNum99ZI','insPo99ZI'],'더한 함수 = insNoNum99ZI · insPo99ZI'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['insLc46','ins43Check','insLcExcluded','insDrop','insGoodsHead','insLcNoGrow','insUnits42','rest42','fdcIns','fdcReqIns','fdcDocReq','genCheck'].forEach(n=>ok(A['doc-core:'+n]&&A['doc-core:'+n]===B['doc-core:'+n],n+' 글자 그대로'));
  ['insPlan','insNoNum99ZI','insPo99ZI'].forEach(n=>ok(!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost|dvWrite/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  const tab=Object.keys(B).find(k=>/:insTabAfter$/.test(k)), tabO=Object.keys(A).find(k=>/:insTabAfter$/.test(k));
  ok(B[tab].replace(" lcPo:cp.lc&&typeof cp.lc.po==='string'?cp.lc.po:'',",'')===A[tabO],'insTabAfter = ctx 에 판독 po (lcPo) 1 칸 더함만');
  const rn=Object.keys(B).find(k=>/:insRender$/.test(k)); ok(/nolc\?'':P\.numNg99ZI/.test(B[rn]),'insRender = 빨강 줄에 numNg99ZI'); }
{ const MJ=require('./r99zj').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m85'&&MJ.tool==='v0.49.6.110','使い方 m85 (tool v0.49.6.110)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf(PO_NG)>=0&&J.indexOf('PURCHASE ORDER 番号')>=0&&J.indexOf('住所だけの行')>=0,'使い方 7 保険 = PO 줄 · 빨강 · 주소 줄 문장');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('f84aa89','manual/manual.json'))),'manual m85 → m84 되돌림 = f84aa89'); }

/* ── 가짜 L/C ── */
const LCNO='TESTLC2699ZI';
const txt=(o)=>['READ HEADER (fake)','====================================',
  ':20: DOCUMENTARY CREDIT NUMBER',' '+LCNO,
  ':45A: DESCRIPTION OF GOODS AND/OR SERVICES',' '+(o.g45||'200 MT WASTE PAPER - SOP PO NO : TSTPO-4501 COUNTRY OF ORIGIN : JAPAN'),
  ':46A: DOCUMENTS REQUIRED',' 1. SIGNED COMMERCIAL INVOICE IN 3 FOLDS',' 2. FULL SET OF CLEAN ON BOARD BILL OF LADING',' 3. ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.',
  ':47A: ADDITIONAL CONDITIONS',' 1. ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER.',' 2. FIELD 50, APPLICANT ADDRESS : EXAMPLE TOWER 2 LT.9, NO.51, EXAMPLE CITY, 10350, INDONESIA'].concat(o.more||[]).join('\n');
const row=(id,src,quote,expect,x)=>Object.assign({id, source:src, quote, when:'DOC', docs:['ALL'], check:'has_text', expect, topic:'ai', severity:'相違', by:'ai'}, x||{});
const R034=row('R034','47A-1','ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER',['TSTPO-4501',LCNO],{topic:'all_docs_lc_po', by:'code'});
const R085=row('R085','47A-2','FIELD 50, APPLICANT ADDRESS : EXAMPLE TOWER 2 LT.9, NO.51, EXAMPLE CITY, 10350, INDONESIA','Applicant address where shown: EXAMPLE TOWER 2 LT.9, NO.51, EXAMPLE CITY, 10350, INDONESIA',{severity:'注意'});
const INS=row('R016','46A-3','ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.','',{docs:['INS'], topic:'ins_clause', check:'has_text', by:'code'});
const req=(rows)=>({lc_no:LCNO, rows:[INS].concat(rows), clauses:[{key:'46A-3', quote:INS.quote}], by_doc:{INS:['R016'].concat(rows.map(r=>r.id+':all'))}});
const ctx=(o)=>Object.assign({req:req(o.rows||[R034,R085]), lcText:txt(o), lcNo:LCNO, lcDate:'DEC 22, 2026', country:'INDONESIA', insCfg:'X', items:[{productname:'WASTE PAPER - SOP', bales:10, nwKg:10000, hsCode:'4707.20.00'}], cif:1000}, o.ctx||{});
const G=(P)=>P.goods.value.split('\n');

console.log('(가) R034 꼴 → PO 줄');
{ const c=ctx({}), P=D.insPlan(c), g=G(P);
  const i1=g.indexOf('L/C NO. '+LCNO+' DATED ON DEC 22, 2026'), i2=g.indexOf('PURCHASE ORDER TSTPO-4501'), i3=g.indexOf('4707.20.00');
  ok(i2>=0,'PURCHASE ORDER TSTPO-4501 1 줄',g); ok(i1>=0&&i1<i2&&i2<i3,'자리 = L/C NO. 다음 · HS 앞',g); eq(g.filter(x=>/TSTPO-4501/.test(x)).length,1,'PO 줄 1 개');
  ok(P.map.some(m=>m.row==='ref:po'&&m.field==='goods'),'map ref:po'); eq(P.numNg99ZI,'','빨강 0'); ok(P.goods.st!=='✗','Goods ✗ 아님',P.goods.st);
  const P0=D0.insPlan(c); ok(!/TSTPO-4501/.test(P0.goods.value),'옛 판 = PO 줄 없음 (재현)'); }

console.log('(나) AI 행 + 판독 po');
{ const R1=row('R035','47A-1','ALL DOCUMENTS MUST INDICATE PO NUMBER','PO number');
  const g45='GOODS SHIPPED AS PER PURCHASE ORDER NO. TSTPO-7702 . NAME OF GOODS : WASTE PAPER';
  let P=D.insPlan(ctx({rows:[R1], g45, ctx:{lcPo:'TSTPO-7702'}})); ok(G(P).indexOf('PURCHASE ORDER TSTPO-7702')>=0,'판독 po 가 원문에 있음 → PO 줄',G(P)); eq(P.numNg99ZI,'','빨강 0');
  P=D.insPlan(ctx({rows:[R1], g45, ctx:{lcPo:'TSTPO-9999'}})); ok(!/TSTPO-9999/.test(P.goods.value),'판독 po 가 원문에 없음 → 쓰지 않음'); eq(P.numNg99ZI,PO_NG,'→ 빨강'); ok(P.goods.st==='✗'||P.goods.why===PO_NG,'Goods ✗ · 이유 = 빨강 문구',[P.goods.st,P.goods.why]);
  P=D.insPlan(ctx({rows:[R1], g45})); eq(P.numNg99ZI,PO_NG,'판독 po 없음 · 행 값 없음 → 빨강'); ok(P.warn.indexOf(PO_NG)>=0,'warn 에 빨강 문구'); }

console.log('(다) 주소 행 → Goods 에 없음');
{ const c=ctx({}), P=D.insPlan(c), P0=D0.insPlan(c);
  ok(!/APPLICANT ADDRESS/.test(P.goods.value),'Goods 에 주소 줄 없음'); ok(P.todo.some(t=>t.row==='R085'&&/APPLICANT ADDRESS/.test(t.text)),'詳細 (todo) 에 있음');
  ok(/APPLICANT ADDRESS/.test(P0.goods.value),'옛 판 = Goods 에 들어감 (재현)');
  [ "BENEFICIARY'S ADDRESS: EXAMPLE BLDG 5FL, 2-8-11 EXAMPLE, TOKYO, JAPAN 101-0064", 'APPLICANT ADDRESS: EXAMPLE PLAZA, JAKARTA 10350 TEL: 62-21-555-0100', 'CONTACT 12 DEC 2026 EXAMPLE OFFICE 2026-12-01' ].forEach(q=>ok(D.insNoNum99ZI(q)===true,'번호 값 아님: '+q.slice(0,40)));
  [ 'ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 1234/AB', '+ 4599 2371', 'ALL DOCUMENTS MUST SHOW APPLICANT ADDRESS EXAMPLE 10350', 'L/C NO. TESTLC2699ZI', 'NPWP 01.234.567.8-999.000', 'CONTRACT 2612-5501', 'PO NO. TSTPO-4501' ].forEach(q=>ok(D.insNoNum99ZI(q)===false,'번호 값 (그대로): '+q.slice(0,40))); }

console.log('(라) 값 못 정함 → 빨강');
{ let R1=Object.assign({}, R034, {expect:['TSTPO-8888',LCNO]}); let P=D.insPlan(ctx({rows:[R1]})); ok(!/TSTPO-8888/.test(P.goods.value),'원문에 없는 값 = 쓰지 않음'); eq(P.numNg99ZI,PO_NG,'→ 빨강');
  R1=Object.assign({}, R034, {expect:['TSTPO-4501','TSTPO-4502',LCNO]}); P=D.insPlan(ctx({rows:[R1], g45:'WASTE PAPER PO NO : TSTPO-4501 / TSTPO-4502'})); ok(!/PURCHASE ORDER/.test(P.goods.value),'PO 두 개 = 고르지 않음'); eq(P.numNg99ZI,PO_NG,'→ 빨강');
  R1=Object.assign({}, R034, {expect:[LCNO]}); P=D.insPlan(ctx({rows:[R1]})); ok(!/PURCHASE ORDER/.test(P.goods.value),'L/C 번호 = PO 로 쓰지 않음'); eq(P.numNg99ZI,PO_NG,'→ 빨강');
  R1=Object.assign({}, R034, {expect:['TSTPO-450',LCNO]}); P=D.insPlan(ctx({rows:[R1]})); ok(!/PURCHASE ORDER TSTPO-450$/m.test(P.goods.value),'원문 번호의 일부 (TSTPO-450 ⊂ TSTPO-4501) = 쓰지 않음'); }

console.log('(마) 옛 판과 같은 곳');
{ const same=(c,m)=>{ const P=D.insPlan(c), P0=D0.insPlan(c); eq(G(P).filter(x=>!/APPLICANT ADDRESS/.test(x)),G(P0).filter(x=>!/APPLICANT ADDRESS/.test(x)),m+' — Goods 같음 (주소 줄 빼고)'); eq(P.numNg99ZI,'',m+' — 빨강 0'); return P; };
  let P=same(ctx({ctx:{po:'TSTPO-1234'}}),'ctx.po 있음'); ok(G(P).indexOf('PURCHASE ORDER TSTPO-1234')>=0&&!/TSTPO-4501/.test(P.goods.value),'ctx.po 가 먼저 (원문 값 안 씀)');
  P=same(ctx({rows:[Object.assign({}, R034, {except:['INS']}), R085]}),'保険証 제외 L/C'); ok(!/PURCHASE ORDER/.test(P.goods.value),'제외 = PO 줄 0');
  P=same(ctx({ctx:{dropRules:[{buyer:'EXAMPLE BUYER', drop:['po'], on:true}], buyer:'EXAMPLE BUYER'}}),'入れない 규칙 (po)'); ok(!/PURCHASE ORDER/.test(P.goods.value)&&P.warn.some(w=>/学習の規則/.test(w)),'규칙 = PO 줄 0 · 회색 안내');
  const R2=row('R040','47A-3','ALL DOCUMENTS MUST SHOW PO NO. TSTPO-4501','PO NO. TSTPO-4501');
  P=same(ctx({rows:[R2], more:[' 3. ALL DOCUMENTS MUST SHOW PO NO. TSTPO-4501']}),'47A 가 원문 값 줌'); eq(G(P).filter(x=>/TSTPO-4501/.test(x)).length,1,'PO 줄 겹침 0');
  P=same(ctx({rows:[]}),'47A 행 없음'); ok(!/PURCHASE ORDER/.test(P.goods.value),'PO 요구 없음 = PO 줄 0'); }

console.log('(바) 번호 값 행 = 옛 판과 같음 (느슨해짐 0)');
{ const Rl=row('R050','47A-4','ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 1234/AB','1234/AB'), Rc=row('R051','47A-5','ALL DOCUMENTS MUST SHOW CONTRACT NO. 2612-5501','2612-5501');
  const c=ctx({rows:[Rl,Rc], more:[' 4. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 1234/AB',' 5. ALL DOCUMENTS MUST SHOW CONTRACT NO. 2612-5501']}), P=D.insPlan(c), P0=D0.insPlan(c);
  eq(G(P),G(P0),'LICENCE · CONTRACT 번호 줄 = 옛 판과 같음'); ok(/1234\/AB/.test(P.goods.value)&&/2612-5501/.test(P.goods.value),'번호 줄 있음',G(P)); }

console.log((fail?'❌ FAIL ':'✅ PASS ')+pass+'/'+(pass+fail));
if(fail) process.exitCode=1;
