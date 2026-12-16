/* v0.41 시험 (지시서 THOR_41 · N94 · N96 ~ N100) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v41.js [html]
   R1 서류별 · 47A 풀기 · 예외 / R2 配分率 · 未配分 / R4 staff_notes · 원문과 어긋남 반영 0 / I1 v1.8 기능 각각 / I2 대응표 · 되풀이 0 / I3 · I4 / v0.40 ↔ v0.41 쓰기 함수 같음 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96a').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.42 (R96A): R96A 바뀜 되돌림 (保険 Goods の新しい規則 = v49642) */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };

console.log('버전 · 푸터 · 부품 고정');
ok(/<title>LEENAI D-00 書類ツール v0\.4[1-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[1-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.41 · 푸터');
const pin=HTML.match(/const LC_REQ = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})'/); ok(!!pin,'書類別の要件の部品 = commit + sha256 固定');
const CS=path.join(__dirname,process.env.ACL_REPO||'../../CONTRACT_SEND'); let LIB=null, libSrc='';
try{ libSrc=cp.execFileSync('git',['-C',CS,'show',pin[1]+':'+pin[2]],{maxBuffer:1<<24}).toString(); }catch(e){}
if(libSrc){ ok(crypto.createHash('sha256').update(libSrc).digest('hex')===pin[3],'固定の sha256 = その commit の lc_req_lib.mjs'); fs.writeFileSync(path.join(__dirname,'.lc_req_tmp.mjs'), libSrc); LIB=await import(require('url').pathToFileURL(path.join(__dirname,'.lc_req_tmp.mjs')).href); fs.unlinkSync(path.join(__dirname,'.lc_req_tmp.mjs')); }
else console.log('  (CONTRACT_SEND 클론 없음 — 부품 시험 생략)');

/* 가짜 L/C (example) */
const insQ="6.FULL SET OF INSURANCE POLICY /CERTIFICATE COVERING INSTITUTE CARGO CLAUSES A (ICC 2009) INCLUDING INSTITUTE WAR CLAUSES, INSTITUTE STRIKES RIOT AND CIVIL COMMOTION CLAUSES TO SAMPLE BUYER CO'S WAREHOUSE (ADDRESS: 1 TEST ROAD, TEST CITY) FOR FULL CIF VALUE PLUS 10PCT, IRRESPECTIVE OF PERCENTAGE, INDICATING NUMBER OF ORIGINAL FOLDS ISSUED, BLANK ENDORSED AND SHOWING THE CLAIM PAYABLE AGENCY OR SURVEY AGENT OR SETTLEMENT AGENT (WITH NAME AND FULL ADDRESS STATED) WHICH IS LOCATED IN TEST CITY, VIETNAM IN THE CURRENCY OF CREDIT.";
const txt=[':20: DOCUMENTARY CREDIT NUMBER = TESTLC2699', ':31C: DATE OF ISSUE = OCT  8, 2026', ':50: APPLICANT = SAMPLE BUYER CO', ':59: BENEFICIARY = SAMPLE SELLER', ':32B: CURRENCY CODE, AMOUNT = USD 1,000.', ':42C: DRAFTS AT ... = AT SIGHT', ':44F: PORT OF DISCHARGE = CAT LAI PORT, VIETNAM',
 ':45A: DESCRIPTION OF GOODS AND/OR SERVICES', '  [45A-1] + COMMODITY: WASTE PAPER TEST GRADE', ':46A: DOCUMENTS REQUIRED', '  [46A-1] 1.SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS ISSUED BY THE BENEFICIARY.', '  [46A-6] '+insQ,
 ':47A: ADDITIONAL CONDITIONS', '  [47A-3] 3. ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE.', '  [47A-8] 8. +/-10PCT IN TOTAL QUANTITY AND AMOUNT ARE ACCEPTABLE.', ':71D: CHARGES = ALL CHARGES ARE FOR BENEFICIARY'].join('\n');
const rec={schema:'lc_read/1', contract:'LRS-2699TS1', lc_no:'TESTLC2699', issue_date:'2026-10-08', applicant:{name:'SAMPLE BUYER CO'}, beneficiary:{name:'SAMPLE SELLER'}, amount:{currency:'USD', number:1000},
 docs_46A:[{doc_type:'IV', loc:'46A-1', quote:'1.SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS ISSUED BY THE BENEFICIARY.'}, {doc_type:'INS', loc:'46A-6', quote:insQ}],
 conditions_47A:[{no:'47A-3', quote:'3. ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE.'}, {no:'47A-8', quote:'8. +/-10PCT IN TOTAL QUANTITY AND AMOUNT ARE ACCEPTABLE.'}]};
let req=null;
if(LIB){ req=LIB.buildRequirements(rec, txt, {});
  console.log('R1 서류별 · 47A 풀기 · 예외');
  const G=DOC.reqGroups(req), doc=k=>(G.find(g=>g.doc===k)||{rows:[]}).rows;
  ok(G.map(g=>g.doc).indexOf('IV')>=0&&G.map(g=>g.doc).indexOf('INS')>=0,'書類ごとの まとまり (IV · INS …)',G.map(g=>g.doc));
  ok(doc('IV').some(r=>r.topic==='all_docs_lc'&&r.how==='all')&&!doc('INS').some(r=>r.topic==='all_docs_lc'),'47A 「全書類 · B/L と保険は除く」 = IV にあり · INS になし');
  ok(doc('INS').every(r=>r.quote&&(LIB.quoteIn(r.quote, txt)||r.source.startsWith(':'))),'行 = 原文の引用つき');
  console.log('R2 配分率 · 未配分');
  ok(req.coverage.rate===100&&req.done&&!req.coverage.unassigned.length,'全条項 配分 (100 %)',req.coverage);
  const r2=LIB.buildRequirements(rec, txt+'\n:99Z: UNKNOWN = X', {}); ok(r2.coverage.unassigned.indexOf(':99Z')>=0&&!r2.done,'配れない条項 = 未配分 · 判読 終わらない',r2.coverage);
  console.log('R4 職員の確認');
  const iv=req.rows.find(r=>r.topic==='goods_name');
  ok(DOC.reqNoteCheck(iv, txt, {row:iv.id, kind:'fix', value:'WASTE PAPER TEST GRADE'}).apply===true,'L/C の字にある直し = 反映候補');
  const bad=DOC.reqNoteCheck(iv, txt, {row:iv.id, kind:'fix', value:'ANOTHER GRADE'}); ok(bad.apply===false&&bad.why===DOC.V41.NOT_LC,'L/C 原文と違う直し = 反映 0 · 表示',bad);
  ok(DOC.reqNoteCheck(iv, txt, {row:iv.id, kind:'ok'}).apply===false,'OK = 記録だけ');
  const st=DOC.reqNoteState([{by:'a@example.test', at:'2026-11-29T01:00:00Z', items:[{row:'R001', kind:'fix', value:'x'}]}, {by:'b@example.test', at:'2026-11-29T02:00:00Z', items:[{row:'R001', kind:'ok'}]}]);
  ok(st.R001.kind==='ok'&&st.R001.by==='b@example.test','同じ行の確認 = 一番新しいもの');
  console.log('R7 鎖');
  const ci=DOC.chainReqItems(req); ok(ci.length&&ci.every(x=>/^req:R\d{3}$/.test(x.id))&&DOC.V40.ORDER[0]==='req'&&DOC.V40.STAGE_JA.req,'鎖の 「L/C 要件」 列 = 要件の行 (先頭の列)');
}
console.log('R4 쓰기 = 새 파일 · 정해진 이름만');
const OR=DOC.OUT_ROOT, okW=p=>{ try{ return DOC.guardOut(p)===true; }catch(e){ return false; } };
ok(okW(OR+'lc_req_notes/LRS-2699TS1_20261129T010203Z_ab12.json')&&okW(OR+'lc_req/LRS-2699TS1_20261129T010203Z.json'),'確認 · 要件の置き場 = 決まった名前');
ok(!okW(OR+'lc_req_notes/x.json')&&!okW(OR+'lc_req/LRS-2699TS1.json')&&!okW('古紙/LC/_READ/LRS-2699TS1.json'),'違う名前 · _READ = 禁止');
ok(!/spPut\([^)]*V36\.READ_DIR/.test(fnSrc('reqNoteSave')+fnSrc('reqBuildFor')+fnSrc('insTabAfter')+fnSrc('insRender')),'v0.41 の新しい関数は _READ に書かない');
ok(DOC.V41.READ_OK.test('lc_read/1')&&DOC.V41.READ_OK.test('lc_read/2')&&!DOC.V41.READ_OK.test('lc_read/3'),'_READ = lc_read/1 · /2 どちらも読む');

console.log('I1 v1.8 기능 (나라 · 대리점 · ICC · JPY · Thence · 중복 · 배지)');
ok(DOC.insCountry('BUSAN, KOREA')==='KOREA'&&DOC.insCountry('CAT LAI')==='VIETNAM'&&DOC.insCountry('JAKARTA')==='INDONESIA'&&DOC.insCountry('LAT KRABANG')==='THAILAND'&&DOC.insCountry('X','VIETNAM')==='VIETNAM','detectCountryFromPod (POD · 国)');
const dk=DOC.insDefaults('KOREA'), dka=DOC.insDefaults('KOREA','A'), dv=DOC.insDefaults('VIETNAM'), dt=DOC.insDefaults('THAILAND');
ok(dk.icc==='C'&&dk.local==='ANY CONVEYANCE'&&dka.local==='LAND CONVEYANCE'&&dv.icc==='A'&&dv.local==='LAND CONVEYANCE'&&dt.icc==='C'&&dt.thencePod,'applyCountryDefaults (韓国 C · A = LAND · ベトナム A · タイ C · Thence = POD)');
ok(DOC.V41.INS.AGENTS.VIETNAM&&DOC.V41.INS.AGENTS.THAILAND&&DOC.V41.INS.AGENTS.INDONESIA,'代理店 VIETNAM · THAILAND · INDONESIA');
ok(DOC.V41.INS.ICC.C==='INSTITUTE CARGO CLAUSES (C)'&&/EXCLUDING/.test(DOC.V41.INS.ICC.A),'ICC(C) = 除外条件なし · ICC(A) = 除外条件');
ok(DOC.insFmt(3063000,'JPY')==='¥3,063,000'&&DOC.insFmt(1234.5,'USD')==='USD 1,234.50','fmtCurrency (JPY)');
const pT=DOC.insPlan({country:'THAILAND', pod:'LAT KRABANG, THAILAND', podCands:['LAT KRABANG, THAILAND'], items:[{productname:'TEST GRADE', bales:10, nwKg:10000}], iv:'TEST2699-01'});
ok(pT.s2.find(f=>f.key==='thence').value==='LAT KRABANG, THAILAND','タイ Thence to = POD');
console.log('I1 v2.2 · v2.3 직원 요청 (TOTAL · POD 후보 · 품명 · L/C 없음)');
const gh=DOC.insGoodsHead([{productname:'A GRADE', bales:5, nwKg:5000},{productname:'B GRADE EX JAPAN', bales:3, nwKg:2500}]);
ok(gh.lines.length===3&&gh.lines[2]==='TOTAL 8BALES, 7.50MT'&&gh.lines[0]==='A GRADE EX JAPAN, 5BALES, 5.00MT'&&gh.lines[1].indexOf('EX JAPAN EX')<0,'多品目 TOTAL · EX JAPAN 1 回',gh.lines);
const gm=DOC.insGoodsHead([{productname:'', bales:0, nwKg:0}]); ok(gm.miss&&/PRODUCT NAME MISSING/.test(gm.lines[0])&&/XXBALES, XX\.XXMT/.test(gm.lines[0]),'品名なし = 目印 (WASTE PAPER で代替しない)');
const pp=DOC.insPodPick(['HAIPHONG PORT, VIETNAM','CAT LAI PORT, VIETNAM'],'CAT LAI'); ok(pp.pick==='CAT LAI PORT, VIETNAM'&&!pp.warn,'POD 候補 = Booking の POD を語として含む');
ok(DOC.insPodPick(['HAIPHONG'],'CAT LAI').warn&&DOC.insPodPick([],'CAT LAI').warn===DOC.V41.INS.POD_NONE,'POD が候補にない · S/I に POD なし = 警告');
const pn=DOC.insPlan({country:'VIETNAM', pod:'CAT LAI', items:[{productname:'X', bales:1, nwKg:1000}], iv:'T', lcNo:'TESTLC2699'}); ok(pn.warn.indexOf(DOC.V41.INS.NO_LC)>=0,'L/C の要件がない = 表示 (LC 未検出)');
ok(/S\.ins\[iv\]&&!S\.ins\[iv\]\.err/.test(fnSrc('insTabAfter'))&&/S\.ins\[iv\]=\{cif:/.test(fnSrc('insTabAfter')),'再検索 = 前の表示を残さない (Invoice ごと)');

if(req){
  console.log('I2 · I3 · I4 신청 화면 대응표 · Goods · 대리점');
  const P=DOC.insPlan({req, country:'VIETNAM', pod:'CAT LAI PORT, VIETNAM', podCands:['CAT LAI PORT, VIETNAM'], items:[{productname:'WASTE PAPER TEST GRADE', bales:20, nwKg:20000}], iv:'TEST2699-01', vessel:'TEST VESSEL', etd:'2026年11月30日', pol:'TOKYO', lcNo:'TESTLC2699', cif:1000, currency:'USD'});
  const f=k=>[].concat(P.s1,P.s2,[P.goods,P.amount]).find(x=>x.key===k);
  ok(f('cond').value.split('\n')[0]==='INSTITUTE CARGO CLAUSES (A)'&&P.map.some(m=>m.field==='cond'&&/ICC 2009/.test(m.note)),'Conditions = 欄の固定文 · L/C 原文との違いを表に');
  ok(f('ratio').value==='110 %'&&/PLUS 10PCT/.test(f('ratio').src),'付保率 = L/C から');
  ok(f('claim').value==='DESTINATION','Claim payable at = 既定 (L/C に支払地の語がない時)');
  const G=f('goods').value;
  ok(!/INSTITUTE CARGO CLAUSES A \(ICC 2009\)/.test(G)&&!/FULL CIF VALUE PLUS 10PCT/.test(G),'専用の欄がある要素 (ICC A · 付保率) = Goods に繰り返さない',G);
  ok(/INSTITUTE WAR CLAUSES/.test(G)&&/WAREHOUSE \(ADDRESS: 1 TEST ROAD/.test(G)&&/IRRESPECTIVE OF PERCENTAGE/.test(G),'専用の欄がない要素 (WAR · 倉庫まで · 免責歩合) = Goods に L/C 原文のまま',G);
  ok(!/BLANK ENDORSED/.test(G)&&!/FULL SET/.test(G)&&!/ORIGINAL FOLDS/.test(G),'書類の名前 · 通数 · BLANK ENDORSED = Goods から外す',G);
  ok(!/TESTLC2699/.test(G),'47A 「保険証は L/C 番号 除く」 = Goods に L/C 番号を入れない',G);
  ok(!/TEST CITY, VIETNAM/.test(G.replace(/WAREHOUSE \(ADDRESS:[^)]*\)/,''))&&P.todo.some(t=>t.kind==='agent'&&/TEST CITY, VIETNAM/.test(t.text)),'代理店 = Goods に住所を書かない · 「申請時に代理店表示を依頼」',P.todo);
  ok(P.todo.some(t=>t.kind==='doc'&&/BLANK ENDORSED/.test(t.text)),'BLANK ENDORSED = 書類で対応');
  ok(/^WASTE PAPER TEST GRADE EX JAPAN, 20BALES, 20\.00MT/.test(G),'Goods の頭 = 品名 · 梱包 · 重量');
  ok(f('amount').value==='USD 1,100.00','保険金額 = CIF × 付保率');
  ok(f('ship').value==='TEST VESSEL'&&f('sail').value==='2026年11月30日'&&f('to').value==='CAT LAI PORT, VIETNAM'&&f('thence').value===DOC.V41.INS.THENCE,'② 本船 · 航路');
  ok([].concat(P.s1,P.s2,[P.goods,P.amount]).every(x=>x.st===DOC.V41.INS.ST_OK||x.st===DOC.V41.INS.ST_Q||(x.key==='policy'&&DOC.V49616&&x.st===DOC.V49616.ST_NG)),'状態 = 確定 / 不明 だけ (v0.49.6.16 R60: Open Policy No. の設定なし = ✗ · v49616.js)');
  const dup=DOC.insPlan({req, country:'VIETNAM', pod:'CAT LAI', items:[{productname:'X', bales:1, nwKg:1000}], iv:'T', po:'PO1', vo:'PO1'}); ok((dup.goods.value.match(/PO1/g)||[]).length===1,'L/C · PO · VO の重複を防ぐ (v1.8)');
}
console.log('화면 연결');
ok(/case 'ins': return insTabHtml\(r\)/.test(HTML)&&/if\(S\.curTab==='ins'\) insTabAfter\(r\);/.test(HTML),'保険タブ = 新しい画面 (下に 前の状態 · D-04 への近道)');
ok(/reqAfter\(r\.id\)/.test(HTML)&&/function reqHtml\(/.test(HTML)&&/data-reqok/.test(fnSrc('reqHtml'))&&/data-reqfix/.test(fnSrc('reqHtml')),'S/I タブ = 「書類別の要件」 · OK / 直す');
ok(/reqBuildFor\(c, fin, lcText, say\)|reqMake\(fin, lcText, say\)/.test(fnSrc('lcReadNow')),'新しい L/C を読んだ時 = 要件も作る (v0.41 試験の置き場 → v0.42 _READ)');
ok(!/sendMail|\/send\b/.test(fnSrc('reqNoteSave')+fnSrc('insRender')+fnSrc('insTabAfter')),'メール 0');
ok(!/dvWrite|dvPatch|dvPost/.test(fnSrc('insTabAfter')+fnSrc('insRender')+fnSrc('reqNoteSave')+fnSrc('reqBuildFor')),'COMPASS 書き込み 0');

console.log('v0.40 ↔ v0.41 — 쓰기 함수 같음');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','52f8ed3:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','06482b1:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })())   /* v0.42: この版の commit と比べる (後の版の変化は 後の版の試験) */, changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:guardOut','doc-app:renderIv','doc-app:ivTabHtml','doc-app:renderCt','doc-app:readLcJson','doc-app:aclFetchCompass','doc-app:flowTabAfter','doc-app:blCheckIv','doc-app:lcReadNow'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = 門番 1 줄 · タブ連結 · lc_read/2 を読む · L/C 読み取り後の要件 만 ('+changed.length+')',{changed,gone});
  ['siWrite','siWrite0','dvWrite','siExecute','siEditField','siRecommend','saveDo','ptSave','lgOpen','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun'].forEach(n=>ok(b['doc-app:'+n]&&b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','siPlan','ttRecommend','blkList','blkRun','judgeIv','todoRow','aclMailDraft'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n));
  const g=b['doc-core:guardOut'].replace("    if(!save&&guardReq(p)) return true;   // v0.41: doc_tool/lc_req/ · lc_req_notes/ = 決まった名前の新規だけ\n",''); ok(g===a['doc-core:guardOut'],'guardOut = v0.40 + 1 줄 (要件 · 確認の置き場)');
  const bc=s=>s.split('DOC.V41.READ_OK.test(j.schema)').join("j.schema==='lc_read/1'").split('!DOC.V41.READ_OK.test(j.schema)').join("j.schema!=='lc_read/1'");
  ['aclFetchCompass','blCheckIv','readLcJson'].forEach(n=>ok(bc(b['doc-app:'+n])===a['doc-app:'+n]||bc(b['doc-app:'+n]).replace('!j.schema===\'lc_read/1\'',"j.schema!=='lc_read/1'")===a['doc-app:'+n],'같음 = '+n+' (lc_read/2 を読む 1 곳 빼고)'));
} else ok(false,'52f8ed3 없음');
ok(!/@(?!example\.test)[a-z0-9-]+\.(?:com|jp|co\.kr|vn|id)\b/i.test(fs.readFileSync(__filename,'utf8').replace(/@example\.test/g,'')),'가짜 값 (example.test)');
console.log((fail?'FAIL':'PASS')+' v41 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
