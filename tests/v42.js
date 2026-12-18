/* v0.42 시험 (지시서 THOR_42 · N101 ~ N108) — 가짜 L/C · 가짜 거래처 (example.test) · 네트워크 없음 · 쓰기 0. node v42.js [html]
   F1 형태 (OBL · SWB · Surrendered · ANY · 不明) / W1 ~ W4 (_READ · lc_read/2 · eTag 문지기 · 같은 내용 · _old) / U1 ~ U4 / Part ⑤ HS 엄격 · 보험 Goods L/C 번호 · rcp@ CC なし · 空白 △ · 증명서 7 종 · 새 종류 · 제3자 / v0.41 ↔ v0.42 쓰기 함수 같음 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fnSrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };

console.log('버전 · 푸터 · 부품 고정 (lc_req_lib v1.1)');
ok(/<title>LEENAI D-00 書類ツール v0\.4[2-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[2-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.42 · 푸터');
const pin=HTML.match(/const LC_REQ = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})', ver:'([^']+)'/); ok(!!pin&&['1.1','1.2','1.3'].indexOf(pin[4])>=0,'部品 = lc_req_lib v1.1 以上 · commit + sha256');
const CS=path.join(__dirname,process.env.ACL_REPO||'../../CONTRACT_SEND'); let LIB=null, libSrc='';
try{ libSrc=cp.execFileSync('git',['-C',CS,'show',pin[1]+':'+pin[2]],{maxBuffer:1<<24}).toString(); }catch(e){}
if(libSrc){ ok(crypto.createHash('sha256').update(libSrc).digest('hex')===pin[3],'固定の sha256 = その commit'); fs.writeFileSync(path.join(__dirname,'.lc_req42_tmp.mjs'), libSrc); LIB=await import(require('url').pathToFileURL(path.join(__dirname,'.lc_req42_tmp.mjs')).href); fs.unlinkSync(path.join(__dirname,'.lc_req42_tmp.mjs')); }
else console.log('  (CONTRACT_SEND 클론 없음 — 부품 시험 생략)');
ok(/blForm, blFormOf, blFormLabel, BL_FORM_NAME/.test(fnSrc('lcReqEval')),'部品から bl_form の関数も取り出す');

console.log('F1 · F2 B/L の形');
const ADDR='SAMPLE BUYER CO., 1 TEST ROAD, TEST CITY, TEL 11-22 FAX 11-23, EMAIL OLS@EXAMPLE.TEST';
const OBLQ='2. FULL SET (3/3) OF ORIGINAL CLEAN SHIPPED ON BOARD OCEAN BILL OF LADING PLUS 2 NON NEGOTIABLE COPIES MADE OUT TO ORDER OF SAMPLE BANK MARKED FREIGHT PREPAID AND NOTIFY APPLICANT';
const SWBQ='2.THREE PHOTOCOPIES OF TELEX RELEASED OR SURRENDERED BILL OF LADING OR NON NEGOTIABLE SEA WAYBILL, MARKED FREIGHT PREPAID, SHOWING CONSIGNEE AND NOTIFY APPLICANT AS FOLLOWING FORMAT: '+ADDR;
const txtOf=(q46)=>[':20: DOCUMENTARY CREDIT NUMBER = TESTLC0042',':31C: DATE OF ISSUE = NOV 06, 2026',':46A: DOCUMENTS REQUIRED','  [46A-1] 1.SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS','  [46A-2] '+q46,
  '  [46A-3] 3.FULL SET OF INSURANCE POLICY /CERTIFICATE COVERING INSTITUTE CARGO CLAUSES: ALL RISKS FOR 110 PCT OF INVOICE VALUE','  [46A-4] 4.CERTIFICATE OF ORIGIN ISSUED BY BENEFICIARY IN 02 ORIGINALS',
  "  [46A-5] 5.BENEFICIARY'S CERTIFICATE CERTIFYING THAT THE GOODS ARE NOT OF ISRAELI ORIGIN AND THE VESSEL IS NOT BLACKLISTED",'  [46A-6] 6.PHYTOSANITARY CERTIFICATE ISSUED BY THE PLANT QUARANTINE AUTHORITY OF JAPAN',
  '  [46A-7] 7.CERTIFICATE FOR FREE TIME OF DEMURRAGE AND DETENTION AT DESTINATION PORT ISSUED BY THE SHIPPING LINE OR BENEFICIARY',':47A: ADDITIONAL CONDITIONS','  [47A-1] 1. ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE.'].join('\n');
const recOf=(q46)=>({schema:'lc_read/1', contract:'LRS-2699TS2', version:1, lc_no:'TESTLC0042', issue_date:'2026-11-06', applicant:{name:'SAMPLE BUYER CO'}, beneficiary:{name:'SAMPLE SELLER'}, amount:{currency:'USD', number:1000}, bl:{freight:'PREPAID'},
  docs_46A:txtOf(q46).split('\n').filter(l=>/\[46A-/.test(l)).map(l=>{ const m=l.match(/\[(46A-\d+)\]\s*(.*)$/), q=m[2]; return {doc_type:/BILL OF LADING|WAYBILL/.test(q)?'B/L':/INSURANCE/.test(q)?'INS':/INVOICE/.test(q)?'IV':/ORIGIN/.test(q)&&!/ISRAELI/.test(q)?'C/O':/BENEFICIARY'S/.test(q)?'BENE_CERT':/FREE TIME/.test(q)?'FREE_TIME_CERT':'OTHER', loc:m[1], quote:q, agree:true}; }),
  conditions_47A:[{no:'47A-1', quote:'1. ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE.'}]});
let AI={}; const build=(q46)=>{ const rec=recOf(q46), txt=txtOf(q46); let r=LIB.buildRequirements(rec, txt, {ai:AI}); if(r.left.length){ r.left.forEach(l=>{ const one=[{when:'INFO',docs:['NONE'],docs_any_of:false,check:'info',expect:'x',except_docs:[],severity:'参考',quote:l.quote,reason:'r'}]; AI[l.dkey]=LIB.aiJudge({key:l.key,quote:l.quote},one,one); }); r=LIB.buildRequirements(rec, txt, {ai:AI}); } return {rec, txt, req:r}; };
let O=null, W=null;
if(LIB){ O=build(OBLQ); W=build(SWBQ);
  ok(O.req.bl_form.type==='OBL'&&O.req.bl_form.originals===3&&O.req.bl_form.set_of===3&&O.req.bl_form.copies===2&&O.req.doc_names.BL==='B/L (OBL)'&&O.req.bl_form.status==='確定','F1 OBL 3/3 + 写し 2 · 確定 · 束の名前 B/L (OBL)',O.req.bl_form);
  ok(W.req.bl_form.type==='ANY'&&W.req.bl_form.allow.join()==='SWB,SURRENDERED'&&W.req.bl_form.photocopies===3&&W.req.doc_names.BL==='B/L (SWB / Surrendered)','F1 Surrendered か SWB = ANY · 写し 3',W.req.bl_form);
  ok(LIB.blFormOf('1. NON-NEGOTIABLE SEA WAYBILL CONSIGNED TO SAMPLE BUYER CO').type==='SWB'&&LIB.blFormOf('3. COPY OF SURRENDERED BILL OF LADING').type==='SURRENDERED','F1 SWB だけ · Surrendered だけ');
  const D2=LIB.blForm(Object.assign({}, O.rec), O.txt.replace('FULL SET (3/3) OF ORIGINAL CLEAN SHIPPED','THREE PHOTOCOPIES OF SURRENDERED')); ok(/^不明/.test(D2.status),'F1 2 回 (保管所 ↔ 判読の頭) で形が違う = 不明',D2.status);
  const S2=LIB.blForm({docs_46A:[{doc_type:'B/L', loc:'46A-2', agree:true, quote:'+ F U L L S E T O F C L E A N O N B O A R D O C E A N B I L L S O F L A D I N G'}]}, ''); ok(/画像で読み直す/.test(S2.status),'F1 字が 1 字ずつ離れた L/C = 不明 (画像で読み直す)',S2.status);
  ok(DOC.blFormBadge(O.req.bl_form)==='L/C: OBL (3/3)'&&DOC.blFormBadge(W.req.bl_form)==='L/C: SWB (写し 3) / Surrendered (写し 3)','U4 表示 「L/C: OBL (3/3)」 · 「L/C: SWB …」',[DOC.blFormBadge(O.req.bl_form),DOC.blFormBadge(W.req.bl_form)]);
  ok(/（不明/.test(DOC.blFormBadge(Object.assign({}, O.req.bl_form, {status:'不明 (2回で違う)'}))),'U4 不明 = 印つき');
  /* U2 */
  ok(DOC.blCheckMode(O.req.bl_form).btn==='OBL チェック'&&DOC.blCheckMode(W.req.bl_form).btn==='SWB チェック'&&DOC.blCheckMode(W.req.bl_form,'SURRENDERED').btn==='Surrender 確認'&&DOC.blCheckMode({allow:['SURRENDERED']}).btn==='Surrender 確認'&&DOC.blCheckMode(null).btn==='OBL チェック','U2 ボタン = OBL チェック / SWB チェック / Surrender 確認');
  /* U3 */
  const c1=DOC.blFormCount(O.req.bl_form), c2=DOC.blFormCount(W.req.bl_form);
  ok(c1[0].originals===3&&/OBL 原本 3\/3 \+ 写し 2/.test(c1[0].text)&&c2.every(x=>x.originals===0&&x.copies===3),'U3 形ごとの通数 (OBL 原本 n/n · SWB 写し n)',{c1,c2});
  const LC1=Object.assign({}, O.rec, {doc_requirements:O.req}), LC2=Object.assign({}, W.rec, {doc_requirements:W.req});
  const it1=DOC.blkList({lc:LC1, kind:'orig', goods:'OMG', cp:{booking:{}, containers:[]}}), it2=DOC.blkList({lc:LC2, kind:'orig', goods:'OMG', cp:{booking:{}, containers:[]}});
  const no1=it1.find(x=>x.id==='norig'); ok(no1&&no1.want==='3'&&/OBL 原本 3\/3/.test(no1.src)&&!it2.some(x=>x.id==='norig'),'U3 B/L チェックの 原本の通数 = bl_form (SWB / Surrendered = 原本の項目なし)',{no1, it2:it2.map(x=>x.id)});
  /* U1 */
  ok(DOC.blFormWarn(O.req.bl_form,'SWB')==='⚠ L/C は OBL · 発行済み B/L は SWB'&&DOC.blFormWarn(O.req.bl_form,'OBL')===''&&DOC.blFormWarn(W.req.bl_form,'SURRENDERED')===''&&DOC.blFormWarn(Object.assign({}, O.req.bl_form, {status:'不明'}),'SWB')==='','U1 ⚠ L/C と実際の形が違う時だけ (不明 = 出さない)');
  ok(DOC.blIssuedKind(['NA2699-01_SWB.pdf','NA2699-01_DRAFT.pdf'])==='SWB'&&DOC.blIssuedKind(['NA2699-01_SURRENDER.PDF'])==='SURRENDERED'&&DOC.blIssuedKind(['LG(NA2699-01)SWB.pdf'])===''&&DOC.blIssuedKind(['NA2699-01_OBL.pdf'])==='OBL','U1 発行済み B/L の名前 → 形 (LG · DRAFT は除く)');
  ok(/blFormTodo\(r\.iv\)/.test(HTML)&&/blFormLine\(r\.iv\)/.test(fnSrc('flowTabHtml'))&&/blFormLine\(r\.iv\)/.test(fnSrc('blTabHtml'))&&/DOC\.blCheckMode\(f, blIssuedFor\(iv\)\)/.test(fnSrc('oblHtml')),'U1 やること · U4 チェックの流れ · B/L タブ · U2 ボタン に つながる');

  /* Part ⑤ 保険 Goods (N104) */
  const insCtx=(req)=>({req, lcNo:'TESTLC0042', lcDate:'NOV 06, 2026', country:'KOREA', iv:'NAA2699-01', pod:'TEST PORT, KOREA', items:[{productname:'OCC', bales:10, nwKg:10000}], po:'PO-TEST-1', cif:1000, currency:'USD'});
  const reqNoEx=Object.assign({}, O.req, {rows:O.req.rows.filter(r=>r.topic!=='all_docs_lc')}); const P1=DOC.insPlan(insCtx(reqNoEx)), g1=P1.goods.value;
  ok(/L\/C NO\. TESTLC0042 DATED ON NOV 06, 2026/.test(g1)&&/PURCHASE ORDER PO-TEST-1/.test(g1)&&P1.map.some(m=>m.row==='ref:lcno'&&/N104/.test(m.st)),'Q-INS L/C 番号 · PO = いつも入れる (参考の行)',g1);
  const P2=DOC.insPlan(insCtx(O.req)); ok(!/TESTLC0042/.test(P2.goods.value)&&P2.warn.some(w=>/保険証を除く/.test(w)),'Q-INS L/C が 保険証を除く (47A) = 入れない',{g:P2.goods.value, w:P2.warn});
  const P3=DOC.insPlan(Object.assign(insCtx(reqNoEx),{buyer:'SAMPLE BUYER CO', dropRules:[{buyer:'SAMPLE BUYER', drop:['lcno'], on:true}]})); ok(!/TESTLC0042/.test(P3.goods.value)&&/PO-TEST-1/.test(P3.goods.value)&&P3.warn.some(w=>/学習の規則/.test(w)),'Q-INS 学習の規則 (バイヤー) = 入れない (今は 0 件 · 場所だけ)');
  ok(P1.s1.find(f=>f.key==='cond').value.indexOf('INSTITUTE CARGO CLAUSES (A)')===0&&/ALL RISKS/.test(P1.s1.find(f=>f.key==='cond').src),'Part ④ 「INSTITUTE CARGO CLAUSES: ALL RISKS」 = ICC (A) (国の既定でなく L/C)',P1.s1.find(f=>f.key==='cond'));
  ok(!/claims?/i.test('')&&O.req.rows.some(r=>r.topic==='ins_clause'&&/ALL RISKS/.test(r.quote)),'要件の行に ALL RISKS');

  /* Q-CERT (N108) */
  const CR=DOC.certRows(O.req), kind=s=>(CR.find(c=>c.source===s)||{}).kind;
  ok(kind('46A-4')==='CO'&&kind('46A-7')==='FREE_TIME'&&kind('46A-5')==='NEW'&&kind('46A-6')==='THIRD','Q-CERT C/O · Free Time = 7 種 · 7 種に無い当社の証明 = 新しい種類 · 植物検疫 = 第三者',CR.map(c=>c.source+':'+c.kind));
  const d=DOC.certDraft(CR.find(c=>c.kind==='NEW').quote,{lcNo:'TESTLC0042', to:'SAMPLE BUYER CO'}); ok(d.status==='不明'&&d.lines.indexOf('WE HEREBY CERTIFY THAT THE GOODS ARE NOT OF ISRAELI ORIGIN AND THE VESSEL IS NOT BLACKLISTED.')>=0&&d.lines.some(l=>/TESTLC0042/.test(l)),'Q-CERT 新しい種類の下書き = 共通の形 + L/C の文言そのまま · 不明',d);
  ok(/第三者書類 — 手配が必要（発行者 THE PLANT QUARANTINE AUTHORITY OF JAPAN|第三者書類 — 手配が必要（発行者 PLANT QUARANTINE AUTHORITY OF JAPAN/.test(CR.find(c=>c.kind==='THIRD').label),'Q-CERT 第三者 = 手配のやること (発行者つき)',CR.find(c=>c.kind==='THIRD'));
  ok(/certHtml\(q, R\.rec\)/.test(fnSrc('reqHtml')),'Q-CERT 書類別の要件 画面に 「どの種類で作るか」');
}
ok(DOC.CERT_KINDS.length===7&&DOC.CERT_KINDS.map(k=>k.key).join()==='QQ,CO,BENE_ADVICE,BENE_DOCS,BENE_PHOTO,FREE_TIME,OTHER'&&!DOC.CERT_KINDS.some(k=>/RADIATION|RR/.test(k.key)),'Q-CERT マスター 7 種 (RR = D-02 · 入れない)');
ok(DOC.certKind('CERTIFICATE OF QUANTITY AND QUALITY ISSUED BY BENEFICIARY IN 03 ORIGINALS').kind==='QQ'&&DOC.certKind("BENEFICIARY'S CERTIFICATE EVIDENCING THAT LOADING PHOTOS FOR EACH CONTAINER HAVE BEEN SENT").kind==='BENE_PHOTO'&&DOC.certKind('CERTIFICATE OF ORIGIN ISSUED BY CHAMBER OF COMMERCE').kind==='THIRD'&&DOC.certKind('CERTIFICATE OF ORIGIN ISSUED BY THE MANUFACTURER OR THE BENEFICIARY').kind==='CO','Q-CERT 種類の判定 (QQ · 写真 · 商工会議所 = 第三者 · 「または BENEFICIARY」 = 当社)');

console.log('Part ⑤ HS · 空白 · rcp@');
ok(DOC.hsStrict('4707 30 00','4707 30').ok===false&&/桁が足りない/.test(DOC.hsStrict('4707 30 00','4707 30').why)&&DOC.hsStrict('4707 30','4707.30.00').ok===true&&DOC.hsStrict('4707 30 00','4707 20 00').ok===false&&DOC.hsStrict('','4707').ok===null,'Q-HS L/C の桁そのまま · 足りない = ✗ (NA2611-03 型)');
ok(/strict:true/.test(fnSrc('blkList').match(/id:'hsno'[^}]*\}/)[0]),'Q-HS B/L チェックの HS 番号 = 厳しい探し (そのまま)');
ok(DOC.spaceOnly(['EMAIL OLS@EXAMPLE.TEST'],'TEL 11 EMAILOLS@EXAMPLE.TEST')&&!DOC.spaceOnly(['EMAIL OLS@EXAMPLE.TEST'],'EMAIL OLD@EXAMPLE.TEST')&&!DOC.spaceOnly(['TEL 11-22'],'TEL 11-23'),'Q-SP 空白だけ = 同じ · 字 · 数字が違う = 違う');
{ const LC={lc_no:'TESTLC0042', bl:{consignee_text:'SAMPLE BUYER CO, EMAIL OLS@EXAMPLE.TEST', notify_text:'SAMPLE BUYER CO, EMAIL OLS@EXAMPLE.TEST', freight:'PREPAID'}, docs_46A:[{doc_type:'B/L', loc:'46A-2', quote:"2. FULL SET OF CLEAN ON BOARD OCEAN BILL OF LADING SHOWING CONSIGNEE AND NOTIFY SAMPLE BUYER CO, EMAIL OLS@EXAMPLE.TEST MARKED FREIGHT PREPAID"}], conditions_47A:[]};
  const L=(rows)=>rows.map(([t,y])=>({p:1, y, x:10, t})), D=DOC.blkDoc(L([['CONSIGNEE',40],['SAMPLE BUYER CO, EMAILOLS@EXAMPLE.TEST',50],['NOTIFY PARTY',100],['SAMPLE BUYER CO, EMAIL OLS@EXAMPLE.TEST',110],['FREIGHT PREPAID',300]]));
  const R=DOC.blkRun(DOC.blkList({lc:LC, kind:'draft', goods:'OMG', cp:{booking:{}, containers:[]}}), D).items, con=R.find(r=>r.pos==='con');
  ok(con&&con.ok===false&&con.minor===true&&con.space===true&&/表記: 空白/.test(con.why),'Q-SP B/L チェック 欄の空白だけの違い = △ 「表記: 空白」 (NSG2611-33 型)',con); }
ok(DOC.honRcp({ccRecipients:[{emailAddress:{address:'rcp@example.test'}}]},'example.test')===true&&DOC.honRcp({toRecipients:[{emailAddress:{address:'otsu@example.test'}}]},'example.test')===false&&DOC.honRcp({},'')===true,'Q-HON rcp@ が To / CC にあるか');
ok(/toRecipients,ccRecipients/.test(fnSrc('loadHon'))&&/noRcp:!DOC\.honRcp\(m, dom\)/.test(fnSrc('loadHon'))&&/hon\.noRcp&&hon\.mine/.test(HTML)&&/NOREQ_A[\s\S]*NOREQ_B/.test(fnSrc('noReqModal')),'Q-HON 本人の画面 = 「rcp@ CC なし」 · 管理者の一覧 2 つ (本登録依頼なし は 皆に そのまま)');
ok(/V42\.NO_RCP/.test(HTML.match(/if\(hon&&hon\.noRcp[^\n]*/)[0])&&/out\.acl\.noReq=true/.test(HTML),'Q-HON 「本登録依頼メールなし」 判定は そのまま');

console.log('W1 ~ W4 _READ (lc_read/2) · エンジンには lc_read/1 の形');
const j2={schema:'lc_read/2', contract:'LRS-2699TS2', doc_requirements:{built_at:'x'}}, e=DOC.lcForEngine(j2);
ok(e.schema==='lc_read/1'&&e.read_schema==='lc_read/2'&&j2.schema==='lc_read/2'&&DOC.lcForEngine({schema:'lc_read/1'}).schema==='lc_read/1','エンジン (acl · bl 固定版 = lc_read/1 だけ) に 同じ中身で渡す · 元は変えない');
ok((HTML.match(/DOC\.lcForEngine\(j\)/g)||[]).length===3,'L/C を読む 3 か所 (照合 · B/L チェック · L/C タブ) = lcForEngine');
ok(DOC.lcSameKey({a:1, version:1, created_at:'x', doc_requirements:{rows:[1], built_at:'t1', source:{a:1}}})===DOC.lcSameKey({a:1, version:2, created_at:'y', doc_requirements:{rows:[1], built_at:'t2', source:{a:2}}})&&DOC.lcSameKey({a:1, doc_requirements:{rows:[1]}})!==DOC.lcSameKey({a:1, doc_requirements:{rows:[2]}}),'W2 同じ内容 = 要件の作った時刻 · 出所は見ない · 行が違えば 違う');
const lr=fnSrc('lcReadNow'); ok(/reqMake\(fin, lcText, say\)/.test(lr)&&/fin\.schema='lc_read\/2'/.test(lr)&&/DOC\.lcSameKey\(prev\)===DOC\.lcSameKey\(fin\)/.test(lr)&&/_old\/'\+c\+'_v'\+prev\.version/.test(lr)&&/ifMatch:m&&m\.eTag/.test(lr)&&/Q\.reqMd\(fin\.doc_requirements\)/.test(lr)&&!/reqBuildFor|V41\.REQ_DIR/.test(lr),'W4 新しい L/C = 判読 + 要件 + bl_form を そのまま _READ (lc_read/2 · eTag · 前の版 = _old · .md も) · 置き場は通さない');
ok(!/spPut/.test(fnSrc('reqMake')),'W4 要件を作るだけ (置き場に書かない)');
const rl=fnSrc('reqLoad'); ok(/rec&&rec\.doc_requirements\)\{ req=rec\.doc_requirements; src='read'/.test(rl)&&/else \{/.test(rl),'W3 _READ の doc_requirements が先 · 置き場は 無い時だけ');
ok(!/REQ_TRIAL/.test(fnSrc('reqHtml'))&&/SRC_TRIAL/.test(fnSrc('reqHtml')),'W3 「試験」 の表示なし (置き場の分は 管理者にだけ 小さく)');
{ const G=DOC.guardLc?DOC.guardLc:null; if(G){ const R='古紙/LC/_READ/'; ok(G(R+'LRS-2699TS2.json',{lc:'read',contract:'LRS-2699TS2'})&&G(R+'_old/LRS-2699TS2_v3.json',{lc:'read',contract:'LRS-2699TS2'}),'門番 _READ = その契約の 決まった名前 · _old/{契約}_v{n}'); let t=false; try{ G(R+'LRS-2699XX9.json',{lc:'read',contract:'LRS-2699TS2'}); }catch(e){ t=true; } ok(t,'門番 _READ 他の契約 = 禁止'); } }

console.log('v0.41 ↔ v0.42 — 쓰기 함수 · 판정 같음');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','06482b1:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','88be71f:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })()),   /* v0.43: この版の commit と比べる */ changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:judgeIv','doc-core:blkBoxCheck','doc-core:blkList','doc-core:blkRun','doc-core:insPlan','doc-app:loadHon','doc-app:buildHon','doc-app:readLcJson','doc-app:aclFetchCompass','doc-app:blTabHtml','doc-app:oblHtml','doc-app:noReqModal','doc-app:flowTabHtml','doc-app:blCheckIv','doc-app:renderTodo','doc-app:lcReadNow','doc-app:reqHtml','doc-app:lcReqEval'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&gone.join()==='doc-app:reqBuildFor','바뀐 함수 = 形の表示 · 本登録 rcp@ · 空白 · 通数 · 保険 Goods · エンジンへの形 · L/C 読み取り後の要件 만 ('+changed.length+') · 消えた = reqBuildFor (→ reqMake)',{changed,gone});
  ['siWrite','siWrite0','dvWrite','siExecute','siEditField','siRecommend','saveDo','ptSave','lgOpen','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','spPut'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','siPlan','ttRecommend','todoRow','aclMailDraft','aclLater','todoSignals','mailVerify'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n));
  /* 판정 = 3 곳만: ACL の rcp@ 印 (判定は同じ) · B/L 空白 △ · 原本の通数 (bl_form) */
  const jv=s=>s.replace(/\n\s*if\(hon&&hon\.noRcp[^\n]*/,''); ok(jv(b['doc-core:judgeIv'])===a['doc-core:judgeIv'],'judgeIv = rcp@ の 1 行だけ');
  const ac=s=>s.replace(/DOC\.lcForEngine\(j\)/g,'j').replace(/   \/\* v0\.42: エンジンには lc_read\/1 の形で \*\//,''); ['aclFetchCompass','blCheckIv','readLcJson'].forEach(n=>ok(ac(b['doc-app:'+n])===a['doc-app:'+n],'같음 = '+n+' (lcForEngine 1 곳 빼고)'));
}
else console.log('  (git 기록 없음 — 비교 생략)');

console.log((fail?'FAIL':'PASS')+' v42 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
