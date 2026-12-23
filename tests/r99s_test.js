/* v0.49.6.100 시험 (지시서 D-00 R99S · 미츠나리 M-212 · M-210 · 결정 #20 · #52 · #47) — 가짜 값만 (TESTLC0000000001 · 11/TST-AAAA · 22/TST-BBBB · 33/TST-CCCC · 44/TST-DDDD · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.100 · r99s 로 되돌리면 v0.49.6.99 (a0ad1b4) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · led49 · ledChk49 · amd99Q 결과 R99Q 와 같음 · 使い方 m77
   (가) 읽지 못한 Amend 46B (DC1 꼴) — S/I 推薦 (siBl96Apply) 에 옛 번호 0 · 不明 표시 · near 1 줄씩 · S/I 生成直後 (blChk96) 그 행 △ (✗ 0 · ✓ 0)
   (나) 47B 꼴 ALL DOCUMENTS 의 지운 줄 · 46B 의 B/L 아닌 항목 → FD (fdLed51 → fdcLed51) 의 IV · PL 행 △ · B/L 단위 = R99Q 그대로
   (다) Amend 없음 · 읽은 Amend · /DELETE/ 없는 읽지 못한 글 = siBl96Apply · blChk96 · fdLed51 · fdcLed51 결과 옛 판과 같음 (JSON) · 느슨해짐 0
   OLDCODE=1 node r99s_test.js = 옛 판 (a0ad1b4) 으로 (가) (나) (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const R=require('./r99s');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','a0ad1b4:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, NEW=require('./r99u').html(fs.readFileSync(HFILE,'utf8')), HTML=OLDCODE?OLD:NEW;   /* v0.49.6.101 (R99U): R99U 바뀜 되돌림 (새 시험 = r99u_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const lines=(t)=>String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x}));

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
 '        3. PACKING LIST IN 3 COPIES',
 'ADDITIONAL CONDITIONS         :47A',
 '        1. ALL REQUIRED DOCUMENTS MUST BE ISSUED IN ENGLISH.',
 '        2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 33/TST-CCCC',
 'TRAILER     -MAC:00000000',
 '            CHK:000000000000',
 '** END **'].join('\n');
const AMD=(tag, body)=>BASE+'\n\n=== TEST_AMEND1.pdf (AMEND1) ===\n NUMBER OF AMENDMENT           :26E  1\n'+(tag==='46B'?'DOCUMENTS REQUIRED            :46B':'ADDITIONAL CONDITIONS         :47B')+'\n'+body.map(l=>'        '+l).join('\n')+'\nTRAILER     -MAC:00000000\n            CHK:000000000000\n** END **\n';
/* 실제 1 건 (LRS-2612DC1) 과 같은 꼴 · 번호만 가짜 (R99Q 시험 꼴) */
const UNK=AMD('46B',['/DELETE/ IN ITEM 1:','+ IMPORT LICENCE NUMBER: 11/TST-AAAA','/ADD/ TO ITEM 1:','+ IMPORT LICENCE NUMBER: 22/TST-BBBB']);
const D47=AMD('47B',['/DELETE/ IN ITEM 2:','2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 33/TST-CCCC','/ADD/ TO ITEM 2:','2. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. 44/TST-DDDD']);
const IV2=AMD('46B',['/DELETE/ IN ITEM 2:','+ SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS','/ADD/ TO ITEM 2:','+ SIGNED COMMERCIAL INVOICE IN 4 ORIGINALS']);
const READ=AMD('46B',['PLEASE DELETE 46A POINT 2']);
const FREE=AMD('46B',['PLEASE AMEND THE IMPORT LICENCE NUMBER AS PER APPLICANT INSTRUCTION']);
const ALL=[['BASE',BASE],['UNK',UNK],['D47',D47],['IV2',IV2],['READ',READ],['FREE',FREE]];
const SI=(lic)=>({crcf9_bl_text1:'TAX CODE: 9900000001'+(lic?'\nIMPORT LICENCE NUMBER: '+lic:''), crcf9_notify_party:'TEST APPLICANT', crcf9_address:'9900000001#DEPOSIT', cr49f_lc_no:LCNO});
const RES=(si)=>({kind:'lc', rec:{sinos:{'1':si}, details:[]}});
const apply=(DD, raw, si)=>{ const res=RES(JSON.parse(J(si))), out=DD.siBl96Apply(res,{raw, lcNo:LCNO}); return {res, out}; };
const BLT=(n)=>['BILL OF LADING','SHIPPER LEENEAR TEST','CONSIGNEE TO ORDER OF TEST BANK EXAMPLE','NOTIFY PARTY','9900000001#'+n+'#DEPOSIT','FREIGHT PREPAID','HS CODE: 4707.10.00','IMPORT LICENCE NO. 33/TST-CCCC'].join('\n');
const DOCT=(n)=>'COMMERCIAL INVOICE\nTEST GOODS\nIMPORT LICENCE NO. '+n+'\nSIGNED ORIGINAL';
const fdc=(DD, raw, n)=>{ const L=DD.fdLed51(raw,{lcNo:LCNO}); return DD.fdcLed51(L,{T:{IV:DOCT(n), PL:DOCT(n).replace('COMMERCIAL INVOICE','PACKING LIST')}, bl:{text:BLT('22/TST-BBBB')}}); };
const stOf=x=>x.ok===true?'ok':x.ok===false?(x.minor?'tri':'ng'):'?';

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.100<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.100'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.100 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99s 로 되돌리면 v0.49.6.99 (a0ad1b4) 와 바이트 같음');
  ok(!HG.test((HTML.match(/[^\n]*v0\.49\.6\.100[^\n]*/g)||[]).join('')+R.PAIRS.map(p=>p[0]).join('')),'v0.49.6.100 줄 · 새 글 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-core:amdLed99Q','doc-core:blChk96','doc-core:blLedger96','doc-core:fdLed51','doc-core:fdcLed51','doc-core:siBl96Apply'],'바뀐 함수 = blLedger96 · blChk96 · siBl96Apply · fdLed51 · fdcLed51 (1 ~ 2 줄씩) · amdLed99Q (맞춤을 amdMark99S 로 꺼냄)');
    eq(nw,['doc-core:amdFd99S','doc-core:amdMark99S','doc-core:amdSi99S','doc-core:amdSiChk99S'],'새 함수 = amdMark99S · amdSiChk99S · amdSi99S · amdFd99S');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-core:led49','doc-core:ledChk49','doc-core:amd99Q','doc-core:amdChk99Q','doc-core:amendOps58','doc-core:amendApply58','doc-core:amendRows58','doc-core:aclLed49','doc-core:ledRun49','doc-core:blkRunSi','doc-core:blkList','doc-core:aiUnits51','doc-core:hayChk51','doc-core:siState38','doc-core:siOver64','doc-core:lcSections'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    const P=['amdMark99S','amdSiChk99S','amdSi99S','amdFd99S'].map(n=>B['doc-core:'+n]).join('');
    ok(!/graphMail|sendMail|mail30Create|spPut|graphFetch|stateWrite|dvWrite|siWrite|chainUpdate|fetch\(|\.block\s*=|o\[[a-z]+\]\s*=/.test(P),'새 함수 = 보내기 · 쓰기 · 막기 · S/I 값 넣기 0'); }
  const MJ=require('./r99u').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.101 (R99U): m78 → m77 */
  ok(MJ.version==='m77'&&MJ.tool==='v0.49.6.100','使い方 m77 (tool v0.49.6.100)', {v:MJ.version, t:MJ.tool});
  ok(J(MJ).indexOf('そのような Amend の行は S/I の推薦にも入れません')>=0&&!HG.test(J(MJ)),'使い方 4-1 = 「S/I の推薦にも入れません」 1 줄 · 한글 0');
  ok(R.manual(MJ).version==='m76','r99s.manual = m76 로 되돌림');
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99s\.js',/.test(t)&&/\[html,'0\.49\.6\.(100|101|102|103|104|105)'\]/.test(t),'run_all = r99s · check.js 판 0.49.6.100'); }
  if(D0){ ALL.forEach(([nm,raw])=>{ [false,true].forEach(ag=>eq(J(D.led49(raw,{lcNo:LCNO, agent:ag})), J(D0.led49(raw,{lcNo:LCNO, agent:ag})), 'led49 = R99Q 와 같음 ('+nm+(ag?' · agent':'')+')'));
      eq(J([D.amd99Q(raw,'46A'),D.amd99Q(raw,'47A')]), J([D0.amd99Q(raw,'46A'),D0.amd99Q(raw,'47A')]), 'amd99Q = R99Q 와 같음 ('+nm+')');
      const U=D.led49(raw,{lcNo:LCNO}); ['11/TST-AAAA','22/TST-BBBB'].forEach(n=>eq(J(U.map(u=>D.ledChk49(u,{all:BLT(n), ntf:null}))), J(D0.led49(raw,{lcNo:LCNO}).map(u=>D0.ledChk49(u,{all:BLT(n), ntf:null}))), 'ledChk49 = R99Q 와 같음 ('+nm+' · '+n+')'));
      eq(J(D.blLedger96(raw,{lcNo:LCNO})), J(D0.blLedger96(raw,{lcNo:LCNO})), 'blLedger96 (ctx.amd99S 없음) = 옛 판과 바이트 같음 ('+nm+')'); }); }
}

console.log('(가) 읽지 못한 Amend 46B — S/I 推薦 · 生成直後');
{ const L=D.blLedger96(UNK,{lcNo:LCNO, amd99S:true}), s2=L.units.find(u=>u.id==='46A:SHOW2'), ad=L.units.find(u=>u.id==='46B:ADD1');
  ok(!!s2&&!!s2.amd99Q&&s2.amd99Q.op==='del'&&!!ad&&!!ad.amd99Q&&ad.amd99Q.op==='add'&&ad.want==='IMPORT LICENCE NUMBER: 22/TST-BBBB','blLedger96 (S/I 推薦) = 지운 줄 단위 표시 · 더한 줄 = 새 단위 (원문 그대로)', L.units.map(u=>u.id+(u.amd99Q?'*':'')));
  ok(L.units.filter(u=>u.amd99Q).length===2,'표시 = 그 2 단위만', L.units.map(u=>u.id+(u.amd99Q?'*':'')));
  for(const [lic,m] of [['22/TST-BBBB','S/I 에 새 번호 (직원이 고친 꼴)'],['','S/I 에 번호 줄 없음'],['11/TST-AAAA','S/I 에 옛 번호']]){
    const {res,out}=apply(D, UNK, SI(lic)), v=res.rec.sinos['1'].crcf9_bl_text1;
    ok(!out.fixes.some(f=>/11\/TST-AAAA|22\/TST-BBBB/.test(f.to.replace(f.from,'')))&&(lic?v.indexOf('IMPORT LICENCE NUMBER: '+lic)>=0:!/IMPORT LICENCE/.test(v)),m+' = 推薦에 옛 번호 · 새 번호 넣기 0 (그 줄 그대로)', {fixes:out.fixes, v});
    const nr=out.near.filter(x=>x.k==='amd');
    ok(nr.length===2&&nr.filter(x=>x.id==='46A:SHOW2').length===1&&/^Amend で変わった行 — 目で確認（Amend 前: \+ IMPORT LICENCE NUMBER: 11\/TST-AAAA \/ Amend 後: \+ IMPORT LICENCE NUMBER: 22\/TST-BBBB）$/.test(nr[0].why)&&/^Amend で加わった行 — 目で確認/.test(nr[1].why),m+' = near 에 △ 1 줄씩 (지운 줄 · 더한 줄 · 前 · 後 원문)', nr);
    const b=res.rec.basis['1'].crcf9_bl_text1||{}; ok(b.unk===true&&b.flag.indexOf('Amend で変わった行 — 目で確認')>=0,m+' = crcf9_bl_text1 = 不明 (黄) 「Amend で変わった行 — 目で確認」', b);
    ok(D.siState38({col:'crcf9_bl_text1', value:v, prev:null, basis:b}).s==='unk',m+' = 欄の状態 不明');
    const C=D.blChk96(res.bl96.units, res.rec.sinos['1'], []), r2=C.rows.find(r=>r.id==='46A:SHOW2'), ra=C.rows.find(r=>r.id==='46B:ADD1');
    ok(r2&&r2.st==='tri'&&r2.why===nr[0].why&&ra&&ra.st==='tri'&&ra.why===nr[1].why,m+' = 生成直後 (blChk96) 그 두 행 △ · ledChk49 와 같은 글 (✗ 0 · ✓ 0)', [r2,ra]);
    if(D0){ const o=apply(D0, UNK, SI(lic)), F0=o.out.fixes.map(f=>f.k+':'+f.col), F1=out.fixes.map(f=>f.k+':'+f.col);
      const C0=D0.blChk96(o.res.bl96.units, o.res.rec.sinos['1'], []), other=r=>!/SHOW2|ADD1/.test(r.id);
      eq(J(C.rows.filter(other)), J(C0.rows.filter(other)), m+' = 다른 행 (TAX · HS · MARKED · Consignee) 판정 옛 판과 같음'); } }
  if(D0){ const o=apply(D0, UNK, SI('22/TST-BBBB')); ok(/IMPORT LICENCE NUMBER: 11\/TST-AAAA/.test(o.res.rec.sinos['1'].crcf9_bl_text1),'(참고) 옛 판 = 직원이 고친 새 번호를 L/C 옛 번호로 바꿔 넣음 (고친 하자)', o.out.fixes); }
}

console.log('(나) FD — B/L 아닌 단위');
{ const L=D.fdLed51(D47,{lcNo:LCNO}), u=L.units.find(x=>x.id==='47A-2');
  ok(!!u&&u.docs.indexOf('IV')>=0&&u.docs.indexOf('PL')>=0&&!!u.amd99Q&&u.amd99Q.op==='del','47B 의 지운 줄 (ALL DOCUMENTS … 33/TST-CCCC) = FD 47A-2 (BL · IV · PL) 표시', u&&{docs:u.docs, amd:u.amd99Q});
  ok(L.units.filter(x=>x.amd99Q).length===1,'FD 표시 = 그 1 단위만', L.units.filter(x=>x.amd99Q).map(x=>x.id));
  for(const n of ['33/TST-CCCC','44/TST-DDDD','99/NONE-ZZZ']){ const F=fdc(D, D47, n), r=F.find(x=>x.key==='l_47A-2');
    ok(r&&r.ok===false&&r.minor===true&&/^Amend で変わった行 — 目で確認（Amend 前: 2\. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO\. 33\/TST-CCCC \/ Amend 後: 2\. ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO\. 44\/TST-DDDD）$/.test(r.why),'IV · PL 에 '+n+' = FD 그 행 △ (✓ · ✗ 아님) · Amend 前 · 後 원문', r&&{ok:r.ok, minor:r.minor, why:r.why}); }
  const F=fdc(D, IV2, '33/TST-CCCC'), iv=D.fdLed51(IV2,{lcNo:LCNO}).units.filter(x=>x.tag==='46A'&&x.doc==='IV'), rs=iv.map(x=>F.find(y=>y.key==='l_'+x.id));
  ok(iv.length>=1&&rs.every(r=>r&&r.ok===false&&r.minor===true&&/Amend で変わった行/.test(r.why)),'46B ITEM 2 (COMMERCIAL INVOICE) 지운 줄 = FD 의 IV 행 △', rs.map(r=>r&&{key:r.key, ok:r.ok, minor:r.minor}));
  const amdRow=F.find(x=>x.key==='l_amd46'); ok(!!amdRow&&amdRow.ok===null,'「Amend を読めない」 ? 행 그대로 (안전망)', amdRow&&{ok:amdRow.ok, why:amdRow.why});
  if(D0){ for(const [nm,raw] of [['UNK',UNK],['D47',D47],['IV2',IV2]]){ const L1=D.fdLed51(raw,{lcNo:LCNO}), L0=D0.fdLed51(raw,{lcNo:LCNO}), bl=x=>x.docs.length===1&&x.docs[0]==='BL';
      eq(J(L1.units.filter(bl)), J(L0.units.filter(bl)), 'FD B/L 단위 = R99Q 그대로 ('+nm+')');
      const a=fdc(D0, raw, '33/TST-CCCC'), b=fdc(D, raw, '33/TST-CCCC'), ids=new Set(L1.units.filter(x=>x.amd99Q).map(x=>'l_'+x.id));
      eq(J(b.filter(x=>!ids.has(x.key))), J(a.filter(x=>!ids.has(x.key))), 'FD 의 다른 행 = 옛 판과 같음 ('+nm+')'); } }
}

console.log('(다) 옛 판과 같음 · 느슨해짐 0');
if(D0){ for(const [nm,raw] of [['BASE',BASE],['READ',READ],['FREE',FREE]]) for(const lic of ['11/TST-AAAA','22/TST-BBBB','']){
    const a=apply(D0, raw, SI(lic)), b=apply(D, raw, SI(lic));
    eq(J([b.res, b.out]), J([a.res, a.out]), 'siBl96Apply = 옛 판과 같음 ('+nm+' · S/I '+(lic||'번호 없음')+')');
    eq(J(D.blChk96(b.res.bl96&&b.res.bl96.units, b.res.rec.sinos['1'], [])), J(D0.blChk96(a.res.bl96&&a.res.bl96.units, a.res.rec.sinos['1'], [])), 'blChk96 = 옛 판과 같음 ('+nm+' · '+(lic||'번호 없음')+')'); }
  for(const [nm,raw] of [['BASE',BASE],['READ',READ],['FREE',FREE]]){ eq(J(D.fdLed51(raw,{lcNo:LCNO})), J(D0.fdLed51(raw,{lcNo:LCNO})), 'fdLed51 = 옛 판과 같음 ('+nm+')');
    for(const n of ['33/TST-CCCC','44/TST-DDDD']) eq(J(fdc(D, raw, n)), J(fdc(D0, raw, n)), 'fdcLed51 = 옛 판과 같음 ('+nm+' · '+n+')'); }
  /* 느슨해짐: 옛 → 새 바뀜 = 모두 △ 로 · ✗ → ✓ 0 · 새 ✓ 0 */
  const ch=[]; for(const [nm,raw] of ALL){ for(const lic of ['11/TST-AAAA','22/TST-BBBB','']){ const a=apply(D0, raw, SI(lic)), b=apply(D, raw, SI(lic)), A={}, B={};
      D0.blChk96(a.res.bl96&&a.res.bl96.units, a.res.rec.sinos['1'], []).rows.forEach(r=>A[r.id]=r.st); D.blChk96(b.res.bl96&&b.res.bl96.units, b.res.rec.sinos['1'], []).rows.forEach(r=>B[r.id]=r.st);
      Object.keys(B).forEach(k=>{ if(A[k]!==B[k]) ch.push(['si',nm,lic,k,A[k]||'(없음)',B[k]]); }); }
    for(const n of ['33/TST-CCCC','44/TST-DDDD','99/NONE-ZZZ']){ const A={}, B={}; fdc(D0, raw, n).forEach(x=>A[x.key]=stOf(x)); fdc(D, raw, n).forEach(x=>B[x.key]=stOf(x)); Object.keys(B).forEach(k=>{ if(A[k]!==B[k]) ch.push(['fd',nm,n,k,A[k]||'(없음)',B[k]]); }); } }
  if(!OLDCODE){ ok(ch.length>0&&ch.every(c=>c[5]==='tri'),'바뀐 행 = 모두 △ 로 (✗ → ✓ 0 · 새 ✓ 0)', ch);
    ok(ch.every(c=>['UNK','D47','IV2'].indexOf(c[1])>=0),'바뀌는 것 = 읽지 못한 Amend 의 /DELETE/ · /ADD/ 꼴만', ch); console.log('   바뀐 행', J(ch)); }
} else ok(false,'옛 판 없음');

console.log(OLDCODE?'OLDCODE (a0ad1b4) 결과':'결과', pass,'PASS', fail,'FAIL');
if(!OLDCODE&&fail) process.exitCode=1;
