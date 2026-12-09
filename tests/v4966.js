/* v0.49.6.6 시험 (지시서 D-00 R40 · REQ-17) — FD チェック B/L date（COMPASS）의 B/L On Board 읽기 · 受益者証明 문언 140 자 자르기
   가짜 거래처 example.test · 가짜 번호 TST… · 네트워크 없음 · 쓰기 0. node v4966.js [html]
   (0) 판 0.49.6.6 · 푸터 ✦ · r40 로 되돌리면 v0.49.6.5 (975b49f) 와 바이트 같음 · 바뀐 함수 · 새 함수 목록 · 쓰기 함수 바뀜 0 · B/L 체크 (blOnBoardIn · blkRun) 그대로
   (a) B/L date 꼴 5 가지: 날짜 1 개 = 바뀜 0 · 빈 On Board 칸 + 발행일 (REQ-17 실제 꼴) = 발행일 안 잡음 · On Board 2 개 = △ · COMPASS ≠ B/L (진짜) = ✗ 그대로 · Draft = △ (결정 #29)
   (b) 출처: FD 에 B/L 頁 없음 → 발행 B/L (SWB · OBL · 글자 있는 B/L 頁) 먼저 · 스캔 · TO BANK 건너뜀 · 없으면 Draft · 保険 42A 입력 = Draft 날짜 안 씀
   (c) 문언 꼴 4 가지: 140 자 낱말 중간 (「COPY B」) = ✓ (옛 판 ✗) · 줄 나뉨 = ✓ · 한 낱말 다름 = ✗ 그대로 (이유 = 못 찾은 곳부터) · 없음 = ✗ 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r47').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.7 (R47): R47 바뀜 되돌린 꼴 (새 줄 = v4967.js) */
const R40=require('./r40'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','975b49f:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const appFn=(h,name,args,deps)=>{ const m=h.match(new RegExp('\\n((?:async )?function '+name+'\\([^\\n]*(?:\\n  [^\\n]*)*)')); return m?new Function(...args, m[1]+';return '+name+';')(...deps):null; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.6<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.6'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.6 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R40.html(HTML)===OLD,'r40 로 되돌리면 v0.49.6.5 (975b49f) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:fdcBlOnBoard','doc-app:fdcRun','doc-core:fdcBlDateCompass','doc-core:fdcBlDates','doc-core:fdcDocReq'],'바뀐 함수 = fdcDocReq · fdcBlDates · fdcBlDateCompass · fdcBlOnBoard · fdcRun');
  eq(gone,[],'없어진 함수 0'); eq(added,['doc-app:fdcBlIssued','doc-core:blOnBoardAll','doc-core:cutWord','doc-core:missAt','doc-core:obSeg'],'새 함수 = obSeg · blOnBoardAll · cutWord · missAt · fdcBlIssued');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|genCheck)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow …) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k]));
  ['blOnBoardIn','blkRun','blkV47','blkFindAll','blkFindStrict','missWhy','blkDocText','firstDate','blkBlPages','fdcIns','genCheck'].forEach(f=>ok(A['doc-core:'+f]&&A['doc-core:'+f]===B['doc-core:'+f],'그대로 '+f+' (B/L 체크 · 生成直後チェック 바뀜 0)'));
  ['blChkFiles','blChkPdf','oblRun'].forEach(f=>ok(A['doc-app:'+f]&&A['doc-app:'+f]===B['doc-app:'+f],'그대로 doc-app '+f));
  ok(R40.PAIRS.length>=5,'되돌림 쌍 '+R40.PAIRS.length); }
else ok(false,'975b49f 를 읽지 못함');
ok(/fdcBlIssued\(iv, B, cp\.booking\)/.test(HTML)&&HTML.indexOf('blText=T.BL||(blIss&&blIss.text)||(drL?')>0,'fdcRun: FD → 발행 B/L → Draft 차례');
ok(HTML.indexOf("blOnBoard:(!blDraft&&fdcBlOnBoard(blText))||String(cp.booking.crcf9_bl_etd||'')")>0,'保険 42A 입력: Draft 날짜 안 씀 (COMPASS)');

console.log('(a) B/L date 꼴');
const fb=appFn(HTML,'fdcBlOnBoard',['DOC'],[DOC]), fb0=OLD?appFn(OLD,'fdcBlOnBoard',['DOC'],[DOC0]):null;
const ob=(t,dr)=>{ const all=[fb(t)].concat(DOC.blOnBoardAll(t)).filter((x,i,a)=>x&&a.indexOf(x)===i); return {b:all[0]||'', o:{draft:!!dr, all}}; };
const ob0=t=>fb0(t)||DOC0.blOnBoardIn(t);
const st=r=>!r?'-':r.ok===true?'✓':r.ok===null?'不明':r.minor?'△':'✗';
const BLHEAD='SEA WAYBILL\nSHIPPER TEST TRADING CO., LTD. example.test\nCONSIGNEE TO ORDER\nNOTIFY PARTY SAME AS CONSIGNEE\nB/L NO. TSTU2699001\n';
const BL={
  one:BLHEAD+'DATE CARGO RECEIVED\nDATE LADEN ON BOARD\n08 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n08 DEC 2026\n',
  blank:BLHEAD+'DATE CARGO RECEIVED\nDATE LADEN ON BOARD\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n05 DEC 2026\nSIGNED TEST LINE\n',
  two:BLHEAD+'SHIPPED ON BOARD 05 DEC 2026\nDATE LADEN ON BOARD\n08 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n08 DEC 2026\n',
  real:BLHEAD+'DATE LADEN ON BOARD\n05 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n05 DEC 2026\n',
  colon:BLHEAD+'SHIPPED ON BOARD DATE: 08 DEC 2026\nPLACE OF ISSUE TOKYO\n' };
const C='2026-12-08';
{ const x=ob(BL.one), r=DOC.fdcBlDateCompass(x.b,C,x.o)[0]; eq([x.o.all,st(r)],[[C],'✓'],'(a1) On Board 1 개 = ✓');
  if(DOC0){ const b0=ob0(BL.one), r0=DOC0.fdcBlDateCompass(b0,C)[0]; eq([b0,st(r0),r0.why],[x.b,st(r),r.why],'(a1) 옛 판과 같음 (바뀜 0)'); } }
{ const x=ob(BL.colon), r=DOC.fdcBlDateCompass(x.b,C,x.o)[0]; eq([x.o.all,st(r)],[[C],'✓'],'(a1) 「SHIPPED ON BOARD DATE: …」 = ✓ (DATE 머리 그대로 읽음)'); if(DOC0) eq(ob0(BL.colon),C,'(a1) 옛 판도 같은 날짜'); }
{ const x=ob(BL.blank); eq(x.o.all,[],'(a2) 빈 On Board 칸 = 발행일 (DATED 05 DEC) 안 잡음 → On Board 없음'); eq(DOC.fdcBlDateCompass(x.b,C,x.o),[],'(a2) → B/L date 행 없음 (거짓 ✗ 0)');
  if(DOC0){ const b0=ob0(BL.blank), r0=DOC0.fdcBlDateCompass(b0,C)[0]; eq([b0,st(r0)],['2026-12-05','✗'],'(a2) 옛 판 = 발행일 12/05 → ✗ (REQ-17 꼴)'); }
  eq(DOC.blOnBoardIn(BL.blank),'2026-12-05','(a2) B/L 체크 blOnBoardIn 은 그대로 (이번 고침 밖 · 형님 결정)'); }
{ const x=ob(BL.two), r=DOC.fdcBlDateCompass(x.b,C,x.o)[0]; eq([x.o.all,st(r)],[['2026-12-05',C],'△'],'(a3) On Board 2 개 = △ (✓ 로 덮지 않음)'); ok(/On Board が 2 つ — 確認（12\/05 · 12\/08）/.test(r.why),'(a3) 이유 = 둘 다 보임',r);
  const r2=DOC.fdcBlDateCompass('2026-12-05','2026-12-05',x.o)[0]; eq(st(r2),'△','(a3) 하나가 COMPASS 와 같아도 △'); }
{ const x=ob(BL.real), r=DOC.fdcBlDateCompass(x.b,C,x.o)[0]; eq([x.o.all,st(r)],[['2026-12-05'],'✗'],'(a4) COMPASS ≠ B/L (발행 B/L · 진짜) = ✗ 그대로'); ok(r.why==='COMPASS の B/L date が違う（COMPASS 12/08 · B/L 12/05）','(a4) 이유 글 옛 판과 같음',r);
  if(DOC0){ const r0=DOC0.fdcBlDateCompass(ob0(BL.real),C)[0]; eq([st(r0),r0.why],[st(r),r.why],'(a4) 옛 판과 같음'); } }
{ const x=ob(BL.real,true), r=DOC.fdcBlDateCompass(x.b,C,x.o)[0]; eq(st(r),'△','(a5) Draft 의 날짜 ≠ COMPASS = △ (결정 #29 · B/L 체크와 같음)'); ok(/^Draft の日付は予定/.test(r.why)&&/Draft 12\/05/.test(r.why),'(a5) 이유 = Draft の日付は予定',r);
  eq(st(DOC.fdcBlDateCompass(C,C,{draft:true,all:[C]})[0]),'✓','(a5) Draft 날짜 = COMPASS → ✓');
  eq(DOC.fdcBlDateCompass('2026-12-05',C),DOC0?DOC0.fdcBlDateCompass('2026-12-05',C):DOC.fdcBlDateCompass('2026-12-05',C),'o 없음 = 옛 판과 같음'); }
{ const T={BENE:'BENEFICIARY CERTIFICATE\nB/L DATE: 08 DEC 2026\n'}, T5={BENE:'BENEFICIARY CERTIFICATE\nB/L DATE: 05 DEC 2026\n'};
  eq(st(DOC.fdcBlDates(T,C,{draft:false,all:[C]})[0]),'✓','fdcBlDates 같음 = ✓');
  const a=DOC.fdcBlDates(T5,C,{draft:false,all:[C]})[0]; eq(st(a),'✗','fdcBlDates 발행 B/L 와 다름 = ✗ 그대로'); if(DOC0) eq(a,DOC0.fdcBlDates(T5,C)[0],'fdcBlDates ✗ 옛 판과 같음');
  const d=DOC.fdcBlDates(T,'2026-12-05',{draft:true,all:['2026-12-05']})[0]; eq(st(d),'△','fdcBlDates Draft 와 다름 = △'); ok(/Draft 12\/05）— Draft の日付は予定/.test(d.why),'fdcBlDates Draft 이유',d);
  const t2=DOC.fdcBlDates(T5,C,{draft:false,all:['2026-12-05',C]})[0]; eq(st(t2),'△','fdcBlDates On Board 2 개 중 하나 = △');
  eq(DOC.fdcBlDates(T5,C),DOC0?DOC0.fdcBlDates(T5,C):DOC.fdcBlDates(T5,C),'fdcBlDates o 없음 = 옛 판과 같음'); }
eq([DOC.obSeg('\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n05 DEC 2026'),DOC.obSeg(' DATE: 08 DEC 2026'),DOC.obSeg('\n08 DEC 2026\nPLACE OF ISSUE')],['\n',' DATE: 08 DEC 2026','\n08 DEC 2026\n'],'obSeg 다음 칸 앞에서 자름 · DATE 머리 그대로');

console.log('(b) 출처 fdcBlIssued');
{ const files=[{id:'d1',name:'TST2699-01_DRAFT.pdf',kind:'draft'},{id:'s0',name:'TST2699-01_SWB.pdf',kind:'orig',mod:'2026-12-08'},{id:'s1',name:'TST2699-01_OBL.pdf',kind:'orig',mod:'2026-12-09'},{id:'tb',name:'TST2699-01_TO BANK.pdf',kind:'orig',bank:true}];
  const PDF={d1:[{t:'DRAFT',p:1}], s0:BL.one.split('\n').map(t=>({t,p:1})), s1:[], tb:BL.two.split('\n').map(t=>({t,p:1}))}; let seen=[], bkArg=null;
  const mk=(fl,pdf)=>appFn(HTML,'fdcBlIssued',['blChkFiles','blChkPdf','DOC'],[(iv,B,bk)=>{ bkArg=bk; return fl; },async x=>{ seen.push(x.id); return {L:pdf[x.id]}; },DOC]);
  (async()=>{ const f=mk(files,PDF), r=await f('TST2699-01',{}, {cr49f_bl_number:'TSTU2699001'});
    eq(r&&r.name,'TST2699-01_SWB.pdf','(b) 새 것 (OBL) 이 스캔 (글자 0) → 다음 SWB (글자 · B/L 頁)'); eq(seen,['s1','s0'],'(b) TO BANK · Draft 는 보지 않음 · 새 것부터'); eq(bkArg&&bkArg.obl,false,'(b) TO BANK 넣지 않음 (obl:false)');
    ok(r&&/DATE LADEN ON BOARD/.test(r.text),'(b) 글자 = 그 PDF 의 줄');
    seen=[]; const r2=await mk(files.filter(x=>x.kind!=='orig'||x.bank),PDF)('TST2699-01',{}, {}); eq([r2,seen],[null,[]],'(b) 발행 B/L 없음 → null (= Draft 로)');
    finish(); })().catch(e=>{ ok(false,'fdcBlIssued 시험 오류',String(e)); finish(); }); }

function finish(){
console.log('(c) 受益者証明 문언');
const CERT='A SHIPMENT ADVICE SHOWING PARTICULARS OF SHIPMENT INCLUDING NAME OF VESSEL, TOTAL QUANTITIES, AMOUNT, B/L NUMBER AND DATE, ETD & ETA, COPY BILL OF LADING, COPY INVOICE, COPY PACKING LIST HAVE BEEN EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.';
const req={lc_no:'TST2699001', rows:[{id:'R050', source:'46A-7', topic:'bene_wording', check:'has_text', severity:'相違', by:'code', ja:'受益者証明書の文言 (L/C どおり)', expect:{certify:CERT}}], by_doc:{BENE:['R050']}};
const run=(D,t)=>D.fdcDocReq(req,{BENE:t})[0];
const HEAD='TEST TRADING CO., LTD. example.test\nBENEFICIARY\'S CERTIFICATE\nINVOICE NO.: TST2699-01\n';
const B={
  cut:HEAD+'A SHIPMENT ADVICE SHOWING PARTICULARS OF SHIPMENT INCLUDING NAME OF VESSEL, TOTAL\nQUANTITIES, AMOUNT, B/L NUMBER AND DATE, ETD AND ETA, COPY BILL OF LADING, COPY INVOICE, COPY\nPACKING LIST WILL BE EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.\n',
  wrap:HEAD+'A SHIPMENT ADVICE SHOWING\nPARTICULARS OF SHIPMENT INCLUDING NAME OF VESSEL,\nTOTAL QUANTITIES, AMOUNT, B/L NUMBER AND DATE, ETD & ETA, COPY BILL OF LADING\n',
  diff:HEAD+'A SHIPMENT ADVICE SHOWING PARTICULARS OF SHIPMENT INCLUDING NAME OF SHIP, TOTAL QUANTITIES, AMOUNT, B/L NUMBER AND DATE, ETD & ETA, COPY BILL OF LADING\n',
  none:HEAD+'WE CERTIFY THAT THE GOODS ARE OF TEST ORIGIN.\n' };
eq(DOC.cutWord(CERT,140),CERT.slice(0,140).replace(/ B$/,''),'cutWord: 「… COPY B」 → 「… COPY」');
eq([DOC.cutWord('ABC DEF',140),DOC.cutWord('ABCD EFGH',5),DOC.cutWord('ABCD EFGH',4),DOC.cutWord('ABCDEFGH',4)],['ABC DEF','ABCD ','ABCD','ABCD'],'cutWord: 짧음 = 그대로 · 낱말 끝 (뒤 空白) = 그대로 · 1 낱말 = 그대로');
{ const r=run(DOC,B.cut); eq(st(r),'✓','(c1) 140 자 낱말 중간 (「COPY B」) · 줄 나뉨 · & ↔ AND = ✓ (REQ-17 실제 꼴)');
  if(DOC0){ const r0=run(DOC0,B.cut); eq([st(r0),r0.why],['✗','「A SHIPMENT ADVICE SHOWING PARTICULARS OF SHIPMENT INCLUDING 」 がない'],'(c1) 옛 판 = ✗ (REQ-17 과 같은 글)'); } }
{ const r=run(DOC,B.wrap); eq(st(r),'✓','(c2) 줄 나뉨 = ✓'); if(DOC0) ok(st(run(DOC0,B.wrap))!=='✓','(c2) 옛 판 = ✓ 아님 (「COPY B」 때문 · △ 表記: 空白)',run(DOC0,B.wrap)); }
{ const r=run(DOC,B.diff); eq(st(r),'✗','(c3) 한 낱말 다름 (VESSEL ↔ SHIP) = ✗ 그대로'); ok(!r.minor,'(c3) △ 아님'); ok(/^「…OF VESSEL, TOTAL/.test(r.why)&&/がない$/.test(r.why),'(c3) 이유 = 못 찾은 곳부터 (「…OF VESSEL, …」 がない)',r);
  if(DOC0) eq(st(run(DOC0,B.diff)),'✗','(c3) 옛 판도 ✗'); }
{ const r=run(DOC,B.none); eq(st(r),'✗','(c4) 문언 없음 = ✗ 그대로'); ok(/^「A SHIPMENT ADVICE SHOWING/.test(r.why),'(c4) 이유 = 문장 머리부터 (옛 판과 같은 꼴)',r);
  if(DOC0){ const r0=run(DOC0,B.none); eq([st(r0),r0.why],[st(r),r.why],'(c4) 옛 판과 같음'); } }
{ const D=DOC.blkDocText(B.diff); eq(DOC.missAt(D,'ONE TWO'),'ONE TWO','missAt 3 낱말 미만 = 그대로'); }
console.log(`v4966 ${pass} / ${pass+fail}`); if(fail) process.exit(1); }
