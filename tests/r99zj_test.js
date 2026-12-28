/* v0.49.6.111 시험 (지시서 D-00 R99ZJ · 미츠나리 M-256 · M-257 · M-258 · M-259 · 결정 #95 · #52 · #20) — 가짜 값만 (TESTLC2699ZJ · TSTPO-4501 · TSTVO-3301 · EXAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.111 · 푸터 ✦ · r99zj 로 되돌리면 v0.49.6.110 (a8c06ea) 와 바이트 같음 · 바뀐 함수 = fdcDocReq · genCheck · insPlan · insPo99ZI · 더한 함수 = po99ZJ · voAt99ZJ · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m86
   (가) 生成直後 TJ 꼴 (code 행 · expect [PO, L/C]) — IV · PL 에 PO 있음 = ✓ · 없음 = ✗ · 옛 판 = PO 줄 없음 (재현)
   (나) 生成直後 MG 꼴 (AI 행 「PO number」) + 판독 po — 원문 글자 = ✗/✓ · 판독 po 가 원문에 없음 · 원문 PO 2 개 = 要目視 1 줄 (AI 값으로 채우지 않음) · 「決まった文字」 가 이미 보는 행만 = 겹침 0
   (다) 生成直後 L/C 번호 (배열 expect 행) — IV · PL 에 없음 = ✗ (옛 판 = IV △ · PL 줄 없음) · 있음 = 줄 0
   (라) FD 確認 fdcDocReq — AI 행 「PO number」 = 원문 글자 PO 로 대조 (옛 판 = 거름으로 빠짐) · 못 정함 = 要目視 1 줄 · TJ code 행 = 옛 판과 같음
   (마) 保険 Goods VO — 원문 「VO NO.」 다음 번호 = 「VO NUMBER 값」 (PURCHASE ORDER 다음 · HS 앞 · ref:vo) · 없음 = 빨강 · PO 빨강이 먼저면 VO = 주의 줄 · ctx.vo 먼저 = 옛 판 · 保険証 제외 = 0 · 入れない 규칙 (po) = PO 만
   (바) R034 詳細 todo — PO · L/C 가 Goods 에 들어간 행 = 「Goods には入れていません」 에서 빠짐 (map 남음 · goods) · 못 넣음 = 그대로
   OLDCODE=1 node r99zj_test.js = 옛 판 (a8c06ea) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('a8c06ea','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zk').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.112 (R99ZK): R99ZK 바뀜 먼저 되돌림 */
const R=require('./r99zj');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD); if(!D.po99ZJ) D.po99ZJ=()=>({need:false,v:'',n:0,rows:[]}); if(!D.voAt99ZJ) D.voAt99ZJ=()=>[];   /* OLDCODE = 새 함수 없음 → FAIL 로 셈 */
const A=fnMap(OLD), B=fnMap(HTML);
const PO_NG='L/C 47A が PO 番号を求めていますが 値を L/C 原文に見つけられません — Goods に PO 番号を入れてください';
const VO_NG='L/C 47A が VO 番号を求めていますが 値を L/C 原文に見つけられません — Goods に VO 番号を入れてください';
const G_UNK='PO 番号を L/C 原文から決められません — 目視で確認してください';
const EX47H='L/C 47A — 保険証にも求める文言（Goods には入れていません';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.111<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.111'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.111 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zj 로 되돌리면 v0.49.6.110 (a8c06ea) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
ok(HTML.indexOf("VO_NG:'"+VO_NG+"'")>=0&&HTML.indexOf("G_UNK:'"+G_UNK+"'")>=0,'빨강 · 要目視 문구 = 지시서 그대로');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), add=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['fdcDocReq','genCheck','insPlan','insPo99ZI'],'바뀐 함수 = fdcDocReq · genCheck · insPlan · insPo99ZI 만'); eq(add,['po99ZJ','voAt99ZJ'],'더한 함수 = po99ZJ · voAt99ZJ'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['insRender','insTabAfter','gcRun','fdcRun','fdLed51','fdcLed51','insLcExcluded','insDrop','insNoNum99ZI','gcPhrase'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  ['po99ZJ','voAt99ZJ','insPo99ZI','genCheck','fdcDocReq','insPlan'].forEach(n=>ok(B['doc-core:'+n]&&!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost|dvWrite/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  ok(B['doc-core:insPo99ZI']&&B['doc-core:insPo99ZI'].replace("function insPo99ZI(rows, lcNo, rawJ, more, k){ const RE=k==='vo'?V99ZJ.VO:V99ZI.PO, need=","function insPo99ZI(rows, lcNo, rawJ, more){ const need=").replace("(RE.test(up(String(r.quote||'')))||k!=='vo'&&/^all_docs","(V99ZI.PO.test(up(String(r.quote||'')))||/^all_docs")===A['doc-core:insPo99ZI'],'insPo99ZI = k (vo) 만 더함 (PO 는 옛 판 그대로)'); }
{ const MJ=require('./r99zk').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m86'&&MJ.tool==='v0.49.6.111','使い方 m86 (tool v0.49.6.111)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf(VO_NG)>=0&&J.indexOf('VO NUMBER 番号')>=0&&J.indexOf('L/C 47A が全書類に PO 番号を求めています — Invoice に PO')>=0&&J.indexOf(G_UNK)>=0,'使い方 7 保険 VO 줄 · 8-2 生成直後 PO 줄');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('a8c06ea','manual/manual.json'))),'manual m86 → m85 되돌림 = a8c06ea'); }

/* ── 가짜 L/C ── */
const LCNO='TESTLC2699ZJ';
const C45='200 MT WASTE PAPER - SOP PO NO : TSTPO-4501 COUNTRY OF ORIGIN : JAPAN';
const row=(id,src,quote,expect,x)=>Object.assign({id, source:src, quote, when:'DOC', docs:['ALL'], check:'has_text', expect, topic:'ai', severity:'相違', by:'ai'}, x||{});
const TJ=row('R034','47A-1','ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER',['TSTPO-4501',LCNO],{topic:'all_docs_lc_po', by:'code'});
const MGp=row('R033','47A-1','ALL DOCUMENTS MUST INDICATE PO NUMBER','PO number');
const MGv=row('R035','47A-1','ALL DOCUMENTS MUST INDICATE PO NUMBER, HS CODE, VO NUMBER','VO number');
const rec=(rows,o)=>Object.assign({lc_no:LCNO, po:'', doc_requirements:{lc_no:LCNO, rows, clauses:[{key:'45A-0', sec:'45A', quote:(o&&o.c45)||C45}].concat(rows.map(r=>({key:r.source, sec:'47A', quote:r.quote}))), by_doc:{IV:rows.map(r=>r.id+':all'), PL:rows.map(r=>r.id+':all')}}}, o&&o.rec||{});
const docs=(iv,pl)=>[{key:'IV',tab:'iv',lines:iv},{key:'PL',tab:'pl',lines:pl}];
const GI=(R0)=>R0.items.filter(x=>x.group==='47A');

console.log('(가) 生成直後 TJ 꼴');
{ const r=rec([TJ]), withPo=['COMMERCIAL INVOICE','L/C NO. '+LCNO,'PO NO. TSTPO-4501'], noPo=['COMMERCIAL INVOICE','L/C NO. '+LCNO];
  let g=D.genCheck(docs(withPo,withPo),{rec:r, src:'dom'}); ok(GI(g).filter(x=>x.want==='TSTPO-4501'&&x.sev==='ok').length===2,'IV · PL 에 PO 있음 = ✓ 2',GI(g)); ok(!GI(g).some(x=>x.sev==='ng'),'✗ 0');
  g=D.genCheck(docs(noPo,withPo),{rec:r, src:'dom'}); const ng=GI(g).filter(x=>x.sev==='ng'&&x.want==='TSTPO-4501'); eq(ng.length,1,'IV 에 PO 없음 = ✗ 1'); ok(ng[0]&&/L\/C 47A が全書類に PO 番号を求めています — Invoice に PO TSTPO-4501 がありません/.test(ng[0].label),'문구',ng[0]&&ng[0].label);
  ok(ng[0]&&ng[0].lcSrc==='47A-1'&&/PURCHASE ORDER NUMBER/.test(ng[0].lcText),'근거 = 47A-1 원문');
  g=D.genCheck(docs(['INVOICE','L/C NO. '+LCNO,'PO NO. TSTPO-45012'],withPo),{rec:r, src:'dom'}); ok(GI(g).some(x=>x.sev==='ng'&&x.want==='TSTPO-4501'),'번호 일부 (TSTPO-45012 안의 TSTPO-4501) = 없음 ✗');
  const g0=D0.genCheck(docs(noPo,noPo),{rec:r, src:'dom'}); ok(!g0.items.some(x=>/TSTPO-4501/.test(x.label)),'옛 판 = PO 줄 없음 (재현)'); }

console.log('(나) 生成直後 MG 꼴 (AI 행 + 판독 po)');
{ const c45='GOODS SHIPPED AS PER PURCHASE ORDER NO. TSTPO-7702 . NAME OF GOODS : WASTE PAPER', noPo=['INVOICE','L/C NO. '+LCNO];
  let g=D.genCheck(docs(noPo,['PL','L/C NO. '+LCNO,'TSTPO-7702']),{rec:rec([MGp],{c45, rec:{po:'TSTPO-7702'}}), src:'dom'}); const n=GI(g).filter(x=>x.want==='TSTPO-7702');
  eq(n.map(x=>x.sev),['ng','ok'],'IV ✗ · PL ✓ (판독 po 가 원문에 글자 그대로)');
  g=D.genCheck(docs(noPo,noPo),{rec:rec([MGp],{c45, rec:{po:'TSTPO-9999'}}), src:'dom'}); let u=GI(g).filter(x=>x.label===G_UNK); eq(u.length,1,'판독 po 가 원문에 없음 = 要目視 1 줄'); ok(u[0]&&u[0].sev==='warn','要目視 = △'); ok(!GI(g).some(x=>/TSTPO-9999/.test(x.label)),'AI 값으로 채우지 않음');
  g=D.genCheck(docs(noPo,noPo),{rec:rec([MGp],{c45:'PO NO : TSTPO-4501 / TSTPO-4502', rec:{po:'TSTPO-4501 / TSTPO-4502'}}), src:'dom'}); eq(GI(g).filter(x=>x.label===G_UNK).length,1,'원문 PO 2 개 = 要目視 1 줄 (고르지 않음)');
  const Rs=row('R050','47A-2','ALL SHIPPING DOCUMENTS MUST INDICATE ORDER NO.2443/0126','ORDER NO. 2443/0126',{by:'code', topic:'all_docs_order_no'});
  g=D.genCheck(docs(noPo,noPo),{rec:rec([Rs],{c45:'WASTE PAPER', rec:{po:'2443/0126'}}), src:'dom'}); const g0=D0.genCheck(docs(noPo,noPo),{rec:rec([Rs],{c45:'WASTE PAPER', rec:{po:'2443/0126'}}), src:'dom'});
  eq(GI(g).length,GI(g0).length,'「決まった文字」 (code · 글자 값) 가 이미 보는 행 = 겹침 0 (옛 판과 같은 줄 수)'); }

console.log('(다) 生成直後 L/C 번호 (배열 expect 행)');
{ const r=rec([TJ]); let g=D.genCheck(docs(['INVOICE','PO NO. TSTPO-4501'],['PL','PO NO. TSTPO-4501']),{rec:r, src:'dom'}); const lc=GI(g).filter(x=>x.want===LCNO&&x.sev==='ng');
  eq(lc.map(x=>x.doc),['Invoice','Packing List'],'IV · PL 에 L/C 번호 없음 = ✗ 2 (겹침 0)');
  const g0=D0.genCheck(docs(['INVOICE','PO NO. TSTPO-4501'],['PL','PO NO. TSTPO-4501']),{rec:r, src:'dom'}); ok(!GI(g0).some(x=>x.want===LCNO&&x.sev==='ng'),'옛 판 = ✗ 0 (IV △ 만 · 재현)');
  g=D.genCheck(docs(['INVOICE','L/C NO. '+LCNO,'PO NO. TSTPO-4501'],['PL','L/C NO. '+LCNO,'PO NO. TSTPO-4501']),{rec:r, src:'dom'}); const g1=D0.genCheck(docs(['INVOICE','L/C NO. '+LCNO,'PO NO. TSTPO-4501'],['PL','L/C NO. '+LCNO,'PO NO. TSTPO-4501']),{rec:r, src:'dom'});
  eq(GI(g).filter(x=>x.want===LCNO).length,GI(g1).filter(x=>x.want===LCNO).length,'L/C 번호 있음 = 새 줄 0'); }

console.log('(라) FD 確認 fdcDocReq');
{ const c45='GOODS SHIPPED AS PER PURCHASE ORDER NO. TSTPO-7702 . NAME OF GOODS : WASTE PAPER', raw=':45A: '+c45+'\n:47A: 1. ALL DOCUMENTS MUST INDICATE PO NUMBER';
  const q=(rows)=>({lc_no:LCNO, rows, clauses:[], by_doc:{IV:rows.map(r=>r.id+':all'), PL:rows.map(r=>r.id+':all')}});
  let o=D.fdcDocReq(q([MGp]), {IV:'INVOICE\nTSTPO-7702', PL:'PACKING LIST'}, raw, {lc_no:LCNO, po:'TSTPO-7702'});
  const iv=o.find(x=>x.key==='d_IV_R033'), pl=o.find(x=>x.key==='d_PL_R033'); ok(iv&&iv.ok===true&&iv.want==='TSTPO-7702','IV 에 PO 있음 = ✓',o); ok(pl&&pl.ok===false,'PL 에 PO 없음 = ✗',pl);
  const o0=D0.fdcDocReq(q([MGp]), {IV:'INVOICE', PL:'PACKING LIST'}, raw, {lc_no:LCNO, po:'TSTPO-7702'}); eq(o0.length,0,'옛 판 = AI 행 「PO number」 거름으로 빠짐 (재현)');
  o=D.fdcDocReq(q([MGp]), {IV:'INVOICE', PL:'PACKING LIST'}, raw, {lc_no:LCNO, po:'TSTPO-9999'}); const u=o.filter(x=>/^d_po_/.test(x.key)); eq(u.length,1,'못 정함 = 要目視 1 줄'); ok(u[0]&&u[0].ok===null&&u[0].why===G_UNK,'要目視 = 不明 (null)',u[0]); ok(!o.some(x=>/TSTPO-9999/.test(x.want||'')),'AI 값으로 채우지 않음');
  o=D.fdcDocReq(q([MGp]), {IV:'INVOICE TSTPO-7702', PL:'PACKING LIST TSTPO-7702'}, '', {lc_no:LCNO, po:'TSTPO-7702'}); ok(o.some(x=>/^d_po_/.test(x.key)),'L/C 원문 없음 + 条項 없음 = 要目視 (원문 대조 못 함)');
  const qt=q([TJ]); qt.clauses=[{key:'45A-0', quote:C45}]; const T={IV:'INVOICE', PL:'PACKING LIST TSTPO-4501 '+LCNO};
  eq(JSON.stringify(D.fdcDocReq(qt, T, ':45A: '+C45, {lc_no:LCNO, po:'TSTPO-4501'})),JSON.stringify(D0.fdcDocReq(qt, T, ':45A: '+C45, {lc_no:LCNO, po:'TSTPO-4501'})),'TJ code 행 = 옛 판과 같음 (겹침 0)'); }

console.log('(마) 保険 Goods VO');
{ const txt=(g45,more)=>['READ HEADER (fake)','====================================',':20: DOCUMENTARY CREDIT NUMBER',' '+LCNO,':45A: DESCRIPTION OF GOODS AND/OR SERVICES',' '+g45,
    ':46A: DOCUMENTS REQUIRED',' 1. SIGNED COMMERCIAL INVOICE IN 3 FOLDS',' 2. ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.',
    ':47A: ADDITIONAL CONDITIONS',' 1. ALL DOCUMENTS MUST INDICATE PO NUMBER, HS CODE, VO NUMBER, AND L/C NUMBER FOR CUSTOMS PURPOSES'].concat(more||[]).join('\n');
  const INS=row('R016','46A-2','ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.','',{docs:['INS'], topic:'ins_clause', by:'code'});
  const req=(rows)=>({lc_no:LCNO, rows:[INS].concat(rows), clauses:[{key:'46A-2', quote:INS.quote}], by_doc:{INS:['R016'].concat(rows.map(r=>r.id+':all'))}});
  const ctx=(o)=>Object.assign({req:req(o.rows||[MGp,MGv]), lcText:txt(o.g45||'GOODS SHIPPED AS PER PURCHASE ORDER NO. TSTPO-7702 VO NO. TSTVO-3301 . WASTE PAPER'), lcNo:LCNO, lcDate:'DEC 22, 2026', country:'INDONESIA', insCfg:'X', items:[{productname:'WASTE PAPER', bales:10, nwKg:10000, hsCode:'4707.20.00'}], cif:1000, lcPo:'TSTPO-7702'}, o.ctx||{});
  const G=P=>P.goods.value.split('\n');
  let P=D.insPlan(ctx({})), g=G(P); const i1=g.indexOf('PURCHASE ORDER TSTPO-7702'), i2=g.indexOf('VO NUMBER TSTVO-3301'), i3=g.indexOf('4707.20.00');
  ok(i2>=0,'VO NUMBER TSTVO-3301 1 줄',g); ok(i1>=0&&i1<i2&&i2<i3,'자리 = PURCHASE ORDER 다음 · HS 앞',g); ok(P.map.some(m=>m.row==='ref:vo'&&m.field==='goods'),'map ref:vo'); eq(P.numNg99ZI,'','빨강 0');
  ok(!/TSTVO-3301/.test(D0.insPlan(ctx({})).goods.value),'옛 판 = VO 줄 없음 (재현)');
  P=D.insPlan(ctx({g45:'GOODS SHIPPED AS PER PURCHASE ORDER NO. TSTPO-7702 . WASTE PAPER'})); ok(!/^VO NUMBER/m.test(P.goods.value),'원문에 VO 번호 없음 = 줄 0'); eq(P.numNg99ZI,VO_NG,'→ 빨강 (Goods ✗)'); ok(P.goods.st===D.V49616.ST_NG,'Goods ✗',P.goods.st);
  P=D.insPlan(ctx({g45:'WASTE PAPER', ctx:{lcPo:''}})); eq(P.numNg99ZI,PO_NG,'PO · VO 둘 다 못 정함 = PO 빨강 먼저'); ok(P.warn.indexOf(VO_NG)>=0,'VO = 주의 줄 (warn)');
  P=D.insPlan(ctx({g45:'GOODS AS PER PURCHASE ORDER NO. TSTPO-7702 VO NO. TSTVO-3301 / VO NO. TSTVO-3302'})); ok(!/^VO NUMBER/m.test(P.goods.value),'VO 2 개 = 고르지 않음'); eq(P.numNg99ZI,VO_NG,'→ 빨강');
  P=D.insPlan(ctx({g45:'PURCHASE ORDER NO. TSTPO-7702 VO NO. '+LCNO})); eq(P.numNg99ZI,VO_NG,'L/C 번호 = VO 로 쓰지 않음');
  const same=(c,m)=>{ const P1=D.insPlan(c), P0=D0.insPlan(c); eq(G(P1),G(P0),m+' — Goods 옛 판과 같음'); return P1; };
  P=same(ctx({ctx:{vo:'TSTVO-1111'}}),'ctx.vo 있음'); ok(G(P).indexOf('VO NUMBER TSTVO-1111')>=0&&!/TSTVO-3301/.test(P.goods.value),'ctx.vo 먼저 (원문 값 안 씀)');
  P=D.insPlan(ctx({rows:[Object.assign({}, MGp, {topic:'all_docs_lc_po', except:['INS']}), MGv]})); ok(!/VO NUMBER|PURCHASE ORDER/.test(P.goods.value),'保険証 제외 = PO · VO 줄 0'); ok(P.numNg99ZI!==VO_NG&&P.warn.indexOf(VO_NG)<0,'제외 = VO 빨강 0');
  P=D.insPlan(ctx({ctx:{dropRules:[{buyer:'EXAMPLE BUYER', drop:['po'], on:true}], buyer:'EXAMPLE BUYER'}})); ok(!/PURCHASE ORDER/.test(P.goods.value),'入れない 규칙 (po) = PO 줄 0 (옛 판과 같음)');
  P=same(ctx({rows:[MGp]}),'VO 요구 없음'); ok(!/VO NUMBER/.test(P.goods.value)&&P.warn.indexOf(VO_NG)<0,'VO 요구 없음 = VO 줄 · 빨강 0');
  ok(D.voAt99ZJ('A VO NO. TSTVO-3301 B V.O. NUMBER: TSTVO-3302').join(',')==='TSTVO-3301,TSTVO-3302','voAt99ZJ = VO NO / V.O. NUMBER 다음 번호'); }

console.log('(바) R034 詳細 todo');
{ const txt=['READ HEADER (fake)','====================================',':20: DOCUMENTARY CREDIT NUMBER',' '+LCNO,':45A: DESCRIPTION OF GOODS',' '+C45,':46A: DOCUMENTS REQUIRED',' 1. ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.',':47A: ADDITIONAL CONDITIONS',' 1. ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER.'].join('\n');
  const INS=row('R016','46A-1','ORIGINAL + 2 COPIES INSURANCE CERTIFICATE COVERING 110PCT CIF VALUE OF GOODS COVERING I.C.C.(A) AND CLAIM PAYABLE IN INDONESIA.','',{docs:['INS'], topic:'ins_clause', by:'code'});
  const c=(R1,o)=>Object.assign({req:{lc_no:LCNO, rows:[INS,R1], clauses:[], by_doc:{INS:['R016',R1.id+':all']}}, lcText:txt, lcNo:LCNO, lcDate:'DEC 22, 2026', country:'INDONESIA', insCfg:'X', items:[{productname:'WASTE PAPER', bales:10, nwKg:10000, hsCode:'4707.20.00'}], cif:1000}, o||{});
  let P=D.insPlan(c(TJ)), P0=D0.insPlan(c(TJ));
  ok(P0.todo.some(t=>t.row==='R034'&&t.text.indexOf(EX47H)===0),'옛 판 = 「Goods には入れていません」 R034 (재현)'); ok(!P.todo.some(t=>t.row==='R034'),'PO · L/C 가 Goods 에 들어감 = todo 에서 빠짐',P.todo);
  ok(P.map.some(m=>m.row==='R034'&&m.field==='goods'),'map 에 남음 (goods)'); eq(P.map.length,P0.map.length,'map 수 같음 (사라지지 않음)'); eq(G0(P),G0(P0),'Goods = 옛 판과 같음 (todo 만 바뀜)');
  const R2=Object.assign({}, TJ, {expect:['TSTPO-8888',LCNO]}); P=D.insPlan(c(R2)); ok(P.todo.some(t=>t.row==='R034'&&t.text.indexOf(EX47H)===0),'PO 를 못 넣음 = todo 그대로'); }
function G0(P){ return P.goods.value.split('\n'); }

console.log((fail?'❌ FAIL ':'✅ PASS ')+pass+'/'+(pass+fail));
if(fail) process.exitCode=1;
