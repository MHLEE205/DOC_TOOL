/* v0.49.6.112 시험 (지시서 D-00 R99ZK · 미츠나리 M-260 · M-261 · M-262 · 결정 #95 · #52 · #20 · #47) — 가짜 값만 (TESTLC2699ZK · TSTPO-4501 · TSTVO-3301 · EXAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.112 · 푸터 ✦ · r99zk 로 되돌리면 v0.49.6.111 (3e88d58) 와 바이트 같음 · 바뀐 함수 · 더한 함수 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m87
   (가) FD 確認 원장 47A ALL PO 요구 + IV 에 PO 없음 = ✗ (옛 판 = L/C 번호만 = ✓ 재현)
   (나) 모든 서류에 PO 있음 = ✓
   (다) 원문에 PO 값 없음 · 「A OR B」 2 개 = 要目視 1 줄 (AI 값 0) · 단위 원문 「SALES ORDER NO. 값」 = 그 값
   (라) PO 요구 없는 L/C = 줄 0 (옛 판과 같은 결과)
   (마) VO 요구 + 값 없음 = 生成直後 · FD 要目視 각 1 줄 (✓ 0 · ✗ 0) · VO 값 있음 = PO 와 같은 규칙 (✗ / ✓)
   (바) 生成直後 원문 = L/C 원문 (lcRaw) — 条項에 PO 없고 원문 45A 에 있음 = 값 (✗ / ✓) · 원문 읽기 실패 · 빈 원문 = 条項 · △ 그대로
   (사) 경계 — TSTPO-4501 ⊂ TSTPO-45012 = 없음 ✗
   OLDCODE=1 node r99zk_test.js = 옛 판 (3e88d58) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('3e88d58','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zl').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.113 (R99ZL): R99ZL 바뀜 먼저 되돌림 */
const R=require('./r99zk');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD);
const A=fnMap(OLD), B=fnMap(HTML);
const F_UNK='PO 番号を L/C 原文から決められません — 目視で確認してください';
const VO_UNK='L/C 47A が VO 番号を求めています — 値が L/C 原文に無いため 目視で確認してください';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.112<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.112'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.112 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zk 로 되돌리면 v0.49.6.111 (3e88d58) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
ok(HTML.indexOf("VO_UNK:'"+VO_UNK+"'")>=0&&HTML.indexOf("F_UNK:'"+F_UNK+"'")>=0,'要目視 문구 = 지시서 그대로 (VO 새 · PO = R99ZJ 재사용)');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), add=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['aiUnits51','fdLed51','fdcLed51','fdcRun','gcRun','genCheck','hayChk51'],'바뀐 함수 = aiUnits51 · fdLed51 · fdcLed51 · fdcRun · gcRun · genCheck · hayChk51 만');
  eq(add,['led99ZK','poAt99ZK','vo99ZK'],'더한 함수 = led99ZK · poAt99ZK · vo99ZK'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['po99ZJ','voAt99ZJ','insPo99ZI','fdcDocReq','insPlan','keys51','docs47_51','blExc63','led49','ledChk49'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  ['led99ZK','poAt99ZK','vo99ZK','fdLed51','fdcLed51','hayChk51','genCheck'].forEach(n=>ok(B['doc-core:'+n]&&!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost|dvWrite/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  const g=B['doc-app:gcRun']||'', g0=A['doc-app:gcRun']||''; ok(/lcTextOf\(rd\.lc\)/.test(g)&&/depo, lcRaw\}\)/.test(g),'gcRun = lcTextOf 읽어 genCheck 에 lcRaw');
  const sp=x=>(x.match(/await spPut\([^\n]*/g)||[]).join('\n'); ok(sp(g)&&sp(g)===sp(g0),'gcRun 의 spPut 줄 글자 그대로');
  ok(g.replace(/\n    let lcRaw=''[^\n]*/,'').replace(', depo, lcRaw});',', depo});')===g0,'gcRun = 읽기 1 줄 + ctx 1 칸 더함만');
  const f=B['doc-app:fdcRun']||'', f0=A['doc-app:fdcRun']||''; ok(f.replace(" req, lcPo:lc&&typeof lc.po==='string'?lc.po:'',",'')===f0,'fdcRun = fdLed51 ctx 에 req · lcPo 2 칸 더함만'); }
{ const MJ=require('./r99zl').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m87'&&MJ.tool==='v0.49.6.112','使い方 m87 (tool v0.49.6.112)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf(VO_UNK)>=0&&J.indexOf(F_UNK)>=0&&J.indexOf('要件原帳の 47A「全書類」の行が PO 番号を求める時')>=0&&J.indexOf('L/C 47A が全書類に VO 番号を求める時も')>=0,'使い方 8 장 · 8-2 VO · PO 줄');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('3e88d58','manual/manual.json'))),'manual m87 → m86 되돌림 = 3e88d58'); }

/* ── 가짜 L/C (원문) ── */
const LCNO='TESTLC2699ZK';
const lcTxt=(a47,a45)=>['READ HEADER (fake) '+LCNO,'='.repeat(60),':20: '+LCNO,':45A: '+(a45||'200 MT WASTE PAPER PO NO : TSTPO-4501'),
  ':46A: 1. SIGNED COMMERCIAL INVOICE IN 3 COPIES','2. PACKING LIST IN 3 COPIES','3. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER',':47A: '+a47,':71B: ALL CHARGES OUTSIDE ARE FOR BENEFICIARY'].join('\n');
const TJ47='1. ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER.';
const X=(iv,pl,bl)=>({T:{IV:iv,PL:pl}, bl:{text:bl}, ins:[]});
const L47=(L)=>(L.units||[]).filter(u=>u.tag==='47A');
const FD=(raw,x,c)=>{ const L=D.fdLed51(raw, Object.assign({lcNo:LCNO}, c||{})); return {L, items:D.fdcLed51(L, x)}; };
const FD0=(raw,x)=>{ const L=D0.fdLed51(raw, {lcNo:LCNO}); return {L, items:D0.fdcLed51(L, x)}; };
const all='INVOICE\nL/C NO. '+LCNO+'\nPO NO. TSTPO-4501', noPo='INVOICE\nL/C NO. '+LCNO;

console.log('(가) FD 確認 원장 47A ALL PO 요구 + IV 에 PO 없음');
{ const raw=lcTxt(TJ47), r=FD(raw, X(noPo, all, all), {lcPo:'TSTPO-4501'}), it=r.items.find(x=>x.id==='L47A-1');
  ok(L47(r.L)[0]&&L47(r.L)[0].keys.po99==='TSTPO-4501'&&L47(r.L)[0].keys.lcno===LCNO,'47A-1 鍵 = L/C 번호 + PO (L/C 원문 글자)',L47(r.L)[0]&&L47(r.L)[0].keys);
  ok(it&&it.ok===false&&/Invoice: 「TSTPO-4501」 がない/.test(it.why),'IV 에 PO 없음 = ✗',it);
  ok(it&&/Packing List ✓/.test(it.got)&&/B\/L ✓/.test(it.got),'PL · B/L = ✓',it&&it.got);
  const o=FD0(raw, X(noPo, all, all)).items.find(x=>x.id==='L47A-1'); ok(o&&o.ok===true,'옛 판 = L/C 번호만 봐서 ✓ (재현)',o);
  const r2=FD(raw, X(noPo, all, all), {}); ok(!L47(r2.L)[0].keys.po99&&L47(r2.L)[0].keys.po99Unk&&r2.items.some(x=>x.id==='L47A-1_po'),'판독 po · 요건 표 없음 = 45A 의 번호를 짐작하지 않음 → 要目視',L47(r2.L)[0].keys);
  const req={lc_no:LCNO, rows:[{id:'R034', source:'47A-1', quote:TJ47.slice(3), docs:['ALL'], check:'has_text', expect:['TSTPO-4501',LCNO], topic:'all_docs_lc_po', severity:'相違', by:'code'}], clauses:[]};
  const r3=FD(raw, X(noPo, all, all), {req}); ok(L47(r3.L)[0].keys.po99==='TSTPO-4501','요건 표 행의 값 (po99ZJ) = L/C 원문에 글자 그대로 있으면 그 값',L47(r3.L)[0].keys); }

console.log('(나) 모든 서류에 PO 있음');
{ const r=FD(lcTxt(TJ47), X(all, all, all), {lcPo:'TSTPO-4501'}), it=r.items.find(x=>x.id==='L47A-1'); ok(it&&it.ok===true,'IV · PL · B/L 에 PO · L/C 번호 = ✓',it);
  ok(!r.items.some(x=>/_po$|_vo$/.test(x.id)),'要目視 줄 0'); }

console.log('(다) 원문에 값 없음 · 2 개 = 要目視 1 줄');
{ let r=FD(lcTxt(TJ47,'200 MT WASTE PAPER'), X(all, all, all), {lcPo:'TSTPO-4501'}); let u=r.items.filter(x=>x.id==='L47A-1_po');
  eq(u.length,1,'판독 po 가 L/C 원문에 없음 = 要目視 1 줄'); ok(u[0]&&u[0].ok===null&&u[0].why===F_UNK&&u[0].grp==='LED','要目視 = 不明 (null) · 문구 = R99ZJ 재사용',u[0]);
  ok(!L47(r.L)[0].keys.po99,'AI · 판독 값으로 채우지 않음'); ok(r.items.find(x=>x.id==='L47A-1').ok===true,'L/C 번호 鍵 그대로 (느슨해짐 0)');
  r=FD(lcTxt('1. ALL SHIPPING DOCUMENTS MUST INDICATE SALES ORDER NO. TSTPO-4501 OR TSTPO-4502'), X(all, all, all), {}); eq(r.items.filter(x=>x.id==='L47A-1_po').length,1,'「A OR B」 2 개 = 要目視 (고르지 않음)');
  r=FD(lcTxt('1. ALL SHIPPING DOCUMENTS MUST INDICATE SALES ORDER NO. TSTPO-4501.','WASTE PAPER'), X(noPo, all, all), {}); const it=r.items.find(x=>x.id==='L47A-1');
  ok(L47(r.L)[0].keys.po99==='TSTPO-4501'&&it&&it.ok===false&&!r.items.some(x=>x.id==='L47A-1_po'),'단위 원문 「SALES ORDER NO. 값」 = 그 값 (IV 없음 ✗) · 要目視 0',{k:L47(r.L)[0].keys, it});
  const o=FD0(lcTxt('1. ALL SHIPPING DOCUMENTS MUST INDICATE SALES ORDER NO. TSTPO-4501.','WASTE PAPER'), X(noPo, all, all)).items.find(x=>x.id==='L47A-1'); ok(o&&o.ok===null,'옛 판 = 鍵 없는 행 (不明 · AI)',o);
  ok(D.aiUnits51(r.L, X(noPo, all, all)).every(u=>u.id!=='47A-1'),'鍵이 생긴 단위 = AI 에 묻지 않음 (2 번 세지 않음)'); }

console.log('(라) PO 요구 없는 L/C = 옛 판과 같음');
{ const raw=lcTxt('1. ALL DOCUMENTS MUST INDICATE L/C NUMBER.\n2. INSURANCE COVERED BY BUYER.'), x=X(noPo, noPo, noPo);
  const a=FD(raw, x, {lcPo:'TSTPO-4501'}).items, b=FD0(raw, x).items; eq(JSON.stringify(a),JSON.stringify(b),'fdcLed51 결과 = 옛 판과 같은 글');
  const raw2=lcTxt(TJ47), a2=D.fdLed51('', {lcNo:LCNO}); eq(a2.units.length,0,'원문 없음 = 단위 0 (옛 판 그대로)'); }

console.log('(마) VO 요구 · 生成直後 · FD');
{ const raw=lcTxt('1. ALL DOCUMENTS MUST INDICATE PO NUMBER, HS CODE, VO NUMBER, AND L/C NUMBER FOR CUSTOMS PURPOSES'), r=FD(raw, X(all, all, all), {lcPo:'TSTPO-4501'});
  const v=r.items.filter(x=>x.id==='L47A-1_vo'); eq(v.length,1,'FD = VO 要目視 1 줄'); ok(v[0]&&v[0].ok===null&&v[0].why===VO_UNK,'VO 要目視 = 不明 (✓ 0 · ✗ 0)',v[0]);
  ok(r.items.find(x=>x.id==='L47A-1').ok===true,'PO · L/C 번호 = ✓ (VO 때문에 ✗ 0)');
  const rv=FD(lcTxt('1. ALL DOCUMENTS MUST INDICATE PO NUMBER, VO NUMBER AND L/C NUMBER','WASTE PAPER PO NO : TSTPO-4501 VO NO. TSTVO-3301'), X(all, all+'\nVO NO. TSTVO-3301', all), {lcPo:'TSTPO-4501'}), iv=rv.items.find(x=>x.id==='L47A-1');
  ok(L47(rv.L)[0].keys.vo99==='TSTVO-3301'&&iv&&iv.ok===false&&/TSTVO-3301/.test(iv.why)&&!rv.items.some(x=>/_vo$/.test(x.id)),'VO 값 있음 = PO 와 같은 규칙 (IV 없음 ✗ · PL ✓)',{k:L47(rv.L)[0].keys,iv});
  /* 生成直後 */
  const row=(id,src,quote,expect,x)=>Object.assign({id, source:src, quote, when:'DOC', docs:['ALL'], check:'has_text', expect, topic:'ai', severity:'相違', by:'ai'}, x||{});
  const MGv=row('R035','47A-1','ALL DOCUMENTS MUST INDICATE PO NUMBER, HS CODE, VO NUMBER','VO number');
  const rec=(rows,c45,po)=>({lc_no:LCNO, po:po||'', doc_requirements:{lc_no:LCNO, rows, clauses:[{key:'45A-0', sec:'45A', quote:c45}].concat(rows.map(r=>({key:r.source, sec:'47A', quote:r.quote}))), by_doc:{IV:rows.map(r=>r.id+':all'), PL:rows.map(r=>r.id+':all')}}});
  const docs=(iv,pl)=>[{key:'IV',tab:'iv',lines:iv},{key:'PL',tab:'pl',lines:pl}];
  let g=D.genCheck(docs(all.split('\n'),all.split('\n')),{rec:rec([MGv],'WASTE PAPER PO NO : TSTPO-4501','TSTPO-4501'), src:'dom'}); const w=g.items.filter(x=>x.label===VO_UNK);
  eq(w.length,1,'生成直後 = VO 要目視 1 줄'); ok(w[0]&&w[0].sev==='warn'&&w[0].doc==='Invoice · Packing List','△ (IV · PL 한 줄)',w[0]);
  const g0=D0.genCheck(docs(all.split('\n'),all.split('\n')),{rec:rec([MGv],'WASTE PAPER PO NO : TSTPO-4501','TSTPO-4501'), src:'dom'}); ok(!g0.items.some(x=>/VO/.test(x.label)),'옛 판 = VO 줄 없음 (재현)');
  g=D.genCheck(docs(all.split('\n'),all.split('\n').concat(['VO NO. TSTVO-3301'])),{rec:rec([MGv],'WASTE PAPER VO NO. TSTVO-3301'), src:'dom'}); const vv=g.items.filter(x=>x.want==='TSTVO-3301');
  eq(vv.map(x=>x.sev),['ng','ok'],'生成直後 VO 값 있음 = IV ✗ · PL ✓'); }

console.log('(바) 生成直後 원문 = L/C 원문');
{ const row=(id,src,quote,expect,x)=>Object.assign({id, source:src, quote, when:'DOC', docs:['ALL'], check:'has_text', expect, topic:'ai', severity:'相違', by:'ai'}, x||{});
  const MGp=row('R033','47A-1','ALL DOCUMENTS MUST INDICATE PO NUMBER','PO number');
  const rec={lc_no:LCNO, po:'TSTPO-7702', doc_requirements:{lc_no:LCNO, rows:[MGp], clauses:[{key:'45A-0', sec:'45A', quote:'WASTE PAPER'},{key:'47A-1', sec:'47A', quote:MGp.quote}], by_doc:{IV:['R033:all'], PL:['R033:all']}}};
  const docs=(iv,pl)=>[{key:'IV',tab:'iv',lines:iv},{key:'PL',tab:'pl',lines:pl}], noP=['INVOICE','L/C NO. '+LCNO], wP=noP.concat(['PO NO. TSTPO-7702']);
  const raw=lcTxt('1. ALL DOCUMENTS MUST INDICATE PO NUMBER','GOODS AS PER PURCHASE ORDER NO. TSTPO-7702 WASTE PAPER');
  let g=D.genCheck(docs(noP,wP),{rec, src:'dom', lcRaw:raw}); eq(g.items.filter(x=>x.want==='TSTPO-7702').map(x=>x.sev),['ng','ok'],'原文 있음 = 값 (IV ✗ · PL ✓) — 옛 판 = 条項에 PO 없어 △');
  ok(!g.items.some(x=>x.label===F_UNK),'원문 있음 = 要目視 0');
  const g0=D0.genCheck(docs(noP,wP),{rec, src:'dom'}); eq(g0.items.filter(x=>x.label===F_UNK).length,1,'옛 판 = 条項 → △ 1 (재현)');
  g=D.genCheck(docs(noP,wP),{rec, src:'dom', lcRaw:''}); eq(g.items.filter(x=>x.label===F_UNK).length,1,'원문 읽기 실패 (빈 글) = 条項 · △ 그대로 (✓ 0)'); ok(!g.items.some(x=>x.want==='TSTPO-7702'&&x.sev==='ok'),'읽기 실패를 ✓ 로 바꾸지 않음');
  g=D.genCheck(docs(noP,wP),{rec, src:'dom', lcRaw:'READ HEADER '+LCNO+' TSTPO-7702\n'+'='.repeat(60)+'\n=== x.pdf ===\n'}); eq(g.items.filter(x=>x.label===F_UNK).length,1,'본문 없는 원문 (판독 머리뿐) = 条項 · △ (머리의 번호를 쓰지 않음)');
  g=D.genCheck(docs(noP,wP),{rec, src:'dom'}); eq(JSON.stringify(g.items),JSON.stringify(D0.genCheck(docs(noP,wP),{rec, src:'dom'}).items),'lcRaw 안 넘김 (옛 부르는 곳) = 옛 판과 같은 결과'); }

console.log('(사) 경계');
{ const r=FD(lcTxt(TJ47), X('INVOICE\nL/C NO. '+LCNO+'\nPO NO. TSTPO-45012', all, all), {lcPo:'TSTPO-4501'}), it=r.items.find(x=>x.id==='L47A-1');
  ok(it&&it.ok===false&&/Invoice: 「TSTPO-4501」 がない/.test(it.why),'TSTPO-4501 ⊂ TSTPO-45012 = 없음 ✗',it);
  eq(D.poAt99ZK('ALL DOCS MUST SHOW PO NO. TSTPO-4501. AND L/C NO.'),['TSTPO-4501'],'poAt99ZK = 문 끝 「.」 까지'); eq(D.poAt99ZK('ALL DOCUMENTS MUST INDICATE PO NUMBER, VO NUMBER, HS CODE'),[],'값 없는 「PO NUMBER,」 = 0'); }

console.log((fail?'❌ FAIL ':'✅ PASS ')+pass+'/'+(pass+fail));
if(fail) process.exitCode=1;
