/* v0.49.6 시험 (지시서 D-00 R35 · 결정 #42 · #44) — 生成直後チェック (genCheck) · FD タブ 「D-03 をここで開く」 (管理者 · 試験)
   가짜 서류 · 가짜 L/C (TEST · example.test) · 네트워크 없음 · 메일 · 下書き 0. node v496.js [html]
   (0) 판 0.49.6 (title · CFG 1 곳) · 푸터 ✦ · r35 로 되돌리면 v0.49.5.5 (49c6282) 와 바이트 같음 · 바뀐 함수 = fdTabHtml 하나 + 새 함수만 · 쓰기 함수 바뀜 0
   (a) 다 맞는 서류 = ✗ 0  (b) IV 금액 · 단가 · L/C 번호 · 47A 決まった文字 · 수익자 · 개설의뢰인 · 가격조건
   (c) 증명서: 없음 ✗ · 제3자 = 手配 · 題 순서 ✗ · 문언 「THE」 하나 ✗ · WILL BE ↔ HAVE BEEN ✗ · SHOULD BE → HAVE BEEN △ · 안내 문장 (THIS CERTIFICATE IS NOT REQUIRED …) 빼고 비교 · 船積通知 날짜
   (d) PL 합계 · IV 와 같은 값 · 45GP △ (ISO 40ft HC) · 45FT ✗ · 서류끼리 (B/L · 본선 · 다른 IV 번호)  (e) T/T (L/C 없음) · 通関 탭 (증명서 없음) · FD_DATA (공백 빠짐)
   (f) 기록 이름 doc_tool/gencheck/{IV}_{UTC}.json = guardOut 통과 · 근거 3 칸 HTML (escape) · 카드 = 관리자만
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r37').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.1 (R37): R37 바뀜 되돌린 꼴 */
const R35=require('./r35'), acorn=require('acorn');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','49c6282:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R35.html(HTML)===OLD,'r35 로 되돌리면 v0.49.5.5 (49c6282) 와 바이트 같음');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A));
  eq(changed,['doc-app:fdTabHtml'],'바뀐 함수 = fdTabHtml (카드 한 줄) 뿐'); eq(gone,[],'없어진 함수 0');
  ok(added.every(k=>/:(gc[A-Z]\w*|genCheck\w*|genEvHtml)$/.test(k)),'새 함수 = gc* · genCheck* · genEvHtml 만',added);
  const W=['siWrite','siWrite0','dvWrite','spPut','chainUpdate','stateWrite','spPutText','spMove'], ks=Object.keys(A).filter(k=>W.includes(k.split(':')[1])||/:guard[A-Z]/.test(k));
  ok(ks.length>=10&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · chainUpdate · guard* …) 문자 그대로 ('+ks.length+')'); }

/* ── 가짜 서류 (D-03 화면 글자 꼴) ── */
const IVL=(o)=>{ o=o||{}; return ['1 ページ','COMMERCIAL INVOICE','Seller','/ Exporter','LEENEAR CORPORATION','1 TEST STREET, TOKYO, JAPAN','Buyer','/ Importer',o.buyer||'EXAMPLE PAPER CO., LTD.','2 TEST ROAD, EXAMPLE CITY','Trade Term',o.term||'CIF TESTPORT, TESTLAND',
  'L/C No.',(o.lcNo||'TLC0099')+' DATED ON '+(o.lcDate||'DEC 01, 2026'),'Shipping Mark','NO MARK','Date','2026/12/20','Invoice No','ZZZ9912-91','Contract No','TEST-2612ZZ1','Payment Term','AT SIGHT','Shipped per','TEST VESSEL 001E','B/L No.','BLTEST0001','On or about','2026/12/20','ETA','2027/01/02','From','TOKYO, JAPAN','To','TESTPORT, TESTLAND',
  'DESCRIPTION OF GOODS','Bales','Weight','(MT)','Unit Price','(US$/MT)','CIF Amount','(US$)',o.desc||'WASTE PAPER OCC','43','48.30',String(o.up||150),o.amt||'7,245.00','TOTAL','43','48.30',o.amt||'7,245.00','COUNTRY OF ORIGIN :','JAPAN'].concat(o.extra||[],['LEENEAR CORPORATION','TESTER']); };
const PLL=(o)=>{ o=o||{}; return ['1 ページ','PACKING LIST','Seller','/ Exporter','LEENEAR CORPORATION','Buyer','/ Importer','EXAMPLE PAPER CO., LTD.','L/C No.','TLC0099 DATED ON DEC 01, 2026','Invoice No','ZZZ9912-91','Shipped per','TEST VESSEL 001E','B/L No.','BLTEST0001','On or about','2026/12/20',
  'DESCRIPTION OF GOODS','Partial','NO.','Container NO.','Seal NO.','Bales','Net Weight','(MT)','Gross Weight','(MT)','Type','1','WASTE PAPER OCC','TEST0001001','S000001','21','24.10','24.20',o.t1||'40HC','2','WASTE PAPER OCC','TEST0001002','S000002','22','24.20','24.30',o.t2||'40HC',
  'TOTAL','2 Containers',String(o.bales||43),'48.30',o.gw||'48.50','COUNTRY OF ORIGIN :','JAPAN'].concat(o.extra||[],['LEENEAR CORPORATION','TESTER']); };
const CERT=(title,body,o)=>{ o=o||{}; return ['LEENEAR CORPORATION','1 TEST STREET, TOKYO, JAPAN',title,'Date: '+(o.date||'2026/12/20'),'Invoice No.: '+(o.iv||'ZZZ9912-91'),'TO: EXAMPLE PAPER CO., LTD.'].concat(body,['L/C No.: '+(o.lcNo||'TLC0099')+' DATED ON DEC 01, 2026'],o.extra||[],o.nosign?[]:['LEENEAR CORPORATION','TESTER']); };
const BENE_Q="5. BENEFICIARY'S CERTIFICATE CERTIFYING THAT COPY OF INVOICE AND PACKING LIST HAVE BEEN EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.";
const QQ_Q='3. QUANTITY AND QUALITY CERTIFICATE ISSUED BY THE BENEFICIARY IN 03 ORIGINALS.';
const FT_Q='6. CERTIFICATE ISSUED BY THE SHIPPING COMPANY OR BENEFICIARY CERTIFYING THAT AT LEAST 14 DAYS FREE TIME AT DESTINATION. THIS CERTIFICATE IS NOT REQUIRED IN CASE FREE TIME CLAUSE HAS BEEN STATED ON B/L.';
const CO_Q='4. CERTIFICATE OF ORIGIN ISSUED BY CHAMBER OF COMMERCE IN 1 ORIGINAL.';
const ROW=(id,source,topic,o)=>Object.assign({id, source, topic, when:'DOC', docs:['NONE'], check:'count', expect:{present:true}, severity:'相違', by:'code', quote:''},o||{});
const REC=(o)=>{ o=o||{}; const cls=[{key:':20', sec:'TAG', quote:'TLC0099'},{key:':31C', sec:'TAG', quote:'DEC 01, 2026'},{key:':32B', sec:'TAG', quote:'USD 10,000.'},{key:':39A', sec:'TAG', quote:'10/10'},
    {key:':50', sec:'TAG', quote:'EXAMPLE PAPER CO., LTD. / 2 TEST ROAD'},{key:':59', sec:'TAG', quote:'LEENEAR CORPORATION / 1 TEST STREET'},
    {key:'45A-1', sec:'45A', quote:'WASTE PAPER OCC 50 MT U/P USD 150/MT CIF TESTPORT, TESTLAND'},
    {key:'46A-1', sec:'46A', quote:'1. SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS'},{key:'46A-2', sec:'46A', quote:'2. PACKING LIST IN 3 ORIGINALS'},{key:'46A-3', sec:'46A', quote:QQ_Q},{key:'46A-4', sec:'46A', quote:CO_Q},{key:'46A-5', sec:'46A', quote:BENE_Q},{key:'46A-6', sec:'46A', quote:FT_Q},
    {key:'46A-7', sec:'46A', quote:'7. FULL SET OF CLEAN ON BOARD OCEAN BILL OF LADING'},
    {key:'47A-1', sec:'47A', quote:'1. ALL DOCUMENTS MUST SHOW THIS L/C NUMBER.'},{key:'47A-2', sec:'47A', quote:"2. ALL DOCUMENTS MUST MENTION 'IMPORT PERMIT NO. TEST-777'."},
    {key:'47A-3', sec:'47A', quote:'3. SHIPPED IN 45FT. CONTAINER IS UNACCEPTABLE.'}].concat(o.cls||[]);
  const rows=[ROW('R1','46A-1','count:IV',{expect:{copy:3}}),ROW('R2','46A-2','count:PL',{expect:{copy:3}}),ROW('R3','46A-3','count:QQ'),ROW('R4','46A-4','count:CO'),ROW('R5','46A-5','count:BENE'),ROW('R6','46A-6','count:CERT'),ROW('R7','46A-7','count:BL'),
    ROW('R8','47A-2','x',{check:'has_text', docs:['ALL'], expect:'IMPORT PERMIT NO. TEST-777'})];
  return {schema:'lc_read/1', lc_no:'TLC0099', issue_date:'2026-12-01', amount:{number:10000}, tolerance:{pct:10}, price_term:'CIF TESTPORT, TESTLAND', applicant:{name:'EXAMPLE PAPER CO., LTD.'}, beneficiary:'LEENEAR CORPORATION 1 TEST STREET',
    goods:[{grade:'OCC', unit_price:'USD 150/MT', quote:'WASTE PAPER OCC 50 MT U/P USD 150/MT', loc:'45A-1'}], doc_requirements:{rows, clauses:cls}}; };
const PERMIT=["IMPORT PERMIT NO. TEST-777"];
const GOOD=(o)=>{ o=o||{}; return [{key:'IV', lines:IVL(Object.assign({extra:PERMIT},o.iv))},{key:'PL', lines:PLL(Object.assign({extra:PERMIT},o.pl))},
  {key:'CERT', tab:'qq', lines:CERT('QUANTITY AND QUALITY CERTIFICATE',['WE HEREBY CERTIFY THAT THE QUANTITY AND QUALITY OF THE GOODS ARE AS FOLLOWS.','Vessel: TEST VESSEL 001E','B/L No.: BLTEST0001'],{extra:PERMIT})},
  {key:'CERT', tab:'bene', lines:CERT("BENEFICIARY'S CERTIFICATE",[o.bene||'WE HEREBY CERTIFY THAT COPY OF INVOICE AND PACKING LIST HAVE BEEN EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.'],Object.assign({extra:PERMIT},o.beneO))},
  {key:'CERT', tab:'ft', lines:CERT('CERTIFICATE',[o.ft||'WE CERTIFY THAT AT LEAST 14 DAYS FREE TIME AT DESTINATION.'],{extra:PERMIT})}].filter(d=>!(o.drop||[]).includes(d.tab||d.key)); };
const run=(docs,o)=>DOC.genCheck(docs, Object.assign({iv:'ZZZ9912-91', rec:REC(), cmp:{bl:'BLTEST0001', vessel:'TEST VESSEL'}, src:'dom', what:'fd', now:'2026-12-20T00:00:00Z'}, o||{}));
const find=(R,re)=>R.items.filter(x=>re.test(x.label));
const sev=(R,re)=>find(R,re).map(x=>x.sev);

console.log('(a) 다 맞는 서류');
{ const R=run(GOOD()); ok(R.n.ng===0&&R.n.warn===0,'✗ 0 · △ 0',R.items.filter(x=>x.sev==='ng'||x.sev==='warn').map(x=>x.label));
  eq(R.importer,'GENERIC','ZZZ = GENERIC (L/C の文言で作る判)'); ok(R.n.ok>=20,'✓ 20 이상',R.n);
  eq(sev(R,/^46A 4 — /),[],'CO (상공회의소) 는 「作られた」 줄 없음'); ok(find(R,/第三者の書類 — 手配が必要（CHAMBER OF COMMERCE/).length===1&&R.n.third===1,'(c) 제3자 서류 = 手配が必要 (灰)');
  ok(find(R,/D-03 では作らない書類（BL）/).length===1,'B/L = D-03 対象外 (—)'); ok(find(R,/通数 · 原本\/写し（L\/C copy:3）/).length===2,'IV · PL 通数 = 印刷の時に確認 (—)');
  ok(find(R,/Free Time/).some(x=>x.sev==='ok'&&/文言/.test(x.label)),'(c) Free Time: 안내 문장 (THIS CERTIFICATE IS NOT REQUIRED …) 빼고 비교 = ✓');
  ok(find(R,/^L\/C 番号 TLC0099 — /).length===5,'47A-1 L/C 번호 = 서류 5 개 전부 (S/I 빼고)'); ok(find(R,/^47A 2 の文字 — /).length===5,'47A-2 決まった文字 = 5 개');
  eq(sev(R,/^金額/),['ok'],'금액 ≤ 32B + 39A'); eq(sev(R,/^単価 OCC/),['ok'],'단가 = 45A'); eq(sev(R,/^品名/),['ok'],'품명 = 45A'); eq(sev(R,/^価格条件/),['ok'],'가격조건');
  eq(sev(R,/^B\/L 番号 = COMPASS/),['ok'],'B/L 번호 = COMPASS'); eq(sev(R,/^本船 = COMPASS/),['ok'],'본선 = COMPASS (일부 일치)');
  eq(sev(R,/船積日 \+ 5 日/),['ok'],'(c) 船積通知 날짜 ≤ B/L + 5 일'); }

console.log('(b) IV');
{ const R=run(GOOD({iv:{amt:'11,500.00', up:155}})); eq(sev(R,/^金額/),['ng'],'금액 11,500 > 10,000 + 10% → ✗'); eq(sev(R,/^単価 OCC/),['ng'],'단가 155 ≠ 150 → ✗'); }
{ const R=run(GOOD({iv:{lcNo:'TLC0098'}})); ok(find(R,/^L\/C 番号がない — Invoice/).length===1&&find(R,/^L\/C 番号がない — Invoice/)[0].sev==='ng','IV 에 L/C 번호 없음 → ✗ (47A-1)'); }
{ const R=run(GOOD({iv:{lcDate:'DEC 02, 2026'}})); eq(sev(R,/L\/C 日付/),['ng'],'L/C 날짜 다름 → ✗'); }
{ const R=run(GOOD({iv:{term:'CFR TESTPORT, TESTLAND', buyer:'OTHER BUYER LTD.'}})); eq(sev(R,/価格条件/),['ng'],'가격조건 CFR → ✗'); eq(sev(R,/開設依頼人/),['ng'],'개설의뢰인 다름 → ✗'); }
{ const R=run(GOOD({iv:{desc:'WASTEPAPER OCC'}})); eq(sev(R,/品名/),['warn'],'품명 공백만 다름 (WASTEPAPER) → △ (화면 글자)'); }
{ const d=GOOD(); d[0].lines=d[0].lines.filter(l=>!/IMPORT PERMIT/.test(l)); const R=run(d); eq(sev(R,/^47A 2 の文字がない — Invoice/),['ng'],'47A-2 決まった文字 없는 IV → ✗'); }

console.log('(c) 증명서');
{ const R=run(GOOD({drop:['bene']})); ok(find(R,/^46A 5 — .*作られていない/).length===1&&find(R,/^46A 5 — .*作られていない/)[0].sev==='ng','Bene 없음 → ✗ 作られていない'); }
{ const d=GOOD(); d[2].lines=CERT('CERTIFICATE OF QUALITY AND QUANTITY',['WE CERTIFY.'],{extra:PERMIT}); const R=run(d); eq(sev(R,/の題が L\/C と違う（L\/C: QUANTITY AND QUALITY CERTIFICATE）/),['ng'],'題 순서 다름 (QUALITY AND QUANTITY) → ✗ (N121)'); }
{ const R=run(GOOD({bene:'WE HEREBY CERTIFY THAT COPY OF INVOICE AND PACKING LIST HAVE BEEN EMAILED TO APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.'})); const x=find(R,/の文言が L\/C と違う/); ok(x.length===1&&x[0].sev==='ng'&&/THE/.test(x[0].other),'THE 하나 빠짐 → ✗ · 없는 낱말 THE',x); }
{ const R=run(GOOD({bene:'WE HEREBY CERTIFY THAT COPY OF INVOICE AND PACKING LIST WILL BE EMAILED TO THE APPLICANT WITHIN 05 WORKING DAYS AFTER SHIPMENT DATE.'})); eq(sev(R,/L\/C は 「HAVE BEEN」/),['ng'],'L/C HAVE BEEN · 서류 WILL BE → ✗'); }
{ const rec=REC(); rec.doc_requirements.clauses.find(c=>c.key==='46A-5').quote=BENE_Q.replace('HAVE BEEN','SHOULD BE'); const R=run(GOOD(),{rec}); eq(sev(R,/時制だけ L\/C と違う/),['warn'],'L/C SHOULD BE · 서류 HAVE BEEN → △ (원문 확인)'); }
{ const R=run(GOOD({beneO:{date:'2026/12/28', extra:PERMIT}})); eq(sev(R,/船積日 \+ 5 日/),['ng'],'船積通知 날짜 12/28 > B/L 12/20 + 5 → ✗'); }
{ const d=GOOD(); d[2].lines=CERT('QUANTITY AND QUALITY CERTIFICATE',['WE CERTIFY.','Vessel: OTHER SHIP 9W','B/L No.: BLTEST0002','INVOICE ZZZ9912-92'],{extra:PERMIT}); const R=run(d);
  eq(sev(R,/^Q&Q .*B\/L 番号 が IV と違う/),['ng'],'(d) Q&Q B/L 번호 다름 → ✗'); eq(sev(R,/^Q&Q .*本船 が IV と違う/),['ng'],'(d) Q&Q 본선 다름 → ✗'); eq(sev(R,/^Q&Q .*Invoice 番号 が IV と違う/),['ng'],'(d) 다른 Invoice 번호 → ✗'); }
{ const d=GOOD(); d[4].lines=CERT('CERTIFICATE',['WE CERTIFY THAT AT LEAST 14 DAYS FREE TIME AT DESTINATION.'],{extra:PERMIT, nosign:true}); const R=run(d); eq(sev(R,/^Free Time .*署名欄がない/),['warn'],'발행자 · 서명란 없음 → △'); }
{ const R=run(GOOD()), x=find(R,/^Beneficiary's Cert · L\/C の文言で作る判 の文言/)[0]; ok(!!x&&x.lcSrc==='46A 5'&&/CERTIFYING THAT/.test(x.lcText),'근거: L/C 원문 (46A 5) 그대로',x); }
{ const R=run(GOOD({bene:'WE HEREBY CERTIFY THAT COPY OF INVOICE HAVE BEEN EMAILED.'}),{importer:'TEST_FIX'}); const x=find(R,/固定の判（TEST FIX）の文言が L\/C と違う — 判が古い/); ok(R.importer==='TEST FIX'&&x.length===1&&x[0].fixed===true,'D-03 의 바이어 고정 판 (D03EMBED.importer = TEST_FIX) → 「固定の判 … 判が古い」',x); }
{ const R=run(GOOD({bene:'WE HEREBY CERTIFY THAT COPY OF INVOICE HAVE BEEN EMAILED.'}),{importer:'GENERIC'}); ok(R.importer==='GENERIC'&&R.fixed===false&&!find(R,/固定の判/).length,'GENERIC (L/C 로 만드는 증명서) → 「固定の判」 없음',R.importer); }
ok(!/IMP:\[\[/.test(HTML)&&!require('./real_hash').scanWith(HTML,[[5,2050,"613327ae1fcd7ce3"],[6,171,"d748cf337bb05896"],[5,3014,"68508c198f953da5"],[9,2274,"72ad0aabba98edc6"],[10,498,"e76ffe51fa39c0af"],[8,1094,"9facdfa679fb1262"]]).length,'D-00 에 바이어 접두어 · 이름 표 없음 (D-03 이 알려 줌)');

console.log('(d) PL');
{ const R=run(GOOD({pl:{bales:44, gw:'48.60'}})); eq(sev(R,/PL 合計 本数/),['ng'],'PL 합계 본수 ≠ 명세 → ✗'); eq(sev(R,/PL 合計 G\/W/),['ng'],'PL 합계 G/W ≠ 명세 → ✗'); eq(sev(R,/^本数: PL と IV が違う/),['ng'],'PL 본수 ≠ IV → ✗'); }
{ const R=run(GOOD({pl:{t1:'45GP'}})); eq(sev(R,/45FT コンテナ不可/),['warn'],'45GP (ISO 40ft HC) → △ 銀行が読み違える恐れ'); }
{ const R=run(GOOD({pl:{t1:"45'HC"}})); eq(sev(R,/45FT コンテナ不可/),['ng'],"45'HC → ✗"); }
{ const R=run(GOOD()); eq(sev(R,/45FT/),['ok'],'40HC 만 → ✓ 45FT なし'); eq(sev(R,/^Packing List: B\/L 番号 = IV/),['ok'],'PL B/L 번호 = IV'); }

console.log('(e) T/T · 通関 · FD_DATA');
{ const R=run(GOOD(),{rec:null}); ok(R.lc===''&&R.items.every(x=>!/^4[67]A/.test(x.group)&&!/^4[67]A/.test(x.lcSrc||'')),'T/T (L/C 없음) = L/C 줄 0',R.items.filter(x=>/^4[67]A/.test(x.group))); ok(R.n.ng===0,'T/T 다 맞음 = ✗ 0'); ok(find(R,/L\/C の読み取り（_READ）がありません/).length===1,'IV 에 L/C 번호가 있는데 _READ 없음 → 「読み取りがありません」 (—)'); }
{ const R=run(GOOD().filter(d=>d.key!=='CERT'),{what:'tsukan'}); ok(find(R,/証明書は FD タブで/).length===3&&R.n.ng===0,'通関 탭 (IV · PL) = 증명서 줄 「FD タブで」 (—) · ✗ 0',R.items.filter(x=>x.sev==='ng').map(x=>x.label)); }
{ const d=GOOD(); d[3].lines=d[3].lines.map(l=>l.replace(/COPY OF INVOICE AND PACKING LIST/,'COPYOF INVOICEAND PACKINGLIST')); const R=run(d,{src:'pdf'}); eq(sev(R,/^Beneficiary's Cert · L\/C の文言で作る判 の文言/),['ok'],'FD_DATA (공백 빠짐) = 空白 무시 · ✓'); }

console.log('(f) 기록 · 근거 · 카드');
{ const p=DOC.genCheckPath('zzz9912-91', new Date('2026-12-20T01:02:03Z')); eq(p,'古紙/-. AI 活用/D-00/doc_tool/gencheck/ZZZ9912-91_20261220-010203.json','이름 = doc_tool/gencheck/{IV}_{UTC}.json'); ok(DOC.guardOut(p)===true,'guardOut 통과 (doc_tool 아래 · 새 파일)');
  let th=false; try{ DOC.guardOut('古紙/-. 古紙書類/▲ 書類作成中/ZZZ9912-91/x.json'); }catch(e){ th=true; } ok(th,'doc_tool 밖 = 막힘 (guardOut 그대로)'); }
{ const R=run(GOOD({bene:'<b>X</b> WILL BE EMAILED'})), x=R.items.find(i=>i.sev==='ng'), h=DOC.genEvHtml('ZZZ9912-91', x);
  ok(/① L\/C の原文/.test(h)&&/② 書類の文字/.test(h)&&/③ ほかの所/.test(h)&&/data-evf="lc"/.test(h)&&/data-evf="doc"/.test(h)&&/data-evf="other"/.test(h),'근거 3 칸 (L/C 원문 · 서류 글자 · 다른 곳)'); ok(!/<b>X<\/b>/.test(h),'escape'); ok(/av-words/.test(h),'違う所 = wordDiffTable (R24H2 부품)'); }
{ const src=HTML.match(/\nfunction gcCardHtml\(iv\)\{[\s\S]*?\n(?=function )/)[0], esc=s=>String(s).replace(/</g,'&lt;');
  const mk=admin=>new Function('S','DOC','esc','jstHM','GC',src+';return gcCardHtml("ZZZ9912-91");')({me:{admin}},DOC,esc,()=>'',{res:{}});
  ok(/data-gcopen="ZZZ9912-91"/.test(mk(true))&&/D-03 をここで開く/.test(mk(true)),'카드 = 관리자: 「D-03 をここで開く」'); eq(mk(false),'','카드 = 직원: 없음 (試験 · 관리자만)');
  ok(/gcCardHtml\(r\.iv\)\+'<\/section>'/.test(HTML),'FD タブ 끝에 카드'); ok(/GC_D03 = 'https:\/\/mhlee205\.github\.io\/Shipping_Document\/index\.html'/.test(HTML)&&/\?iv='\+encodeURIComponent\(I\)/.test(HTML),'iframe = 같은 출처 D-03 ?iv=');
  ok(/addEventListener\('d03-generated'/.test(HTML)&&/D03EMBED\.docs\(d\.what\)/.test(HTML)&&/D03EMBED\.mark\(/.test(HTML),'D-03 알림 → 글자 읽기 → ✗ 표시');
  const ui=HTML.slice(HTML.indexOf('const GC = {'), HTML.indexOf('function fdTabHtml0(r){')); eq((ui.match(/spPut\(/g)||[]).length,1,'UI 쓰기 = spPut 1 곳 (gencheck 기록)'); ok(/spPut\(DOC\.genCheckPath\(iv\)/.test(ui),'쓰기 경로 = genCheckPath 만');
  ok(!/dvWrite|siWrite|chainUpdate|stateWrite|createDraft|sendMail|\/messages/.test(ui),'UI: COMPASS · S/I · 鎖 · 메일 · 下書き 0'); }

console.log(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ ALL PASS '+pass+'/'+pass);
process.exit(fail?1:0);
