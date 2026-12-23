/* v0.49.6.98 시험 (지시서 D-00 R99Q · REQ-57 · 미츠나리 M-210 · M-157 · 결정 #20 · #52 · #47) — 가짜 값만 (TESTLC0000000001 · 11/TST-AAAA · 22/TST-BBBB · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.98 · r99q 로 되돌리면 v0.49.6.97 (da751b7) 과 바이트 같음 · 바뀐 함수 = led49 · ledChk49 만 · 새 = amd99Q · amdLed99Q · amdChk99Q · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m75
   (가) 읽지 못한 Amend 46B 「/DELETE/ IN ITEM 1: … /ADD/ TO ITEM 1: …」 (실제 1 건과 같은 꼴 · AMD_UNK) — 지운 줄과 같은 원장 행 = △ · 더한 줄 = 새 행 △ · B/L 에 옛 번호만 · 새 번호만 · 둘 다 없음 = △ (✓ · ✗ 아님)
   (나) B/L チェック (ledRun49) · S/I 照合 (blkRunSi) · ACL (aclLed49) · FD チェック (fdLed51 → fdcLed51) = 같은 함수 (ledChk49) 에서 같은 결과
   (다) Amend 없음 · 읽은 Amend · /DELETE/ · /ADD/ 없는 읽지 못한 글 · B/L 아닌 항목 = 옛 판과 결과 같음 · 느슨해짐 0 (✗ → ✓ 0 · ✗ → △ 는 Amend 로 지워진 줄만)
   OLDCODE=1 node r99q_test.js = 옛 판 (da751b7) 으로 (가) (나) (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99q');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','da751b7:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99r').html(fs.readFileSync(HFILE,'utf8')), NEW=require('./r99r').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.99 (R99R): R99R 바뀜 되돌림 (새 시험 = r99r_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const lines=(t)=>String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x}));

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.98<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.98'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.98 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99q 로 되돌리면 v0.49.6.97 (da751b7) 과 바이트 같음');
  ok(!HG.test((HTML.match(/const V99Q = \{[\s\S]*?\};/)||[''])[0]+(HTML.match(/[^\n]*v0\.49\.6\.98[^\n]*/g)||[]).join('')),'V99Q · v0.49.6.98 줄 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-core:led49','doc-core:ledChk49'],'바뀐 함수 = led49 (amdLed99Q 1 줄) · ledChk49 (amdChk99Q 1 줄) 만');
    eq(nw,['doc-core:amd99Q','doc-core:amdChk99Q','doc-core:amdLed99Q'],'새 함수 = amd99Q · amdLed99Q · amdChk99Q');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:amendOps58','doc-core:amendApply58','doc-core:amendRows58','doc-core:blLedger96','doc-core:blChk96','doc-core:siBl96Apply','doc-core:aclLed49','doc-core:ledRun49','doc-core:fdLed51','doc-core:fdcLed51','doc-core:blkRunSi','doc-core:blkList','doc-core:lcSections','doc-core:lcSecParts64'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    const P=B['doc-core:amd99Q']+B['doc-core:amdLed99Q']+B['doc-core:amdChk99Q'];
    ok(!/graphMail|sendMail|mail30Create|spPut|graphFetch|stateWrite|dvWrite|siWrite|chainUpdate|fetch\(|\.block\s*=/.test(P),'amd99Q · amdLed99Q · amdChk99Q = 보내기 · 쓰기 · 막기 0'); }
  const MJ=require('./r99r').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.99 (R99R): m76 → m75 */
  ok(MJ.version==='m75'&&MJ.tool==='v0.49.6.98','使い方 m75 (tool v0.49.6.98)', {v:MJ.version, t:MJ.tool});
  ok(J(MJ).indexOf('Amend をツールが読めない時')>=0&&J(MJ).indexOf('Amend で変わった行 — 目で確認')>=0,'使い方 = 「Amend をツールが読めない時 … △ 目で確認」 1 줄');
  ok(R.manual(MJ).version==='m74','r99q.manual = m74 로 되돌림');
}

const D=core(HTML), D0=OLD?core(OLD):null;
const LCNO='TESTLC0000000001';
const BASE=[
 'DOCUMENTARY CREDIT NUMBER     :20   '+LCNO,
 'DOCUMENTS REQUIRED            :46A',
 '        1. FULL (3/3) SET OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL OF LADING MADE OUT TO ORDER OF TEST BANK EXAMPLE, MARKED \'\'FREIGHT PREPAID\'\' AND NOTIFY THE APPLICANT.',
 '        BILL OF LADING MUST SHOW FOLLOWING INFORMATIONS:',
 '        + TAX CODE: 9900000001',
 '        + IMPORT LICENCE NUMBER: 11/TST-AAAA',
 '        + HS CODE: 4707.10.00',
 '        2. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS',
 'ADDITIONAL CONDITIONS         :47A',
 '        1. ALL REQUIRED DOCUMENTS MUST BE ISSUED IN ENGLISH.',
 '        2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 33/TST-CCCC',
 'TRAILER     -MAC:00000000',
 '            CHK:000000000000',
 '** END **'].join('\n');
const AMD=(tag, body)=>BASE+'\n\n=== TEST_AMEND1.pdf (AMEND1) ===\n NUMBER OF AMENDMENT           :26E  1\n'+(tag==='46B'?'DOCUMENTS REQUIRED            :46B':'ADDITIONAL CONDITIONS         :47B')+'\n'+body.map(l=>'        '+l).join('\n')+'\nTRAILER     -MAC:00000000\n            CHK:000000000000\n** END **\n';
/* 실제 1 건 (LRS-2612DC1 · AMD_UNK) 과 같은 꼴 · 번호만 가짜 */
const UNK=AMD('46B',['/DELETE/ IN ITEM 1:','+ IMPORT LICENCE NUMBER: 11/TST-AAAA','/ADD/ TO ITEM 1:','+ IMPORT LICENCE NUMBER: 22/TST-BBBB']);
const BL=(n)=>['BILL OF LADING','SHIPPER LEENEAR TEST','CONSIGNEE TO ORDER OF TEST BANK EXAMPLE','NOTIFY PARTY','9900000001#'+n+'#DEPOSIT','FREIGHT PREPAID','HS CODE: 4707.10.00'].join('\n');
const run=(DD, raw, t)=>{ const U=DD.led49(raw,{lcNo:LCNO, agent:true}), Dc=DD.blkDoc(lines(t)); const o={}; U.forEach(u=>{ if(u.kind!=='show') return; const r=DD.ledRun49({u}, Dc, {}); o[u.id]=r.ok===true?'ok':r.ok===false?(r.minor?'tri':'ng'):'?'; }); return o; };

console.log('(가) 읽지 못한 Amend 46B — 지운 줄 · 더한 줄');
{ const ops=D.amendOps58(UNK,'46A'); ok(ops.unk.length===1&&ops.ops.length===0,'전제: amendOps58 = 이 꼴을 읽지 못함 (unk 1 · 엔진 쪽 M-157 과 같음)', ops);
  const U=D.led49(UNK,{lcNo:LCNO});
  const s2=U.find(u=>u.id==='46A:SHOW2'), add=U.find(u=>u.id==='46B:ADD1');
  ok(!!s2&&!!s2.amd99Q&&s2.amd99Q.op==='del','지운 줄 (IMPORT LICENCE NUMBER: 11/TST-AAAA) 과 같은 원장 행 46A:SHOW2 = Amend 표시', s2);
  ok(!!add&&add.t==='46B'&&add.want==='IMPORT LICENCE NUMBER: 22/TST-BBBB'&&!!add.amd99Q&&add.amd99Q.op==='add','더한 줄 = 새 행 46B:ADD1 (원문 그대로)', add);
  ok(U.filter(u=>u.amd99Q).length===2,'Amend 표시 = 그 2 행만 (TAX CODE · HS CODE · 47A 값 = 그대로)', U.map(u=>u.id+(u.amd99Q?'*':'')));
  const k=s2?D.ledChk49(s2,{all:BL('11/TST-AAAA'), ntf:null}):{};
  ok(k.st==='tri'&&/Amend で変わった行 — 目で確認（Amend 前: \+ IMPORT LICENCE NUMBER: 11\/TST-AAAA \/ Amend 後: \+ IMPORT LICENCE NUMBER: 22\/TST-BBBB）/.test(k.why||''),'지운 줄 행 = △ 「Amend で変わった行 — 目で確認（Amend 前 · 後 원문 그대로）」', k);
  const ka=add?D.ledChk49(add,{all:BL('22/TST-BBBB'), ntf:null}):{};
  ok(ka.st==='tri'&&/^Amend で加わった行 — 目で確認/.test(ka.why||'')&&(ka.why||'').indexOf('22/TST-BBBB')>=0,'더한 줄 행 = B/L 에 새 번호가 있어도 △ (✓ 로 올리지 않음)', ka);
  const o1=run(D, UNK, BL('11/TST-AAAA')), o2=run(D, UNK, BL('22/TST-BBBB')), o3=run(D, UNK, BL('99/NONE-ZZZ'));
  eq([o1['46A:SHOW2'],o1['46B:ADD1']],['tri','tri'],'B/L 에 옛 번호만 = 지운 줄 △ · 더한 줄 △ (✓ 아님)');
  eq([o2['46A:SHOW2'],o2['46B:ADD1']],['tri','tri'],'B/L 에 새 번호만 (REQ-57 의 Draft REV 꼴) = 지운 줄 △ (✗ 아님) · 더한 줄 △');
  eq([o3['46A:SHOW2'],o3['46B:ADD1']],['tri','tri'],'B/L 에 둘 다 없음 = △ · △ (목으로 확인)');
  if(D0){ const p2=run(D0, UNK, BL('22/TST-BBBB')); eq([o2['46A:SHOW1'],o2['46A:SHOW3']],[p2['46A:SHOW1'],p2['46A:SHOW3']],'다른 행 (TAX CODE · HS CODE) = 옛 판과 같은 판정'); } else ok(false,'옛 판 없음');
}

console.log('(나) 같은 원장 = 같은 결과 (B/L チェック · S/I 照合 · ACL · FD)');
{ const res={verdict:'完全一致', items:[], kinds:{}}; D.aclLed49(res, UNK, {notify:{text:'9900000001#22/TST-BBBB#DEPOSIT', conf:'HIGH'}, description:{text:'WASTE PAPER HS CODE: 4707.10.00', conf:'HIGH'}}, {lcNo:LCNO});
  const a2=res.items.find(i=>i.key==='lc:led:46A:SHOW2'), aa=res.items.find(i=>i.key==='lc:led:46B:ADD1');
  ok(a2&&a2.status==='NOTATION'&&/Amend で変わった行/.test(a2.detail),'ACL: 지운 줄 행 = NOTATION (△) · DIFF 아님', a2);
  ok(aa&&aa.status==='NOTATION'&&/Amend で加わった行/.test(aa.detail)&&/L\/C 46B/.test(aa.detail),'ACL: 더한 줄 행 = NOTATION · 「L/C 46B」', aa);
  const dif=res.items.filter(i=>i.status==='DIFF').map(i=>i.key); ok(dif.indexOf('lc:led:46A:SHOW2')<0&&dif.indexOf('lc:led:46B:ADD1')<0&&(res.kinds['相違:L/C:原帳']||0)===dif.length,'ACL: 그 두 행은 相違 수에 들어가지 않음 (남은 相違 = 다른 행만)', {dif, k:res.kinds});
  if(D0){ const r0={verdict:'完全一致', items:[], kinds:{}}; D0.aclLed49(r0, UNK, {notify:{text:'9900000001#22/TST-BBBB#DEPOSIT', conf:'HIGH'}, description:{text:'WASTE PAPER HS CODE: 4707.10.00', conf:'HIGH'}}, {lcNo:LCNO}); const d0=r0.items.filter(i=>i.status==='DIFF').map(i=>i.key);
    eq(d0.filter(k=>k!=='lc:led:46A:SHOW2'), dif, 'ACL: 옛 판 相違 − 지운 줄 행 = 새 판 相違 (다른 행 그대로)'); }
  const items=D.blkList({lc:{lc_no:LCNO}, lcText:UNK, kind:'si'}).filter(x=>x.led&&/SHOW2|ADD1/.test(x.id));
  ok(items.length===2,'B/L チェック · S/I 照合 의 항목 (blkList) 에 두 행', items.map(x=>x.id));
  const si={crcf9_notify_party:'TEST APPLICANT', crcf9_address:'9900000001#22/TST-BBBB#DEPOSIT', crcf9_bl_text1:'HS CODE: 4707.10.00', cr49f_lc_no:LCNO};
  const rs=D.blkRunSi(items.map(x=>Object.assign({}, x)), si, []).items, m=rs.filter(r=>/SHOW2|ADD1/.test(r.id));
  ok(m.length===2&&m.every(r=>r.ok===false&&r.minor===true&&/Amend で/.test(r.why)),'S/I 照合 (blkRunSi) = 두 행 △ (minor) · Amend 의 글', m.map(r=>({id:r.id, ok:r.ok, minor:r.minor, why:r.why})));
  const L=D.fdLed51(UNK,{lcNo:LCNO}), F=D.fdcLed51(L,{T:{}, bl:{text:BL('22/TST-BBBB')}});
  const fdU=L.units.find(u=>(u.led||[]).some(v=>v.id==='46A:SHOW2')), fdRow=fdU&&F.find(x=>x.key==='l_'+fdU.id);
  ok(fdRow&&fdRow.minor===true&&/Amend で変わった行/.test(fdRow.why||''),'FD チェック (46A-1 의 그 B/L 행) = △ (minor) · Amend 의 글 (✗ 아님)', fdRow&&{ok:fdRow.ok, minor:fdRow.minor, why:fdRow.why});
}

console.log('(다) 옛 판과 같음 · 느슨해짐 0');
{ const BL_ITEM2=AMD('46B',['/DELETE/ IN ITEM 2:','+ SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS','/ADD/ TO ITEM 2:','+ SIGNED COMMERCIAL INVOICE IN 4 ORIGINALS']);
  const READ=AMD('46B',['PLEASE DELETE 46A POINT 2']);
  const FREE=AMD('46B',['PLEASE AMEND THE IMPORT LICENCE NUMBER AS PER APPLICANT INSTRUCTION']);
  const D47=AMD('47B',['/DELETE/ IN ITEM 2:','2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 33/TST-CCCC','/ADD/ TO ITEM 2:','2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 44/TST-DDDD']);
  const same=(raw,m)=>{ if(!D0){ ok(false,m+' (옛 판 없음)'); return; } eq(J(D.led49(raw,{lcNo:LCNO, agent:true})), J(D0.led49(raw,{lcNo:LCNO, agent:true})), m); };
  same(BASE,'Amend 없음 = 옛 판과 원장 같음');
  same(READ,'읽은 Amend (PLEASE DELETE 46A POINT 2) = 옛 판과 같음');
  same(FREE,'/DELETE/ · /ADD/ 없는 읽지 못한 글 = 옛 판과 같음 (FD 의 「Amend を読めない」 행 그대로)');
  same(BL_ITEM2,'B/L 아닌 항목 (ITEM 2 · 원장에 없는 줄) 의 /DELETE/ · /ADD/ = 옛 판과 같음 (새 행 0)');
  ok(!!D.amd99Q&&D.amd99Q(BASE,'46A').items.length===0&&D.amd99Q(READ,'46A').items.length===0,'amd99Q = Amend 없음 · 읽은 Amend 에서 비어 있음');
  const U47=D.led49(D47,{lcNo:LCNO}), v=U47.find(u=>u.t==='47A'&&/33\/TST-CCCC/.test(u.want)), n47=U47.find(u=>u.id==='47B:ADD1');
  ok(!!v&&!!v.amd99Q&&v.amd99Q.op==='del','47B /DELETE/ 의 줄 (ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. …) 을 품은 47A 값 행 = Amend 표시', v);
  ok(!!n47&&n47.amd99Q&&n47.t==='47B','47B /ADD/ 의 B/L · ALL DOCUMENTS 줄 = 새 행 (47B)', n47);
  const t=BL('11/TST-AAAA')+'\nIMPORT LICENCE NO. 33/TST-CCCC';
  eq(run(D, D47, t)[v?v.id:'x'],'tri','47A 값 행 = △ (Amend 로 지워진 줄)');
  /* 느슨해짐: 옛 판 → 새 판 의 바뀜 = ✗ → △ 는 지운 줄 행만 · ✗ → ✓ 0 · ✓ → ? 0 */
  const ch=[]; if(D0) [BASE, UNK, READ, FREE, BL_ITEM2, D47].forEach((raw,ri)=>['11/TST-AAAA','22/TST-BBBB','99/NONE-ZZZ'].forEach(n=>{ const tx=BL(n)+'\nIMPORT LICENCE NO. 33/TST-CCCC', a=run(D0, raw, tx), b=run(D, raw, tx); Object.keys(b).forEach(k=>{ if(a[k]!==b[k]) ch.push([ri, n, k, a[k]||'(없음)', b[k]]); }); }));
  if(!OLDCODE) ok(ch.length>0&&ch.every(([ri,n,k,a,b])=>b==='tri'&&(a==='(없음)'?/ADD/.test(k):true))&&!ch.some(([ri,n,k,a,b])=>a==='ng'&&b==='ok'),'바뀐 행 = 모두 △ 로 (✗ → ✓ 0 · ✓ 으로 0) · 새 행 = /ADD/ 만', ch);
  if(!OLDCODE) ok(ch.every(([ri])=>ri===1||ri===5),'바뀌는 것 = 읽지 못한 Amend 의 /DELETE/ · /ADD/ 꼴 (UNK · 47B) 만', ch);
  if(!OLDCODE) console.log('   바뀐 행', J(ch));
}

console.log(OLDCODE?'OLDCODE (da751b7) 결과':'결과', pass,'PASS', fail,'FAIL');
if(!OLDCODE&&fail) process.exitCode=1;
