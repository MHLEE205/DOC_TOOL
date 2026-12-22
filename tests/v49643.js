/* v0.49.6.43 시험 (지시서 D-00 R96B · 결정 #76 · #74 · #20 · REQ-30 · 31 · 33 · 36 · 37) — 가짜 값만 (TESTLC… · TESTBUYER · TESTCITY) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.43 · 푸터 ✦ · r96b 로 되돌리면 v0.49.6.42 (ed7e035) 와 바이트 같음 · 바뀐 함수 = insPlan · insRender · insTabAfter · 새 함수 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) Goods = D-04 v2.3 순서 (품목 → L/C NO. 1 번 → PO → VO → HS → 46A 보험 항목 → 대리점) · 46A 보험 항목 = L/C 원문 (_text 구분선 아래) 의 이어진 한 덩어리 (ICC 판 표기 그대로 · 가운데 지우기 · 잇기 0)
   (b) 원문 꼴: 통지서 「4/」 · 「5.」 · 「+」 머리 · 「Documents Required :46A:」 · MT 「:46A:」 · 頁 구분 줄 · 끝의 「.」 줄 · Amend 46B
   (c) 판독 인용 (요건 행 · 条項) = 항목 번호 찾기만 (Goods 글 = 원문) · 条項 인용이 잘린 꼴이어도 원문 전체
   (d) 원문 없음 (그림 L/C · 구분선 없음 · 빈 글) = 빨강 「L/C 原文を読めません …」 · 46A 없음 = 빨강 · 만든 글 0 · 생성 직후 대조 (ins43Check) = 원문 연속 부분 문자열만 ✓
   (e) 재발 방지: 「Goods 보험 조건 = 원본 글 연속 부분 문자열」 (꼴 6 개 전부) · 옛 조각 「SHOWING IN THE CURRENCY OF CREDIT」 = ✗
   (f) 전용 칸 (s1 · s2 · 金額) = 옛 판과 같음 · 47A 번호 줄 = 원문 그대로 남김 · 말만 = 詳細 (申請時) · 인니 = 대리점 줄 (D-04) · 베트남 = 0
   (g) 화면: ①②③④ + 保留 + 빨강 줄 만 보임 · 출처 · 상태 · 申請時にすること · 対応表 · 外す · 주의 = 「詳細」 (닫힘) · 📋 = 要入力 칸만 · POD 고르기
   (h) 使い方 m33 (tool v0.49.6.43)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96i').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.44 (R96I): R96I 바뀜 되돌림 (새 줄 = v49644.js) */
const R96B=require('./r96b');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('ed7e035','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.43<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.43'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.43 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R96B.html(HTML)===OLD,'r96b 로 되돌리면 v0.49.6.42 (ed7e035) 와 바이트 같음');
ok(!HG.test(R96B.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 · 화면 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:insRender','doc-app:insTabAfter','doc-core:insPlan'],'바뀐 함수 = insPlan · insRender · insTabAfter');
  eq(added,['doc-app:insRow43','doc-core:ins43Check','doc-core:insItems43','doc-core:insLc46','doc-core:insRaw43','doc-core:insSecs43'],'새 함수 = 원문 읽기 4 · 대조 1 · 화면 줄 1'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainLoad|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|aclRerun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|dropLoad|blSave|blRecord|blChkSave|insSave\w*|insHoldSave|insHoldPut|insHoldBind|insHoldLoad|insDropBind|lrnPut|lrnOld|learnPut|siEditField|siRun|stateWrite|fdcRun|fdTbAi)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (insHoldSave · insHoldPut · insHoldBind · insDropBind · dropSave · chainUpdate 포함)'); }
else ok(false,'ed7e035 을 읽지 못함');
const DOC=core(HTML), ODOC=OLD?core(OLD):null, I=DOC.V41.INS, V=DOC.V49643;
const sp=s=>String(s||'').replace(/\s+/g,' ').trim();

/* 가짜 _text — 실제 꼴 (머리 = 판독 결과 · 구분선 · 아래 = PDF 글자) · 값 = 가짜 */
const HEAD='﻿【LC 판독 결과 — 가짜】\n:20: DOCUMENTARY CREDIT NUMBER = TESTLC2699\n  [46A-4] 4/ (판독 인용 — Goods 에 쓰지 않음)\n\n'+'='.repeat(60)+'\n=== TEST_LC.pdf ===\n--- Page 1 ---\n';
const SG_RAW=HEAD+[' DOCUMENTS REQUIRED            :46A','        1/ SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS.','        2/ THREE PHOTOCOPIES OF SURRENDERED BILL OF LADING, MARKED FREIGHT PREPAID.',
  '        3/ QUANTITY AND QUALITY CERTIFICATE ISSUED BY THE BENEFICIARY IN 03 ORIGINALS.',
  '        4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN','        ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO','        CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE',
  '        STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER\'S','--- Page 2 ---','        WAREHOUSE (ADDRESS: TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE,','        IRRESPECTIVE OF PERCENTAGE, SHOWING CLAIM PAYABLE IN THE CURRENCY',
  '        OF CREDIT BY THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT','        AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN','        TESTCITY, VIETNAM AND STATING TOTAL NUMBER OF','        ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.',
  '        5/ CERTIFICATE OF ORIGIN ISSUED BY THE BENEFICIARY IN 03 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1/ ALL DOCUMENTS MUST INDICATE OUR LC NUMBER.','        2/ ALL DOCUMENTS MUST MENTION \'IMPORT LICENCE\' NO.26.PI-99.99.0001 DATED ON','        DECEMBER 18, 2099.',' CHARGES                       :71D','        ALL CHARGES FOR BENEFICIARY.'].join('\n')+'\n';
const SG_CHUNK="FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER'S WAREHOUSE (ADDRESS: TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE, IRRESPECTIVE OF PERCENTAGE, SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN TESTCITY, VIETNAM AND STATING TOTAL NUMBER OF ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.";
/* 条項 인용 = 잘린 꼴 (실제 판독에서 있던 일) · 요건 행 = 조각 */
const mk=(no, key, clause, rows, extra)=>{ const R=rows.map((r,i)=>Object.assign({id:'R'+(10+i), source:key, check:'has_text', severity:'相違'}, r));
  return {lc_no:no, rows:R.concat(extra||[]), clauses:[{key, quote:clause}], by_doc:{INS:R.map(r=>r.id+(r.how?':'+r.how:'')).concat((extra||[]).map(r=>r.id+(r.how?':'+r.how:'')))}}; };
const sgReq=mk('TESTLC2699SG','46A-4','4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER\'S WAREHOUSE (ADDRESS: TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE,',
  [{topic:'ins_clause', quote:'INSTITUTE CARGO CLAUSES A (ICC 2009)'},{topic:'ins_amount', quote:'FOR 110PCT INVOICE VALUE', check:'value'},{topic:'ins_currency', quote:'IN THE CURRENCY OF CREDIT'}],
  [{id:'R90', source:'47A-2', check:'has_text', severity:'相違', quote:"ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.26.PI-99.99.0001 DATED ON DECEMBER 18, 2099.", expect:'IMPORT LICENCE NO.26.PI-99.99.0001 DATED ON DECEMBER 18, 2099', by:'ai', how:'all'},
   {id:'R91', source:'47A-3', check:'has_text', severity:'相違', quote:'ALL REQUIRED DOCUMENTS MUST SHOW SALES CONTRACT NO. AND CONTRACT DATE', expect:'Sales contract number', by:'ai', how:'all'}]);
const CFG='{"schema":"ins_policy/1","open_policy":"TEST-0000"}';
const ctxOf=(req, lcText, o)=>Object.assign({req, lcNo:req.lc_no, lcDate:'DEC 01, 2099', lcText, items:[{productname:'TESTPAPER', bales:10, nwKg:10000, hsCode:'4707.10'}], insCfg:CFG, pod:'TESTCITY', country:'VIETNAM', po:'TESTPO-01', vo:'TESTVO-01', iv:'TST2699-01', vessel:'TESTVESSEL', voyage:'001E', etd:'DEC 20, 2099', pol:'TESTPOL'}, o||{});
const G=P=>P.goods.value.split('\n');
const rawJ=t=>{ const L=String(t).replace(/^﻿/,'').split('\n'); let k=-1; L.forEach((l,i)=>{ if(/^={20,}\s*$/.test(l)) k=i; }); return sp(L.slice(k+1).filter(l=>!/^\s*-{2,}\s*Page\s+\d+\s*-{2,}\s*$|^\s*={3}\s.*\s={3}\s*$/i.test(l)).join(' ')); };

console.log('(a) Goods = D-04 순서 · 46A 보험 항목 = 원문 한 덩어리');
const sg=DOC.insPlan(ctxOf(sgReq, SG_RAW)), sgL=G(sg);
eq(sgL,['TESTPAPER EX JAPAN, 10BALES, 10.00MT','L/C NO. TESTLC2699SG DATED ON DEC 01, 2099','PURCHASE ORDER TESTPO-01','VO NUMBER TESTVO-01','4707.10',"'IMPORT LICENCE' NO.26.PI-99.99.0001 DATED ON DECEMBER 18, 2099",SG_CHUNK],'SG 꼴: 품목 → L/C NO. → PO → VO → HS → (47A 번호 줄 · 원문 꼴) → 46A 보험 항목 (頁 구분 넘어 한 덩어리)');
eq(sgL.filter(l=>/^L\/C NO\./.test(l)).length,1,'L/C NO. 1 번');
ok(sgL.includes(SG_CHUNK)&&/\(ICC 2009\)/.test(SG_CHUNK)&&(SG_CHUNK.match(/ICC 2009/g)||[]).length===1,'ICC 판 표기 원문 그대로 1 번');
ok(!sgL.some(l=>/^SHOWING IN THE CURRENCY|^IN THE CURRENCY OF CREDIT$|^COVERING INSTITUTE WAR/.test(l)),'옛 조각 줄 0');
ok(sg.goods.st===I.ST_OK&&!sg.goodsNg&&sg.raw43.how==='num'&&sg.raw43.no===4,'Goods 確定 · 번호 4 · how num',[sg.goods.st,sg.goodsNg,sg.raw43&&sg.raw43.how]);
ok(rawJ(SG_RAW).indexOf(SG_CHUNK)>=0,'덩어리 = 원문 (頁 구분 줄 뺀) 연속 부분 문자열');
ok(sg.todo.some(t=>t.kind==='ask'&&t.text===V.EX47.replace('{w}','ALL REQUIRED DOCUMENTS MUST SHOW SALES CONTRACT NO. AND CONTRACT DATE'))&&!sgL.some(l=>/SALES CONTRACT|Sales contract/.test(l)),'47A 말만 (값 없음) = Goods 0 · 詳細 申請時 1 줄',sg.todo);
ok(!sgL.some(l=>/^NAME OF AGENT/.test(l)),'베트남 = 대리점 줄 0 (D-04 AGENTS_MASTER = INDONESIA 만)');

console.log('(b) 원문 꼴');
const raw=(lines)=>HEAD+lines.join('\n')+'\n';
const TT=raw([' DOCUMENTS REQUIRED            :46A','        1.FULL SET (3/3) ORIGINAL CLEAN ON BOARD BILLS OF LADING,','        INDICATING L/C NUMBER.','        BL MUST SHOW THE FOLLOWING INFORMATION:','        + TAX CODE 0000000000','        + HS CODE 4707.10.','        2. SIGNED COMMERCIAL INVOICE IN TRIPLICATE.','        3. INSURANCE CERTIFICATE COVERING','        CLAUSE A FOR 110% INVOICE VALUE IN INVOICE CURRENCY,','        BLANK ENDORSED, SHOWING CLAIM PAYABLE IN VIETNAM,','        STATING NUMBER OF ORIGINALS,','        NAME AND ADDRESS OF A SETTLING AGENT IN VIET NAM','        IN 01 ORIGINAL AND 01 DUPLICATE.',' ADDITIONAL CONDITIONS         :47A','        1. DOCUMENTS MUST BE ISSUED IN ENGLISH.']);
const ttReq=mk('TESTLC2699TT','46A-3','3. INSURANCE CERTIFICATE COVERING CLAUSE A',[{topic:'ins_clause', quote:'CLAUSE A'}]);
const tt=DOC.insPlan(ctxOf(ttReq, TT)); eq(G(tt).slice(-1),['INSURANCE CERTIFICATE COVERING CLAUSE A FOR 110% INVOICE VALUE IN INVOICE CURRENCY, BLANK ENDORSED, SHOWING CLAIM PAYABLE IN VIETNAM, STATING NUMBER OF ORIGINALS, NAME AND ADDRESS OF A SETTLING AGENT IN VIET NAM IN 01 ORIGINAL AND 01 DUPLICATE.'],'TT 꼴 「3.」 · 「+」 아래 줄은 항목 1 안 (항목 경계 아님) · 끝까지 (통수 포함 · 원문 그대로)');
const TH=raw([' DOCUMENTS REQUIRED            :46A','        +SIGNED COMMERCIAL INVOICE IN 3 FOLDS.','        +INSURANCE POLICY OR CERTIFICATE FOR 110 PERCENT OF INVOICE VALUE','        STATING CLAIMS PAYABLE IN THAILAND FOR CURRENCY OF THE DRAFT(S),','        BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES (C).','        +PACKING LIST IN 3 FOLDS.',' ADDITIONAL CONDITIONS         :47A','        +ALL DOCUMENTS IN ENGLISH.']);
const thReq=mk('TESTLC2699TH','46A-2','+INSURANCE POLICY OR CERTIFICATE FOR 110 PERCENT',[{topic:'ins_clause', quote:'INSTITUTE CARGO CLAUSES (C)'}]);
const th=DOC.insPlan(ctxOf(thReq, TH, {country:'THAILAND'})); eq(G(th).slice(-1),['INSURANCE POLICY OR CERTIFICATE FOR 110 PERCENT OF INVOICE VALUE STATING CLAIMS PAYABLE IN THAILAND FOR CURRENCY OF THE DRAFT(S), BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES (C).'],'「+」 머리 꼴 (번호 없음) = 「+」 항목 · 머리 「+」 만 뗌'); ok(th.raw43.how==='plus','how plus');
const XM=raw(['Formatted outgoing message ADV Issuance of a Documentary Credit / SWIFT                          Viewer','Documents Required            :46A:  100PCT OF INVOICE VALUE WILL BE PAID AT 90 DAYS AFTER SHIPMENT','DATE AGAINST THE PRESENTATION OF FOLLOWING DOCUMENTS:','.','1. SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS','2. INSURANCE POLICY / CERTIFICATE IN ASSIGNABLE FORM AND ENDORSED','IN BLANK FOR 110 % OF TOTAL VALUE IN INVOICE CURRENCY , INSURANCE COVERING CLAUSES A,','AND INDICATING THE NUMBER OF FOLD(S) ISSUED: 03 ORIGINALS','.','3. PACKING LIST IN 03 ORIGINALS','Additional Conditions            :47A:  1. ALL BANKING CHARGES OUTSIDE VIETNAM','ARE FOR ACCOUNT OF BENEFICIARY.']);
const xmReq=mk('TESTLC2699XM','46A-2','2. INSURANCE POLICY / CERTIFICATE IN ASSIGNABLE FORM AND ENDORSED IN BLANK FOR 110 % OF TOTAL VALUE IN INVOICE CURRENCY , INSURANCE COVERING CLAUSES A, AND INDICATING THE NUMBER OF FOLD(S) ISSUED: 03 ORIGINALS 100PCT OF INVOICE VALUE WILL BE PAID',[{topic:'ins_clause', quote:'CLAUSES A'}]);
const xm=DOC.insPlan(ctxOf(xmReq, XM)); eq(G(xm).slice(-1),['INSURANCE POLICY / CERTIFICATE IN ASSIGNABLE FORM AND ENDORSED IN BLANK FOR 110 % OF TOTAL VALUE IN INVOICE CURRENCY , INSURANCE COVERING CLAUSES A, AND INDICATING THE NUMBER OF FOLD(S) ISSUED: 03 ORIGINALS'],'「Documents Required :46A:」 꼴 · 앞 문장 (46A-0) 안 섞임 · 끝 「.」 줄 뗌 · 条項 인용이 앞 문장까지 섞인 꼴이어도 원문 항목만');
const MT=raw([':40A:IRREVOCABLE',':20:TESTLC2699MT',':46A:1. SIGNED COMMERCIAL INVOICE IN 3 COPIES','2. MARINE INSURANCE POLICY IN DUPLICATE COVERING ALL RISKS','FOR 110 PCT OF CIF VALUE.','3. PACKING LIST',':47A:1. ALL DOCUMENTS IN ENGLISH']);
const mtReq=mk('TESTLC2699MT','46A-2','2. MARINE INSURANCE POLICY IN DUPLICATE',[{topic:'ins_clause', quote:'ALL RISKS'}]);
const mt=DOC.insPlan(ctxOf(mtReq, MT)); eq(G(mt).slice(-1),['MARINE INSURANCE POLICY IN DUPLICATE COVERING ALL RISKS FOR 110 PCT OF CIF VALUE.'],'MT 「:46A:」 꼴');
const AM=SG_RAW+'=== TEST_LC_AMEND1.pdf ===\n--- Page 1 ---\n DOCUMENTS REQUIRED            :46B\n        /REPALL/\n        UNDER FIELD 46A POINT 4, AMENDED TO :\n        INSURANCE FOR 120PCT\n ADDITIONAL CONDITIONS         :47B\n        ALL OTHER TERMS UNCHANGED\n';
const am=DOC.insPlan(ctxOf(sgReq, AM)); ok(am.raw43.amend&&am.goods.st===I.ST_Q&&am.goods.why===V.AMEND&&am.warn.includes(V.AMEND),'Amend 46B 가 보험 항목 (POINT 4 · INSURANCE) 에 닿음 = 不明 「Amend … 確認」',[am.goods.st,am.goods.why]);
const AM2=SG_RAW+'=== TEST_LC_AMEND1.pdf ===\n DOCUMENTS REQUIRED            :46B\n        UNDER FIELD 46A POINT 1, AMENDED TO :\n        COMMERCIAL INVOICE IN 3 ORIGINALS\n        PLEASE DELETE 46A POINT 2\n ADDITIONAL CONDITIONS         :47B\n        ALL OTHER TERMS UNCHANGED\n';
ok(!DOC.insPlan(ctxOf(sgReq, AM2)).raw43.amend,'Amend 46B 가 다른 항목만 = 그대로 確定');
const WD=raw([' DOCUMENTS REQUIRED            :46A','        SIGNED INVOICE IN 3 COPIES AND INSURANCE POLICY COVERING ALL RISKS','        FOR 110 PCT.',' ADDITIONAL CONDITIONS         :47A','        NONE']);
const wd=DOC.insPlan(ctxOf(mk('TESTLC2699WD','46A-1','INSURANCE',[{topic:'ins_clause', quote:'ALL RISKS'}]), WD)); ok(wd.raw43.how==='wide'&&wd.goods.st===I.ST_Q&&wd.goods.why===V.WIDE&&G(wd).slice(-1)[0]==='SIGNED INVOICE IN 3 COPIES AND INSURANCE POLICY COVERING ALL RISKS FOR 110 PCT.','항목 번호 없음 = 46A 전체 (넓게) · 不明 「境が分かりません」',[wd.raw43.how,wd.goods.why]);

console.log('(c) 판독 인용 = 번호 찾기만');
ok(sgL.slice(-1)[0].length>sgReq.clauses[0].quote.length&&/STATING TOTAL NUMBER/.test(sgL.slice(-1)[0])&&!/판독 인용/.test(sg.goods.value),'잘린 条項 인용 → Goods = 원문 항목 끝까지 · _text 머리 (판독) 글 0');
const two=raw([' DOCUMENTS REQUIRED            :46A','        1. INSURANCE POLICY COVERING ALL RISKS.','        2. BENEFICIARY CERTIFICATE THAT INSURANCE IS NOT REQUIRED FOR THE APPLICANT.',' ADDITIONAL CONDITIONS         :47A','        1. NONE']);
eq(G(DOC.insPlan(ctxOf(mk('TESTLC2699W2','46A-1','1. INSURANCE POLICY',[{topic:'ins_clause', quote:'ALL RISKS'}]), two))).slice(-1),['INSURANCE POLICY COVERING ALL RISKS.'],'「INSURANCE」 낱말이 든 항목 2 개 = 요건 행의 번호 (46A-1) 쪽 1 개');

console.log('(d) 원문 없음 = 빨강 · 만든 글 0');
const IMG=HEAD+'\n--- Page 2 ---\n\n--- Page 3 ---\n';
[['', '빈 글'],[IMG,'그림 L/C (구분선 아래 頁 줄만)'],['﻿【LC 판독 결과】\n  [46A-4] 4/ INSURANCE POLICY COVERING ALL RISKS.\n','구분선 없음 (판독 머리만)']].forEach(([t,m])=>{ const p=DOC.insPlan(ctxOf(sgReq, t)); ok(p.goodsNg===V.RAW_NG&&p.goods.st===DOC.V49616.ST_NG&&p.warn.includes(V.RAW_NG)&&!G(p).some(l=>/INSURANCE|COVERING/.test(l)),m+' = 赤 「L/C 原文を読めません」 · Goods ✗ · 보험 글 0',[p.goodsNg,G(p)]); });
const no46=raw([' DOCUMENTS REQUIRED :45A','        WASTE PAPER',' ADDITIONAL CONDITIONS         :47A','        NONE']);
const n46=DOC.insPlan(ctxOf(sgReq, no46)); ok(n46.goodsNg===V.NO_ITEM&&n46.goods.st===DOC.V49616.ST_NG,'원문에 46A 없음 = 赤 「見つかりません」');
const noIns=raw([' DOCUMENTS REQUIRED            :46A','        1. INVOICE.','        2. PACKING LIST.',' ADDITIONAL CONDITIONS         :47A','        1. NONE']);
ok(DOC.insPlan(ctxOf(sgReq, noIns)).goodsNg===V.NO_ITEM,'46A 에 보험 항목 없음 = 赤');
const tq=DOC.insPlan({req:null, items:[{productname:'TESTPAPER', bales:1, nwKg:1000}], insCfg:CFG, tt:true}); ok(!tq.goodsNg&&tq.goods.value==='TESTPAPER EX JAPAN, 1BALES, 1.00MT','T/T (L/C 없음) = 품목만 · 빨강 0');

console.log('(e) 재발 방지 — Goods 보험 조건 = 원본 글 연속 부분 문자열');
[[sg,SG_RAW],[tt,TT],[th,TH],[xm,XM],[mt,MT],[wd,WD]].forEach(([p,t],i)=>{ const c=p.raw43&&p.raw43.chunk; ok(!!c&&G(p).includes(c)&&rawJ(t).indexOf(c)>=0&&DOC.ins43Check(c,t),'꼴 '+(i+1)+': 덩어리 = 원문 연속 부분 문자열 (ins43Check ✓)'); });
ok(!DOC.ins43Check('SHOWING IN THE CURRENCY OF CREDIT', SG_RAW),'옛 조각 「SHOWING IN THE CURRENCY OF CREDIT」 = ✗ (L/C 에 없는 문장)');
ok(!DOC.ins43Check('COVERING INSTITUTE WAR CLAUSES', SG_RAW),'「COVERING 」 을 붙인 줄 = ✗');
ok(!DOC.ins43Check('', SG_RAW)&&!DOC.ins43Check(SG_CHUNK, ''),'빈 덩어리 · 원문 없음 = ✗');
ok(DOC.ins43Check('BLANK   ENDORSED,\n COVERING', SG_RAW),'공백 · 줄바꿈 수만 다름 = ✓');

console.log('(f) 전용 칸 · 대리점 · 47A');
if(ODOC) [[sgReq,SG_RAW],[ttReq,TT],[thReq,TH],[xmReq,XM]].forEach(([q,t])=>{ const c=ctxOf(q,t), a=ODOC.insPlan(c), b=DOC.insPlan(c); ok(JSON.stringify([a.s1,a.s2,a.amount,a.icc,a.country])===JSON.stringify([b.s1,b.s2,b.amount,b.icc,b.country]),q.lc_no+': s1 · s2 · 金額 = v0.49.6.42 와 같음'); });
const TJ=raw([' DOCUMENTS REQUIRED            :46A','        1. INVOICE.','        2. INSURANCE CERTIFICATE COVERING ALL RISKS, CLAIMS PAYABLE IN INDONESIA.','        INSURANCE CERTIFICATE MUST STATE THE NAME AND ADDRESS OF SETTLING AGENT IN INDONESIA',' ADDITIONAL CONDITIONS         :47A','        1. NONE']);
const tj=DOC.insPlan(ctxOf(mk('TESTLC2699TJ','46A-2','2. INSURANCE',[{topic:'ins_clause', quote:'ALL RISKS'}]), TJ, {country:'INDONESIA', pod:'JAKARTA'})), A43=V.AGENTS.INDONESIA;
eq(G(tj).slice(-5),['INSURANCE CERTIFICATE COVERING ALL RISKS, CLAIMS PAYABLE IN INDONESIA. INSURANCE CERTIFICATE MUST STATE THE NAME AND ADDRESS OF SETTLING AGENT IN INDONESIA','NAME OF AGENT: '+A43.name,'ADDRESS: '+A43.address,'TEL: '+A43.tel,'FAX: '+A43.fax],'인니 = 46A 항목 뒤 대리점 4 줄 (D-04 v2.3 AGENTS_MASTER 그대로)');
eq([A43.name, A43.tel, A43.fax],['P.T. ASURANSI MSIG INDONESIA','(62) 21-252-3110','(62)21-252-4084'],'AGENTS_MASTER = D-04 v2.3 값');
ok(DOC.insPlan(ctxOf(sgReq, SG_RAW, {podCands:['TESTCITY A','TESTCITY B'], podSel:1})).s2.find(f=>f.key==='to').value.indexOf('TESTCITY B')===0,'POD 고르기 (podSel) = 그 후보');

console.log('(g) 화면');
const app=(HTML.match(/<script id="doc-app">([\s\S]*?)<\/script>/)||[])[1]||'';
const grab=n=>{ const i=app.indexOf('function '+n+'('); if(i<0) return ''; let d=0, j=app.indexOf('{',i); for(let k=j;k<app.length;k++){ if(app[k]==='{') d++; else if(app[k]==='}'){ d--; if(!d) return app.slice(i,k+1); } } return ''; };
const {JSDOM}=require('jsdom');
const render=(X, holdErr)=>{ const dom=new JSDOM('<div id="dtInsBox"></div>'), d=dom.window.document, esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const S={ins:{'TST2699-01':X}};
  const f=new Function('S','$','esc','DOC','insHoldHtml','insDropHtml','bindCommon','insDropBind','insHoldBind','insTabAfter','blChkAutoOn','chainUpdate', grab('insRow43')+'\n'+grab('insRender')+'\nreturn insRender;')(S, id=>d.getElementById(id), esc, DOC,
    ()=>(holdErr?'<div class="av-concl av-ng" id="dtInsHold39">HOLD-NG</div>':'')+'<div class="v491-hold"><button data-inshold="1">保留</button></div>', ()=>'<details><summary>外す</summary></details>', ()=>{}, ()=>{}, ()=>{}, ()=>{}, ()=>false, ()=>Promise.resolve());
  f('TST2699-01'); return d.getElementById('dtInsBox'); };
const X0={cif:'1000.00', cifAuto:1000, ctx:ctxOf(sgReq, SG_RAW, {podCands:['TESTCITY A','TESTCITY B']})};
const bx=render(X0), det=bx.querySelector('details.dt-ins-detail');
ok(!!det&&!det.open&&det===bx.lastElementChild,'「詳細」 = 맨 아래 1 개 · 닫힘');
const top=[...bx.children].filter(e=>e!==det), heads=top.filter(e=>e.classList.contains('dt-h')).map(e=>e.textContent);
eq(heads,['保険','① 保険基本情報','② 本船 · 航路','③ Goods','④ CIF · 保険金額'],'보이는 머리 = 保険 · ①②③④ (D-04 순서)');
ok(top.every(e=>e.classList.contains('dt-h')||e.tagName==='TABLE'||e.classList.contains('v491-hold')||e.classList.contains('av-ng')),'첫 눈 = ①②③④ 표 + 保留 + 빨강 만',top.map(e=>e.tagName+'.'+e.className));
ok(!/申請の時にすること|対応表|出所/.test(top.map(e=>e.textContent).join(' '))&&/申請の時にすること/.test(det.textContent)&&/対応表/.test(det.textContent)&&/外す/.test(det.innerHTML)&&/出所/.test(det.textContent),'申請時にすること · 対応表 · 出所 · 外す = 詳細 안 (지우지 않음)');
const copyRows=[...bx.querySelectorAll('[data-copy]')].filter(b=>!det.contains(b)).map(b=>b.closest('tr').querySelector('th').firstChild.textContent.trim());
eq(copyRows,['Invoice No.','Ship or Vessel','Sailing on or about','Voyage at and from','Voyage to/via','Goods and Merchandises','保険金額'],'📋 = 要入力 칸만 (Invoice No. · 本船 · 日付 · 港 2 · Goods · 保険金額) · 고정값 = 글만');
ok([...bx.querySelectorAll('th')].filter(t=>/要入力/.test(t.textContent)).length===7,'「📋 要入力」 표시 7 칸');
ok(!!bx.querySelector('#dtInsPod')&&bx.querySelector('#dtInsPod').options.length===2,'Voyage to/via = POD 고르기 (후보 2)');
ok(bx.querySelector('[data-copy]').closest('table')&&[...bx.querySelectorAll('[data-copy]')].some(b=>b.getAttribute('data-copy')===sg.goods.value.replace('PURCHASE ORDER TESTPO-01','PURCHASE ORDER TESTPO-01')),'Goods 복사 1 개 = Goods 전부');
const bx2=render({cif:'', cifAuto:0, ctx:ctxOf(sgReq, '')}, true), red2=[...bx2.children].filter(e=>e.classList.contains('av-ng')).map(e=>e.textContent);
ok(red2.includes(V.RAW_NG)&&/HOLD-NG/.test(bx2.innerHTML),'원문 못 읽음 = 맨 위 빨강 1 줄 · 保留 읽기 실패 빨강도 위 (숨기지 않음)',red2);
const gb=[...bx2.querySelectorAll('[data-copy]')].find(b=>/TESTPAPER/.test(b.getAttribute('data-copy'))); ok(!!gb,'원문 못 읽음 = Goods 의 품목 등은 복사 가능 (보험 조건만 손으로)');
const bx3=render({cif:'1', cifAuto:0, ctx:ctxOf(sgReq, SG_RAW, {insCfg:''})}), red3=[...bx3.children].filter(e=>e.classList.contains('av-ng')).map(e=>e.textContent);
ok(red3.includes(DOC.V49616.CFG_WARN),'Open Policy 설정 못 읽음 = 맨 위 빨강 (숨기지 않음)');
ok(!HG.test(Object.values(V).filter(x=>typeof x==='string').join('')),'V49643 화면 글 한글 0');

console.log('(h) 使い方');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(MJ.version==='m33'&&MJ.tool==='v0.49.6.43'||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m33 · tool v0.49.6.43',[MJ.version,MJ.tool]);
  const s7=(MJ.sections||[]).find(s=>s.title==='保険'); ok(s7&&/① 保険基本情報 ② 本船 · 航路 ③ Goods ④ CIF · 保険金額/.test(s7.md)&&/要入力/.test(s7.md)&&/詳細/.test(s7.md)&&/L\/C 原文を読めません/.test(s7.md)&&!HG.test(s7.md),'7 章 = 새 화면 순서 · 要入力 · 詳細 · 원문 못 읽음 (한글 0)'); }
console.log(`v0.49.6.43 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
