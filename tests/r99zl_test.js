/* v0.49.6.113 시험 (지시서 D-00 R99ZL · 미츠나리 M-266 · M-265 · 결정 #95 · #52 · #20 · #47) — 가짜 값만 (TESTLC2699ZL · TSTPO-4501 · TSTVO-3301 · EXAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.113 · 푸터 ✦ · r99zl 로 되돌리면 v0.49.6.112 (254d565) 와 바이트 같음 · 바뀐 함수 = led49 · blkList 만 · 더한 함수 = led99ZL · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m88
   (가) 47A ALL PO 요구 + B/L Draft 에 PO 없음 = ✗ (옛 판 = 줄 없음 재현)
   (나) B/L 에 PO 있음 = ✓
   (다) 원문에 PO 값 없음 = 要目視 1 줄 (✓ 0 · ✗ 0 · AI 에 묻지 않음)
   (라) 「SALES ORDER NO. A OR B」 = 要目視 (OR 로 ✓ 안 됨 · M-265)
   (마) PO 요구 없는 L/C = 옛 판과 같은 항목
   (바) VO 요구 + 값 없음 = 要目視 · 값 있음 = ✗ / ✓
   (사) 경계 — TSTPO-4501 ⊂ TSTPO-45012 = 없음 ✗
   (아) ACL (aclLed49) 결과 = 옛 판과 같음
   (자) FD 確認 B/L 단위 — PO 줄 2 번 0 (fdLed51 · fdcLed51 = 옛 판 R99ZK 와 같음)
   (차) B/L 을 뺀 47A 문 (EXCEPT BILL OF LADING) = 줄 0 · S/I 체크도 같은 규칙
   OLDCODE=1 node r99zl_test.js = 옛 판 (254d565) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('254d565','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zm').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.114 (R99ZM): R99ZM 바뀜 먼저 되돌림 */
const R=require('./r99zl');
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
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.113<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.113'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.113 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zl 로 되돌리면 v0.49.6.112 (254d565) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), add=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['blkList','led49'],'바뀐 함수 = blkList · led49 만');
  eq(add,['led99ZL'],'더한 함수 = led99ZL'); eq(gone,[],'없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['po99ZJ','vo99ZK','voAt99ZJ','insPo99ZI','poAt99ZK','led99ZK','fdLed51','fdcLed51','hayChk51','aclLed49','ledChk49','ledRun49','blkRun','blkRunSi','blChkAi','keys51','docs47_51','blExc63','genCheck'].forEach(n=>{ const k=Object.keys(A).find(x=>x.split(':')[1]===n); ok(k&&A[k]===B[k],n+' 글자 그대로'); });
  ok(B['doc-core:led99ZL']&&!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost|dvWrite/.test(B['doc-core:led99ZL']),'led99ZL = 쓰기 · 네트워크 · AI 0');
  ok(/po99ZJ\(x\.req/.test(B['doc-core:led99ZL']||'')&&/poAt99ZK\(P\)/.test(B['doc-core:led99ZL']||'')&&/insPo99ZI\(/.test(B['doc-core:led99ZL']||''),'led99ZL = po99ZJ · insPo99ZI · poAt99ZK 를 부름 (복사 0)');
  const l=B['doc-core:led49']||'', l0=A['doc-core:led49']||''; ok(l.replace(/\n    if\(c\.po99\) led99ZL\(U, raw, a47, c\);[^\n]*/,'')===l0,'led49 = ctx.po99 일 때 1 줄 더함만');
  const b=B['doc-core:blkList']||'', b0=A['doc-core:blkList']||''; ok(b.replace(/, po99:true, req:L\.doc_requirements\|\|null, lcPo:typeof L\.po==='string'\?L\.po:'', blForm:blFormOf\(L\)\}\),[^\n]*?mk=/,'}), mk=').replace(", u.unk99?{lcChk:true, why:u.unk99}:{}))); }   /* v0.49.6.113 (R99ZL): 決められない PO · VO = 要目視 */",'))); }')===b0,'blkList = led49 ctx 4 칸 · 要目視 표시 1 칸 더함만'); }
{ const MJ=require('./r99zm').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m88'&&MJ.tool==='v0.49.6.113','使い方 m88 (tool v0.49.6.113)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('B/L チェックの「L/C 要件原帳」にも「PURCHASE ORDER」の行が出ます')>=0&&J.indexOf(F_UNK)>=0,'使い方 6 장 PO · VO 줄');
  ok(!HG.test(J),'使い方 한글 0');
  ok(JSON.stringify(R.manual(MJ))===JSON.stringify(JSON.parse(git('254d565','manual/manual.json'))),'manual m88 → m87 되돌림 = 254d565'); }

/* ── 가짜 L/C (원문) ── */
const LCNO='TESTLC2699ZL';
const lcTxt=(a47,a45)=>['READ HEADER (fake) '+LCNO,'='.repeat(60),':20: '+LCNO,':45A: '+(a45||'200 MT WASTE PAPER PO NO : TSTPO-4501'),
  ':46A: 1. SIGNED COMMERCIAL INVOICE IN 3 COPIES','2. PACKING LIST IN 3 COPIES','3. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT TO ORDER',':47A: '+a47,':71B: ALL CHARGES OUTSIDE ARE FOR BENEFICIARY'].join('\n');
const TJ47='1. ALL SHIPPING DOCUMENTS MUST SHOW THE PURCHASE ORDER NUMBER AND L/C NUMBER.';
const ctx=(DD,a47,po,a45,x)=>Object.assign({kind:'draft', lc:{lc_no:LCNO, po:po||''}, lcText:lcTxt(a47,a45)}, x||{});
const run=(DD,c,bl)=>DD.blkRun(DD.blkList(c), DD.blkDocText(bl)).items.filter(i=>i.led);
const blNo='BILL OF LADING\nSHIPPER: EXAMPLE CO\nL/C NO. '+LCNO, blPo=blNo+'\nPO NO. TSTPO-4501';
const poRow=r=>r.filter(i=>/:PO$/.test(i.id)), voRow=r=>r.filter(i=>/:VO$/.test(i.id));

console.log('(가) 47A ALL PO 요구 + B/L 에 PO 없음 = ✗');
{ const r=run(D, ctx(D,TJ47,'TSTPO-4501'), blNo), p=poRow(r);
  eq(p.length,1,'PO 줄 1 개'); ok(p[0]&&p[0].ok===false&&!p[0].minor&&/「TSTPO-4501」 がない/.test(p[0].why)&&p[0].want==='TSTPO-4501','B/L 에 PO 없음 = ✗ (L/C 원문 글자)',p[0]);
  ok(p[0]&&p[0].label==='B/L に必要な項目（L/C 原文） — PURCHASE ORDER'&&p[0].cls==='C1','항목 이름 · C1',p[0]&&p[0].label);
  eq(poRow(run(D0, ctx(D0,TJ47,'TSTPO-4501'), blNo)).length,0,'옛 판 = PO 줄 없음 (재현)');
  const req={lc_no:LCNO, rows:[{id:'R034', source:'47A-1', quote:TJ47.slice(3), docs:['ALL'], check:'has_text', expect:['TSTPO-4501',LCNO], topic:'all_docs_lc_po', severity:'相違', by:'code'}], clauses:[]};
  const r2=poRow(run(D, ctx(D,TJ47,'',undefined,{lc:{lc_no:LCNO, doc_requirements:req}}), blNo)); ok(r2[0]&&r2[0].want==='TSTPO-4501'&&r2[0].ok===false,'요건 표 행의 값 (po99ZJ) = L/C 원문에 글자 그대로 = 그 값',r2[0]);
  const r3=poRow(run(D, ctx(D,'1. ALL SHIPPING DOCUMENTS MUST INDICATE SALES ORDER NO. TSTPO-4501.','WASTE PAPER'), blNo)); ok(r3[0]&&r3[0].want==='TSTPO-4501'&&r3[0].ok===false,'문 원문 「SALES ORDER NO. 값」 = 그 값 (poAt99ZK)',r3[0]); }

console.log('(나) B/L 에 PO 있음 = ✓');
{ const p=poRow(run(D, ctx(D,TJ47,'TSTPO-4501'), blPo)); ok(p[0]&&p[0].ok===true,'✓',p[0]); }

console.log('(다) 원문에 값 없음 = 要目視 1 줄');
{ const c=ctx(D,TJ47,'TSTPO-4501','200 MT WASTE PAPER'), its=D.blkList(c).filter(i=>/:PO$/.test(i.id));
  eq(its.length,1,'要目視 1 줄'); ok(its[0]&&its[0].lcChk===true&&its[0].why===F_UNK&&its[0].want==='','要目視 = lcChk · 문구 R99ZJ 재사용 · 값 없음 (판독 po 를 쓰지 않음)',its[0]);
  const p=poRow(D.blkRun(D.blkList(c), D.blkDocText(blPo)).items); ok(p[0]&&p[0].ok===null&&p[0].why===F_UNK,'blkRun = ? (✓ 0 · ✗ 0 · B/L 에 PO 가 있어도)',p[0]);
  const s=D.blkRunSi(D.blkList(Object.assign({}, c, {kind:'si'})), {crcf9_bl_text1:'PO NO. TSTPO-4501'}, []); const sp=s.items.filter(i=>/:PO$/.test(i.id)); ok(sp[0]&&sp[0].ok===null&&s.rv>=1,'S/I 체크 = 要目視 (✓ 에 세지 않음)',sp[0]);
  ok((poRow(run(D, ctx(D,TJ47,''), blPo))[0]||{}).ok===null,'판독 po 없음 · 45A 의 번호를 짐작하지 않음 (요건 표 없음) → 要目視'); }

console.log('(라) 「A OR B」 = 要目視');
{ const p=poRow(run(D, ctx(D,'1. ALL SHIPPING DOCUMENTS MUST INDICATE SALES ORDER NO. TSTPO-4501 OR TSTPO-4502','WASTE PAPER'), blPo));
  ok(p.length===1&&p[0].ok===null&&p[0].why===F_UNK,'OR 2 개 = 要目視 (어느 하나 있어도 ✓ 아님)',p); ok(p[0]&&!p[0].u.or99,'OR 묶음으로 바꾸지 않음'); }

console.log('(마) PO 요구 없는 L/C = 옛 판과 같음');
for(const a47 of ['1. ALL DOCUMENTS MUST INDICATE L/C NUMBER.\n2. INSURANCE COVERED BY BUYER.','1. B/L MUST SHOW TAX CODE: 0101234567 AND IMPORT LICENCE NO. TST-2699 DATED 01/12/2026.','1. ALL DOCUMENTS MUST SHOW THE CONTRACT NO.']){
  const a=JSON.stringify(D.blkRun(D.blkList(ctx(D,a47,'TSTPO-4501')), D.blkDocText(blNo)).items), b=JSON.stringify(D0.blkRun(D0.blkList(ctx(D0,a47,'TSTPO-4501')), D0.blkDocText(blNo)).items);
  ok(a===b,'B/L チェック 항목 · 판정 = 옛 판과 같은 글 — '+a47.slice(0,40)); }

console.log('(바) VO');
{ const a47='1. ALL DOCUMENTS MUST INDICATE PO NUMBER, VO NUMBER AND L/C NUMBER';
  let r=run(D, ctx(D,a47,'TSTPO-4501'), blPo); const v=voRow(r); ok(v.length===1&&v[0].ok===null&&v[0].why===VO_UNK,'VO 값 없음 = 要目視 1 줄',v); ok((poRow(r)[0]||{}).ok===true,'PO = ✓ (VO 때문에 ✗ 0)');
  r=run(D, ctx(D,a47,'TSTPO-4501','WASTE PAPER PO NO : TSTPO-4501 VO NO. TSTVO-3301'), blPo); ok(voRow(r)[0]&&voRow(r)[0].ok===false&&voRow(r)[0].want==='TSTVO-3301','VO 값 있음 + B/L 에 없음 = ✗',voRow(r)[0]);
  r=run(D, ctx(D,a47,'TSTPO-4501','WASTE PAPER PO NO : TSTPO-4501 VO NO. TSTVO-3301'), blPo+'\nVO NO. TSTVO-3301'); ok(voRow(r)[0]&&voRow(r)[0].ok===true,'VO 있음 = ✓'); }

console.log('(사) 경계');
{ const p=poRow(run(D, ctx(D,TJ47,'TSTPO-4501'), blNo+'\nPO NO. TSTPO-45012')); ok(p[0]&&p[0].ok===false,'TSTPO-4501 ⊂ TSTPO-45012 = 없음 ✗',p[0]); }

console.log('(아) ACL = 옛 판과 같음');
for(const a47 of [TJ47,'1. ALL DOCUMENTS MUST INDICATE PO NUMBER, VO NUMBER AND L/C NUMBER']){
  const raw=lcTxt(a47), F={notify:{text:'EXAMPLE IMPORT CO'}, description:{text:'WASTE PAPER\nL/C NO. '+LCNO}}, res=()=>({verdict:'完全一致', items:[]});
  eq(JSON.stringify(D.aclLed49(res(), raw, F, {lcNo:LCNO, lc:{lc_no:LCNO, po:'TSTPO-4501'}})),JSON.stringify(D0.aclLed49(res(), raw, F, {lcNo:LCNO, lc:{lc_no:LCNO, po:'TSTPO-4501'}})),'aclLed49 결과 = 옛 판과 같은 글 — '+a47.slice(0,30));
  ok(!D.led49(raw, {lcNo:LCNO}).some(u=>/:(?:PO|VO)$/.test(u.id)),'led49 (ctx.po99 없음) = PO · VO 단위 0'); }

console.log('(자) FD 確認 B/L 단위 PO 2 번 0');
{ const raw=lcTxt(TJ47), c={lcNo:LCNO, lcPo:'TSTPO-4501'}, x={T:{IV:'INVOICE\n'+LCNO, PL:'PL\n'+LCNO}, bl:{text:blNo}, ins:[]};
  const L=D.fdLed51(raw, c), L0=D0.fdLed51(raw, c); eq(JSON.stringify(L),JSON.stringify(L0),'fdLed51 = 옛 판 (R99ZK) 과 같은 글');
  const its=D.fdcLed51(L, x); eq(JSON.stringify(its),JSON.stringify(D0.fdcLed51(L0, x)),'fdcLed51 = 옛 판과 같은 글');
  ok(its.filter(i=>/TSTPO-4501/.test(JSON.stringify(i))).length===1,'FD 確認 = PO 줄 1 개 (B/L 원장 PO 가 FD 에 2 번 0)');
  ok(L.units.every(u=>!(u.led||[]).some(v=>/:(?:PO|VO)$/.test(v.id))),'FD 의 B/L 단위 u.led 에 PO 단위 0'); }

console.log('(차) B/L 을 뺀 47A · 같은 값 단위');
{ eq(poRow(run(D, ctx(D,'1. ALL DOCUMENTS EXCEPT BILL OF LADING MUST SHOW PO NO. TSTPO-4501','WASTE PAPER'), blNo)).length,0,'EXCEPT BILL OF LADING = 줄 0');
  const U=[{kind:'show', id:'x', vals:['TSTPO-4501'], t:'47A'}]; if(D.led99ZL) D.led99ZL(U, lcTxt(TJ47), TJ47, {lcNo:LCNO, lcPo:'TSTPO-4501'}); ok(!!D.led99ZL&&U.length===1,'같은 값 show 단위가 있음 = 더하지 않음 (2 번 세지 않음)'); }

console.log((fail?'❌ FAIL ':'✅ PASS ')+pass+'/'+(pass+fail));
if(fail) process.exitCode=1;
