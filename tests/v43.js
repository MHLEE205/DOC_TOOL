/* v0.43 시험 (지시서 THOR_43 · N93 · N95 · N98) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v43.js [html]
   D1 버튼 (자동 0) · D2 보험 CHECK-34 ~ 42C 각각 + 보험 탭 추천과 차이 · D3 당사 서류 ↔ B/L · 보험 · D4 요건 문구 · D5 통수 표 · D6 요약 · 鎖 fd 열 / v0.42 ↔ v0.43 쓰기 함수 같음 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[3-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[3-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.43 · 푸터');

console.log('D1 버튼 · 자동 0');
{ const H65=require('./r96s').html(HTML);   /* v0.49.6.65 (R96S · #108): FD タブを開くと 自動 (fdAuto65 · 鎖 0) — 새 규칙 = v49665.js · 여기는 R96S 를 되돌린 꼴 */ ok((H65.match(/fdcRun\(/g)||[]).length===2&&/data-fdc/.test(fnSrc('fdcHtml'))&&/fdcRun\(b\.dataset\.fdc\)/.test(H65),'FD チェック = 버튼에서만 (fdcRun 부르는 곳 1 + 정의 1)'); }
ok(/_FD\(\?:\[ _\]\?/.test(fnSrc('fdcRun'))&&/TO\[ _\]\?BANK/.test(fnSrc('fdcRun')),'대상 = {IV}_FD.pdf · 없으면 TO BANK');
ok(/fdcHtml\(r\.iv\)/.test(fnSrc('fdTabHtml')),'FD 탭에 「FD チェック」');
const run=fnSrc('fdcRun'); ok(!/spPut|dvWrite|graphMail|siWrite/.test(run)&&/chainUpdate\(iv, 'fd'/.test(run),'쓰기 = 鎖 fd 열 (chainUpdate) 만 · Invoice 폴더 · COMPASS · 메일 0');

console.log('頁の種類');
ok(DOC.fdcPageType('COMMERCIAL INVOICE\nINVOICE NO NAA2699-01')==='IV'&&DOC.fdcPageType('PACKING LIST\nNET WEIGHT')==='PL'&&DOC.fdcPageType('BILL OF LADING\nCONSIGNEE TO ORDER')==='BL'&&DOC.fdcPageType('MARINE CARGO INSURANCE POLICY\nASSURED SAMPLE BANK')==='INS'&&DOC.fdcPageType("BENEFICIARY'S CERTIFICATE\nWE HEREBY")==='BENE'&&DOC.fdcPageType('CERTIFICATE OF ORIGIN')==='CO'&&DOC.fdcPageType('QUANTITY AND QUALITY CERTIFICATE')==='QQ','頁の題 → 種類');
ok(DOC.fdcDate('SAILING ON OR ABOUT 05 DEC 2026')==='2026-12-05'&&DOC.fdcDate('DEC. 5, 2026')==='2026-12-05'&&DOC.fdcDate('2026/12/05')==='2026-12-05'&&DOC.fdcShip('TEST STAR 0JT1S')==='TEST STAR'&&DOC.fdcShip('M/V TEST STAR V.012W')==='TEST STAR','日付の形 · 船名 (航海番号を除く)');

console.log('D2 保険証 CHECK-34 ~ 42C');
const req={lc_no:'TESTLC0043', rows:[
  {id:'R001', source:'46A-3', topic:'ins_amount', quote:'FOR 110 PCT OF INVOICE VALUE', check:'value', severity:'相違', docs:['INS']},
  {id:'R002', source:'46A-3', topic:'ins_clause', quote:'INSTITUTE CARGO CLAUSES (A)', check:'has_text', severity:'相違', docs:['INS']},
  {id:'R003', source:'46A-3', topic:'ins_claims', quote:'CLAIMS PAYABLE IN TEST CITY', expect:['TEST CITY'], check:'has_text', severity:'相違', docs:['INS']},
  {id:'R004', source:'46A-3', topic:'ins_currency', quote:'IN THE CURRENCY OF THE CREDIT', expect:['USD'], check:'has_text', severity:'相違', docs:['INS']},
  {id:'R005', source:'46A-3', topic:'ins_agent', quote:'AGENT LOCATED IN TEST CITY', expect:['TEST CITY'], check:'has_text', severity:'相違', docs:['INS']},
  {id:'R006', source:'46A-3', topic:'ins_endorse', quote:'ENDORSED IN BLANK', check:'format', severity:'相違', docs:['INS']},
  {id:'R007', source:'46A-3', topic:'ins_orig_count', quote:'INDICATING NUMBER OF ORIGINAL', expect:['ORIGINAL'], check:'has_text', severity:'相違', docs:['INS']},
  {id:'R008', source:'46A-3', topic:'ins_assured', quote:'MADE OUT TO THE ORDER OF SAMPLE BANK', expect:['SAMPLE BANK'], check:'has_text', severity:'相違', docs:['INS']},
  {id:'R009', source:'46A-1', topic:'count:IV', quote:'SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS', expect:{original:3}, check:'count', severity:'相違', docs:['IV']},
  {id:'R010', source:'46A-1', topic:'iv_show:LC NO AND DATE', quote:'LC NO AND DATE', expect:['TESTLC0043','2026-11-06'], check:'has_text', severity:'相違', docs:['IV']},
  {id:'R011', source:'46A-2', topic:'count:BL', quote:'FULL SET 3/3', expect:{original:3, set_of:3}, check:'count', severity:'相違', docs:['BL']},
  {id:'R012', source:'46A-4', topic:'bene_wording', quote:"BENEFICIARY'S CERTIFICATE CERTIFYING THAT COPIES HAVE BEEN SENT", expect:{certify:'COPIES OF DOCUMENTS HAVE BEEN SENT TO THE APPLICANT'}, check:'has_text', severity:'相違', docs:['BENE']},
  {id:'R013', source:'47A-1', topic:'extra_copy_issuing', quote:'ADDITIONAL COPY', check:'count', severity:'相違', docs:['SET']},
  {id:'R014', source:'46A-5', topic:'count:CO', quote:'CERTIFICATE OF ORIGIN IN 1 ORIGINAL AND 2 COPIES', expect:{original:1, copy:2}, check:'count', severity:'相違', docs:['CO']},
  {id:'R015', source:'46A-1', topic:'po_contract_no', quote:'CONTRACT NUMBER (SAMPLE-1)', expect:['SAMPLE-1'], check:'has_text', severity:'相違', docs:['IV']}],
  by_doc:{INS:['R001','R002','R003','R004','R005','R006','R007','R008'], IV:['R009','R010','R015'], BL:['R011'], BENE:['R012'], CO:['R014'], SET:['R013']},
  bl_form:{type:'OBL', allow:['OBL'], originals:3, set_of:3, copies:null, status:'確定', label:'B/L (OBL)'}};
const F=o=>{ const f={}; Object.entries(o).forEach(([k,v])=>{ f[k]=Array.isArray(v)?{diff:v}:{v}; }); f.remarks={v:'', both:['','']}; return f; };
const good=F({amount:'USD 1,210.00', currency:'USD', conditions:'INSTITUTE CARGO CLAUSES (A)', exclusions:'', claims_payable_at:'TEST CITY IN THE CURRENCY OF THE CREDIT', claims_currency:'', agent:'SAMPLE SURVEY CO., 1 TEST ROAD, TEST CITY', originals:'2 (TWO)', assured:'TO THE ORDER OF SAMPLE BANK', sailing:'ON OR ABOUT DEC 05, 2026', voyage_from:'TOKYO, JAPAN', voyage_to:'TEST PORT', vessel:'TEST STAR 0JT1S'});
const ctx={req, ivAmount:1100, ivCurrency:'USD', blOnBoard:'05 DEC 2026', ivDate:'2026-12-05', pol:'TOKYO, JAPAN', pods:['TEST PORT'], vessels:{COMPASS:'TEST STAR 0JT1S'}};
const G=DOC.fdcIns(good, ctx), g=id=>G.find(x=>x.id===id)||{};
ok(['INS34','INS35','INS36','INS37','INS40','INS41','INS42','INS42A','INS42B','INS42C'].every(id=>g(id).ok===true),'모두 맞는 보험증 = ✓ (34 금액 · 35 ICC · 36 支払地 · 37 代理店 · 40 通数記載 · 41 被保険者 · 42 通貨 · 42A 日付 · 42B 航路 · 42C 船名)',G.filter(x=>x.ok!==true).map(x=>x.id+':'+x.why));
ok(g('INS38').ok===null&&/裏面/.test(g('INS38').why)&&g('INS39').ok===null&&/数えません/.test(g('INS39').why),'38 裏書 = 裏面 (目で確認) · 39 原本 = 数えない (D5)');
const bad=(k,v,id)=>DOC.fdcIns(F(Object.assign({}, Object.fromEntries(Object.entries(good).filter(([x])=>x!=='remarks').map(([x,y])=>[x,y.v])), {[k]:v})), ctx).find(x=>x.id===id);
ok(bad('amount','USD 1,200.00','INS34').ok===false,'34 金額 < Invoice × 110 % = ✗');
ok(bad('conditions','INSTITUTE CARGO CLAUSES (C)','INS35').ok===false,'35 L/C (A) · 証券 (C) = ✗');
{ const x=bad('exclusions','EXCLUDING THE RISKS FROM RAIN','INS35'); ok(x.ok===false&&x.minor===true,'35 除外特約 = △ (D-01 RULE-16 WARN)',x); }
ok(bad('claims_payable_at','DESTINATION','INS36').ok===false,'36 支払地が L/C と違う = ✗');
ok(bad('agent','','INS37').ok===false,'37 代理店なし = ✗');
ok(bad('originals','','INS40').ok===false,'40 発行通数の記載なし = ✗ (L/C が求める時)');
ok(bad('assured','LEENEAR CORPORATION','INS41').ok===false,'41 被保険者 ≠ L/C の銀行 = ✗');
ok(bad('currency','JPY','INS42').ok===false,'42 通貨 ≠ Invoice = ✗');
ok(bad('sailing','ON OR ABOUT DEC 07, 2026','INS42A').ok===false,'42A Sailing ≠ B/L On Board = ✗');
ok(bad('voyage_to','OTHER PORT','INS42B').ok===false,'42B 揚地が違う = ✗');
ok(bad('vessel','OTHER SHIP 1A','INS42C').ok===false,'42C 船名が違う = ✗');
{ const x=DOC.fdcIns(F({amount:['USD 1,210.00','USD 1,201.00'], currency:'USD', conditions:'INSTITUTE CARGO CLAUSES (A)', vessel:'TEST STAR'}), ctx).find(x=>x.id==='INS34'); ok(x.ok===null&&/2 回/.test(x.why),'2 回の判読が違う = 不明',x); }
ok(DOC.fdcIns(null, ctx)[0].ok===null,'保険証なし = 不明');
{ const plan={s1:[{key:'cond', value:'INSTITUTE CARGO CLAUSES (C)'},{key:'claim', value:'TEST CITY'}]}; const x=DOC.fdcIns(good, Object.assign({}, ctx, {plan})).find(x=>x.id==='INSPLAN'); ok(x&&x.ok===false&&x.minor&&/条件/.test(x.why),'保険タブの推薦と違う = △',x); }

console.log('D3 당사 서류 ↔ B/L · 보험');
const T={IV:'COMMERCIAL INVOICE\nOMG\nTEST STAR 0JT1S\nTOKYO, JAPAN TO TEST PORT\nL/C NO. TESTLC0043\nHS CODE 4707 30 00', PL:'PACKING LIST\nOMG TSTU1234567 S0001 20 BALES 24,000.000 KGS\nTEST STAR\nTOKYO TEST PORT\nTESTLC0043',
  BL:'BILL OF LADING\nTEST STAR 0JT1S\nTOKYO, JAPAN\nTEST PORT\nOMG\nTSTU1234567 S0002 20 BALES 24,000 KGS\nHS CODE 4707 30', INS:'TEST STAR\nOMG\nTESTLC0043'};
const X=DOC.fdcCross({vessel:'TEST STAR 0JT1S', pol:'TOKYO, JAPAN', pod:'TEST PORT', goods:['OMG'], containers:['TSTU1234567'], seals:['S0001'], bales:20, gw:24000, lcNo:'TESTLC0043', lcOnIns:true, hsLc:'4707 30 00'}, T), x=id=>X.find(r=>r.id===id)||{};
ok(x('x_vessel').ok===true&&x('x_goods0').ok===true&&x('x_cn0').ok===true&&x('x_bales').ok===true&&x('x_gw').ok===true,'같은 값 = ✓ (船名 · 品名 · コンテナ · 梱包数 · 重量 — 24,000.000 = 24000)',X.map(r=>r.id+':'+r.ok));
ok(x('x_seal0').ok===false&&/B\/L/.test(x('x_seal0').why),'シール B/L 에 없음 = ✗ (どの書類か)',x('x_seal0'));
ok(x('x_hs_BL').ok===false&&/桁が足りない/.test(x('x_hs_BL').why)&&x('x_hs_IV').ok===true,'HS = L/C 桁 (N103) — B/L 「4707 30」 = ✗ · IV ✓',[x('x_hs_BL'),x('x_hs_IV')]);
ok(x('x_lc').ok===true&&/INS/.test(x('x_lc').got),'L/C 番号 = IV · PL · 保険証 (保険証除外でない時)');

console.log('D4 당사 서류 문구');
const D4=DOC.fdcDocReq(req, {IV:'COMMERCIAL INVOICE TESTLC0043 2026-11-06 CONTRACT NUMBER SAMPLE1', BENE:"BENEFICIARY'S CERTIFICATE WE CERTIFY THAT COPIES OF DOCUMENTS HAVE BEEN SENT TO THE APPLICANT", CO:''}), d=id=>D4.find(r=>r.id===id)||{};
ok(d('d_IV_R010').ok===true&&d('d_BENE_R012').ok===true,'요건 문구 있음 = ✓ (L/C 번호 · 날짜 · 受益者証明 문)',D4);
ok(d('d_IV_R015').ok===false&&d('d_IV_R015').minor===true&&/表記: 空白/.test(d('d_IV_R015').why),'띄어쓰기만 = △ (N106)',d('d_IV_R015'));
ok(!D4.some(r=>/R009|R014/.test(r.id)),'통수 줄 = D4 아님 (D5 표)');
{ const s=DOC.fdcDocReq(req, {IV:''}).find(r=>r.id==='d_IV_R010'); ok(s.ok===null&&/スキャン/.test(s.why),'글자 없는 頁 (スキャン) = 不明 · 目で確認',s); }

{ const rq=Object.assign({}, req, {rows:req.rows.concat([{id:'R020', source:'47A-9', topic:'ai', by:'ai', quote:'EVERY DOCUMENT PRESENTED MUST SHOW L/C NUMBER AND ISSUING DATE', expect:['L/C number','L/C issuing date'], check:'has_text', severity:'相違', docs:['PL']}]), by_doc:Object.assign({}, req.by_doc, {PL:['R020']})});
  const r=DOC.fdcDocReq(rq, {PL:'PACKING LIST L/C NO. TESTLC0043'}).find(x=>x.id==='d_PL_R020'); ok(r&&r.ok===true&&r.want==='TESTLC0043','AI の置き字 「L/C number」 = 実際の L/C 番号 · 「issuing date」 は見ない',r); }
console.log('D5 통수 · D6 요약');
const C=DOC.fdcCounts(req); ok(C.some(c=>c.doc==='IV'&&c.text==='原本 3')&&C.some(c=>c.doc==='BL'&&/原本 3\/3/.test(c.text))&&C.some(c=>c.doc==='CO'&&c.text==='原本 1 + 写し 2')&&C.some(c=>c.doc==='SET'),'銀行提出の通数 표 (IV 原本 3 · B/L OBL 3/3 · C/O 原本 1 + 写し 2 · 発行銀行用の写し)',C);
const s=DOC.fdcSummary([{ok:true},{ok:false},{ok:false,minor:true},{ok:null}]); ok(s.n===3&&s.ok===1&&s.ng===1&&s.minor===1&&s.unk===1&&DOC.fdcSumText(s)==='必須 3 中 1 ✓ · ✗ 1 · △ 1 · 不明 1','D6 「必須 n 中 n ✓ · ✗ k · △ m」');
ok(/FD:'FD チェック/.test(HTML)&&/'C5','FD'\]/.test(HTML),'鎖 「チェックの流れ」 에 FD 줄');

console.log('M3 スキャン B/L の 表現だけ');
{ const it={id:'consignee', pos:'con', want:'TO THE ORDER OF SAMPLE BANK, TEST CITY'}; ok(DOC.blkAiMinor(it,'TO ORDER OF SAMPLE BANK,TEST CITY',false)==='','AI の引用 「TO ORDER OF」 = △ にしない (v0.48.6 결정 #19 · 文字の B/L と同じ規則 · ✗)');
  ok(DOC.blkAiMinor({id:'notify', pos:'ntf', want:'SAMPLE CO, EMAIL OLS@EXAMPLE.TEST'},'SAMPLE CO, EMAILOLS@EXAMPLE.TEST',false)==='space','AI の引用 空白だけ = △ 表記: 空白');
  ok(DOC.blkAiMinor({id:'x', pos:'con', want:'SAMPLE BANK, 9TH FLOOR'},'SAMPLE BANK, 9TH FL',false)===''&&DOC.blkAiMinor({id:'x', pos:'con', want:'SAMPLE BANK, 9TH FLOOR'},'SAMPLE BANK, 9TH FL',true)==='minor','FL ↔ FLOOR = S/I も FL の時だけ △ (N89 そのまま)');
ok(DOC.blkAiMinor({id:'consignee', pos:'con', want:'TO ORDER OF SAMPLE BANK PUBLIC COMPANY LIMITED, TEST CITY'},'TO ORDER OF SAMPLE BANK PUBLIC COM PANY LTD, TEST CITY',false)==='minor'&&DOC.blkAiMinor({id:'consignee', pos:'con', want:'TO ORDER OF SAMPLE BANK LIMITED, BEN TRE BRANCH'},'TO ORDER OF SAMPLE BANK LTD, BENTRE BRANCH',false)==='minor','略語 + 空白 の両方 = △ (v0.48.6: 略語 = LTD · THE の有無は ✗ なので例から外した)');
ok(DOC.blkAiMinor({id:'consignee', pos:'con', want:'TO THE ORDER OF SAMPLE BANK PUBLIC COMPANY LIMITED, TEST CITY'},'TO ORDER OF SAMPLE BANK PUBLIC COM PANY LIMITED, TEST CITY',false)==='','THE 抜け + 空白 = △ にしない (v0.48.6 결정 #19)');
ok(DOC.blkAiMinor({id:'consignee', pos:'con', want:'TO THE ORDER OF SAMPLE BANK SEOUL'},'TO THE ORDER OF SAMPLE BANK',false)===''&&DOC.blkAiMinor({id:'x', pos:'con', want:'SAMPLE BANK, 9TH FLOOR'},'SAMPLE BANK,9TH FL',false)==='','都市名がない · FL (S/I が FLOOR) = ✗ のまま');
console.log('FD 実例で見つけた 誤 ✗');
{ const c=DOC.fdcCross({hsLc:'4707 20 00 AND 4707 30 00'},{IV:'INVOICE\nHS CODE: 4707 30 00\n',BL:'B/L\nHS CODE 4707 20 00'}); ok(c.filter(x=>/^x_hs_/.test(x.id)).length===2&&c.filter(x=>/^x_hs_/.test(x.id)).every(x=>x.ok===true),'L/C の HS 候補 全部 (どれか 1 つ) = ✓',c);
  ok(/hsLc:String\(lc&&lc\.hs\|\|''\)/.test(HTML)&&!/function fdcHsPick/.test(HTML),'アプリは L/C の HS を全部渡す'); }
{ const req={lc_no:'TESTLC0001', by_doc:{IV:['r1','r2']}, rows:[{id:'r1',severity:'相違',check:'has_text',by:'ai',topic:'other',source:'47A-1',quote:'HS CODE 4707 20 FOR SOP',expect:['HS CODE 4707 20 shown for SOP goods']},{id:'r2',severity:'相違',check:'has_text',by:'ai',topic:'other',source:'47A-2',quote:'IMPORT LICENCE NO.04.TEST DATED',expect:['IMPORT LICENCE NO.04.TEST']}]};
  const d=DOC.fdcDocReq(req,{IV:'INVOICE IMPORT LICENCE NO.04.TEST'}); ok(d.length===1&&d[0].ok===true,'AI の行 = L/C の字にある期待だけ (数字があっても 説明文は見ない)',d); }
console.log('M4 規則で分かる 誤 ✗');
ok(DOC.blkParts('SAMPLE PAPER JOINT STOCK, COMPANY. ADD: SEE FIELD 47A').join('|')==='SAMPLE PAPER JOINT STOCK|COMPANY'&&DOC.blkParts('SAMPLE CO, ADD.: SEE F47A').join('|')==='SAMPLE CO'&&DOC.blkParts('SAMPLE KRAFT JOINT STOCK COMPANY, ADDRESS: AS PER FIELD 47A').join('|')==='SAMPLE KRAFT JOINT STOCK COMPANY','「ADD: SEE FIELD 47A」 = 47A を見よ の印 → 部分にしない');
ok(DOC.blkParts('0000000001 HEX 001/TEST HEX SECURITY DEPOSIT NUMBER HEX SAMPLE PAPER CORPORATION HEX TEST PARK, TEST CITY HEX TEL +00 000 0001 HEX').join('|')==='0000000001|001/TEST|SAMPLE PAPER CORPORATION|TEST PARK|TEST CITY|TEL +00 000 0001'&&DOC.blkParts('HEXAGON PAPER CO').join('|')==='HEXAGON PAPER CO','L/C の 「HEX」 = # の区切り (SWIFT) · HEXAGON は そのまま');
ok(DOC.blkAiMinor({id:'notify', pos:'ntf', want:'SAMPLE PAPER JOINT STOCK, COMPANY. ADD: SEE FIELD 47A'},'SAMPLE PAPER JOINT STOCK COMPANY #ADD : LOT 1, TEST PARK',false)===''&&DOC.blkParts('SAMPLE BANK, SEOUL').length===2,'47A の印のほかは 今まで通り');
ok(['PO(TEST0001).pdf','PO(TEST0001)_3本.pdf','ORIGINAL - FREE TIME CERT TEST01.pdf','[DR訂正依頼 IV TEST].pdf'].every(n=>DOC.V43.NOT_BL.test(n))&&!['TEST2601-01_DRAFT.pdf','TEST2601-01_FRT MEMO.pdf','TEST0001_BillOfLading.pdf','POSCO_DRAFT.pdf'].some(n=>DOC.V43.NOT_BL.test(n))&&/DOC\.V43\.NOT_BL\.test/.test(fnSrc('blChkFiles')),'B/L でない PDF (PO · FREE TIME CERT · 訂正依頼) は Draft にしない');
{ const its=[{id:'si1',cls:'C1',ok:false,want:'FAX +00 000 1111'},{id:'si2',cls:'C1',ok:false,want:'TEL +00 000 2222'},{id:'con',cls:'C1',pos:'con',ok:false,want:'SAMPLE BANK'},{id:'si3',cls:'C1',ok:false,want:'AS PER SALES ORDER NO. 1'}];
  const reps=[[{id:'si1',quote:'TEL +00 000 2222 FAX +00 000 1111'},{id:'si2',quote:'X'},{id:'con',quote:'SAMPLE BANK TEL +00 000 2222'},{id:'si3',quote:'AS PER ORDER NO. 1'}],[{id:'si1',quote:'FAX +00 000 1111'},{id:'si2',quote:'Y'},{id:'con',quote:'OTHER'},{id:'si3',quote:'AS PER ORDER NO. 1'}]];
  DOC.blkOtherQuote(its, reps);
  ok(its[1].ok===false&&its[1].minor===true&&/1 回/.test(its[1].why)&&/目で確認/.test(its[1].why),'別の項目の AI 引用 1 回だけ = △',its[1]);
  ok(its[2].ok===false&&!its[2].minor&&its[3].ok===false&&!its[3].minor,'位置のある項目 · 字が違う (SALES ORDER ↔ ORDER) = ✗ のまま');
  const its2=[{id:'a',cls:'C1',ok:false,want:'HS CODE 0000.00'},{id:'b',cls:'C1',ok:false,want:'X'}]; DOC.blkOtherQuote(its2,[[{id:'b',quote:'HS CODE 0000.00'}],[{id:'b',quote:'WASTE HS CODE 0000.00'}]]); ok(its2[0].ok===true&&/2 回/.test(its2[0].why),'2 回とも別の引用にある = ✓'); }
ok(/DOC\.blkOtherQuote\(its, reps(?:\)|\.map)/.test(fnSrc('blChkAi')),'blChkAi (スキャン) の後に 別の引用を見る');
  ok(DOC.blkAiMinor({id:'s', want:'JPE163685'},'JPF163685',false)==='','字 · 数字が違う = ✗ のまま');
  ok(/DOC\.blkAiMinor\(r, x, rec\.siFL\)/.test(fnSrc('blChkAi'))&&/siFL, obl:!!opt\.obl/.test(fnSrc('blCheckIv')+fnSrc('blCheckIv0')),'blChkAi (スキャン) が 2 回とも 表現だけ の時 △'); }
console.log('v0.42 ↔ v0.43 — 쓰기 함수 같음');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','88be71f:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','211ce09:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })()),   /* v0.44: この版の commit と比べる */ changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-app:renderIv','doc-app:fdTabHtml','doc-app:flowTabHtml','doc-app:blChkAi','doc-app:blCheckIv','doc-app:blChkFiles'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = FD 탭 연결 · 鎖 FD 줄 · スキャン B/L の 表現だけ (M3) · B/L でない PDF · 別の引用 (M4) 만 ('+changed.length+')',{changed,gone});
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','spPut','fdRun','fdInsAi','lcReadNow'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','blkList','blkRun','judgeIv','todoRow','insPlan'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n)); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log((fail?'FAIL':'PASS')+' v43 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
