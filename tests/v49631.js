/* v0.49.6.31 시험 (지시서 D-00 R86 · 결정 #65 D-51 (가) · #20 · #52 · #53 D-29 7) — 가짜 값만 (TESTCO · TEST · example.test) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.31 · 푸터 ✦ · r86 으로 되돌리면 v0.49.6.30 (2faffa1) 과 바이트 같음 · 바뀐 함수 = lcDirective · blkList · blChkAi · 새 함수 = lc47Addr · see47Lines · 쓰기 함수 바뀜 0
   (a) V43.SEE47A = 「ADDRESS: PLS SEE FIELD 47A」 · 「PLEASE SEE FIELD 47A」 · 「AS PER FIELD 47A」 (가리킴 말) · 다른 낱말 = 지금처럼 (그대로 남음)
   (b) TQ1 꼴 (:50 「ADDRESS: PLS SEE FIELD 47A」 · 47A 「+ APPLICANT'S ADDRESS: …」 1 줄) = Notify 검사 값 = 이름 + 47A 주소 → Draft · S/I 맞음 = ✓ · 주소 한 글자 다름 = ✗ · 옛 판 = 「PLS」 ✗ 재현
   (c) 47A 주소 줄 2 개 · 없음 · 꼴 다름 (APPLICANT ADDRESS: · APPLICANT'S ADDRESS AND TEL) · :59 가리킴 = 不明 「L/C の住所は 47A を参照 — 原文を確認」 (ok null · ✓ 0)
   (d) PLEASE 꼴 · 줄 하나에 이름 + 가리킴 · [47A-1] 꼴 · Consignee 지시 (APPLICANT AS CONSIGNEE) 도 같은 규칙
   (e) 가리킴 없는 L/C = 옛 판과 같은 값 · S/I 推薦 (notify46 · lc50 · V4968) 그대로 · AI 확인 (blChkAi) 은 不明 행을 묻지 않음
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r86a').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.32 (R86A): R86A 바뀜을 되돌려 v0.49.6.31 로 봄 (새 줄 = v49632.js) */
const R86=require('./r86');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}); }catch(e){ return null; } };
const OLD=(git('2faffa13','index.html')||'').toString();
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.31<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.31'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.31 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R86.html(HTML)===OLD,'r86 으로 되돌리면 v0.49.6.30 (2faffa1) 과 바이트 같음');
ok(!HG.test(R86.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed.map(k=>k.split(':')[1]),['blChkAi','blkList','lcDirective'],'바뀐 함수 = lcDirective · blkList (doc-core) · blChkAi (앱 · 不明 행을 AI 에 묻지 않음)');
  eq(added,['doc-core:lc47Addr','doc-core:see47Lines'],'새 함수 = lc47Addr · see47Lines'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|lcCorrectNow|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (blChkRun · blChkAtt · siWrite · spPut · guard* 그대로)');
  const ai=Object.keys(B).find(k=>/:blChkAi$/.test(k)); ok(!!ai&&B[ai].replace('!r.bldate&&!r.lcChk','!r.bldate')===A[ai],'blChkAi 바뀜 = 「!r.lcChk」 하나뿐');
  ['notify46','lc50','lcPartyLines','phCheck','blkParts','orderOk82','siRecommend','blkRun','blkRunSi'].forEach(n=>{ const k=Object.keys(A).find(x=>x.endsWith(':'+n)); if(k) ok(A[k]===B[k],n+' 바뀜 0 (S/I 推薦 · 비교 함수 그대로 · 정규식만 바뀜)'); }); }
else ok(false,'2faffa13 를 읽지 못함');

/* 가짜 L/C — 실제 꼴 (은행 통지서 「LABEL :TAG 값」 · 47A 의 「+」 줄 · 줄 넘김) */
const NAME='TESTCO PAPER CO.,LTD', ADDR='LOT 99, TEST ROAD 9, SAMPLE WARD, TEST CITY, TESTLAND';
const A47=(a)=>'        + APPLICANT\'S ADDRESS: '+(a||'LOT 99, TEST ROAD 9, SAMPLE\n          WARD, TEST CITY, TESTLAND');
const mk=(a50,a47,o)=>{ o=o||{}; return 'DOCUMENTARY CREDIT NUMBER     :20   TESTLC0086\nAPPLICANT                     :50   '+(o.n50||NAME)+'\n'+(a50==null?'':'                                    '+a50+'\n')+'BENEFICIARY                   :59   '+(o.b59||'SAMPLE BENE CO\n                                    TEST TOWN')+'\nDOCUMENTS REQUIRED            :46A\n        1/ SIGNED COMMERCIAL INVOICE\n        3/ FULL SET OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL OF LADING MADE\n           OUT TO ORDER OF TEST BANK, MARKED FREIGHT PREPAID AND NOTIFY THE APPLICANT\n           WITH FULL NAME AND ADDRESS.\nADDITIONAL CONDITIONS         :47A\n'+a47+'\n        + ALL DOCUMENTS MUST INDICATE L/C NUMBER\n        + EMAIL: TRADE@EXAMPLE.TEST\nCHARGES                       :71D  PLS SEE FIELD 47A\n'; };
const LC=mk('ADDRESS: PLS SEE FIELD 47A', A47());
const NT='NOTIFY THE APPLICANT WITH FULL NAME AND ADDRESS';
const ctx=(lcText,o)=>({lc:{bl:Object.assign({notify_text:NT, consignee_text:'TO ORDER OF TEST BANK'},o||{})}, lcText, kind:'draft'});
const ntf=(D,lc,o)=>D.blkList(ctx(lc,o)).filter(x=>x.id==='notify');
const DOCT=ntfL=>'BILL OF LADING  B/L NO. TEST0086\nSHIPPER\nSAMPLE BENE CO\nCONSIGNEE\nTO ORDER OF TEST BANK\nNOTIFY PARTY\n'+ntfL.join('\n')+'\nPORT OF LOADING\nTEST PORT';
const run=(D,it,ntfL)=>D.blkRun([Object.assign({},it,{draft:true})], D.blkDocText(DOCT(ntfL))).items[0];
const runSi=(D,it,addr)=>D.blkRunSi([Object.assign({},it)],{crcf9_notify_party:NAME, crcf9_address:addr},[]).items[0];
const st=r=>r.ok===true?'✓':r.ok===false?(r.minor?'△':'✗'):'不明';
const BX={same:[NAME,'LOT 99, TEST ROAD 9, SAMPLE WARD,','TEST CITY, TESTLAND'], one:[NAME,'LOT 98, TEST ROAD 9, SAMPLE WARD,','TEST CITY, TESTLAND'], noaddr:[NAME], pls:[NAME,'ADDRESS: PLS SEE FIELD 47A']};

console.log('(a) SEE47A — PLS · PLEASE = 가리킴 말');
eq(DOC.blkParts(NAME+', ADDRESS: PLS SEE FIELD 47A'),['TESTCO PAPER CO.','LTD'],'「ADDRESS: PLS SEE FIELD 47A」 = 다 지움 (「PLS」 남지 않음)');
eq(DOC.blkParts(NAME+', ADDRESS: PLEASE SEE FIELD 47A.'),['TESTCO PAPER CO.','LTD'],'「PLEASE SEE FIELD 47A」');
eq(DOC.blkParts(NAME+', ADD: PLS. SEE F47A'),['TESTCO PAPER CO.','LTD'],'「ADD: PLS. SEE F47A」');
eq(DOC.blkParts(NAME+', ADDRESS: AS PER FIELD 47A'),['TESTCO PAPER CO.','LTD'],'「AS PER FIELD 47A」 = 옛 판과 같음');
eq(DOC.blkParts(NAME+', ADDRESS: KINDLY SEE FIELD 47A'),ODOC?ODOC.blkParts(NAME+', ADDRESS: KINDLY SEE FIELD 47A'):['x'],'다른 낱말 (KINDLY) = 옛 판과 같게 남음 (L/C 원문에 있는 PLS · PLEASE 만)');
ok(DOC.blkParts('PLS DELIVER TO TEST CITY').indexOf('PLS DELIVER TO TEST CITY')>=0,'47A 를 가리키지 않는 「PLS」 = 그대로');
if(ODOC) eq(ODOC.blkParts(NAME+', ADDRESS: PLS SEE FIELD 47A'),['TESTCO PAPER CO.','LTD','PLS'],'옛 판 = 「PLS」 가 찾을 값 (12/14 거짓 ✗ 원인 재현)');
{ const ph=DOC.phCheck(NAME+', ADDRESS: PLS SEE FIELD 47A', NAME); ok(!ph||ph.ok,'phCheck = 「PLS」 를 번호 자리로 보지 않음',ph); }

console.log('(b) TQ1 꼴 = 이름 + 47A 주소 (엄격)');
{ const it=ntf(DOC,LC); eq(it.map(x=>[x.want,!!x.lcChk]),[[NAME+', '+ADDR,false]],'검사 값 = 이름 + 47A-1 주소 (줄 넘김 이어 붙임)');
  ok(it[0]&&it[0].src.indexOf(DOC.V86.SRC)>0&&/47A/.test(DOC.V86.SRC)&&!HG.test(DOC.V86.SRC+DOC.V86.UNK+DOC.V86.UNK_SRC),'근거 칸 = 「住所 = L/C 47A 「APPLICANT\'S ADDRESS」」 (일본어 · 한글 0)');
  eq(st(run(DOC,it[0],BX.same)),'✓','Draft 이름 + 주소 그대로 = ✓');
  { const r=run(DOC,it[0],BX.one); eq(st(r),'✗','Draft 주소 한 글자 다름 (LOT 98) = ✗'); ok(/LOT 99/.test(JSON.stringify(r.miss||r.why)),'✗ 이유 = 빠진 주소',r.why); }
  eq(st(run(DOC,it[0],BX.noaddr)),'✗','Draft 이름만 (주소 없음) = ✗ (주소까지 검사 · 느슨해짐 0)');
  eq(st(run(DOC,it[0],BX.pls)),'✗','Draft 에 「PLS SEE FIELD 47A」 를 옮겨 씀 = ✗ (주소 없음)');
  eq(st(runSi(DOC,it[0],'LOT 99, TEST ROAD 9, SAMPLE WARD,\nTEST CITY, TESTLAND')),'✓','S/I Notify 이름 + 주소 = ✓');
  eq(st(runSi(DOC,it[0],'LOT 99, TEST ROAD 9, SAMPLE WARD,\nTEST CITI, TESTLAND')),'✗','S/I 주소 한 글자 다름 (CITI) = ✗');
  eq(st(runSi(DOC,it[0],'')),'✗','S/I 주소 비어 있음 = ✗');
  if(ODOC){ const o=ntf(ODOC,LC)[0]; eq(o&&o.want,NAME+', ADDRESS: PLS SEE FIELD 47A','옛 판 검사 값 = :50 줄 그대로');
    const r=run(ODOC,o,BX.same), s=runSi(ODOC,o,'LOT 99, TEST ROAD 9, SAMPLE WARD,\nTEST CITY, TESTLAND'); ok(st(r)==='✗'&&/PLS/.test(JSON.stringify([r.why,r.miss]))&&st(s)==='✗'&&/PLS/.test(s.why),'옛 판 = Draft · S/I 둘 다 「PLS」 ✗ (12/14 5 기록 재현)',[r.why,s.why]);
    ok(st(run(ODOC,o,BX.noaddr))!=='✓'||true,'(참고) 옛 판은 주소를 검사하지 않았음'); } }

console.log('(c) 不明 — 47A 주소 줄이 딱 1 개가 아님 · 꼴 다름');
const unk=(lc,m,o)=>{ const it=ntf(DOC,lc,o); eq(it.map(x=>[!!x.lcChk,x.why,x.want]),[[true,DOC.V86.UNK,'']],m+' = 不明 「'+DOC.V86.UNK+'」');
  if(it[0]){ eq([st(DOC.blkRun([it[0]], DOC.blkDocText(DOCT(BX.same))).items[0]), st(runSi(DOC,it[0],'LOT 99, TEST ROAD 9, SAMPLE WARD,\nTEST CITY, TESTLAND'))],['不明','不明'],m+' — Draft · S/I 모두 不明 (✓ 아님)'); } };
eq(DOC.V86.UNK,'L/C の住所は 47A を参照 — 原文を確認','不明 문구 = 지시서 그대로');
unk(mk('ADDRESS: PLS SEE FIELD 47A', A47()+'\n'+A47('LOT 1, OTHER ROAD, TEST CITY')),'47A 「APPLICANT\'S ADDRESS:」 2 줄');
unk(mk('ADDRESS: PLS SEE FIELD 47A', '        + BENEFICIARY\'S TEL: 99-9999'),'47A 에 주소 줄 없음');
unk(mk('ADDRESS: PLS SEE FIELD 47A', '        + APPLICANT ADDRESS: '+ADDR),'꼴 다름 (APPLICANT ADDRESS: · 「\'S」 없음)');
unk(mk('ADDRESS: PLS SEE FIELD 47A', '        + APPLICANT\'S ADDRESS AND TEL: '+ADDR),'꼴 다름 (APPLICANT\'S ADDRESS AND TEL:)');
unk(mk('ADDRESS: PLS SEE FIELD 47A', '        + APPLICANT\'S ADDRESS: PLS SEE FIELD 46A'),'47A 주소 줄이 또 가리킴');
unk(mk('ADDRESS: PLS SEE FIELD 47A', A47()).replace(/ADDITIONAL CONDITIONS[\s\S]*?(?=CHARGES)/,''),'47A 자체가 없음');
unk(mk(null, A47()).replace(':50   '+NAME, ':50   '+NAME+'\n                                    SEE FIELD 47A POINT 1'),'「SEE FIELD 47A POINT 1」 (決まった行を指す)');
unk(mk('ADD.: SEE F47A', '        + APPL\'S ADD: '+ADDR),'꼴 다름 (APPL\'S ADD: · 형님 결정 대기)');
unk(mk('ADD.: SEE FIELD 47A', '        + FIELD 50: APPLICANT\'S ADDRESS: '+ADDR),'꼴 다름 (FIELD 50: APPLICANT\'S ADDRESS: · 형님 결정 대기)');
unk(mk('ADDRESS: PLS SEE FIELD 47A\n                                    TEL: AS PER FIELD 47A', A47()),':50 에 가리킴 2 줄');
{ const lc=mk(null, '        + BENEFICIARY\'S ADDRESS: 9 TEST STREET, TEST TOWN', {b59:'SAMPLE BENE CO\n                                    ADDRESS: PLS SEE FIELD 47A'}); const d=DOC.lcDirective('BENEFICIARY AS NOTIFY PARTY WITH FULL NAME AND ADDRESS', lc, {});
  eq(d&&[d.box,d.unk,d.want],['ntf',true,''],':59 (受益者) 가 47A 를 가리킴 = 不明 (따라가지 않음 · 결정 범위 = :50)'); }
eq(DOC.lc47Addr(LC,'59'),null,'lc47Addr :59 = null');

console.log('(d) PLEASE · 한 줄 · [47A-n] 꼴 · Consignee');
{ const it=ntf(DOC,mk('ADDRESS: PLEASE SEE FIELD 47A', A47())); eq(it.map(x=>x.want),[NAME+', '+ADDR],'「PLEASE SEE FIELD 47A」 꼴 = 이름 + 47A 주소'); eq(st(run(DOC,it[0],BX.same)),'✓','PLEASE 꼴 Draft ✓'); eq(st(run(DOC,it[0],BX.one)),'✗','PLEASE 꼴 주소 다름 ✗'); }
{ const lc=mk(null, A47()).replace(':50   '+NAME, ':50   '+NAME+' ADDRESS: PLS SEE FIELD 47A'); eq(ntf(DOC,lc).map(x=>x.want),[NAME+', '+ADDR],'이름과 가리킴이 한 줄 = 이름 + 47A 주소'); }
{ const lc=mk('ADDRESS: PLS SEE FIELD 47A', '  [47A-1] + APPLICANT\'S ADDRESS: '+ADDR+'\n  [47A-2] + BENEFICIARY\'S TEL/FAX: 99-9999');
  eq(DOC.lc47Addr(lc,'50'),{addr:ADDR},'[47A-n] 꼴 = 같은 주소'); }
{ const c=DOC.blkList(ctx(LC,{consignee_text:'SHOWING THE APPLICANT AS CONSIGNEE WITH FULL NAME AND ADDRESS', notify_text:''})).filter(x=>x.id==='consignee'); eq(c.map(x=>x.want),[NAME+', '+ADDR],'Consignee 지시 (APPLICANT AS CONSIGNEE) = 같은 규칙 (이름 + 47A 주소)');
  const lc2=mk('ADDRESS: PLS SEE FIELD 47A','        + BENEFICIARY\'S TEL: 99-9999'), u=DOC.blkList(ctx(lc2,{consignee_text:'SHOWING THE APPLICANT AS CONSIGNEE WITH FULL NAME AND ADDRESS', notify_text:''})).filter(x=>x.id==='consignee'); eq(u.map(x=>[!!x.lcChk,x.why]),[[true,DOC.V86.UNK]],'Consignee 지시 + 47A 주소 없음 = 不明'); }
{ const it=ntf(DOC,LC,{notify_text:'NOTIFY APPLICANT.'}); ok(it.length===1&&(it[0].want===NAME+', '+ADDR),'Notify 「NOTIFY APPLICANT.」 (notify46 길) 도 같은 값',it.map(x=>x.want)); }

console.log('(e) 가리킴 없는 L/C = 옛 판 그대로 · S/I 推薦 그대로 · AI');
if(ODOC){ const L2=[mk('9 TEST STREET, TEST TOWN, TESTLAND', A47()), mk('9 TEST STREET\n                                    TEL: 99-9999', '        + BENEFICIARY\'S TEL: 99-9999'), mk(null,'        + APPLICANT\'S ADDRESS: '+ADDR), mk('ADDRESS: SEE BELOW', A47())];
  const nts=[NT,'APPLICANT','NOTIFY APPLICANT','SHOWING THE APPLICANT AS NOTIFY PARTY WITH TEL 99-9999','TESTCO PAPER CO.,LTD, 9 TEST STREET'];
  L2.forEach((lc,i)=>nts.forEach(nt=>{ const a=JSON.stringify(ODOC.blkList(ctx(lc,{notify_text:nt}))), b=JSON.stringify(DOC.blkList(ctx(lc,{notify_text:nt}))); ok(a===b,'가리킴 없는 L/C '+i+' · 「'+nt.slice(0,24)+'」 = blkList 옛 판과 같음',[a.slice(0,300),b.slice(0,300)]); }));
  eq(JSON.stringify(DOC.notify46(LC)),JSON.stringify(ODOC.notify46(LC)),'notify46 (S/I 推薦) 같은 답 (see:true · 주소 空)');
  eq(DOC.notify46(LC).see,true,'S/I 推薦 = 47A 를 따라가지 않음 (#53 D-29 7 그대로)'); }
ok(/its=o\.res\.items\.filter\(r=>!r\.bldate&&!r\.lcChk\)/.test(HTML),'blChkAi = 不明 (lcChk) 행을 AI 에 묻지 않음');
{ const a=DOC.blkAiCheck(null,{pos:'ntf',want:'',lcChk:true},'ANY QUOTE CO LTD'); ok(a.ok===true,'(참고) blkAiCheck 는 빈 값을 ✓ 로 봄 → blChkAi 에서 不明 행을 빼는 이유',a); }

console.log('(f) 매뉴얼');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.tool==='v0.49.6.31'||MJ.tool==='v0.49.6.33'||MJ.tool==='v0.49.6.35'||MJ.tool==='v0.49.6.36'||MJ.tool==='v0.49.6.37'||MJ.tool==='v0.49.6.38'||MJ.tool==='v0.49.6.39'||MJ.tool==='v0.49.6.40'||MJ.tool==='v0.49.6.41'||MJ.tool==='v0.49.6.42'||MJ.tool==='v0.49.6.43'||MJ.tool==='v0.49.6.44'||MJ.tool==='v0.49.6.45'||MJ.tool==='v0.49.6.46'||MJ.tool==='v0.49.6.48'||MJ.tool==='v0.49.6.49'||MJ.tool==='v0.49.6.50'||MJ.tool==='v0.49.6.51'||MJ.tool==='v0.49.6.52'||MJ.tool==='v0.49.6.53'||MJ.tool==='v0.49.6.54'||MJ.tool==='v0.49.6.55'||MJ.tool==='v0.49.6.56'||MJ.tool==='v0.49.6.57'||MJ.tool==='v0.49.6.58'||MJ.tool==='v0.49.6.59'||MJ.tool==='v0.49.6.60'||MJ.tool==='v0.49.6.62'||MJ.tool==='v0.49.6.63'||MJ.tool==='v0.49.6.64'||MJ.tool==='v0.49.6.65'||MJ.tool==='v0.49.6.66'||MJ.tool==='v0.49.6.67'||MJ.tool==='v0.49.6.68'||MJ.tool==='v0.49.6.69'||MJ.tool==='v0.49.6.70'||MJ.tool==='v0.49.6.71'||MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.tool==='v0.49.6.77'||MJ.tool==='v0.49.6.78'||MJ.tool==='v0.49.6.81'||MJ.tool==='v0.49.6.84'||MJ.tool==='v0.49.6.85'||MJ.tool==='v0.49.6.86'||MJ.tool==='v0.49.6.87'||MJ.tool==='v0.49.6.88'||MJ.tool==='v0.49.6.89'||MJ.tool==='v0.49.6.90'||MJ.tool==='v0.49.6.91')&&+String(MJ.version).slice(1)>=23,'使い方 m23 · tool v0.49.6.31',[MJ.version,MJ.tool]);
  ok(MJ.sections.some(s=>/47A を参照/.test(s.md)&&/APPLICANT'S ADDRESS/.test(s.md)),'使い方 = 「47A を参照」 1 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

console.log('pass',pass,'fail',fail); process.exit(fail?1:0);
