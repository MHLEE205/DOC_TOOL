/* v0.49.6.44 시험 (지시서 D-00 R96I · 결정 #94 D-80 (ア) · #20 · #52) — 가짜 값만 (TESTLC… · TESTBUYER · TESTCITY · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.44 · 푸터 ✦ · r96i 로 되돌리면 v0.49.6.43 (d000436) 와 바이트 같음 · 바뀐 함수 = fdcIns · fdcRun · 새 함수 fdcWord44 · 쓰기 함수 (fdRun · fdInsAi · spPut · chainUpdate …) 바뀜 0 · 바뀐 줄 한글 0
   (a) FD_ENGINE = fd_bench v0.9 (ff7b210 · sha256 62b7e60…) · 엔진 insWording · insItemKeys · insLc46 있음 · 항목 = v0.8 + fd:ins:wording 1
   (b) 실제 상위 꼴 (保険証に 「(ICC 2009)」 · 「CLAIM PAYABLE IN THE CURRENCY OF CREDIT」 이 없음) = FD チェック 保険 ✗ 2 · 이유 = 保険会社に再発行 · L/C 字 ↔ 保険証의 가까운 글
   (c) L/C 대로 다시 낸 保険証 = ✓ 2 · ICC 판 다른 쓰는 법 (1/1/09) = ✗ · 다른 해 = ✗ · 낱말 다름 (CLAIMS) = ✗ · 공백 · 줄바꿈 = ✓
   (d) 읽지 못함 (AI 없음 · 1 회뿐 · L/C 원문 없음 · Amend 46B) = 不明 · 보험 서류 없는 L/C · 지정 없음 = 행 없음 · 엔진 없음 = 不明
   (e) 書類ツール 의 경계 (DOC.insLc46 · 保険タブ와 같음) = 엔진 경계 (FD.insLc46) 와 같은 덩어리
   (f) fdcRun 이 wording 을 fdcIns 에 넘김 · 글자층 = 엔진 check 와 같은 문 (AMOUNT INSURED …) 만 · 使い方 m34 (8 장)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96i1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.45 (R96I1): R96I1 바뀜 되돌림 (새 줄 = v49645.js) */
const R96I=require('./r96i'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('d000436','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022, sourceType:'script', allowReturnOutsideFunction:true}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.44<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.44'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.44 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R96I.html(HTML)===OLD,'r96i 로 되돌리면 v0.49.6.43 (d000436) 와 바이트 같음');
ok(!HG.test(R96I.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 · 화면 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:fdcRun','doc-core:fdcIns'],'바뀐 함수 = fdcIns · fdcRun'); eq(added,['doc-core:fdcWord44'],'새 함수 = fdcWord44'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainLoad|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|aclRerun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|insHoldSave|insHoldPut|lcSaveDo|stateWrite|askPut|urgentPut|improvePut|ptSaveTs|ptAutoRun|mailDraftModal)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (fdRun · fdInsAi · spPut · chainUpdate 포함 = 저장 경로 · 문지기 그대로)'); }
else ok(false,'d000436 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49644;

console.log('(a) FD 엔진 v0.9 고정');
const P=ENG.fdPin(HTML); eq([P.commit,P.sha256,P.ver],['ff7b2102fbc8be108efb0960b1922478c46d5b4d','62b7e60ced56a035db44a3f4944e66399a4e09e020b32c7efb8d0c35e4535d95','0.9'],'FD_ENGINE = ff7b210 · sha256 62b7e60… · v0.9');
const F=ENG.fdEngine(HTML), F0=ENG.fdEngine(OLD||R96I.html(HTML));
eq([F.VERSION,F0.VERSION,F.CHECKS.length-F0.CHECKS.length,F.CHECKS.map(k=>k.key).filter(k=>F0.CHECKS.every(x=>x.key!==k))],['0.9','0.8',1,['fd:ins:wording']],'fd-core 0.9 (옛 0.8) · 항목 1 더함 = fd:ins:wording');
ok(['insWording','insItemKeys','insLc46','insWordTargets','insBoiler'].every(k=>typeof F[k]==='function'),'엔진 공개 함수 (insWording · insItemKeys · insLc46 · insWordTargets · insBoiler)');

console.log('(b) 실제 상위 꼴 = ✗ 2');
const sp=s=>String(s||'').replace(/\s+/g,' ').trim();
const HEAD='﻿【LC 판독 결과 — 가짜】\n:20: DOCUMENTARY CREDIT NUMBER = TESTLC2699\n  [46A-4] 4/ (판독 인용 — Goods 에 쓰지 않음)\n\n'+'='.repeat(60)+'\n=== TEST_LC.pdf ===\n--- Page 1 ---\n';
const SG_RAW=HEAD+[' DOCUMENTS REQUIRED            :46A','        1/ SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS.','        2/ THREE PHOTOCOPIES OF SURRENDERED BILL OF LADING, MARKED FREIGHT PREPAID.',
  '        3/ QUANTITY AND QUALITY CERTIFICATE ISSUED BY THE BENEFICIARY IN 03 ORIGINALS.',
  '        4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN','        ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO','        CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE',
  '        STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER\'S','--- Page 2 ---','        WAREHOUSE (ADDRESS: TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE,','        IRRESPECTIVE OF PERCENTAGE, SHOWING CLAIM PAYABLE IN THE CURRENCY',
  '        OF CREDIT BY THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT','        AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN','        TESTCITY, VIETNAM AND STATING TOTAL NUMBER OF','        ORIGINAL(S) INSURANCE POLICY/CERTIFICATE ISSUED.',
  '        5/ CERTIFICATE OF ORIGIN ISSUED BY THE BENEFICIARY IN 03 ORIGINALS.',' ADDITIONAL CONDITIONS         :47A','        1/ ALL DOCUMENTS MUST INDICATE OUR LC NUMBER.','        2/ ALL DOCUMENTS MUST MENTION \'IMPORT LICENCE\' NO.26.PI-99.99.0001 DATED ON','        DECEMBER 18, 2099.',' CHARGES                       :71D','        ALL CHARGES FOR BENEFICIARY.'].join('\n')+'\n';
const mk=(no, key, clause, rows, extra)=>{ const R=rows.map((r,i)=>Object.assign({id:'R'+(10+i), source:key, check:'has_text', severity:'相違'}, r));
  return {lc_no:no, rows:R.concat(extra||[]), clauses:[{key, quote:clause}], by_doc:{INS:R.map(r=>r.id+(r.how?':'+r.how:'')).concat((extra||[]).map(r=>r.id+(r.how?':'+r.how:'')))}}; };
const sgReq=mk('TESTLC2699SG','46A-4','4/ FULL SET OF ORIGINAL INSURANCE POLICY/ CERTIFICATE IN ASSIGNABLE FORM AND BLANK ENDORSED, COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO TESTBUYER\'S WAREHOUSE (ADDRESS: TESTCITY, VIET NAM) FOR 110PCT INVOICE VALUE,',
  [{topic:'ins_clause', quote:'INSTITUTE CARGO CLAUSES A (ICC 2009)'},{topic:'ins_amount', quote:'FOR 110PCT INVOICE VALUE', check:'value'},{topic:'ins_currency', quote:'IN THE CURRENCY OF CREDIT'}],
  [{id:'R90', source:'47A-2', check:'has_text', severity:'相違', quote:"ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO.26.PI-99.99.0001 DATED ON DECEMBER 18, 2099.", expect:'IMPORT LICENCE NO.26.PI-99.99.0001 DATED ON DECEMBER 18, 2099', by:'ai', how:'all'},
   {id:'R91', source:'47A-3', check:'has_text', severity:'相違', quote:'ALL REQUIRED DOCUMENTS MUST SHOW SALES CONTRACT NO. AND CONTRACT DATE', expect:'Sales contract number', by:'ai', how:'all'}]);
const keys=F.insItemKeys({doc_requirements:sgReq}), r46=DOC.insLc46(SG_RAW, keys), e46=F.insLc46(SG_RAW, keys);
ok(r46.ok&&e46.ok&&r46.chunk===e46.chunk,'(e) 書類ツール 경계 (DOC.insLc46) = 엔진 경계 (FD.insLc46) 같은 덩어리',[r46,e46]);
eq(F.insWordTargets(r46.chunk).map(x=>x.text),['(ICC 2009)','CLAIM PAYABLE IN THE CURRENCY OF CREDIT'],'대상 = 「(ICC 2009)」 · 「CLAIM PAYABLE IN THE CURRENCY OF CREDIT」');
const rd={is_insurance:true, currency:'USD', amount:'33,000.00', conditions:'INSTITUTE CARGO CLAUSES (A)', exclusions:'', vessel:'TESTVESSEL 001S', sailing:'DEC. 08, 2099', voyage_from:'TOKYO, JAPAN', voyage_to:'TESTCITY, VIETNAM',
  claims_payable_at:'DESTINATION', claims_currency:'', agent:'TEST AGENT CO., TESTCITY, VIETNAM', assured:'TEST EXPORT CORPORATION', originals:'', remarks:"L/C NO. TESTLC2699SG INSTITUTE WAR CLAUSES IN THE CURRENCY OF CREDIT TO TESTBUYER'S WAREHOUSE IRRESPECTIVE OF PERCENTAGE"};
const ins=(a,b)=>({schema:'fd_ins_ai/1', sha256:'0'.repeat(64), by:'TB_AI', pages:[14], reads:[Object.assign({},rd,a||{}),Object.assign({},rd,b||a||{})]});
const wd=(o,lc)=>F.insWording(Object.assign({chunk:r46.chunk, lcText:lc||SG_RAW}, o));
const rows=w=>DOC.fdcWord44(w), oks=w=>rows(w).map(r=>r.ok);
const fields=F.insMerge(ins()).fields;
const its=DOC.fdcIns(fields, {req:sgReq, ivAmount:30000, ivCurrency:'USD', wording:wd({insAi:ins()})}), W1=its.filter(x=>/^INS46W/.test(x.id));
eq(W1.map(x=>[x.id,x.ok]),[['INS46W1',false],['INS46W2',false]],'FD チェック 保険 「文言」 = ✗ 2 (ICC の版 · CLAIM PAYABLE)');
ok(W1.every(x=>/保険会社に L\/C どおりの再発行を依頼/.test(x.why))&&W1[0].want==='(ICC 2009)'&&/INSTITUTE CARGO CLAUSES/.test(W1[0].got)&&/CURRENCY OF CREDIT/.test(W1[1].got),'이유 = 再発行 依頼 · want = L/C 字 · got = 保険証의 가까운 글',W1);
ok(W1.every(x=>x.grp==='INS'&&!x.minor&&/L\/C 46A 原文/.test(x.src)),'묶음 INS · ✗ (minor 아님) · 출처 L/C 46A');
const sm=DOC.fdcSummary(its), sm0=DOC.fdcSummary(its.filter(x=>!/^INS46W/.test(x.id))); eq(sm.ng-sm0.ng,2,'요약 「✗ k」 에 2 더해짐');
eq(DOC.fdcIns(null, {req:sgReq, wording:wd({insAi:ins()})}).filter(x=>/^INS46W/.test(x.id)).length,2,'保険 欄 판독 없음 (fields null) 이어도 文言 행은 나옴');

console.log('(c) 다시 낸 保険証 · 판 · 낱말');
const fixed={remarks:"COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES SHOWING CLAIM PAYABLE IN THE CURRENCY OF CREDIT BY TEST AGENT"};
eq(oks(wd({insAi:ins(fixed)})),[true,true],'L/C 대로 다시 낸 保険証 = ✓ 2 (거짓 ✗ 0)');
eq(oks(wd({insAi:ins({remarks:fixed.remarks.toLowerCase().replace(/ /g,'\n')})})),[true,true],'공백 · 줄바꿈 · 대소문자만 다름 = ✓');
eq(oks(wd({insAi:ins({remarks:fixed.remarks.replace('(ICC 2009)','1/1/09')})})),[false,true],'ICC 같은 해 다른 쓰는 법 (1/1/09) = ✗ (L/C 의 꼴 그대로가 아님)');
eq(oks(wd({insAi:ins({remarks:fixed.remarks.replace('(ICC 2009)','(ICC 1982)')})})),[false,true],'다른 해 (ICC 1982) = ✗');
eq(oks(wd({insAi:ins({remarks:fixed.remarks.replace('CLAIM PAYABLE','CLAIMS PAYABLE')})})),[true,false],'낱말 다름 (CLAIMS) = ✗ (엄격 #20)');
eq(oks(wd({insText:'MARINE CARGO POLICY AMOUNT INSURED US$33,000 '+fixed.remarks})),[true,true],'글자층 保険証 = ✓');
eq(oks(wd({insText:'AMOUNT INSURED US$33,000 INSTITUTE CARGO CLAUSES (A) IN CASE THE NOTATION IS (A), (B) OR (C) 1/1/63, 1/1/82 OR 1/1/09 RESPECTIVELY CLAIMS PAYABLE AT DESTINATION IN THE CURRENCY OF CREDIT'}, SG_RAW.replace('(ICC 2009)','1/1/09'))).slice(0,1),[false],'인쇄 약관의 판 목록 = 판 지정 아님 → ✗');

console.log('(d) 읽지 못함 = 不明 · 대상 없음 = 행 없음');
eq(oks(wd({})),[null,null],'保険証 글자 · AI 없음 = 不明 2');
eq(oks(wd({insAi:ins(fixed,{})})),[null,null],'AI 2 회 중 1 회만 = 不明');
const raw=F.insWording({chunk:'', lcText:'(no separator)'}); eq([oks(raw), /L\/C 原文を読めない/.test(rows(raw)[0].why)],[[null],true],'L/C 원문 없음 = 不明 1 행');
eq(rows({st:'NA'}),[],'NA = 행 없음'); eq(rows(undefined),[],'wording 없음 (옛 호출) = 행 없음 (옛 판과 같음)');
eq(oks(F.insWording({chunk:'INSURANCE POLICY FOR 110 PCT COVERING ALL RISKS', insAi:ins()})),[],'ICC 판 · CLAIM PAYABLE 지정 없음 = 행 없음');
eq(oks({st:'READ_CHECK', rows:[], d:V.AMEND}),[null],'Amend 46B = 不明'); eq(oks({st:'READ_CHECK', rows:[], d:V.NOENG}),[null],'엔진 없음 = 不明');
{ const o=DOC.fdcIns(fields, {req:sgReq, ivAmount:30000, ivCurrency:'USD'}), n=core(OLD||R96I.html(HTML)).fdcIns(fields, {req:sgReq, ivAmount:30000, ivCurrency:'USD'}); eq(JSON.stringify(o),JSON.stringify(n),'wording 없이 부름 = v0.49.6.43 fdcIns 와 같은 결과'); }

console.log('(f) fdcRun · 화면 · 매뉴얼');
const run=B['doc-app:fdcRun']||'';
ok(/F9\.insWording\(\{chunk:r46\.ok\?r46\.chunk:'', lcText:lcTxt, insText:it, insAi:insRaw\}\)/.test(run)&&/plan, wording\}\)/.test(run),'fdcRun = DOC.insLc46 경계 → 엔진 insWording → fdcIns 에 wording');
ok(/F9\.insItemKeys\(\{doc_requirements:req\}\)/.test(run)&&/\(req\.by_doc&&req\.by_doc\.INS\)/.test(run),'항목 번호 = 요건 표 INS · 보험 서류 없는 L/C = 행 없음');
eq(String(V.TEXT),String(/AMOUNT INSURED|INSURED AMOUNT|SUM INSURED|CLAIMS? (ARE )?PAYABLE AT/),'글자층 쓰는 문 = 엔진 check() 의 insText 문과 같음');
ok(/insText=docs\.INS&&\/AMOUNT INSURED\|INSURED AMOUNT\|SUM INSURED\|CLAIMS\? \(ARE \)\?PAYABLE AT\//.test(ENG.fdBytes(HTML).toString('utf8')),'엔진 쪽 문 (확인)');
ok(!HG.test(JSON.stringify(V)),'V49644 한글 0');
const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok((M.version==='m34'&&M.tool==='v0.49.6.44'||M.version==='m35'&&M.tool==='v0.49.6.45'||M.version==='m36'&&M.tool==='v0.49.6.46'||(M.version==='m37'&&M.tool==='v0.49.6.48'||M.version==='m38'&&M.tool==='v0.49.6.49'||(M.version==='m39'&&M.tool==='v0.49.6.50'||M.version==='m40'&&M.tool==='v0.49.6.51'||M.version==='m41'&&M.tool==='v0.49.6.52'||M.version==='m42'&&M.tool==='v0.49.6.53'||M.version==='m43'&&M.tool==='v0.49.6.54'||M.version==='m44'&&M.tool==='v0.49.6.55'||M.version==='m45'&&M.tool==='v0.49.6.56'||M.version==='m46'&&M.tool==='v0.49.6.57'||M.version==='m47'&&M.tool==='v0.49.6.58'||M.version==='m48'&&M.tool==='v0.49.6.59'||M.version==='m49'&&M.tool==='v0.49.6.60')||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91')))&&/保険証の文言/.test(JSON.stringify(M)),'使い方 m34 (tool v0.49.6.44 · 8 章 保険証の文言)',[M.version,M.tool]);
ok(!/@(?!example\.test)[a-z0-9.-]+\.(com|jp|vn|kr)/i.test(fs.readFileSync(__filename,'utf8')),'실제 메일 주소 0');
console.log(fail?'FAIL '+fail+' / pass '+pass:'ALL PASS '+pass); process.exit(fail?1:0);
