/* v0.49.6.28 시험 (지시서 D-00 R84A · 결정 #69 D-53 (가) · REQ-26 · #52) — 가짜 값만 (TEST · TST · 가짜 회사 이름) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.28 · 푸터 ✦ · r84a 로 되돌리면 v0.49.6.27 (adb24c6) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 = 허용 (spPut · lcReadNow) 만 · 使い方 m22
   (a) 保存の入口 종류: MT799 (머리 · :79: · :26E 없음 · :27: 없음) = 「訂正電文（MT799）」 · 이름에 AMEND 가 붙어도 · MT707 (:26E) · L/C · L/C 안의 「MT799」 글자 = 바뀜 0 (옛 판과 같은 답)
   (b) 판독 반영: 「DO NOT TREAT … AS AN AMENDMENT」 + 「RE-READ … IN F.59 AS: …」 / 「F.59 … SHOULD READ AS …」 = :59 이름만 정정 (원래 값 남김 · 요구 표 · 조항도) · 꼴이 다름 = 반영 0 + 노랑
   (c) 문지기 guardLc799 = 古紙/LC/2026/{契約}_{L/C番号}_MT799_{n}.pdf 새 파일만 · 그 밖 = 막음 · 옛 문지기 (guardLc · guardOut) 바뀜 0
   (d) 정정 뒤 FD (fd_bench CHECK-9) Invoice 受益者 = 一致 (정정 전 = 一致 아님) · B/L · S/I 의 BENEFICIARY 이름 (lcNameSub · lcPartyLines) = 정정 이름
   (e) 화면 (가짜 세계): lcCorrectNow = _old 사본 → json · md (renderMd + reqMd + 訂正) · _index (eTag) · _text 0 · 두 번째 = 쓰기 0 · 꼴이 다른 전문 = 값 그대로 · 노랑만
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn'),os=require('os'),{pathToFileURL}=require('url');
const X=require('./fake'), ENG=require('./engine'), R=require('./acl_fx/pdfread'), {PDFDocument,StandardFonts}=require('pdf-lib');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r84b').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.29 (R84B): R84B 바뀜을 되돌려 v0.49.6.28 로 봄 (새 줄 = v49629.js) */
const R84A=require('./r84a');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const REPO=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const git=(c,f,r)=>{ try{ return cp.execFileSync('git',['-C',r||path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}); }catch(e){ return null; } };
const OLD=(git('adb24c6','index.html')||'').toString();
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null, V=DOC.V4928;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.28<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.28'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.28 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R84A.html(HTML)===OLD,'r84a 로 되돌리면 v0.49.6.27 (adb24c6) 와 바이트 같음');
ok(!HG.test((HTML.match(/const V4928 = \{[\s\S]*?\};/)||[''])[0]+(HTML.match(/v0\.49\.6\.28[^\n]*/g)||[]).join('')),'V4928 문구 · v0.49.6.28 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:amendPts','doc-app:lcAfterSave','doc-app:lcJudge','doc-app:lcProcess','doc-app:lcReadNow','doc-app:lcSaveDo','doc-app:siRecommend','doc-app:spPut','doc-core:lcKind','doc-core:lcNameSub','doc-core:lcPartyLines'],'바뀐 함수 = 保存の入口 L/C 길 (lcProcess · lcJudge · lcSaveDo · lcAfterSave) · spPut (문지기 길) · lcReadNow (訂正 반영 · MT799 = 본 L/C 아님) · siRecommend (MT799 = 본 L/C 아님) · 要点 · 이름 바꿈 (lcNameSub · lcPartyLines) · lcKind',changed);
  eq(added,['doc-app:lc799After','doc-app:lc799Judge','doc-app:lc799Load','doc-app:lc799Pick','doc-app:lcCorrectNow','doc-core:fix4928','doc-core:guardLc799','doc-core:lc799Apply','doc-core:lc799FileName','doc-core:lc799Fix','doc-core:lc799Md','doc-core:lc799Name','doc-core:lc799Point','doc-core:lev4928','doc-core:mt799Is','doc-core:mt799Of'],'새 함수',added); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]).sort(),['doc-app:lcReadNow','doc-app:spPut'],'쓰기 함수 ('+W.length+') 중 바뀜 = 지시서 허용 (spPut · lcReadNow) 만 · guardLc · guardOut · saveDo · dropSave 그대로');
  ok(B['doc-app:spPut'].replace("  if(save&&save.lc==='mt799') DOC.guardLc799(p, save); else DOC.guardOut(p, save);   /* v0.49.6.28 (R84A): 訂正電文 (MT799) の PDF = 古紙/LC/2026 の決まった名前 · 新規だけ */","  DOC.guardOut(p, save);")===A['doc-app:spPut'],'spPut 바뀜 = 문지기 고르는 1 줄뿐 (PUT · If-Match · conflictBehavior 그대로)'); }
else ok(false,'adb24c6 을 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=22&&/^v0\.49\.6\.(2[8-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m22 이상 · tool v0.49.6.28 이상',[MJ.version,MJ.tool]);
  ok(/訂正電文（MT799）/.test(JSON.stringify(MJ))&&/訂正電文あり — 原文を確認/.test(JSON.stringify(MJ)),'使い方 = 訂正電文 보관 · 노랑 안내'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

/* 가짜 값 — 계약 LRS-2699TS1 · L/C TST2699IL0001 · 受益者 (L/C 오타) TASTEAR CORPORATION → 정정 TESTEAR CORPORATION */
const LCN='TST2699IL0001', CT='LRS-2699TS1', BAD='TASTEAR CORPORATION', GOOD='TESTEAR CORPORATION', ADDR='TEST BLDG 5FL, 1-2-3 TESTCHO, CHIYODA, TOKYO, JAPAN 100-0000';
const M799=(o)=>{ o=o||{}; return ['FIN 799 FREE FORMAT MESSAGE','SENDER TESTBANKXXX RECEIVER TESTADVXXX','DATE 2026-12-08',':20: '+(o.ref||LCN),':21: NONREF',':79: NARRATIVE','RE: OUR L/C NO. '+(o.ref||LCN),
  o.body!=null?o.body:'PLS RE-READ NAME OF BENEFICIARY IN F.59 AS: '+GOOD+' INSTEAD OF '+BAD+'.', o.notAm===false?'THANK YOU.':'PLEASE DO NOT TREAT THIS MESSAGE AS AN AMENDMENT. THIS IS A RECTIFICATION AND FORMS PART OF THE ABOVE L/C.','BEST REGARDS'].join(' '); };
const AM707='ADVICE OF AMENDMENT MT707 :20: '+LCN+' :21: NONREF :27: 1/1 :26E: NUMBER OF AMENDMENT 1 :31D: 270131 TOKYO :79: NARRATIVE AMEND F.31D';
const LCT='ADVICE OF DOCUMENTARY CREDIT MT700 :27: 1/1 :20: '+LCN+' :59: '+BAD+' :47A: DISCREPANCY ADVICE BY MT799 IS ACCEPTABLE :79: NARRATIVE';

console.log('(a) 保存の入口 종류 (1 頁目의 글자)');
{ const K=(n,t)=>DOC.lcKind(n,t).kind, OK=(n,t)=>ODOC?ODOC.lcKind(n,t).kind:null;
  eq([K('TST_MT799_1.pdf',M799()),K('NTST2699-01_'+LCN+'_AMEND1.pdf',M799()),K('x.pdf',M799())],['MT799','MT799','MT799'],'MT799 = 「訂正電文」 (이름에 AMEND1 이 붙어도 · 이름 없어도)');
  eq([OK('NTST2699-01_'+LCN+'_AMEND1.pdf','ADVICE OF AMENDMENT '+M799()),K('NTST2699-01_'+LCN+'_AMEND1.pdf','ADVICE OF AMENDMENT '+M799()),OK('x.pdf',M799())],['AMEND','MT799',null],'은행 표지 「ADVICE OF AMENDMENT」 + MT799 = 옛 판 Amend (:26E 없음으로 거부 = REQ-26 의 꼴) → 새 판 訂正電文 · 표지 없는 MT799 = 옛 판 못 알아봄');
  eq([K('x.pdf',AM707),K('x.pdf',LCT),K('x.pdf','MT799 :20: X1234567 :79: NARRATIVE :26E: 2')],['AMEND','LC','AMEND'],'MT707 (:26E) = Amend · L/C (머리 · 47A 의 「MT799」 글자) = L/C · :26E 번호 있음 = 799 아님');
  const S=[['ADVICE.pdf','ADVICE OF COMMERCIAL LETTER OF CREDIT TO: TEST'],['x.pdf','MT707 AMENDMENT TO A DOCUMENTARY CREDIT :26E: 3'],['x.pdf',LCT],['x.pdf',AM707],['PO TEST.pdf','ISSUE OF A DOCUMENTARY CREDIT'],['LC_DRAFT.pdf','ISSUE OF A DOCUMENTARY CREDIT'],['x.pdf','SALES CONTRACT :20 X :27 1/1'],['x.pdf','COMMERCIAL INVOICE'],['x.pdf','FREE FORMAT MESSAGE :20: X1 :27: 1/1 :79: Y']];
  eq(S.map(([n,t])=>K(n,t)),S.map(([n,t])=>OK(n,t)),'MT799 아닌 9 꼴 = 옛 판과 같은 답 (L/C · Amend · 案 · PO · 販売契約 · :27: 있는 FREE FORMAT)');
  eq([A['doc-core:lcAmendNoOf']===B['doc-core:lcAmendNoOf'],A['doc-core:lcNoOf']===B['doc-core:lcNoOf'],A['doc-core:lcFileName']===B['doc-core:lcFileName'],A['doc-core:lcCands']===B['doc-core:lcCands'],A['doc-core:guardLc']===B['doc-core:guardLc'],A['doc-core:guardOut']===B['doc-core:guardOut']],[true,true,true,true,true,true],'Amend 번호 · L/C 번호 · 이름 · 계약 찾기 · 문지기 (guardLc · guardOut) 바뀜 0');
  eq([DOC.lc799FileName(CT,LCN,1),DOC.lc799FileName(CT,LCN,2),V.FILE_RE.test(CT+'_'+LCN+'_MT799_1.pdf'),DOC.V36.FILE_RE.test(CT+'_'+LCN+'_MT799_1.pdf')],[CT+'_'+LCN+'_MT799_1.pdf',CT+'_'+LCN+'_MT799_2.pdf',true,false],'이름 = {契約}_{L/C番号}_MT799_{n}.pdf (Amend 이름 꼴 FILE_RE 에 안 걸림 = 본 L/C · Amend 목록에 안 섞임)'); }

console.log('(b) 판독 반영 — 원문 근거가 있을 때만');
const recOf=()=>({schema:'lc_read/2', contract:CT, version:1, created_at:'2026-12-03T00:00:00Z', source:{run:'test', reads:2, image:false, lc_pdf:[CT+'_'+LCN+'.pdf'], lc_text:'古紙/LC/_READ/_text/'+CT+'.txt', amends:[]}, lc_no:LCN,
  amount:{text:'USD 1,000.00'}, tolerance:{text:'5'}, payment:{}, pol:{text:'JAPAN'}, pod:{text:'TEST PORT', list:['TEST PORT']}, bl:{}, applicant:{name:'SAMPLE BUYER JOINT STOCK COMPANY', address:'TEST ROAD'}, beneficiary:BAD+' '+ADDR, goods:[], docs_46A:[], conditions_47A:[], checks:[],
  fields:{beneficiary:{value:BAD+' '+ADDR, loc:':59 1〜4行', quote:'BENEFICIARY :59 '+BAD+' '+ADDR, note:'原文のまま'}, applicant_name:{value:'SAMPLE BUYER JOINT STOCK COMPANY', loc:':50'}},
  doc_requirements:{schema:'lc_req/1', contract:CT, lc_no:LCN, coverage:{rate:100, assigned:1, total:1, unassigned:[]}, unclear:[], by_doc:{IV:['R008','R007']}, rows:[{source:':59', quote:BAD+' / '+ADDR, check:'issuer', expect:BAD+' / '+ADDR, id:'R008'},{source:':50', quote:'SAMPLE BUYER JOINT STOCK COMPANY', expect:'SAMPLE BUYER JOINT STOCK COMPANY', id:'R007'}], clauses:[{key:':59', sec:'TAG', label:'BENEFICIARY', quote:BAD+' / '+ADDR, rows:['R008']}]}});
{ const p=DOC.mt799Of(M799(),'0000_MT799_3_20261208185026_1-signed.pdf'); eq([p.notAm,p.corr.length,p.corr[0]&&p.corr[0].tag,p.corr[0]&&p.corr[0].name,p.corr[0]&&p.corr[0].value,p.refs[0],p.date,p.why],[true,1,'59',true,GOOD,LCN,'2026-12-08',''],'MT799 읽기 = Amend 아님 · F.59 이름 · 정정 값 · :20 번호 · 날짜');
  const rec=recOf(), snap=JSON.stringify(rec), a=DOC.lc799Apply(rec,[{file:CT+'_'+LCN+'_MT799_1.pdf', text:M799()}]), r=a.rec;
  ok(JSON.stringify(rec)===snap,'원래 판 (입력) 은 바꾸지 않음');
  eq([r&&r.beneficiary,r&&r.fields.beneficiary.value,r&&r.fields.beneficiary.orig_value,r&&r.doc_requirements.rows[0].expect,r&&r.doc_requirements.rows[0].orig_expect,r&&r.doc_requirements.clauses[0].quote],[GOOD+' '+ADDR,GOOD+' '+ADDR,BAD+' '+ADDR,GOOD+' / '+ADDR,BAD+' / '+ADDR,GOOD+' / '+ADDR],':59 이름만 정정 (주소 그대로) · 원래 값 남김 · 요구 표 R008 · 조항 :59 도');
  ok(r&&r.fields.beneficiary.quote==='BENEFICIARY :59 '+BAD+' '+ADDR&&r.fields.beneficiary.corrected.by==='MT799'&&/訂正（MT799 · 12\/08）/.test(r.fields.beneficiary.note),'L/C 원문 인용 (quote) 은 그대로 · 근거 = MT799 · 메모 「訂正（MT799 · 12/08）」',r&&r.fields.beneficiary);
  eq(r&&r.corrections.map(c=>[c.tag,c.from,c.to,c.file,c.date]),[['59',BAD,GOOD,CT+'_'+LCN+'_MT799_1.pdf','2026-12-08']],'corrections 근거 줄 (태그 · 전 → 후 · 파일 · 날짜)');
  ok(r&&r.applicant.name==='SAMPLE BUYER JOINT STOCK COMPANY'&&r.doc_requirements.rows[1].expect==='SAMPLE BUYER JOINT STOCK COMPANY'&&!r.correction_warn,':50 · 다른 줄 바뀜 0 · 노랑 0');
  eq(DOC.lc799Apply(r,[{file:CT+'_'+LCN+'_MT799_1.pdf', text:M799()}]).rec,null,'두 번째 = 바뀜 0 (null · 다시 쓰지 않음)');
  ok(/訂正電文 \(MT799 · Amend ではない\)/.test(DOC.lc799Md(r))&&DOC.lc799Md(recOf())===''&&DOC.lc799Point(recOf())===null,'.md 뒤 「訂正電文」 절 · 정정 없으면 \'\' (옛 .md 와 바이트 같음)');
  eq(DOC.lc799Point(r),{k:'訂正電文', v:'MT799 (12/08) · :59 受益者名 '+BAD+' → '+GOOD, warn:''},'要点 「訂正電文」 줄');
  const r2=DOC.lc799Apply(recOf(),[{file:'f.pdf', text:M799({body:'FIELD 59 BENEFICIARY NAME SHOULD READ AS: '+GOOD+' ALL OTHER TERMS AND CONDITIONS REMAIN UNCHANGED.'})}]).rec;
  ok(r2&&r2.beneficiary===GOOD+' '+ADDR,'「F.59 … SHOULD READ AS」 꼴도 같은 정정',r2&&r2.beneficiary); }
{ const W=(body,o)=>{ const a=DOC.lc799Apply(recOf(),[{file:'f.pdf', text:M799(Object.assign({body},o||{}))}]); return [a.rec?a.rec.beneficiary:null, a.applied.length, a.warn.map(w=>w.why)]; };
  eq(W(undefined,{notAm:false}),[BAD+' '+ADDR,0,[V.W_NOAM]],'「Amend 아님」 문구 없음 = 반영 0 · 노랑 (값 그대로 · correction_warn 만)');
  eq(W('PLEASE AMEND THE BENEFICIARY NAME TO '+GOOD+'.'),[BAD+' '+ADDR,0,[V.W_NOREAD]],'「READ AS」 꼴 없음 = 반영 0 · 노랑');
  eq(W(undefined,{ref:'TST2699IL9999'}),[BAD+' '+ADDR,0,[V.W_LC]],'다른 L/C 번호의 전문 = 반영 0 · 노랑');
  eq(W('PLS READ F.44C AS: 270115 INSTEAD OF 261231.'),[BAD+' '+ADDR,0,[V.W_TAG.replace('{t}','44C')]],'이름 밖 (44C 날짜) = 반영 0 · 노랑 「まだ自動で反映しません」');
  eq(W('PLS RE-READ NAME OF BENEFICIARY IN F.59 AS: OTHER TRADING COMPANY LIMITED.'),[BAD+' '+ADDR,0,[V.W_FAR.replace('{t}','59')]],'아주 다른 이름 (철자 정정 아님) = 반영 0 · 노랑');
  const e=DOC.lc799Apply(recOf(),[{file:'f.pdf', text:''}]), g=DOC.lc799Apply(recOf(),[{file:'f.pdf', text:'', err:'404'}]);
  eq([e.rec.beneficiary,e.warn[0].why,g.warn[0].why,e.rec.correction_warn.length],[BAD+' '+ADDR,V.W_TEXT,V.W_ERR.replace('{e}','404'),1],'글자 없는 (스캔) 전문 · 읽기 실패 = 반영 0 · 노랑');
  ok(/訂正電文あり — 原文を確認/.test(DOC.lc799Point(e.rec).warn)&&/⚠️ 訂正電文あり — 原文を確認/.test(DOC.lc799Md(e.rec)),'노랑 = 要点 · .md 에도'); }

console.log('(c) 문지기');
{ const g=(p,s)=>{ try{ return DOC.guardLc799(p,s); }catch(e){ return false; } }, D=DOC.V36.LC_DIR, sv={lc:'mt799', contract:CT};
  eq([g(D+'/'+CT+'_'+LCN+'_MT799_1.pdf',sv),g(D+'/'+CT+'_'+LCN+'_MT799_12.pdf',sv)],[true,true],'古紙/LC/2026/{契約}_{L/C}_MT799_{n}.pdf = 통과');
  eq([g(D+'/LRS-2699TS2_'+LCN+'_MT799_1.pdf',sv),g(D+'/'+CT+'_'+LCN+'.pdf',sv),g(D+'/'+CT+'_'+LCN+'_AMEND1.pdf',sv),g(D+'/sub/'+CT+'_'+LCN+'_MT799_1.pdf',sv),g('古紙/LC/_READ/'+CT+'.json',sv),g(D+'/../'+CT+'_'+LCN+'_MT799_1.pdf',sv),g(D+'/'+CT+'_'+LCN+'_MT799_1.pdf',{lc:'mt799',contract:CT,ifMatch:'"e1"'}),g(D+'/'+CT+'_'+LCN+'_MT799_1.pdf',{lc:'pdf',contract:CT})],[false,false,false,false,false,false,false,false],'다른 계약 · 본 L/C 이름 · AMEND 이름 · 하위 폴더 · _READ · .. · 덮어쓰기 (ifMatch) · lc:pdf = 막음');
  let e=''; try{ DOC.guardOut(D+'/'+CT+'_'+LCN+'_MT799_1.pdf',{lc:'pdf',contract:CT}); }catch(x){ e=x.message; } ok(/書き込み禁止/.test(e),'옛 문지기 (guardLc) 는 MT799 이름을 그대로 막음'); }

console.log('(d) FD · B/L · S/I 이름');
{ const F=ENG.fdEngine(HTML), IVN='NTST2699-01', rec=recOf(), fixd=DOC.lc799Apply(rec,[{file:'f.pdf', text:M799()}]).rec;
  const pages=[{page:1, lines:['COMMERCIAL INVOICE','Seller Date 2026/12/10',GOOD,ADDR,'Invoice No '+IVN,'SAMPLE BUYER JOINT STOCK COMPANY','Trade Term CIF TEST PORT','L/C No. '+LCN,'WASTE PAPER TEST OCC 10 10.00 100 1,000.00','TOTAL 10 10.00 1,000.00','COUNTRY OF ORIGIN : JAPAN']}];
  const run=lc=>{ const r=F.check({iv:IVN, files:[{name:IVN+'_.pdf', modified:'2026-12-10T01:00:00Z', pages}], lc, lcText:'', meta:{}, today:'2026-12-15'}); const i=r.items.find(x=>x.key==='fd:iv:bene')||{}; return i.trial?i.would:i.status; };
  const b0=run(rec), b1=run(fixd); ok(b0!=='MATCH'&&b1==='MATCH','FD CHECK-9 Invoice 受益者: 정정 전 = '+b0+' → 정정 뒤 = 一致 (MATCH)',[b0,b1]);
  eq([DOC.lcNameSub('TO THE ORDER OF BENEFICIARY',':59: '+BAD+'\n'+ADDR+'\n:45A: X',fixd).b,DOC.lcNameSub('TO THE ORDER OF BENEFICIARY',':59: '+BAD+'\n'+ADDR+'\n:45A: X',rec).b],[GOOD,BAD],'B/L · S/I 의 BENEFICIARY 이름 (lcNameSub) = 정정 이름 · 정정 없으면 원문 그대로');
  eq(DOC.lcPartyLines(':59: '+BAD+'\n'+ADDR+'\n:45A: X','59',fixd)[0],GOOD,'당사자 줄 (lcPartyLines) 첫 줄 = 정정 이름'); }

console.log('(e) 화면 (가짜 세계) — lcCorrectNow · 保存の入口 MT799');
{ const LCM=/* v0.49.6.74 (R96X4): 돌리는 화면의 LC_LIB 고정 (되돌린 글자 아님) */fs.readFileSync(HFILE,'utf8').match(/const LC_LIB = \{commit:'([0-9a-f]{40})', path:'([^']+)'/), RQM=/* v0.49.6.67 (R96X3): 돌리는 화면의 LC_REQ 고정 (되돌린 글자 아님) */fs.readFileSync(HFILE,'utf8').match(/const LC_REQ = \{commit:'([0-9a-f]{40})', path:'([^']+)'/);
  const LIBB=git(LCM[1],LCM[2],REPO), REQB=git(RQM[1],RQM[2],REPO); ok(!!LIBB&&!!REQB,'lc_read_lib · lc_req_lib 고정 판 (CONTRACT_SEND git)');
  const LIBF=path.join(os.tmpdir(),'dt_v49628_lib_'+process.pid+'.mjs'), REQF=path.join(os.tmpdir(),'dt_v49628_req_'+process.pid+'.mjs'); fs.writeFileSync(LIBF,LIBB); fs.writeFileSync(REQF,REQB);
  const LIB=await import(pathToFileURL(LIBF).href), Q=await import(pathToFileURL(REQF).href);
  const pdfOf=async text=>{ const d=await PDFDocument.create(), f=await d.embedFont(StandardFonts.Helvetica), p=d.addPage([595,842]); let y=800; const words=text.split(' '); let line='';
    for(const w of words){ if((line+' '+w).length>80){ p.drawText(line,{x:30,y,size:9,font:f}); y-=14; line=w; } else line=line?line+' '+w:w; } if(line) p.drawText(line,{x:30,y,size:9,font:f}); return Buffer.from(await d.save()); };
  const RD='古紙/LC/_READ', D=DOC.V36.LC_DIR, NAME=CT+'_'+LCN+'_MT799_1.pdf';
  const mk=async(text)=>{ const W=X.world(), rec=recOf(), js=JSON.stringify(rec,null,1); W.content[RD+'/'+CT+'.json']=js; W.content[RD+'/'+CT+'.md']='# old md'; W.content[RD+'/_index.json']=JSON.stringify({schema:'lc_read_index/1', items:[{contract:CT, lc_no:LCN, version:1}], contracts:1},null,1);
    W.etag={[RD+'/'+CT+'.json']:'"j1"', [RD+'/'+CT+'.md']:'"m1"', [RD+'/_index.json']:'"i1"'};
    W.sp[D]=[{id:'lc1', name:CT+'_'+LCN+'.pdf', size:10, file:{}},{id:'m799', name:NAME, size:10, file:{}}]; W.itemBytes=Object.assign(W.itemBytes||{},{m799:await pdfOf(text)});
    const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}, init:w=>{ w.pdfjsLib=R.pdfjsForWindow(); }});
    const inner=w.fetch; w.fetch=async(url,init)=>{ url=String(url); if(/lc_read_lib\.mjs$/.test(url)) return {ok:true,status:200,arrayBuffer:async()=>LIBB.buffer.slice(LIBB.byteOffset,LIBB.byteOffset+LIBB.length)};
      if(/lc_req_lib\.mjs$/.test(url)) return {ok:true,status:200,arrayBuffer:async()=>REQB.buffer.slice(REQB.byteOffset,REQB.byteOffset+REQB.length)}; return inner(url,init); };
    return {W,w,js}; };
  { const {W,w,js}=await mk(M799()), n0=W.writes.length; const res=await w.eval('lcCorrectNow('+JSON.stringify(CT)+')'); const wr=W.writes.slice(n0).map(x=>({u:decodeURIComponent(x.url).replace(X.GR,''), b:x.body}));
    eq(wr.map(x=>x.u.replace(/\?.*$/,'')),['/root:/'+RD+'/_old/'+CT+'_v1.json:/content','/root:/'+RD+'/'+CT+'.json:/content','/root:/'+RD+'/'+CT+'.md:/content','/root:/'+RD+'/_index.json:/content'],'쓰기 = _old 사본 → json → md → _index (4 · _text 0 · L/C PDF 0)');
    ok(/conflictBehavior=fail/.test(wr[0].u)&&(typeof wr[0].b.text==='function'?await wr[0].b.text():String(wr[0].b))===js,'_old = 옛 판 그대로 · 새 파일만 (conflictBehavior=fail)');
    const nj=JSON.parse(W.content[RD+'/'+CT+'.json']); eq([nj.version,nj.beneficiary,nj.fields.beneficiary.orig_value,nj.corrections.length,res.applied.length,res.version],[2,GOOD+' '+ADDR,BAD+' '+ADDR,1,1,2],'새 판 v2 · 受益者 정정 · 원래 값 남김');
    const md=W.content[RD+'/'+CT+'.md']; ok(md===LIB.renderMd(nj)+'\n\n'+Q.reqMd(nj.doc_requirements)+DOC.lc799Md(nj),'.md = renderMd + reqMd + 訂正電文 절 (완전한 판 · #46)');
    const ix=JSON.parse(W.content[RD+'/_index.json']); eq(ix.items,[LIB.indexRow(nj)],'_index = 그 계약 한 줄만 indexRow (eTag)');
    const n1=W.writes.length, r2=await w.eval('lcCorrectNow('+JSON.stringify(CT)+')'); ok(W.writes.length===n1&&r2.same,'두 번째 = 쓰기 0 (반영됨)');
    ok(W.mailWrites===undefined&&!W.aiCalls,'메일 · AI 0'); }
  { const {W,w}=await mk(M799({notAm:false})), n0=W.writes.length; const res=await w.eval('lcCorrectNow('+JSON.stringify(CT)+')'); const nj=JSON.parse(W.content[RD+'/'+CT+'.json']);
    eq([nj.beneficiary,res.applied.length,res.warn.map(x=>x.why),!!nj.correction_warn],[BAD+' '+ADDR,0,[V.W_NOAM],true],'「Amend 아님」 없는 전문 = 값 그대로 · 노랑만 (correction_warn)'); }
  { const {W,w}=await mk(M799()); const row={id:'r1', name:'NTST2699-01_'+LCN+'_AMEND1.pdf', bytes:(await pdfOf(M799())).buffer, at:'2026-12-15T00:00:00Z', src:'置いた'};
    w.eval('SAVE.rows=[]'); const out=await w.eval('(async r=>{ r.bytes=new Uint8Array(r.bytes).buffer; return await saveProcess(r); })')(row);
    eq([out.kind&&out.kind.mt799,out.kind&&out.kind.sub,out.ct,out.lc&&out.lc.lcNo,out.res,out.target],[true,V.LBL,CT,LCN,'新規',CT+'_'+LCN+'_MT799_2.pdf'],'保存の入口 = 「訂正電文（MT799）」 · 계약 (L/C 번호) · 다음 번호 _MT799_2 (있는 _1 과 다른 중身)',[out.res,out.msg,out.ct,out.lc&&out.lc.lcNo]);
    ok(!out.msg2,'꼴이 맞는 전문 = 노랑 0',out.msg2); }
  try{ fs.unlinkSync(LIBF); fs.unlinkSync(REQF); }catch(e){} }

console.log((fail?'❌':'✅')+' v0.49.6.28 '+pass+' PASS · '+fail+' FAIL');
process.exit(fail?1:0);
})().catch(e=>{ console.log('❌ 예외',e&&e.stack||e); process.exit(1); });
