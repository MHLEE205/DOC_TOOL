/* v0.49.6.32 시험 (지시서 D-00 R86A · REQ-27 · 결정 #69 D-53 (가) · #20 · #52) — 가짜 값만 (TESTCO · TESTLC · example.test) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.32 · 푸터 ✦ · r86a 로 되돌리면 v0.49.6.31 (e564531) 과 바이트 같음 · 바뀐 함수 = lcKind · saveProcess (호출 1 줄) · 새 함수 0 · 쓰기 함수 바뀜 0
   (a) 1 頁目 = 은행 표지 「ADVICE OF AMENDMENT」 (:26E 없음) + 2 頁目 = MT799 → 「訂正電文（MT799）」 (옛 판 = AMEND → 「Amend の番号（:26E）が読めません」 재현)
   (b) 표지 + MT707 (2 頁目 :26E 있음) = AMEND 그대로 · 1 頁目 MT707 (:26E) + 뒤에 MT799 꼴 = AMEND 그대로
   (c) MT799 1 頁 = 지금과 같음 · L/C (MT700) · 販売契約 · 案 · 그 밖 = 지금과 같음 (2 인자 호출 = 옛 판과 같은 답)
   (d) 뒤 쪽이 MT799 꼴이 아님 (:79 없음 · :27 있음 · L/C 머리 · 글자 없음) = AMEND 그대로 (느슨해짐 0)
   (e) 표지 + MT799 전체 글자 → mt799Of (訂正の形 · 番号) 그대로 읽힘 (保存 뒤 반영 길)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r87').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.33 (R87): R87 바뀜을 되돌려 v0.49.6.32 으로 봄 */
const R86A=require('./r86a');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}); }catch(e){ return null; } };
const OLD=(git('e564531f','index.html')||'').toString();
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.32<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.32'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.32 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R86A.html(HTML)===OLD,'r86a 로 되돌리면 v0.49.6.31 (e564531) 과 바이트 같음');
ok(!HG.test(R86A.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed.map(k=>k.split(':')[1]).sort(),['lcKind','saveProcess'],'바뀐 함수 = lcKind (doc-core) · saveProcess (앱 · 호출 1 줄)');
  eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|lcCorrectNow|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|lcSaveDo)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (spPut · guardLc799 · guardOut · saveDo · lcSaveDo · lcCorrectNow 그대로)');
  ['mt799Is','mt799Of','lcAmendNoOf','lcNoOf','lc799FileName','lcProcess','lcJudge','lc799Judge','lc799Pick','lc799Load','mailLcSkip','lcScanAsk'].forEach(n=>{ const k=Object.keys(A).find(x=>x.endsWith(':'+n)); if(k) ok(A[k]===B[k],n+' 바뀜 0'); });
  const sp=Object.keys(B).find(k=>/:saveProcess$/.test(k)); ok(!!sp&&/row\.pages\.slice\(1,4\)/.test(B[sp])&&/DOC\.lcKind\(row\.attName\|\|row\.name, fp, fr\)/.test(B[sp]),'saveProcess = 2 〜 4 頁目 글자를 lcKind 에 (최대 3 쪽)'); }
else ok(false,'e564531f 를 읽지 못함');

/* 가짜 전문 — 실제 꼴 (은행 표지 「ADVICE OF AMENDMENT」 1 쪽 + SWIFT 출력 2 쪽) */
const COVER='TEST BANK, LTD. (EXAMPLE.TEST) TRADE OPERATIONS DEPT. ADVICE OF AMENDMENT DATE: 2026-12-09 TO: TESTCO CORPORATION OUR REF: TA-0001 WE HAVE RECEIVED THE FOLLOWING MESSAGE FROM THE ISSUING BANK. PLEASE FIND ATTACHED. THIS ADVICE IS SENT WITHOUT ANY ENGAGEMENT ON OUR PART.';
const COVER_NOAM='TEST BANK, LTD. (EXAMPLE.TEST) ADVICE OF MESSAGE PLEASE FIND ATTACHED.';
const M799='SWIFT OUTPUT : FIN 799 FREE FORMAT MESSAGE SENDER : TESTBKXXXXX RECEIVER : TESTJPXXXXX :20:TESTLC0099 :21:TESTLC0099 :79: NARRATIVE RE OUR L/C NO. TESTLC0099 PLS RE-READ NAME OF BENEFICIARY IN F.59 AS: TESTCO CORPORATION PLEASE DO NOT TREAT THIS MESSAGE AS AN AMENDMENT.';
const M707='SWIFT OUTPUT : FIN 707 AMENDMENT TO A DOCUMENTARY CREDIT :20: SENDER\'S REFERENCE TESTLC0099 :26E: NUMBER OF AMENDMENT 1 :79: NARRATIVE PLEASE AMEND 44C.';
const M700='ISSUE OF A DOCUMENTARY CREDIT :27: SEQUENCE OF TOTAL 1/1 :20: DOCUMENTARY CREDIT NUMBER TESTLC0099 :31C: DATE OF ISSUE 261101';
const NM='TSTX2699-01_TESTLC0099.pdf';
const K=(n,t,r)=>DOC.lcKind(n,t,r).kind, OK2=(n,t,r)=>ODOC?ODOC.lcKind(n,t,r).kind:'(old?)';

console.log('(a) 표지 + MT799 = 訂正電文');
eq(K(NM,COVER,M799),'MT799','표지 (ADVICE OF AMENDMENT · :26E 없음) + 2 頁目 MT799 → MT799');
eq(OK2(NM,COVER,M799),'AMEND','옛 판 = AMEND (REQ-27 재현)');
ok(!!ODOC&&ODOC.lcAmendNoOf(COVER+'\n'+M799)===0,'옛 판 길: AMEND + 전체 글자에 :26E 없음 → lcJudge 「Amend の番号（:26E）が読めません」 (REQ-27 화면 글)');
eq(DOC.lcKind(NM,COVER,M799).why,'訂正電文（MT799）','why = 「訂正電文（MT799）」 (화면 글 = 지금 판의 라벨 그대로)');
eq(K(NM,COVER,'\n'+M799.slice(0,200)+'\n'+M799.slice(200)),'MT799','2 頁目 · 3 頁目 로 나뉜 MT799 (줄 넘김) → MT799');
eq(K(NM,COVER,'PAGE 2 OF 3 BLANK\n'+M799),'MT799','3 頁目 MT799 (2 頁目 = 다른 글) → MT799');
eq(K('NDC_TEST_MT799_3_20261209-signed.pdf',COVER,M799.replace('FIN 799 FREE FORMAT MESSAGE','')),'MT799','이름에 MT799 + 표지 + 뒤 쪽 :79 (머리 글 없음) → MT799 (mt799Is 의 이름 길 그대로)');
eq(K(NM,COVER,M799.replace('FIN 799 FREE FORMAT MESSAGE','')),'AMEND','이름에 MT799 없음 + 뒤 쪽에 799 머리 없음 → AMEND 그대로 (모르면 넓히지 않음)');

console.log('(b) MT707 = Amend 그대로');
eq(K(NM,COVER,M707),'AMEND','표지 + 2 頁目 MT707 (:26E 있음) → AMEND');
eq(K(NM,M707,M799),'AMEND','1 頁目 MT707 (:26E) + 뒤에 MT799 꼴 → AMEND (1 頁目 :26E 있으면 뒤를 보지 않음)');
eq(K(NM,COVER+' :26E: 2',M799),'AMEND','표지에 :26E 번호 → AMEND');
eq(K(NM,COVER,M799+' '+M707),'AMEND','뒤 쪽에 MT799 + MT707 (:26E) 함께 → AMEND (mt799Is = :26E 없음 조건)');
eq(K(NM,COVER),'AMEND','표지만 (뒤 쪽 없음) → AMEND 그대로');
eq(K(NM,COVER,''),'AMEND','뒤 쪽 글자 없음 (스캔) → AMEND 그대로');

console.log('(c) 그 밖 = 지금과 같음');
eq(K(NM,M799),'MT799','MT799 1 頁 → MT799 (그대로)'); eq(K(NM,M799,COVER),'MT799','MT799 1 頁 + 뒤 쪽 표지 → MT799');
eq(K(NM,M700,M799),'LC','L/C (MT700) + 뒤 쪽 MT799 꼴 → LC 그대로');
eq(K(NM,COVER_NOAM,M799),null,'표지가 Amend 머리 아님 (L/C · Amend 머리 0) → null 그대로 (지시서: AMEND 일 때만)');
eq(K('TSTX2699-01_TESTLC0099_DRAFT.pdf',COVER,M799),null,'이름에 DRAFT → L/C の案 그대로');
eq(K('PO_TEST.pdf',COVER,M799),null,'PO → 그대로');
eq(K(NM,'SALES CONTRACT '+COVER,M799),null,'販売契約 머리 → 그대로');
{ const S=[[NM,COVER],[NM,M799],[NM,M707],[NM,M700],[NM,COVER_NOAM],[NM,''],['x_MT799.pdf',COVER],[NM,'ADVICE OF DOCUMENTARY CREDIT '+M700],[NM,'NUMBER OF AMENDMENT : 26E : 3']];
  ok(!!ODOC&&S.every(([n,t])=>JSON.stringify(DOC.lcKind(n,t))===JSON.stringify(ODOC.lcKind(n,t))),'2 인자 호출 (뒤 쪽 없음) = 옛 판과 같은 답 ('+S.length+' 꼴)');
  ok(!!ODOC&&S.every(([n,t])=>JSON.stringify(DOC.lcKind(n,t,''))===JSON.stringify(ODOC.lcKind(n,t))),'뒤 쪽 빈 글자 = 옛 판과 같은 답'); }

console.log('(d) 뒤 쪽이 MT799 꼴이 아님 = AMEND 그대로');
eq(K(NM,COVER,M799.replace(/:79: NARRATIVE/,'')),'AMEND','뒤 쪽 :79 없음 → AMEND');
eq(K(NM,COVER,M799+' :27: 1/1'),'AMEND','뒤 쪽 :27 있음 → AMEND');
eq(K(NM,COVER,'ISSUE OF A DOCUMENTARY CREDIT '+M799),'AMEND','뒤 쪽 첫 600 자에 L/C 머리 → AMEND');
eq(K(NM,COVER,'INVOICE NO. TEST-1 PACKING LIST'),'AMEND','뒤 쪽 = 다른 서류 → AMEND');

console.log('(e) 표지 + MT799 전체 글자 → 保存 뒤 반영 길 (mt799Of) 그대로');
{ const p=DOC.mt799Of(COVER+'\n'+M799, NM); ok(p.notAm&&p.corr.length===1&&p.corr[0].tag==='59'&&/^TESTCO CORPORATION/.test(p.corr[0].value),'mt799Of: Amend 아님 · F.59 訂正 1 개 (표지 글자가 앞에 있어도)',p);
  ok(p.refs.indexOf('TESTLC0099')>=0,'mt799Of: 번호 (:20 · :21) TESTLC0099',p.refs);
  eq(DOC.lc799FileName('TSTX-2699T01','TESTLC0099',1),'TSTX-2699T01_TESTLC0099_MT799_1.pdf','보관 이름 = 지금과 같음'); }

console.log('\n'+(fail?'❌':'✅')+' v49632 '+pass+'/'+(pass+fail));
process.exit(fail?1:0);
