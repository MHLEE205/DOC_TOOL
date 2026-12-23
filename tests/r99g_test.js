/* v0.49.6.88 시험 (지시서 D-00 R99G · 형님 MSM-33 · 미츠나리 M-184 · M-181 · 결정 #20 · #47) — 가짜 값만 (TST2699-01 · TST2699-02 · TESTLC9001 · TEST VESSEL · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.88 · r99g 로 되돌리면 v0.49.6.87 (a4f1a45) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m69
   (가) RR 선적일 읽기 (YYYY-MM-DD · YYYY年M月D日 · 머리 인쇄 일시 · 측정일 안 봄 · 스캔 · 칸 없음)
   (나) B/L On Board (FD チェック 과 같은 읽기 · 2 개 = 읽지 못함) · 판정 (같음 · 다름 = 막음 · 읽지 못함 = 빨강만 · COMPASS 는 참고)
   (다) 下書き: RR 안 붙임 = d 그대로 (바이트 같음) · 같음 = 그대로 · 다름 = d.block · 읽지 못함 = d.red99 (d.block 없음) · 묶음 2 IV · 화면 빨강 줄
   (라) FD チェック 鍵のない要件: 署名 · 原本 · 認証 = 이유 글 (△ 그대로) · 다른 요건 · ✓ 길 · 英語 = 그대로
   OLDCODE=1 node r99g_test.js = 옛 판 (a4f1a45) 으로 (가) ~ (라) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99h').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.89 (R99H): R99H 바뀜 되돌림 (새 판은 r99h) */
const R=require('./r99g');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','a4f1a45:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

/* ── 가짜 RR (D-02 의 꼴 · 한국어 칸 이름) · B/L ── */
const lines=(t,p)=>String(t).split('\n').map((x,i)=>({p:p||1,y:i*12,x:10,t:x}));
const RR=(row)=>lines('2026/12/20 10:00 TST2699-01_RR\n방사성물질 간이측정결과\n수입업체명 수출업체명 수출업체 주소 폐기물 품목\n업체 정보\nTEST BUYER CO TEST SELLER CO WASTE PAPER\n선적항 선적일 선적량 입항항구\n선박명\n(일본) 입항(예정)일 (톤) (한국)\n선적 정보\nTEST VESSEL\n'+row+'\n0001W\n방사선 증가율\n검사도구 측정일자 기준 판정\nTESTMETER 2026-11-20 0.3 0.5\n합격');
const BL=d=>'BILL OF LADING\nSHIPPER TEST SELLER CO\nCONSIGNEE TEST BUYER CO example.test\n'+(d?'SHIPPED ON BOARD DATE: '+d+'\nPLACE AND DATE OF ISSUE TOKYO DEC 02, 2026':'PLACE AND DATE OF ISSUE TOKYO DEC 02, 2026');

function suite(DOC, T){ const ok=T.ok, eq=T.eq; const has=typeof DOC.rrShipDate99G==='function'&&typeof DOC.rr99G==='function'&&typeof DOC.blOb99G==='function'&&typeof DOC.key99G==='function';
  if(!has){ for(let i=0;i<14;i++) ok(false,'rrShipDate99G · blOb99G · rr99G · key99G 없음 ('+i+')'); }
  else {
  console.log('(가) RR 선적일');
  eq(DOC.rrShipDate99G(RR('TESTPORT 2026-12-01 10.00 INCHEON')),{d:'2026-12-01'},'YYYY-MM-DD = 선적일 (머리 인쇄 일시 2026/12/20 · 측정일 2026-11-20 안 봄)');
  eq(DOC.rrShipDate99G(RR('TESTPORT,JAPAN 2026年12⽉1⽇ 10.00')),{d:'2026-12-01'},'YYYY年M⽉D⽇ (부수 한자) = 2026-12-01');
  eq(DOC.rrShipDate99G(RR('TEST VESSEL 0001W TESTPORT 2026-11-30 10.00 PUSAN')),{d:'2026-11-30'},'한 줄 꼴 = 2026-11-30');
  eq(DOC.rrShipDate99G([]),{why:DOC.V99G.WHY.RR_TEXT},'글자 0 (스캔) = 읽지 못함 (이유)');
  eq(DOC.rrShipDate99G(lines('RADIATION REPORT\nTEST VESSEL TESTPORT 2026-12-01 10.00 INCHEON')),{why:DOC.V99G.WHY.RR_NODATE},'선적 칸 이름 없음 = 읽지 못함 (다른 날짜 안 집음)');
  eq(DOC.rrShipDate99G(RR('TESTPORT 10.00 INCHEON')),{why:DOC.V99G.WHY.RR_NODATE},'선적 칸에 날짜 없음 = 읽지 못함 (측정일 2026-11-20 안 집음)');
  console.log('(나) B/L On Board · 판정');
  eq(DOC.blOb99G(BL('DEC 01, 2026')),{d:'2026-12-01'},'On Board 칸 = 2026-12-01 (발행일 DEC 02 안 봄)');
  eq(DOC.blOb99G(BL('')),{why:DOC.V99G.WHY.BL_NONE},'On Board 칸 없음 = 읽지 못함 (발행일을 쓰지 않음)');
  ok(/On Board が 2 つ/.test(DOC.blOb99G(BL('DEC 01, 2026')+'\nLADEN ON BOARD DEC 03, 2026').why||''),'On Board 2 개 = 읽지 못함 (2 つ)');
  eq(DOC.rr99G({d:'2026-12-01'},{d:'2026-12-01'},'2026-12-01'),{same:true, d:'2026-12-01'},'같음 = same');
  eq(DOC.rr99G({d:'2026-11-30'},{d:'2026-12-01'},''),{block:'RR の船積日（2026-11-30）と B/L の On Board 日（2026-12-01）が違います — RR を作り直してください'},'다름 = block (문구 그대로)');
  eq(DOC.rr99G({why:DOC.V99G.WHY.RR_TEXT},{d:'2026-12-01'},''),{red:'RR の船積日が読めません — 目で確認（RR に字がない（スキャン））'},'RR 못 읽음 = red (막지 않음)');
  eq(DOC.rr99G({d:'2026-11-30'},{why:DOC.V99G.WHY.BL_NONE},'2026-12-01T00:00:00Z'),{red:'RR の船積日（2026-11-30）を B/L と比べられません — 目で確認（B/L の On Board 日が読めない · COMPASS の B/L date = 2026-12-01 · RR と違う）'},'B/L 못 읽음 = red · COMPASS 는 참고 (막지 않음)');
  eq(DOC.rr99G({d:'2026-12-01'},{why:DOC.V99G.WHY.BL_NONE},'2026-12-01'),{red:'RR の船積日（2026-12-01）を B/L と比べられません — 目で確認（B/L の On Board 日が読めない · COMPASS の B/L date = 2026-12-01）'},'COMPASS 같음 = red (참고만 · 막지 않음)');
  }
  console.log('(라) FD チェック 鍵のない要件');
  { const raw=':20: TESTLC9001\n:46A: DOCUMENTS REQUIRED\n1. SIGNED COMMERCIAL INVOICE IN 2 COPIES.\n2. PACKING LIST IN 2 COPIES.\n:47A: ADDITIONAL CONDITIONS\n6. ALL DOCUMENTS INCLUDING DRAFTS MUST BE ISSUED IN ENGLISH LANGUAGE.\n7. ALL DOCUMENTS MUST BE MANUALLY SIGNED.\n8. ORIGINAL DOCUMENTS MUST BE STAMPED AS ORIGINAL.\n9. CERTIFICATE OF ORIGIN MUST BE LEGALISED BY CHAMBER OF COMMERCE.\n10. ALL DOCUMENTS MUST NOT SHOW ANY PRICE OF FREIGHT CHARGES IN RED INK.\n:71D: X\n';
    const L=DOC.fdLed51(raw,{lcNo:'TESTLC9001'}), us=L.units.filter(u=>u.tag==='47A'), f=re=>us.find(u=>re.test(u.text)), A=v=>{ const o={}; us.forEach(u=>{ o[u.id]=v; }); return o; };
    const r1=DOC.fdcLed51(L,{T:{IV:'INVOICE',PL:'PL',CO:'CO'}, ai:A({found:false, quote:''})}), r2=DOC.fdcLed51(L,{T:{IV:'INVOICE',PL:'PL',CO:'CO'}, ai:A({found:true, quote:'INVOICE'})}), g=(r,u)=>u&&r.find(x=>x.key==='l_'+u.id);
    const sg=f(/MANUALLY SIGNED/), og=f(/STAMPED AS ORIGINAL/), lg=f(/LEGALISED/), en=f(/ENGLISH/), ct=f(/RED INK/);
    ok(g(r1,sg)&&g(r1,sg).ok===false&&g(r1,sg).minor===true&&g(r1,sg).why==='署名を目で確認','SIGNED 요건 AI 「無い」 = △ 「署名を目で確認」',g(r1,sg));
    ok(g(r1,og)&&g(r1,og).minor===true&&g(r1,og).why==='原本の印を目で確認','ORIGINAL 요건 = △ 「原本の印を目で確認」',g(r1,og));
    ok(g(r1,lg)&&g(r1,lg).minor===true&&g(r1,lg).why==='認証を目で確認','LEGALISED · CHAMBER 요건 = △ 「認証を目で確認」',g(r1,lg));
    ok(g(r1,en)&&g(r1,en).why==='英語で作られているか目で確認','英語 요건 = R99E 그대로',g(r1,en));
    ok(g(r1,ct)&&g(r1,ct).why==='AI: 書類に見当たらない — 目で確認','다른 鍵のない要件 = 「見当たらない」 그대로',g(r1,ct));
    ok(g(r2,sg)&&g(r2,sg).ok===true&&g(r2,sg).why==='AI の引用が 書類の字にある','AI 인용이 서류 글에 있음 = ✓ 그대로 (기존 길 · 이유 글 안 바뀜)',g(r2,sg));
    ok(us.every(u=>{ const a=g(r1,u), b=g(r2,u); return !a||a.ok!==true; }),'AI 「無い」 = ✓ 0 (느슨해짐 0)'); }
  return T; }

/* (다) 下書き — app 함수 (rr99Check · rr99Bl) 를 꺼내 가짜 부품으로 (네트워크 0) */
function draftSuite(H, T){ const ok=T.ok, eq=T.eq, M=fnMap(H), src=['rr99Check','rr99Bl'].map(n=>M['doc-app:'+n]);
  if(src.some(x=>!x)){ for(let i=0;i<8;i++) ok(false,'rr99Check · rr99Bl 없음 ('+i+')'); return; }
  const DOC=core(H), PDF={}; const S={bk:[{cr49f_invoice_no:'TST2699-01', crcf9_bl_etd:'2026-12-01'},{cr49f_invoice_no:'TST2699-02', crcf9_bl_etd:''}], extraBk:[], folders:{'TST2699-01':{files:[]}, 'TST2699-02':{files:[]}}};
  const mk=new Function('DOC','S','loadBlEngine','blChkPdf','fdcBlIssued','refreshFolder75', src.join('\n')+';return {rr99Check, rr99Bl};');
  const F=mk(DOC, S, async()=>({}), async x=>{ if(!PDF[x.id]) throw new Error('404'); return {L:PDF[x.id]}; }, async()=>null, async()=>({ok:true}));
  const fdL=d=>lines('COMMERCIAL INVOICE\nSeller TEST SELLER CO\nInvoice No TST2699-01\nTOTAL 1 BALE WASTE PAPER USD 100.00\nCOUNTRY OF ORIGIN JAPAN',1).concat(lines(BL(d)+'\nVESSEL TEST VESSEL 0001W\nPORT OF LOADING TESTPORT\nPORT OF DISCHARGE INCHEON',2));
  const D=(att,x)=>Object.assign({kind:'ship', iv:'TST2699-01', subject:'s', body:'b', warn:['w'], att, attBig:[], block:''},x||{});
  const A=(id,name)=>({id, name, as:name, size:1});
  return (async()=>{
    PDF.rr1=RR('TESTPORT 2026-12-01 10.00 INCHEON'); PDF.rr0=RR('TESTPORT 2026-11-30 10.00 INCHEON'); PDF.rrS=[]; PDF.fd1=fdL('DEC 01, 2026'); PDF.fdN=fdL('');
    { const d=D([A('fd1','TST2699-01_FD.pdf')]), s0=JSON.stringify(d); await F.rr99Check(d); eq(JSON.stringify(d),s0,'RR 안 붙임 = d 그대로 (바이트 같음)'); }
    { const d={kind:'depo', att:[A('rr0','TST2699-01_RR.pdf')]}, s0=JSON.stringify(d); await F.rr99Check(d); eq(JSON.stringify(d),s0,'船積書類送付 아님 = 그대로'); }
    { const d=D([A('fd1','TST2699-01_FD.pdf'),A('rr1','TST2699-01_RR.pdf')]), s0=JSON.stringify(d); await F.rr99Check(d); eq(JSON.stringify(d),s0,'날짜 같음 = d 그대로 (下書き 그대로)'); }
    { const d=D([A('fd1','TST2699-01_FD.pdf'),A('rr0','TST2699-01_RR.pdf')]); await F.rr99Check(d); eq(d.block,'RR の船積日（2026-11-30）と B/L の On Board 日（2026-12-01）が違います — RR を作り直してください','다름 = d.block (下書き 0)'); ok(!d.red99,'다름 = 빨강 표시 줄 따로 없음'); }
    { const d=D([A('fd1','TST2699-01_FD.pdf'),A('rrS','TST2699-01_RR.pdf')]); await F.rr99Check(d); ok(!d.block&&d.red99&&d.red99.length===1&&/^RR の船積日が読めません — 目で確認/.test(d.red99[0]),'RR 스캔 = 빨강만 · 下書き 그대로 (block 없음)',d); }
    { const d=D([A('fdN','TST2699-01_FD.pdf'),A('rr0','TST2699-01_RR.pdf')]); await F.rr99Check(d); ok(!d.block&&d.red99&&/COMPASS の B\/L date = 2026-12-01 · RR と違う/.test(d.red99[0]),'B/L 못 읽음 = 빨강만 (COMPASS 참고 · 막지 않음)',d); }
    { const d=D([A('fd1','TST2699-01_FD.pdf'),A('rr0','TST2699-01_RR.pdf'),A('fdN','TST2699-02_FD.pdf'),A('rr1','TST2699-02_RR.pdf')],{block:'FD（TST2699-03）がフォルダにありません'}); await F.rr99Check(d);
      ok(d.block==='FD（TST2699-03）がフォルダにありません · TST2699-01: RR の船積日（2026-11-30）と B/L の On Board 日（2026-12-01）が違います — RR を作り直してください'&&d.red99&&/^TST2699-02: RR の船積日（2026-12-01）を B\/L と比べられません/.test(d.red99[0]),'묶음 2 IV = IV 마다 · 이미 있던 block 뒤에',d); }
    { const d=D([A('fd1','TST2699-01_FD.pdf'),A('rrX','TST2699-01_RR.pdf')]); await F.rr99Check(d); ok(!d.block&&d.red99&&/RR を読めない/.test(d.red99[0]),'RR 받기 실패 = 빨강만',d); }
    { const D2=core(H); D2.V99G.RR_MS=40; const F2=mk(D2, S, async()=>({}), ()=>new Promise(()=>{}), async()=>null, async()=>({ok:true})), d=D([A('fd1','TST2699-01_FD.pdf'),A('rr1','TST2699-01_RR.pdf')]), t0=Date.now(); await F2.rr99Check(d);
      ok(Date.now()-t0<2000&&!d.block&&d.red99&&/RR を読めない/.test(d.red99[0]),'PDF 읽기가 끝나지 않음 = RR_MS 뒤 빨강만 (下書き 멈춤 0)',d); ok(DOC.V99G.RR_MS===20000,'RR_MS = 20 초'); }
    const mdm=M['doc-app:mailDraftModal']||'', m30=M['doc-app:mail30Modal']||'';
    ok(/return ship99Pick\(iv, kind, d\);[^\n]*\n  if\(d\.kind==='ship'\) await rr99Check\(d\);/.test(mdm)&&mdm.indexOf('await rr99Check(d)')<mdm.indexOf('return mail30Modal(d)'),'mailDraftModal: mailDraftBuild · まとめ 뒤 · 화면 (mail30Modal) 앞에서 한 번');
    ok(/\(d\.red99\|\|\[\]\)\.map\(w=>'<div class="av-concl av-ng dt-rr99">'\+esc\(w\)\+'<\/div>'\)\.join\(''\)/.test(m30),'mail30Modal: 빨강 줄 (d.red99) · 없으면 빈 글');
  })(); }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; const T0={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }};
  suite(D0,T0); await draftSuite(OLD,T0); console.log('옛 판 (a4f1a45): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.88<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.88'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.88 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99g 로 되돌리면 v0.49.6.87 (a4f1a45) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:mail30Modal','doc-app:mailDraftModal','doc-core:fdcLed51'],'바뀐 함수 = mailDraftModal (한 줄) · mail30Modal (빨강 줄) · fdcLed51 (이유 글)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0 (mailDraftBuild · mail30Create · mailDraftLog 글자 그대로)');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:rr99Bl','doc-app:rr99Check','doc-core:blOb99G','doc-core:key99G','doc-core:rr99G','doc-core:rrShipDate99G'],'새 함수 6 (guard* 새로 0)');
  ok(!/graphFetch|spPut|graphMail|mail30Create/.test(B['doc-app:rr99Check']+B['doc-app:rr99Bl']),'rr99Check · rr99Bl = 쓰기 · 메일 부름 0 (읽기 = blChkPdf · fdcBlIssued 만)'); }
else ok(false,'git a4f1a45 를 읽지 못함');
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=JSON.stringify(M);
  ok(M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m69 · tool v0.49.6.88',{v:M.version,t:M.tool});
  ok(s.indexOf('RR の船積日（…）と B/L の On Board 日（…）が違います — RR を作り直してください')>=0&&s.indexOf('RR の船積日が読めません — 目で確認')>=0,'使い方 9-3 = RR 날짜 한 줄');
  ok(s.indexOf('署名を目で確認')>=0&&s.indexOf('認証を目で確認')>=0,'使い方 8 = 署名 · 原本 · 認証 한 줄');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','a4f1a45:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99g.manual = m68 (a4f1a45) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99g\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[89]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99g · check.js 판 0.49.6.88'); }
const DOC=core(HTML);
ok(!HG.test(JSON.stringify(DOC.V99G,(k,v)=>v instanceof RegExp?v.source:v)),'화면 글 (V99G) 한글 0 (RR 칸 이름 = \\u 로만)');
suite(DOC,{ok, eq}); await draftSuite(HTML,{ok, eq});
console.log(fail?'❌ FAIL '+fail+' · PASS '+pass:'✅ ALL PASS '+pass); process.exit(fail?1:0);
})();
