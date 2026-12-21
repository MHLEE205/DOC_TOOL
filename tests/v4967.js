/* v0.49.6.7 시험 (지시서 D-00 R47 · 결정 #53 · D-27 ① ② · D-28 1 · D-29 8 · 9 · REQ-17) — 판정 묶음
   가짜 거래처 example.test · 가짜 번호 TST… · 네트워크 없음 · 쓰기 0. node v4967.js [html]
   (0) 판 0.49.6.7 · 푸터 ✦ · r47 로 되돌리면 v0.49.6.6 (bbc079b) 와 바이트 같음 · 바뀐 함수 · 새 함수 · 쓰기 함수 · genCheck 바뀜 0 · manual m6
   (a) 証明 문언 끝까지: 140 자 뒤 HAVE BEEN ↔ WILL BE (R44 진짜 9 꼴) = ✗ · 이유 = 다른 낱말부터 · 書類 = 가장 가까운 곳 · 根拠 = 문장 전부
   (b) L/C 원문 그대로: 「TO THE APPLICANT」 = 서류도 그대로 = ✓ (R44 거짓 ✗ 7 꼴) · 회사 이름으로 쓴 증명서 = ✗ · 증명 아닌 행은 이름 바꾸기 그대로 (N109)
   (c) 「&」 ≠ 「AND」 두 방향 = ✗ (FD · 生成直後チェック 같은 판정) · & = & ✓
   (d) B/L チェック On Board (Draft · OBL) = FD 와 같은 읽기: 빈 칸 (ONE 꼴) = 不明 · 날짜 1 개 = 그대로 · 2 개 = △ (blkV47 뒤에도) · OBL 「ON BOARD 表示と日付」 = 欄の日付 (400 자 안 가장 이른 날짜 아님)
   (e) 44C 빈 L/C = OBL On Board 비교 不明 「L/C 44C を読めません — 原文を確認」 · 44C 뒤 = ✗ 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r48').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.8 (R48): R48 바뀜을 되돌려 v0.49.6.7 로 봄 */
const R47=require('./r47'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','bbc079b:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const st=r=>!r?'-':r.ok===true?'✓':r.ok===null?'不明':r.minor?'△':'✗';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.7<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.7'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.7 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R47.html(HTML)===OLD,'r47 로 되돌리면 v0.49.6.6 (bbc079b) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:fdcHtml','doc-core:blkRun','doc-core:blkV47','doc-core:fdcDocReq'],'바뀐 함수 = fdcDocReq · blkRun · blkV47 · fdcHtml (판정 · 표시만)');
  eq(gone,[],'없어진 함수 0'); eq(added,['doc-core:certFind','doc-core:certSeq'],'새 함수 = certFind · certSeq');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|\w*[Dd]raft\w*Run|\w*[Aa]uto\w*Save\w*)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow · 下書き …) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k]));
  ['genCheck','gcPhrase','gcCertBody','lcNameSub','blkFindAll','blkFindStrict','blOnBoardAll','obSeg','fdcBlDates','fdcBlDateCompass','missAt','siConsignee39','lcConsignee46'].forEach(f=>ok(A['doc-core:'+f]&&A['doc-core:'+f]===B['doc-core:'+f],'그대로 '+f)); }
else ok(false,'bbc079b 를 읽지 못함');
{ const MJ=JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')); ok(+String(MJ.version).slice(1)>=6&&/^v0\.49\.6\.(7|8|9|12|13|15|16|17|20|21|22|23|24|25|26|27|28|31|33|35|36|37|38|39|40|41|42|43|44|45|46|48|49|50|51|52|53|54|55|56|57|58|59|60|62|63|64|65|66|67|68|69|70|71|75|76|77|78)$/.test(MJ.tool),'manual.json m6 이상 · tool v0.49.6.7 이상 (R48 = m7)',[MJ.version,MJ.tool]);
  const s6=MJ.sections.find(s=>/B\/L Draft/.test(s.title)), s8=MJ.sections.find(s=>/^FD チェック$/.test(s.title));
  ok(s6&&/L\/C 44C を読めません — 原文を確認/.test(s6.md)&&/On Board の欄に日付がない/.test(s6.md),'manual 6 = 44C 不明 · On Board 빈 칸 설명',s6&&s6.title);
  ok(s8&&/終わりまで/.test(s8.md)&&/「&」 と 「AND」 が違う/.test(s8.md)&&/THE APPLICANT/.test(s8.md),'manual 8 = 끝까지 · & · APPLICANT 설명',s8&&s8.title); }
ok(!/[가-힣]/.test(JSON.stringify(DOC.V4967)),'V4967 화면 글자 한글 0'); ok(!/D-\d\d|#\d\d/.test(JSON.stringify(DOC.V4967)),'V4967 결정 번호 0');

console.log('(a) 証明 문언 끝까지');
const CERT=n=>'A SHIPMENT ADVICE SHOWING PARTICULARS OF SHIPMENT INCLUDING NAME OF VESSEL, TOTAL QUANTITIES, AMOUNT, B/L NUMBER AND DATE, ETD AND ETA, COPY BILL OF LADING, COPY INVOICE, COPY PACKING LIST '+n+' EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.';
const req=c=>({lc_no:'TST2699001', rows:[{id:'R050', source:'46A-7', topic:'bene_wording', check:'has_text', severity:'相違', by:'code', ja:'受益者証明書の文言 (L/C どおり)', expect:{certify:c}}], by_doc:{BENE:['R050']}});
const L={applicant:{name:'TEST PAPER CORPORATION'}, beneficiary:{name:'TEST TRADING CO., LTD.'}};
const run=(D,c,t)=>D.fdcDocReq(req(c),{BENE:t},'',L)[0];
const HEAD='TEST TRADING CO., LTD. example.test\nBENEFICIARY\'S CERTIFICATE\nINVOICE NO.: TST2699-01\nWE HEREBY CERTIFY THAT\n';
{ const r=run(DOC,CERT('HAVE BEEN'),HEAD+CERT('WILL BE')+'\n');
  eq(st(r),'✗','(a1) 140 자 뒤 HAVE BEEN ↔ WILL BE = ✗ (R44 진짜 9 꼴)'); ok(!r.minor,'(a1) △ 아님');
  ok(/^「…LIST HAVE BEEN EMAILED/.test(r.why)&&/がない$/.test(r.why),'(a1) 이유 = 다른 낱말부터 (…LIST HAVE BEEN EMAILED …)',r.why);
  ok(/PACKING LIST WILL BE/.test(r.got),'(a1) 書類 = 가장 가까운 곳 (WILL BE 가 보임)',r.got); eq(r.want,CERT('HAVE BEEN'),'(a1) 根拠 = L/C 문장 전부 (끝까지)'); ok(r.full===true&&r.src==='L/C 46A-7','(a1) 표시 전부 · 출처 46A-7');
  if(DOC0) eq(st(run(DOC0,CERT('HAVE BEEN'),HEAD+CERT('WILL BE')+'\n')),'✓','(a1) 옛 판 = ✓ (140 자만 봄)'); }
{ const r=run(DOC,CERT('HAVE BEEN'),HEAD+CERT('HAVE BEEN').replace('COPY INVOICE, COPY','COPY INVOICE, COPY\n')+'\n'); eq(st(r),'✓','(a2) 끝까지 같음 (줄 나뉨) = ✓'); }
{ const r=run(DOC,CERT('HAVE BEEN'),HEAD+CERT('HAVE BEEN').replace('05 WORKING','05WORKING')+'\n'); ok(st(r)==='✓'||st(r)==='△','(a3) 붙은 낱말 = ✗ 아님 (옛 판 規則 그대로)',r); }
{ const s='WE CERTIFY THAT ONE SET OF NON-NEGOTIABLE DOCUMENTS HAS BEEN SENT TO THE APPLICANT.'; eq(st(run(DOC,s,HEAD+s)),'✓','(a4) 140 자 안 짧은 문언 = ✓ (바뀜 0)'); }

console.log('(b) L/C 원문 그대로 (APPLICANT)');
{ const c=CERT('WILL BE'), r=run(DOC,c,HEAD+c); eq(st(r),'✓','(b1) L/C 「TO THE APPLICANT」 · 서류도 그대로 = ✓ (R44 거짓 ✗ 7 꼴)');
  if(DOC0){ const D0=DOC0.fdcDocReq({lc_no:'TST2699001', rows:[{id:'R050',source:'46A-7',topic:'bene_wording',check:'has_text',severity:'相違',by:'code',ja:'x',expect:{certify:c}}], by_doc:{BENE:['R050']}},{BENE:HEAD+c},'',L)[0]; eq(st(D0),'✓','(b1) 옛 판도 ✓ (140 자 안에 APPLICANT 없음 · 끝까지만 보면 거짓 ✗ 였던 꼴)'); }
  const r2=run(DOC,c,HEAD+c.replace('TO THE APPLICANT','TO TEST PAPER CORPORATION')); eq(st(r2),'✗','(b2) 증명서에 회사 이름 (L/C 는 THE APPLICANT) = ✗ (L/C 원문 그대로 · D-28 1)'); ok(/TO THE APPLICANT/.test(r2.why),'(b2) 이유 = 「…TO THE APPLICANT …」',r2.why); }
{ const s='GOODS SHIPPED FOR THE APPLICANT ACCOUNT', R={lc_no:'TST2699001', rows:[{id:'R060',source:'46A-1',topic:'iv_text',check:'has_text',severity:'相違',by:'code',ja:'x',expect:s}], by_doc:{IV:['R060']}};
  eq(st(DOC.fdcDocReq(R,{IV:'COMMERCIAL INVOICE\nGOODS SHIPPED FOR TEST PAPER CORPORATION ACCOUNT\n'},'',L)[0]),'✓','(b3) 증명 아닌 문자열 행 = 이름 바꾸기 그대로 (N109 · 바뀜 0)');
  if(DOC0) eq(DOC.fdcDocReq(R,{IV:'COMMERCIAL INVOICE\nGOODS SHIPPED FOR THE APPLICANT ACCOUNT\n'},'',L),DOC0.fdcDocReq(R,{IV:'COMMERCIAL INVOICE\nGOODS SHIPPED FOR THE APPLICANT ACCOUNT\n'},'',L),'(b3) 옛 판과 같음'); }

console.log('(c) 「&」 ≠ 「AND」');
const amp=CERT('HAVE BEEN').replace('ETD AND ETA','ETD & ETA');
{ const r=run(DOC,amp,HEAD+CERT('HAVE BEEN')); eq(st(r),'✗','(c1) L/C 「ETD & ETA」 ↔ 서류 「ETD AND ETA」 = ✗'); ok(/「&」 と 「AND」 が違う/.test(r.why),'(c1) 이유 = & と AND',r.why);
  if(DOC0) eq(st(DOC0.fdcDocReq(req(amp),{BENE:HEAD+CERT('HAVE BEEN')},'',L)[0]),'✓','(c1) 옛 판 = ✓ (140 자만 · & 를 건너뜀)'); }
{ const r=run(DOC,CERT('HAVE BEEN'),HEAD+amp); eq(st(r),'✗','(c2) L/C 「AND」 ↔ 서류 「&」 = ✗'); }
{ eq(st(run(DOC,amp,HEAD+amp)),'✓','(c3) & = & ✓'); eq(st(run(DOC,amp,HEAD+amp.replace('ETD & ETA','ETD&ETA'))),'✓','(c3) 「ETD&ETA」 (붙음) = ✓'); }
{ const g=DOC.gcPhrase, b1=DOC.gcCertBody('CERTIFYING THAT '+amp), b2=DOC.gcCertBody('CERTIFYING THAT '+CERT('HAVE BEEN'));
  eq([g(HEAD+CERT('HAVE BEEN'),b1).ok, g(HEAD+amp,b2).ok, g(HEAD+amp,b1).ok],[false,false,true],'(c4) 生成直後チェック 도 같은 판정 (& ↔ AND 두 방향 ✗ · & = & ✓)'); }
eq([DOC.certSeq(['A','&','B'],['A','&','B']),DOC.certSeq(['A','AND','B'],['A','&','B']),DOC.certSeq(['A','&','B'],['A','AND','B']),DOC.certSeq(['A','X','B'],['A','B']),DOC.certSeq(['AB','C'],['A','B','C']),DOC.certSeq(['A','B','C'],['AB','C'])],[true,false,false,true,true,true],'certSeq 꼴 6 가지');

console.log('(d) B/L チェック On Board = FD 와 같은 읽기');
const BLH='SEA WAYBILL\nSHIPPER TEST TRADING CO., LTD. example.test\nCONSIGNEE TO ORDER\nNOTIFY PARTY SAME AS CONSIGNEE\nB/L NO. TSTU2699001\n';
const BL={ one:BLH+'DATE LADEN ON BOARD\n08 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n08 DEC 2026\n',
  blank:BLH+'DATE CARGO RECEIVED\nDATE LADEN ON BOARD\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n05 DEC 2026\nSIGNED TEST LINE\n',
  two:BLH+'SHIPPED ON BOARD 05 DEC 2026\nDATE LADEN ON BOARD\n08 DEC 2026\nPLACE OF BILL(S) ISSUE\nTOKYO\nDATED\n08 DEC 2026\n',
  mae:BLH+'SHIPPED ON BOARD TEST VESSEL - 648S ON 2026-11-29 AT KOBE, JAPAN 1000.000 KGS 20 CONTAINERS SAID TO CONTAIN 450 BALES\nTEST GOODS\nDATE OF ISSUE 09 NOV 2026\n' };
const bd=(t,w,dr)=>{ const it={id:'bldate', cls:'C2', label:'B/L date（COMPASS）', want:w, bldate:true, bdDraft:!!dr, src:'COMPASS'}; const o=DOC.blkRun([it], DOC.blkDocText(t)).items; DOC.blkV47(o, DOC.blkDocText(t)); return o[0]; };
const C='2026-12-08';
{ const r=bd(BL.blank,C,true); eq(st(r),'不明','(d1) Draft · On Board 칸 빈 (ONE 꼴) = 不明 (발행일 12/05 안 잡음)'); ok(/On Board の欄に日付がない/.test(r.why),'(d1) 이유',r.why);
  if(DOC0){ const it={id:'bldate', cls:'C2', want:C, bldate:true, bdDraft:true}, o=DOC0.blkRun([it], DOC0.blkDocText(BL.blank)).items; DOC0.blkV47(o, DOC0.blkDocText(BL.blank)); eq(st(o[0]),'△','(d1) 옛 판 = △ (발행일을 On Board 로 · R44 4 건 꼴)'); } }
{ eq(st(bd(BL.one,C,true)),'✓','(d2) 날짜 1 개 = ✓ (바뀜 0)'); const r=bd(BL.one,'2026-12-05',true); eq(st(r),'△','(d2) Draft 다름 = △ 그대로 (결정 #29)'); eq(st(bd(BL.one,'2026-12-05',false)),'✗','(d2) OBL 다름 = ✗ 그대로'); }
{ const r=bd(BL.two,C,false); eq(st(r),'△','(d3) On Board 2 개 = △ (blkV47 뒤에도)'); ok(/On Board が 2 つ/.test(r.why),'(d3) 이유',r.why); }
{ eq(st(bd(BL.mae,'2026-11-29',false)),'✓','(d4) Maersk 꼴 「SHIPPED ON BOARD … ON 2026-11-29」 = ✓'); }
const obd=(t,latest)=>DOC.blkRun([{id:'obdate', cls:'C5', label:'ON BOARD 表示と日付', want:'ON BOARD', latest, src:'L/C 44C '+latest}], DOC.blkDocText(t)).items[0];
{ const r=obd(BL.mae,'2026-11-20'); eq([st(r),r.near],['✗','2026-11-29'],'(d5) OBL 「ON BOARD 表示と日付」 = 欄の日付 11/29 > 44C 11/20 = ✗ (옛 판 = 400 자 안 가장 이른 11/09 → ✓)');
  if(DOC0){ const r0=DOC0.blkRun([{id:'obdate', cls:'C5', want:'ON BOARD', latest:'2026-11-20'}], DOC0.blkDocText(BL.mae)).items[0]; eq([st(r0),r0.near],['✓','2026-11-09'],'(d5) 옛 판 = ✓ (발행일 11/09 를 봄 · 느슨)'); } }
{ const r=obd(BL.blank,'2027-01-15'); eq(st(r),'不明','(d6) OBL On Board 칸 빈 = 不明 (발행일 안 봄)'); }
{ const r=obd(BL.one,'2027-01-15'); eq([st(r),r.near],['✓','2026-12-08'],'(d7) 44C 앞 = ✓ (바뀜 0)'); eq(st(obd(BLH+'NO NOTATION\n','2027-01-15')),'✗','(d7) ON BOARD 없음 = ✗ 그대로'); }

console.log('(e) 44C 빈 L/C');
{ const r=obd(BL.one,''); eq(st(r),'不明','(e1) 44C 빈 = 不明 (✓ 아님)'); eq(r.why,'L/C 44C を読めません — 原文を確認','(e1) 이유 글');
  if(DOC0) eq(st(DOC0.blkRun([{id:'obdate', cls:'C5', want:'ON BOARD', latest:''}], DOC0.blkDocText(BL.one)).items[0]),'✓','(e1) 옛 판 = ✓ (비교 없이)'); }
{ eq(st(obd(BL.one,'2026-12-01')),'✗','(e2) 44C 뒤 선적 = ✗ 그대로'); }

console.log(`v4967 ${pass} / ${pass+fail}`); if(fail) process.exit(1);
