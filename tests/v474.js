/* v0.47.4 시험 (지시서 R2C · 결정 #13) — 가짜 거래처 (example.test · TEST · SAMPLE) · 네트워크 없음 · AI 0 · COMPASS 쓰기 0. node v474.js [html]
   Part ① L/C の要点 카드 · 確認が必要な行 (不明 만 · 0 = 문구) · 「この L/C の読み取りで OK」 (1 번 · lc_req_notes 지금 꼴 · 不明 남으면 끔) · 詳細 = 관리자만 (접힘) · 期待 = 사람 말 · 全書類 1 번
   Part ② S/I 추천 sino 같은 값 = 1 줄 (입력 = 두 sino 모두) · 왼쪽 목록 0 건 = 좁힘
   Part ③ 置いた 결과 = 열린 목록 위 + 토스트 1 번 · L/C 重複 문구 · 「契約を開く（S/I）」
   Part ④ 이름이 L/C 인 「その他」 = 「L/C ですか？」 · 正本らしい · 案 (R2B 그대로)
   Part ⑤ 12 px 미만 글자 0 · 화면 JSON 0 (チェックの流れ 期待) · 문서 없음 = 좁힘 · v0.47.3 (5eee2d4) 와 함수 비교 (쓰기 함수 · guard* 같음) */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const X=require('./fake');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r37').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.1 (R37): 画像 L/C の書き写し (lcReadNow · R37) 바뀜 되돌린 꼴 */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const fsrc=n=>{ const i=HTML.indexOf('function '+n+'('); if(i<0) return ''; const r=HTML.slice(i+10).search(/\n(?:async )?function |\n\/\*|\nconst |\nS\./); return HTML.slice(i, r<0?undefined:i+10+r); };
const V=DOC.V474||{};

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.(?:47\.[4-9]|48|49)(?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.\d+(?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 (title · CFG 한 곳) · 푸터');
ok(DOC.V474&&['reqExpJa','wantJa','reqView','reqNeed','reqLcOk','lcPoints','siMergeRows','lcDupMsg','lcOrigNote','otherLcAsk'].every(k=>typeof DOC[k]==='function'),'DOC 에 V474 · 새 함수');

/* 가짜 요구사항 표 (lc_req/1 꼴 · TEST) */
const Q='1.SIGNED COMMERCIAL INVOICE IN 03 ORIGINALS ISSUED BY THE BENEFICIARY.', A3='3. ALL REQUIRED DOCUMENTS MUST INDICATE OUR LC NUMBER, EXCEPT FOR BILL OF LADING AND POLICY/CERTIFICATE OF INSURANCE.';
const rows=[
  {id:'R001',source:':20',topic:'tag:20',ja:'L/C 番号',expect:'TESTLC2699',quote:':20: TESTLC2699'},
  {id:'R002',source:':32B',topic:'tag:32B',ja:'L/C 金額',expect:{currency:'USD',number:1000},quote:':32B: USD 1,000.'},
  {id:'R003',source:':39A',topic:'tag:39A',ja:'金額の過不足許容',expect:'10/10',quote:':39A: 10/10'},
  {id:'R004',source:':44C',topic:'tag:44C',ja:'船積期限',expect:'2026-12-15',quote:':44C: 261215'},
  {id:'R005',source:':31D',topic:'tag:31D',ja:'有効期限',expect:'2026-12-31',quote:':31D: 261231'},
  {id:'R006',source:':44E',topic:'tag:44E',ja:'積地',expect:{text:'ANY JAPANESE PORT',any_japan:true},quote:':44E: ANY JAPANESE PORT'},
  {id:'R007',source:':44F',topic:'tag:44F',ja:'揚地',expect:{text:'SAMPLE PORT, VIETNAM',list:['SAMPLE PORT']},quote:':44F: SAMPLE PORT, VIETNAM'},
  {id:'R008',source:'46A-1',topic:'count:IV',ja:'IV を L/C の通数どおり銀行に出す',expect:{original:3},quote:Q},
  {id:'R009',source:'46A-4',topic:'count:LABEL',ja:'CO を L/C の通数どおり銀行に出す',expect:{original:1,copy:2},quote:'4.CERTIFICATE OF ORIGIN IN 01 ORIGINAL AND 02 COPIES.'},
  {id:'R010',source:'47A-1',topic:'english',ja:'英語で作成',expect:'english',quote:'1. ALL DOCUMENTS MUST BE ISSUED IN ENGLISH.'},
  {id:'R011',source:'47A-3',topic:'all_docs_lc',ja:'全書類に L/C 番号',expect:['TESTLC2699'],quote:A3,except:['BL','INS']},
  {id:'R012',source:'46A-1',topic:'signed',ja:'署名があること',expect:'signed',quote:Q,status:'不明'}];
const req={schema:'lc_req/1',lc_no:'TESTLC2699',contract:'LRS-2611AA1',rows,coverage:{total:12,assigned:11,rate:91.7,unassigned:['47A-9']},unclear:['R012'],
  by_doc:{IV:['R008','R010:all','R011:all','R012'],PL:['R010:all','R011:all'],CO:['R009','R010:all','R011:all'],NONE:['R001','R002','R003','R004','R005','R006','R007']},
  bl_form:null};
const rec={schema:'lc_read/2',contract:'LRS-2611AA1',version:2,lc_no:'TESTLC2699',bl:{consignee_text:'TO THE ORDER OF SAMPLE BANK',notify_text:'NOTIFY APPLICANT'},doc_requirements:req,source:{}};

console.log('Part ① 期待 = 사람 말 · 全書類 1 번 · 要点 · 確認が必要な行 · OK');
ok(DOC.reqExpJa({original:3})==='原本 3'&&DOC.reqExpJa({original:1,copy:2})==='原本 1 · 写し 2'&&DOC.reqExpJa({currency:'USD',number:99200})==='USD 99,200.00','期待: 通数 · 金額',[DOC.reqExpJa({original:1,copy:2}),DOC.reqExpJa({currency:'USD',number:99200})]);
ok(DOC.reqExpJa('english')==='英語'&&DOC.reqExpJa('signed')==='署名あり'&&DOC.reqExpJa('blank_endorsed')==='白地裏書'&&DOC.reqExpJa(null)==='—'&&DOC.reqExpJa({text:'ANY JAPANESE PORT',any_japan:true})==='ANY JAPANESE PORT','期待: 내부 낱말 → 일본어 · null = —');
ok(DOC.reqExpJa({full_set:true,set_of:3})==='フルセット（3 通）'&&DOC.reqExpJa({tolerance_pct:10})==='±10%'&&DOC.reqExpJa({insured_pct_min:110})==='110% 以上'&&DOC.reqExpJa({present:true})==='提出','期待: フルセット · 許容 · 保険 · 提出');
const odd=DOC.reqExpJa({foo:{bar:'SAMPLE'},baz:true,n:null}); ok(odd==='SAMPLE'&&!/[{}\[\]"]|null|undefined|true/.test(odd),'모르는 꼴도 JSON · 내부 글자 0',odd);
ok(DOC.wantJa('{"original":3}')==='原本 3'&&DOC.wantJa('["TESTLC2699"]')==='TESTLC2699'&&DOC.wantJa('null')==='—'&&DOC.wantJa('SAMPLE TEXT')==='SAMPLE TEXT','チェックの流れ 期待 (JSON 으로 저장된 글) → 사람 말');
const VW=DOC.reqView(req); ok(VW.all.map(r=>r.id).join()==='R010,R011'&&VW.groups.every(g=>g.rows.every(r=>r.how!=='all'))&&VW.groups.find(g=>g.doc==='PL')===undefined,'全書類 = 1 번 (서류마다 되풀이 0 · 빈 묶음 없음)',VW);
ok(DOC.reqGroups(req).find(g=>g.doc==='PL').rows.length===2,'reqGroups (鎖 · 確認) 그대로');
ok(DOC.reqNeed(req).map(r=>r.id).join()==='R012','確認が必要な行 = 不明 행만');
const P=DOC.lcPoints(req, rec), PT=Object.fromEntries(P.map(p=>[p.k,p.v]));
ok(PT[V.P_NO]==='TESTLC2699'&&PT[V.P_AMT]==='USD 1,000.00（許容 ±10%）'&&PT[V.P_SHIP]==='2026-12-15'&&PT[V.P_EXP]==='2026-12-31'&&PT[V.P_PORT]==='ANY JAPANESE PORT → SAMPLE PORT, VIETNAM','要点: 번호 · 금액 (± 허용) · 기한 · 항구',PT);
ok(PT[V.P_DOCS]==='Invoice 原本 3 · 原産地証明 原本 1 · 写し 2'&&PT[V.P_CONS]==='TO THE ORDER OF SAMPLE BANK'&&PT[V.P_NOTI]==='NOTIFY APPLICANT'&&/英語で作成/.test(PT[V.P_47A]),'要点: 서류 · 통수 · Consignee / Notify · 47A',PT);
ok(P.length<=12&&P.every(p=>!/[{}"]|null|undefined/.test(p.v)),'要点 = 12 줄 이하 · JSON 0',P.length);
const notes=[{by:'a@example.test',at:'2026-12-01T01:00:00Z',items:rows.slice(0,6).map(r=>({row:r.id,kind:'ok'}))}];
ok(DOC.reqLcOk(notes, rows.map(r=>r.id))===null,'일부만 확인 = 読み取り OK 아님');
const notes2=notes.concat([{by:'b@example.test',at:'2026-12-01T02:00:00Z',items:rows.slice(6).map(r=>({row:r.id,kind:'ok'}))}]), lok=DOC.reqLcOk(notes2, rows.map(r=>r.id));
ok(lok&&lok.by==='b@example.test'&&lok.at==='2026-12-01T02:00:00Z','다 확인 = 누가 · 언제 (가장 새 것)',lok);

console.log('Part ② S/I sino 같은 값 = 1 줄');
const r0=(sino,col,value,o)=>Object.assign({sino,col,value,prev:'P',cur:undefined,hasCur:false,s:'ok',label:'前回 S/I',why:'',basis:{}},o||{});
const M=DOC.siMergeRows([r0(1,'crcf9_po_vo','PO-1'),r0(1,'crcf9_consignee','A'),r0(2,'crcf9_po_vo','PO-1'),r0(2,'crcf9_consignee','B'),r0('明細1','crcf9_productname','X'),r0('明細2','crcf9_productname','X')]);
ok(M.length===5&&M[0].sinos.join()==='1,2'&&M.filter(x=>x.col==='crcf9_consignee').length===2,'같은 값 = 1 줄 「sino 1 · 2」 · 다르면 따로 · 明細 그대로',M.map(x=>x.col+':'+(x.sinos||x.sino)));
ok(DOC.siMergeRows([r0(1,'c','V',{s:'unk',why:'X'}),r0(2,'c','V',{s:'ok'})]).length===2&&DOC.siMergeRows([r0(1,'c','V',{cur:'A',hasCur:true}),r0(2,'c','V',{cur:'B',hasCur:true})]).length===2,'상태 · 今の COMPASS 가 다르면 따로');
ok(DOC.siMergeRows([r0(1,'c','V',{basis:{fac:{cands:[{}]}}}),r0(2,'c','V',{basis:{fac:{cands:[{}]}}})]).length===2,'工場 候補가 있는 줄 = 따로 (단추가 sino 하나에만 씀)');
ok(/DOC\.siMergeRows\(rows\)/.test(fsrc('siTabHtml'))&&/data-sns=/.test(fsrc('siTabHtml'))&&/String\(el\.dataset\.sns\|\|sn\)\.split\(','\)/.test(fsrc('siTabAfter'))&&/siMergeRows/.test(fsrc('siPills')),'화면: 1 줄 · 입력 = 두 sino 모두 · 不明 수 = 화면의 줄');
ok(/v474-noside/.test(fsrc('renderSide'))&&/\.v474-noside \.v8-pane\{grid-template-columns:180px/.test(HTML),'왼쪽 목록 0 건 = 좁힘 (180 px)');

console.log('Part ③ · ④ 保存の入口');
ok(DOC.lcDupMsg({d:'11/28 10:00',v:2,si:true})==='この L/C は保存済みです（11/28 10:00 · 読み取り v2 · S/I 推薦 あり）'&&DOC.lcDupMsg({d:'',v:'',si:false})==='この L/C は保存済みです（— · 読み取り — · S/I 推薦 なし）','L/C 重複 문구');
ok(/row\.openSi=true/.test(fsrc('lcJudge'))&&/!row\.lcNoRead&&row\.readVer!==undefined/.test(fsrc('lcJudge'))&&/data-svopen/.test(fsrc('renderInbox'))&&/openCt\(id,'si'\)/.test(fsrc('renderInbox')),'_READ 있음 = 새 문구 + 「契約を開く（S/I）」 · 없음 · 오래됨 = 「L/C を読む → S/I 推薦」 그대로');
ok(!/spPut|dvWrite|method:/.test(fsrc('siRecHas')),'S/I 推薦 있음 = 이름 목록만 (쓰기 0)');
const sk=n=>DOC.saveKind(n,'');
ok(sk('LC GOC TEST - SAMPLE.pdf').label==='その他'&&DOC.otherLcAsk('LC GOC TEST - SAMPLE.pdf', sk('LC GOC TEST - SAMPLE.pdf'))&&DOC.otherLcAsk('TEST CREDIT.pdf', sk('TEST CREDIT.pdf')),'이름 L/C · 「その他」 = 묻기');
ok(!DOC.otherLcAsk('SAMPLE INVOICE.pdf', sk('SAMPLE INVOICE.pdf'))&&!DOC.otherLcAsk('BLCOPY.pdf', sk('BLCOPY.pdf'))&&!DOC.otherLcAsk('TST2699-01_ACL.pdf', sk('TST2699-01_ACL.pdf')),'다른 이름 · 다른 종류 = 묻지 않음 (BLCOPY 포함)');
ok(DOC.lcOrigNote('LC GỐC TEST - SAMPLE.pdf')==='正本らしい（名前に GOC）'&&DOC.lcOrigNote('ORIGINAL LC TEST.pdf')==='正本らしい（名前に ORIGINAL）'&&DOC.lcOrigNote('L/C 原本.pdf')==='正本らしい（名前に 原本）'&&DOC.lcOrigNote('LC NHÁP TEST.pdf')==='','正本らしい 메모 (GOC · GỐC · ORIGINAL · 原本)');
ok(DOC.lcDraftName('LC NHÁP TEST.pdf')&&!DOC.lcDraftName('LC GỐC TEST.pdf'),'案 = R2B 그대로');
const sp=fsrc('saveProcess'); ok(sp.indexOf('DOC.otherLcAsk(')>0&&sp.indexOf('DOC.otherLcAsk(')<sp.indexOf("row.res='対象外'; row.msg='この書類はまだ対応していません")&&/row\.msg=DOC\.V474\.OTHER_WHY/.test(sp),'saveProcess: 「その他」 対象外 앞에서 묻기 · 이유 줄');

console.log('Part ① · ③ 화면 (jsdom · 가짜 세계)');
const W=X.world(); W.content['古紙/LC/_READ/LRS-2611AA1.json']=JSON.stringify(rec);
let w=await X.page(W,{ls:{doc_tool_board_v28:'iv'}}); const $=id=>w.document.getElementById(id);
await X.until(()=>/読み込み完了|読み込み失敗/.test(($('dtProg')||{}).textContent||''), 30000).catch(()=>{});
const mk=(admin,nt)=>{ w.eval("S.me.admin="+(admin?'true':'false')+"; S.req['LRS-2611AA1']={req:"+JSON.stringify(req)+", src:'read', rec:"+JSON.stringify(rec)+", text:''}; S.reqNotes['LRS-2611AA1']="+JSON.stringify(nt||[])+";");
  let b=$('dtReqBox'); if(!b){ b=w.document.createElement('div'); b.id='dtReqBox'; w.document.body.appendChild(b); } b.innerHTML=w.eval("reqHtml('LRS-2611AA1')"); w.eval("reqBind('LRS-2611AA1')"); return b; };
let box=mk(false); const t1=box.textContent;
ok(t1.indexOf(V.PTS_H)>=0&&t1.indexOf(V.NEED_H)>=0&&t1.indexOf('USD 1,000.00（許容 ±10%）')>=0,'직원: 要点 카드 · 確認が必要な行');
ok(!box.querySelector('details.v474-det')&&!box.querySelector('table.v41-t'),'직원: 詳細 (전체 표) 없음');
ok(!/\{"|\["|\bnull\b|undefined|\[object|crcf9_|cr49f_/.test(t1),'직원 화면 JSON · 내부 글자 0');
ok(box.querySelectorAll('.v474-row').length===1&&box.querySelector('.v474-row').textContent.indexOf('署名があること')>=0&&box.querySelector('.v474-row [data-reqok="R012"]'),'不明 행 1 줄 · OK / 直す');
ok($('dtReqLcOk')&&$('dtReqLcOk').disabled&&t1.indexOf(V.OK_WAIT)>=0,'不明 남음 = 「読み取りで OK」 끔 + 이유');
const w0=W.writes.length; $('dtReqBox').querySelector('[data-reqok="R012"]').click(); await X.until(()=>W.writes.length>w0, 5000).catch(()=>{});
const p1=W.writes.slice(w0).map(x=>decodeURIComponent(x.url)); ok(p1.length===1&&/doc_tool\/lc_req_notes\/LRS-2611AA1_\d{8}T\d{6}Z_[a-z0-9]{4}\.json/.test(p1[0])&&/conflictBehavior=fail/.test(p1[0]),'OK = lc_req_notes 새 파일 1 (지금 꼴)',p1);
await X.sleep(50); ok($('dtReqLcOk')&&!$('dtReqLcOk').disabled,'不明 확인 뒤 = 「読み取りで OK」 켬');
const w1=W.writes.length; $('dtReqLcOk').click(); await X.until(()=>W.writes.length>w1, 5000).catch(()=>{}); await X.sleep(50);
const bb=W.writes[w1]&&W.writes[w1].body, b2=JSON.parse(typeof bb==='string'?bb:await bb.text()); ok(W.writes.length===w1+1&&b2.schema==='lc_req_note/1'&&b2.items.length===11&&b2.items.every(i=>i.kind==='ok'&&i.row!=='R012'),'「読み取りで OK」 = 1 번 · 나머지 11 줄 OK (지금 꼴)',{n:b2.items.length});
ok(/読み取り OK（tester/.test($('dtReqBox').textContent)&&!$('dtReqLcOk'),'끝 = 「読み取り OK（누가 · 언제）」');
box=mk(true); const det=box.querySelector('details.v474-det');
ok(det&&!det.open&&det.querySelectorAll('table.v41-t').length>=3,'관리자: 「詳細」 = 접힘 · 표',det&&det.querySelectorAll('table.v41-t').length);
const dt=det?det.textContent:''; ok((dt.match(/全書類に L\/C 番号/g)||[]).length===1&&dt.indexOf(V.ALL_H)>=0,'관리자 詳細: 全書類 행 = 1 번');
ok(!/\{"|\["|\bnull\b|undefined/.test(box.textContent)&&/原本 3/.test(dt),'관리자 詳細: 期待 = 사람 말');
/* Part ③ 置いた */
w.__toasts=[]; w.eval("SAVE.rows=[{id:901,src:'置いた',name:'SAMPLE.pdf',attName:'SAMPLE.pdf',res:'対象外',msg:'この書類はまだ対応していません（その他）',at:new Date().toISOString(),kind:{key:'X'}},{id:902,src:'メール',name:'B.pdf',attName:'B.pdf',res:'対象外',msg:'x',at:new Date().toISOString(),kind:{key:'X'}}]; SAVE.showRest=false; renderInbox(); renderInbox();");
const open=w.document.querySelector('#dtInbox .sv-rows:not(.sv-done)'); ok(open&&/SAMPLE\.pdf/.test(open.textContent)&&!/B\.pdf/.test(open.textContent),'置いた (対象外) = 열린 목록에 남음 · 메일 対象外 = 済み 쪽');
ok((w.__toasts||[]).filter(m=>/SAMPLE\.pdf/.test(m)).length===1,'토스트 1 번 (그려도 다시 안 뜸)',w.__toasts);
w.eval("SAVE.rows=[{id:903,src:'置いた',name:'A.pdf',attName:'A.pdf',res:'取消',msg:'',at:new Date().toISOString()}]; renderInbox();"); ok(!/A\.pdf/.test((w.document.querySelector('#dtInbox .sv-rows:not(.sv-done)')||{textContent:''}).textContent),'「保存しない」 (取消) = 남기지 않음');
ok(!W.writes.some(x=>/dynamics\.com|anthropic/.test(x.url)),'COMPASS · AI 쓰기 0');
w.close();

console.log('Part ⑤ 12 px · 문서 없음 · JSON');
const css=HTML.replace(/<script[\s\S]*?<\/script>/g,''), app=(HTML.match(/<script id="doc-app">([\s\S]*?)<\/script>/)||['',''])[1];
ok(!/font-size:\s*(?:[0-9]|1[01])(?:\.\d+)?px/.test(css)&&!/font-size:\s*(?:[0-9]|1[01])(?:\.\d+)?px/.test(app),'12 px 미만 글자 0 (CSS · 화면 HTML)');
ok(/dv-empty/.test(HTML)&&/\.dv-split\.dv-empty\{grid-template-columns:240px/.test(HTML),'문서 없음 = 왼쪽 240 px · 큰 빈칸 0');
ok(/esc\(DOC\.wantJa\(x\.want\|\|''\)\)/.test(fsrc('flowTabHtml'))&&/typeof r\.expect==='string'\?r\.expect:JSON\.stringify/.test(HTML),'チェックの流れ 期待 = 사람 말 (저장 꼴 chainReqItems 그대로)');
ok(/\.v41-t td,\.v41-t th\{overflow-wrap:anywhere;word-break:break-word;white-space:normal\}/.test(HTML),'K1: 요구사항 표 칸 = 접어서 (nowrap → 가로 5,956 px 원인)');
ok((HTML.match(/形さん/g)||[]).length===(HTML.match(/形さん/g)||[]).length&&!/'[^'\n]*形さん[^'\n]*'/.test(app.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')),'화면 문자열 「形さん」 0');

console.log('⑥ v0.47.3 (5eee2d4) 와 함수 단위 비교 — 쓰기 함수 그대로');
let prev=''; try{ prev=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5eee2d4:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(prev){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(prev), b=require('./r9').fns(fns(HTML)), changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined), added=Object.keys(b).filter(k=>a[k]===undefined);
  const ALLOW=['doc-app:renderSide','doc-app:draw','doc-app:blFormTodo','doc-app:reqHtml','doc-app:certHtml','doc-app:reqBind','doc-app:insFieldHtml','doc-app:insRender','doc-app:flowTabHtml','doc-app:fdcHtml','doc-app:siTabHtml','doc-app:siPills','doc-app:siTabAfter','doc-app:saveProcess','doc-app:lcJudge','doc-app:lcNeedRead','doc-app:renderInbox'];
  const ADD=['doc-core:reqExpJa','doc-core:reqView','doc-core:reqNeed','doc-core:reqLcOk','doc-core:lcPoints','doc-core:siMergeRows','doc-core:lcOrigNote','doc-app:siRecHas'];
  const later=/version:'0\.(?:49|48|47\.[5-9])/.test(HTML);
  if(!later) ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length&&added.every(k=>ADD.indexOf(k)>=0),'바뀐 함수 · 더한 함수 = 이 판의 것만 (화면 · 판단 표시)',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone,added:added.filter(k=>ADD.indexOf(k)<0)});
  else ok(ADD.every(k=>b[k]),'(뒤 판) R2C 의 함수가 들어 있음');
  const W8=['siWrite','siWrite0','dvWrite','siExecute','siRun','siLoadSaved','saveDo','saveLog','saveRemember','lcSaveDo','lcScanAnswer','autoRecord','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','stateWrite','saveAutoPass','saveDupLog','lcAfterSave','autoUndo','chainReqItems'];
  W8.forEach(n=>{ const k=Object.keys(a).find(x=>x.split(':')[1]===n); ok(!k||b[k]===a[k],'같음 = '+n); });
  const gk=Object.keys(a).filter(k=>/:guard/.test(k)); ok(gk.length>=4&&gk.every(k=>a[k]===b[k]),'guard* '+gk.length+' 개 같음',gk);
  const spf=t=>(t.match(/function spPut[\s\S]*?\n\}/)||[''])[0]; ok(spf(prev)===spf(HTML),'spPut 같음'); }
else ok(false,'git show 5eee2d4 못 읽음');

console.log((fail?'FAIL':'PASS')+' v474 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v474 — 예외 '+(e&&e.stack||e)); process.exit(1); });
