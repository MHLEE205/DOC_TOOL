/* v0.49.6.107 시험 (지시서 D-00 R99ZF · REQ-64 · 미츠나리 M-244 · M-70 · 결정 #52 · #20 · #47) — 가짜 값만 (TESTLC2699ZF · EXAMPLE · example.test) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.107 · 푸터 ✦ · r99zf 로 되돌리면 v0.49.6.106 (2237fe9) 와 바이트 같음 · 바뀐 함수 = blkRunSi · blChkTbl · blChkPanel 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m82
   (가) S/I 에 대리점 없음 + L/C 46A agent → S/I 줄 ok:null (要目視) · why = 「S/I に船社の代理店なし — B/L Draft で船社記載を確認（船社が B/L に入れます）」 · ng 0 · ok 수에 안 셈 · rv 1
   (나) S/I 에 「AGENT AT DESTINATION: …」 → ✓ (옛 판과 같음)
   (다) B/L Draft 에 없음 → 여전히 ✗ 쪽 (ledChk49 = ng AGENT_NG · ledRun49 = ? AI · AI 2 번 「無い」 = ✗ 길 그대로 · 옛 판과 같음)
   (라) B/L Draft 에 있음 → ✓ (옛 판과 같음)
   (마) REQ-64 실제 꼴 (가짜 이름 · 번호) — 46A 「B/L MUST SHOW L/C NUMBER, NAME, ADDRESS, TEL NO. OF THE SHIPPING AGENT IN VIETNAM.」 · S/I 줄 = 要目視 · B/L Draft (AGENT AT DESTINATION) = ✓ · 옛 판 = S/I ✗ (재현)
   (바) 화면 — blChkTbl: 要目視 줄 = 「？」 · 노랑 줄 (v40-mrow · lcChk 와 같은 꼴) · AI相談 단추 0 · blChkPanel 머리 「要目視 n」 · 다른 kind 줄 (notify · lcno · marked) = 옛 판과 같음
   OLDCODE=1 node r99zf_test.js = 옛 판 (2237fe9) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('2237fe9','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zg').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.108 (R99ZG): R99ZG 바뀜 먼저 되돌림 */
const R=require('./r99zf'), V=require('./ver');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD);
const A=fnMap(OLD), B=fnMap(HTML);
const WHY='S/I に船社の代理店なし — B/L Draft で船社記載を確認（船社が B/L に入れます）';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.107<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.107'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.107 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zf 로 되돌리면 v0.49.6.106 (2237fe9) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:blChkPanel','doc-app:blChkTbl','doc-core:blkRunSi'],'바뀐 함수 = blkRunSi · blChkTbl · blChkPanel 만'); eq(add.concat(gone),[],'새 · 없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['ledChk49','ledRun49','led49','agent64','blkList','blkRun','blkAiCheck'].forEach(n=>ok(A['doc-core:'+n]&&A['doc-core:'+n]===B['doc-core:'+n],n+' 글자 그대로 (B/L Draft · OBL 판정 바뀜 0)'));
  ['blChkAi','blChkRun','fdcRun'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); if(k) ok(A[k]===B[k],n+' 글자 그대로 (AI · FD 판정 바뀜 0)'); });
  ok(!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost/.test(B['doc-core:blkRunSi']),'blkRunSi = 쓰기 · 네트워크 · AI 0'); }
eq(D.V99ZF&&D.V99ZF.SI_AGENT,WHY,'V99ZF.SI_AGENT = 지시서 문구');
{ const MJ=require('./r99zg').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m82'&&MJ.tool==='v0.49.6.107','使い方 m82 (tool v0.49.6.107)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('B/L チェックの S/I の行では、S/I に代理店が無いのが普通なので ✗ にせず')>=0&&J.indexOf(WHY)>=0,'使い方 6 장 = S/I 줄 要目視 1 문장');
  ok(!HG.test(J),'使い方 한글 0'); eq(R.manual(MJ).version,'m81','r99zf.manual = m81 로 되돌림'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99zf\.js',/.test(t)&&V.ge(V.runAll(t),'0.49.6.107'),'run_all = r99zf · check.js 판 0.49.6.107'); }

/* 가짜 L/C · S/I */
const LCA=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.',
  "        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT, SHOWING THE NAME AND ADDRESS OF SHIPPING AGENT AT HO CHI MINH CITY, VIETNAM.",
  '        3. PACKING LIST IN 3 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'].join('\n');
const SI=x=>Object.assign({crcf9_consignee:'TO ORDER', crcf9_notify_party:'EXAMPLE BUYER CO LTD', crcf9_address:'1 TEST ROAD HO CHI MINH', crcf9_tel:'TEL: 000-0000', crcf9_bl_text1:'FREIGHT PREPAID', crcf9_all:'L/C NO. TESTLC2699ZF', cr49f_lc_no:'TESTLC2699ZF'}, x||{});
const runSi=(DD, lc, si)=>DD.blkRunSi(DD.blkList({kind:'si', lc:{lc_no:'TESTLC2699ZF'}, lcText:lc}), si, []);
const agRow=res=>res.items.find(r=>/^led:.*AGENT$/.test(r.id));

console.log('(가) S/I 에 대리점 없음 → 要目視');
{ const s=runSi(D, LCA, SI()), a=agRow(s), s0=runSi(D0, LCA, SI()), a0=agRow(s0);
  ok(a&&a.ok===null&&a.rv99ZF===true&&a.why===WHY&&!a.minor,'S/I 줄 ok:null · rv99ZF · why = 지시서 문구',a);
  eq(s.ng,s0.ng-1,'S/I ✗ 수 = 옛 판 − 1 (대리점 줄만 빠짐)'); eq(s.rv,1,'要目視 수 rv = 1'); eq(s.ok,s.n-s.ng-s.rv,'✓ 수 = 전체 − ✗ − 要目視 (要目視를 ✓ 로 안 셈)');
  ok(a0&&a0.ok===false&&a0.why===D0.V49664.AGENT_NG,'옛 판 = ✗ 「B/L に船社の代理店 … 見当たらない」 (REQ-64 재현)',a0);
  const others=s.items.filter(r=>r!==a), others0=s0.items.filter(r=>r!==a0); eq(others,others0,'다른 줄 (Notify · L/C 번호 · MARKED · …) = 옛 판과 같음'); }

console.log('(나) S/I 에 「AGENT AT DESTINATION: …」 → ✓');
{ const si=SI({crcf9_remark:'AGENT AT DESTINATION: EXAMPLE LINES VIETNAM LTD, 1 TEST ROAD, HO CHI MINH, TEL 000-0000'}), s=runSi(D, LCA, si), a=agRow(s), s0=runSi(D0, LCA, si);
  ok(a&&a.ok===true&&!a.rv99ZF&&/AGENT AT DESTINATION/.test(a.near),'S/I 에 대리점 줄 = ✓ (near = 그 줄)',a); eq(s,s0,'옛 판과 같음 (rv 칸 없음)'); ok(!('rv' in s),'要目視 0 = rv 칸 없음'); }

console.log('(다) B/L Draft 에 없음 → 여전히 ✗ 쪽');
{ const u=D.led49(LCA,{lcNo:'TESTLC2699ZF', agent:true}).find(x=>x.kind==='agent'), t='SHIPPER: EXAMPLE CO\nCONSIGNEE: TO ORDER\nNOTIFY: EXAMPLE BUYER CO LTD\nAS AGENTS FOR THE CARRIER EXAMPLE LINE';
  const k=D.ledChk49(u,{all:t, ntf:null}); ok(k.st==='ng'&&k.why===D.V49664.AGENT_NG&&k.ai64===true,'ledChk49 (B/L 글) = ng · AGENT_NG (바뀜 0)',k);
  const r=D.ledRun49({u}, D.blkDocText(t), {}), r0=D0.ledRun49({u}, D0.blkDocText(t), {}); ok(r.ok===null&&r.why===D.V49664.AGENT_AI,'ledRun49 (B/L Draft) = ? AI で確認 → AI 2 번 「無い」 = ✗ (blChkAi 그대로)',r); eq(r,r0,'옛 판과 같음');
  const items=D.blkList({kind:'draft', lc:{lc_no:'TESTLC2699ZF'}, lcText:LCA}), Dd=D.blkDocText(t), x=D.blkRun(items, Dd).items.find(i=>/AGENT$/.test(i.id)), x0=D0.blkRun(D0.blkList({kind:'draft', lc:{lc_no:'TESTLC2699ZF'}, lcText:LCA}), D0.blkDocText(t)).items.find(i=>/AGENT$/.test(i.id));
  ok(x&&x.ok===null&&!x.rv99ZF,'blkRun (Draft) 대리점 줄 = ? (要目視 표시 아님 · AI 로 감)',x); eq(x,x0,'blkRun Draft 줄 = 옛 판과 같음'); }

console.log('(라) B/L Draft 에 있음 → ✓');
{ const t='SHIPPER: EXAMPLE CO\nAGENT AT DESTINATION: EXAMPLE LINES VIETNAM LTD\n1 TEST ROAD HO CHI MINH TEL 000-0000', items=D.blkList({kind:'draft', lc:{lc_no:'TESTLC2699ZF'}, lcText:LCA}), x=D.blkRun(items, D.blkDocText(t)).items.find(i=>/AGENT$/.test(i.id));
  ok(x&&x.ok===true,'B/L Draft 에 AGENT AT DESTINATION = ✓',x); }

console.log('(마) REQ-64 실제 꼴 (가짜)');
{ const LCN=[' DOCUMENTS REQUIRED            :46A','        1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS.',
    "        2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO THE ORDER OF EXAMPLE BANK, MARKED 'FREIGHT PREPAID', NOTIFY APPLICANT.",
    '        B/L MUST SHOW L/C NUMBER, NAME, ADDRESS, TEL NO. OF THE SHIPPING AGENT IN VIETNAM.','        3. PACKING LIST IN 3 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1. ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'].join('\n');
  const items=D.blkList({kind:'draft', lc:{lc_no:'TESTLC2699ZF'}, lcText:LCN}), ag=items.filter(i=>i.led&&i.u.kind==='agent');
  eq(ag.map(i=>i.id),['led:46A:AGENT'],'46A 「… SHIPPING AGENT IN VIETNAM」 = 대리점 줄 led:46A:AGENT (실제 기록과 같은 id)');
  const s=runSi(D, LCN, SI()), a=agRow(s), s0=runSi(D0, LCN, SI()), a0=agRow(s0);
  ok(a&&a.ok===null&&a.why===WHY,'S/I 줄 = 要目視',a); ok(a0&&a0.ok===false,'옛 판 = S/I 줄 ✗ (REQ-64 재현)',a0); eq(s.ng,s0.ng-1,'S/I ✗ −1');
  const bl='EXAMPLE LINE\nSHIPPER: EXAMPLE CO\nNOTIFY PARTY: EXAMPLE BUYER CO LTD\nAGENT AT DESTINATION:\nEXAMPLE SHIPPING VIETNAM CO LTD\n1 TEST STREET HO CHI MINH CITY TEL 000-0000\nL/C NO. TESTLC2699ZF',
    x=D.blkRun(items, D.blkDocText(bl)).items.find(i=>i.id==='led:46A:AGENT'), x0=D0.blkRun(D0.blkList({kind:'draft', lc:{lc_no:'TESTLC2699ZF'}, lcText:LCN}), D0.blkDocText(bl)).items.find(i=>i.id==='led:46A:AGENT');
  ok(x&&x.ok===true,'B/L Draft (2 쪽 AGENT AT DESTINATION) = ✓',x); eq(x,x0,'B/L Draft 판정 = 옛 판과 같음'); }

console.log('(바) 화면 — blChkTbl · blChkPanel');
{ const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])), nearHtml=s=>esc(s||'');
  const mk=(src,DD)=>new Function('DOC','esc','nearHtml',src+';return blChkTbl;')(DD,esc,nearHtml);
  const T=mk(B['doc-app:blChkTbl'],D), T0=mk(A['doc-app:blChkTbl'],D0);
  const s=runSi(D, LCA, SI()), h=T(s.items), row=(h.split('<tr').find(x=>x.indexOf(WHY)>=0)||'');
  ok(row.indexOf('v40-mrow')>=0&&row.indexOf('？ '+esc(WHY))>=0,'要目視 줄 = 노랑 (v40-mrow) · 「？」 (lcChk 줄과 같은 꼴)',row.slice(0,300));
  ok(row.indexOf('data-ask=')<0,'要目視 줄 = AI相談 단추 0 (lcChk · △ 와 같음)');
  { const lc={id:'lcx', cls:'C1', label:'L/C', lcChk:true, ok:null, why:'X', want:'', src:''}, h1=T([lc]), h0=T0([lc]); eq(h1,h0,'lcChk 줄 = 옛 판과 같음'); }
  { const it=[{id:'a', cls:'C1', label:'A', ok:false, why:'W', want:'w', src:''},{id:'b', cls:'C1', label:'B', ok:false, minor:true, why:'M', want:'m', src:''},{id:'c', cls:'C1', label:'C', ok:true}]; eq(T(it),T0(it),'✗ · △ · ✓ 줄 = 옛 판과 같음'); }
  const P=B['doc-app:blChkPanel']; ok(P.indexOf("+(rec.si.rv?DOC.V99ZF.SUM_RV.replace('{r}',rec.si.rv):'')")>=0,'blChkPanel 머리 = 「要目視 n」 (rv 있을 때만)');
  eq(D.V99ZF&&D.V99ZF.SUM_RV.replace('{r}',1),' · 要目視 1','머리 글 「 · 要目視 1」');
  ok(A['doc-app:blChkPanel']===P.replace("+(rec.si.rv?DOC.V99ZF.SUM_RV.replace('{r}',rec.si.rv):'')","").replace('   /* v0.49.6.107 (R99ZF): 要目視 の数 */',''),'blChkPanel 바뀜 = 그 한 곳만'); }

console.log(`\nr99zf pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
