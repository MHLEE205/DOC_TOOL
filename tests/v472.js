/* v0.47.2 시험 (지시서 R2A · 형님 실화면 「S/I 推薦 前回 칸 전부 (なし)」) — 가짜 거래처 (example.test · TEST · SAMPLE) · 네트워크 없음 · AI 0 · COMPASS 쓰기 0. node v472.js [html]
   ① 옛 저장본 (v0.38 前 · prevSi 없음) 판별 · T/T = 열면 자동으로 다시 만듦 (새 si_rec 파일 · 옛 파일 그대로) · 前回 칸 값 · 머리 「前回 (번호)」 · 같은 줄 접기
   ② 「要確認」 flag = 不明 (옛 Trade Term · L/C 2 回の判読) · v0.38 N75 가 確定 으로 둔 꼴 (PO = 契約番号 · T/T なので空欄 · 前回 n 件のみ · 最近 3 件で違う · L/C で確定) = 確定 그대로
   ③ L/C 옛 저장본 = 노란 띠 + 「推薦を作り直す」 · 「COMPASS に書き込む」 꺼짐 · 다시 만들기 실패 (T/T) = 옛 것 + 띠 · 쓰기 함수 그대로 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const X=require('./fake');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const clone=o=>JSON.parse(JSON.stringify(o)), FVK='@OData.Community.Display.V1.FormattedValue';
const G=(p,n)=>(p+'00000000').slice(0,8)+'-0000-4000-8000-'+String(n).padStart(12,'0');
const VER=(HTML.match(/version:'([\d.]+)'/)||[])[1];

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[789](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[789](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 (title · CFG 한 곳) · 푸터',VER);
ok(DOC.V472&&typeof DOC.siRecOld==='function'&&typeof DOC.siRecKind==='function','DOC 에 V472 · siRecOld · siRecKind');

console.log('① 옛 저장본 판별 (siRecOld)');
const TT_OLD='T/T 前回 S/I コピー (書類ツール v0.36.1 · AI なし)';
ok(DOC.siRecOld({kind:'tt', engine:TT_OLD})==='v0.36.1','v0.36.1 T/T = 옛 것 「v0.36.1」');
ok(DOC.siRecOld({kind:'tent', engine:'仮 S/I · 前回 S/I コピー (書類ツール v0.37 · AI なし)'})==='v0.37','v0.37 仮 S/I = 옛 것');
ok(DOC.siRecOld({kind:'tt', engine:'T/T 前回 S/I コピー (書類ツール v0.38 · AI なし)'})===''&&DOC.siRecOld({kind:'tt', engine:'T/T 前回 S/I コピー (書類ツール v0.47.2 · AI なし)'})==='','v0.38 · v0.47.2 = 새 것 (前回 S/I 없는 첫 바이어도 옛 것 아님)');
ok(DOC.siRecOld({kind:'tt', engine:'T/T'})===DOC.V472.OLD_UNK&&DOC.siRecOld({kind:'tt', engine:'T/T', prevSi:{no:'X', sinos:{}}})==='','판 글자 없는 T/T = prevSi 없음 → 「v0.37 以前」 · 있음 → 새 것');
ok(DOC.siRecOld({engine:'a1_bench v0.12 @0000000 (R2 · マスター)'})===DOC.V472.OLD_UNK&&DOC.siRecOld({engine:'a1_bench v0.14 @0000000 (R2 · マスター)', firstBank:true})===''&&DOC.siRecOld({engine:'a1_bench v0.14 @0000000', firstBank:false, prevSi:{no:'X'}})==='','L/C = firstBank (v0.38 부터) 없음 → 옛 것 · 있음 → 새 것');
ok(DOC.siRecKind({engine:TT_OLD})==='tt'&&DOC.siRecKind({engine:'仮 S/I · 前回 S/I コピー (書類ツール v0.36)'})==='tent'&&DOC.siRecKind({engine:'a1_bench v0.12'})==='lc'&&DOC.siRecKind({kind:'tt'})==='tt','kind 없는 옛 파일 = engine 글자로 T/T · 仮 · L/C');
ok(DOC.siRecOld(null)===''&&DOC.siRecOld('x')==='','이상한 값 = 옛 것 아님 (오류 0)');

console.log('② 「要確認」 flag = 不明 (siState38)');
{ const st=(col,flag,extra)=>DOC.siState38(Object.assign({col, value:'V', prev:'V', basis:{source:'前回 S/I', flag}, tt:true},extra||{}));
  const tt=st('cr49f_payment_terms','要確認 · Trade Term（前回: CIF SAMPLE PORT EXCLUDING DTHC INCLU… · 今回の契約: CIF）');
  ok(tt.s==='unk'&&tt.why==='Trade Term（前回: CIF SAMPLE PORT EXCLUDING DTHC INCLU… · 今回の契約: CIF）','v0.33 Trade Term 「要確認」 (옛 저장본) = 不明 · 이유 = flag 글 (머리 「要確認 · 」 뗌)',tt);
  const d3=st('crcf9_consignee','要確認 · 最近 3 件で違う (A / B)'); ok(d3.s==='unk'&&d3.why==='最近 3 件で違う: A / B','v0.47.3 (R2B 결정 #12): 최근 3 건 다름 = 不明 「最近 3 件で違う: 값」 (전: 確定 · v0.38 N75 · v38 시험 15 · 형님 결정)',d3);
  ok(st('crcf9_po_vo','要確認 · PO = 契約番号 (前回 LRS-2699ZZ1 → 今回の番号)').s==='ok','PO = 契約番号 = 確定 그대로 (規則 · v0.38 N75)');
  ok(st('cr49f_lc_no','要確認 · T/T なので空欄 (前回: TESTLC)',{value:'', prev:'TESTLC'}).s==='ok','T/T なので空欄 = 確定 그대로 (規則)');
  ok(st('crcf9_notify_party','要確認 · 前回 2 件のみ').s==='ok','前回 n 件のみ = 確定 그대로 (값 = 前回 그대로 · 거짓 不明 꼴)');
  ok(DOC.siState38({col:'crcf9_consignee', value:'V', prev:'V', basis:{flag:'要確認 · ライセンス番号（TEST FACTORY · L/C で確定 · 前回 LRS-2699ZZ1）', lic:['MST 0000000000'], fac:{lc:'0000000000'}}, tt:true}).s==='ok','L/C 로 정해진 라이선스 = 確定 그대로 (v0.34)');
  ok(st('crcf9_po_vo','要確認 · 毎回変わる (前回: PO-1)').s==='unk'&&st('cr49f_payment_terms','要確認 · 今回の契約は FOB').s==='unk','이미 不明 이던 꼴 = 그대로 不明');
  ok(st('crcf9_consignee','').s==='ok'&&st('crcf9_consignee','参考 メモ').s==='ok','flag 없음 · 「要確認」 로 시작 안 함 = 그대로');
  ok(DOC.siState38({col:'crcf9_consignee', value:'V', prev:'V', basis:{learn:true, flag:'要確認 · 2 回の判読が違う'}, tt:true}).label===DOC.V38.S_LEARN,'학습 규칙 (2 번 고침) = 학습이 먼저 (確定 「学習」)');
  /* 새 추천 (ttRecommend) 에서도 같은 판정 */
  const P=(n,o)=>({no:'LRS-2699ZZ'+n, date:'2026-0'+n+'-01', sis:[Object.assign({crcf9_sino:1},DOC.SI_HEAD_COLS.reduce((a,k)=>(a[k]='TEST '+k,a),{}),{cr49f_lc_no:'',cr49f_payment_terms:'CFR SAMPLE PORT',crcf9_po_vo:'PO-SAME'},o||{})]});
  const r=DOC.ttRecommend({no:'LRS-2699ZZ4', prev:[P(3,{crcf9_consignee:'SAMPLE CONSIGNEE NEW'}),P(2),P(1)], sale:[], term:'CFR', pod:'', country:'KOREA'}), b=r.rec.basis[1], s=r.rec.sinos[1];
  const S38=c=>DOC.siState38({col:c, value:s[c], prev:P(3,{crcf9_consignee:'SAMPLE CONSIGNEE NEW'}).sis[0][c], basis:b[c], tt:true});
  ok(/最近 3 件で違う/.test(b.crcf9_consignee.flag||'')&&S38('crcf9_consignee').s==='unk','새 추천: 최근 3 건에서 바뀐 Consignee = 不明 (v0.47.3 R2B 결정 #12 · 전: 確定)',b.crcf9_consignee);
  ok(S38('crcf9_notify_party').s==='ok'&&S38('cr49f_payment_terms').s==='unk','새 추천: 3 건 같음 = 確定 그대로 · Trade Term 前回 「CFR SAMPLE PORT」 ↔ 契約 「CFR」 = 不明 (v0.47.3 R2B 결정 #12 ②)'); }

console.log('③ 화면 — T/T 옛 저장본 → 자동으로 다시 만듦 (AI 0) · L/C 옛 저장본 = 띠 + 버튼 · 쓰기 버튼 꺼짐');
const W=X.world(), T=W.T, D=n=>X.addDays(T,n), b2=X.g('c',2), item1=G('17e0',1), item2=G('17e0',2);
const ct=(n,no,date)=>({cr49f_sale_contractid:G('7c00',n),cr49f_sale_contract_no:no,cr49f_pay_cls:2,['cr49f_pay_cls'+FVK]:'TT',cr49f_terms_conditions:'CFR',_cr49f_buyer_id_value:b2,['_cr49f_buyer_id_value'+FVK]:'BUYER-B',cr49f_sale_contract_date:date,cr49f_latest_shipment:null});
W.contracts.push(ct(1,'LRS-2607BB1',D(-110)),ct(2,'LRS-2608BB1',D(-80)),ct(3,'LRS-2609BB1',D(-50)),ct(4,'LRS-2610BB1',D(-30)));
W.contracts.find(c=>c.cr49f_sale_contract_no==='LRS-2611BB1').cr49f_sale_contract_date=D(-10);
const head=(n,c,o)=>Object.assign({cr49f_s_iid:G('5100',n),_cr49f_sale_contract_id_value:G('7c00',c),crcf9_sino:1,modifiedon:'2026-11-01T00:00:00Z'},DOC.SI_HEAD_COLS.reduce((a,k)=>(a[k]='TEST '+k,a),{}),{cr49f_lc_no:'',cr49f_payment_terms:'CFR SAMPLE PORT KR',crcf9_place_of_delivery_1:'SAMPLE PORT KR',crcf9_port_of_discharge:'SAMPLE PORT KR'},o);
W.sis.push(head(1,1,{crcf9_po_vo:'PO-TEST-1',crcf9_vo_no:'VO-SAME'}),head(2,2,{crcf9_po_vo:'PO-TEST-2',crcf9_vo_no:'VO-SAME'}),head(3,3,{crcf9_po_vo:'PO-TEST-3',crcf9_vo_no:'VO-SAME',crcf9_consignee:'SAMPLE CONSIGNEE (PREV)'}));
W.dets=[{crcf9_s_i_detailid:G('de00',3),_crcf9_s_i_id_value:G('5100',3),_crcf9_item_id_value:item1,_crcf9_sale_detail_id_value:G('5d00',3),crcf9_productname:'SAMPLE ITEM A (S/I)',crcf9_hs_code:'HS CODE: 0000.00',crcf9_weight:10,crcf9_price:1}];
W.sale=W.sale.concat([{cr49f_sale_detailid:G('5d00',4),_cr49f_sale_contract_id_value:G('7c00',4),_cr49f_item_id_value:item1,['_cr49f_item_id_value'+FVK]:'11',cr49f_quantity:120,cr49f_price:80}]);
W.items=W.items.concat([{cr49f_itemid:item1,cr49f_item:'SAMPLE ITEM A'},{cr49f_itemid:item2,cr49f_item:'SAMPLE ITEM B'}]);
/* 옛 저장본 (v0.36.1 꼴 — prevSi · prevDet 없음 · 옛 要確認 flag) */
const REC='古紙/-. AI 活用/D-00/doc_tool/si_rec', file=n=>({id:'i'+n.length, name:n, file:{}, size:10, lastModifiedDateTime:'2026-11-28T00:00:00Z'});
const oldTT=no=>({no, kind:'tt', at:'2026-11-27T15:40:16.000Z', engine:TT_OLD, model:'AI なし', cost:0, ms:900,
  rec:{sinos:{1:Object.assign(DOC.SI_HEAD_COLS.reduce((a,k)=>(a[k]='OLD '+k,a),{}),{cr49f_lc_no:'',crcf9_po_vo:no})}, basis:{1:{crcf9_po_vo:{source:'前回 S/I', flag:'要確認 · PO = 契約番号 (前回 LRS-2609BB1 → 今回の番号)'}, cr49f_payment_terms:{source:'前回 S/I', flag:'要確認 · Trade Term（前回: CFR SAMPLE PORT KR EXCLUDING DTHC · 今回の契約: CFR）'}}}, details:[]},
  tt:{prev:'LRS-2609BB1', recent:['LRS-2609BB1']}, priors:{same:['LRS-2609BB1']}, lc:null, fieldHead:DOC.SI_HEAD_COLS.slice(), current:[], sale:[]});
const oldLC={no:'LRS-2611AA1', at:'2026-11-27T15:00:00.000Z', engine:'a1_bench v0.12 @0000000 (R2 · マスター)', model:'test-model', cost:0.5, ms:1000,
  rec:{sinos:{1:DOC.SI_HEAD_COLS.reduce((a,k)=>(a[k]='LC '+k,a),{})}, basis:{1:{crcf9_consignee:{source:'LC 46A', flag:'要確認 · 2 回の判読が違う'}}}, details:[]}, priors:{same:[]}, lc:{lcNo:'TESTLC001'}, fieldHead:DOC.SI_HEAD_COLS.slice(), current:[], sale:[]};
W.sp[REC]=[file('LRS-2610BB1_20261127-154016.json'), file('LRS-2607BB1_20261127-154000.json'), file('LRS-2611AA1_20261127-150000.json')];
W.content[REC+'/LRS-2610BB1_20261127-154016.json']=JSON.stringify(oldTT('LRS-2610BB1'));
W.content[REC+'/LRS-2607BB1_20261127-154000.json']=JSON.stringify(oldTT('LRS-2607BB1'));
W.content[REC+'/LRS-2611AA1_20261127-150000.json']=JSON.stringify(oldLC);
const before=JSON.stringify(W.content);
const w=await X.page(W,{ls:{doc_tool_who:'all', leenai_apikey_v1:'TEST-KEY-NOT-REAL'}});
const inner=w.fetch; w.fetch=async(url,init)=>{ url=String(url); if(/api\.anthropic\.com/.test(url)){ W.req.push('AI '+url); throw new Error('AI を呼んではいけない'); }
  if(url.indexOf(X.DV)===0&&init&&init.method&&init.method.toUpperCase()!=='GET'){ W.req.push('DVWRITE '+url); throw new Error('COMPASS に書いてはいけない'); } return inner(url,init); };
const $=id=>w.document.getElementById(id), txt=id=>($(id)||{}).textContent||'';
const openCt=async no=>{ $('dtQ').value=no; $('dtGo').click(); await X.until(()=>$('dtCt').style.display==='flex'&&new RegExp(no).test(txt('dtCtSum')));
  const b=w.document.querySelector('#dtCtTabs button[data-tab="si"]'); if(b&&!b.classList.contains('on')) b.click(); };

/* T/T — 열면 다시 만듦 */
const w0=W.writes.length;
await openCt('LRS-2610BB1');
await X.until(()=>/古い推薦を作り直しました/.test(txt('dtCtBody'))||/推薦できません/.test(txt('dtCtBody')),10000).catch(()=>{});
const body=txt('dtCtBody');
ok(body.indexOf(DOC.V472.REMADE.replace('{o}','v0.36.1').replace('{n}',VER))>=0,'T/T 옛 저장본 → 자동으로 다시 만듦 + 한 줄 「古い推薦を作り直しました（v0.36.1 → v'+VER+'）」',body.slice(0,400));
const puts=W.writes.slice(w0).map(x=>decodeURIComponent(x.url));
ok(puts.length===1&&/si_rec\/LRS-2610BB1_\d{8}-\d{6}\.json/.test(puts[0])&&/conflictBehavior=fail/.test(puts[0])&&puts[0].indexOf('20261127-154016')<0,'새 저장본 = si_rec 새 파일 1 개 (덮어쓰기 0 · 옛 이름 아님)',puts);
ok(!W.writes.slice(w0).some(x=>x.method==='DELETE'||/si_rec\/LRS-2610BB1_20261127-154016/.test(decodeURIComponent(x.url)))&&JSON.stringify(W.content)===before,'옛 파일 지우기 · 덮어쓰기 0');
ok(!W.req.some(r=>/^AI |^DVWRITE /.test(r)),'AI 0 · COMPASS 쓰기 0');
const th=[...w.document.querySelectorAll('#dtCtBody table.si38 th')].map(x=>x.textContent);
ok(th[1]==='前回 (LRS-2609BB1)','머리 「前回 (LRS-2609BB1)」 (옛 = 번호 없음)',th);
ok(/ほか \d+ 項目 前回と同じ/.test(txt('dtCtBody')),'前回와 같은 줄 접기 (펴기 전)');
if($('dtSiAll')){ $('dtSiAll').click(); await X.sleep(30); }
const prevCells=[...w.document.querySelectorAll('#dtCtBody td.si38-prev')].map(x=>x.textContent);
ok(prevCells.length>0&&prevCells.some(t=>t!==DOC.V38.PREV_NONE)&&prevCells.some(t=>/SAMPLE CONSIGNEE \(PREV\)/.test(t)),'前回 칸 = 前回 S/I 값 (전부 「(なし)」 아님)',prevCells.slice(0,6));
ok(/ほか \d+ 項目 前回と同じ/.test(body),'前回와 같은 줄 접기');
ok($('dtSiWrite')&&!$('dtSiWrite').disabled&&!$('dtSiRemake')&&!w.document.querySelector('#dtCtBody .si-old'),'다시 만든 뒤 = 띠 없음 · 「COMPASS に書き込む」 켜짐');

/* T/T — 다시 만들기 실패 (앞선 계약에 S/I 없음) = 옛 것 + 띠 · 쓰기 버튼 꺼짐 · 不明 = 옛 Trade Term */
const w1=W.writes.length;
await openCt('LRS-2607BB1');
await X.until(()=>!!w.document.querySelector('#dtCtBody .si-old'),10000).catch(()=>{});
const b2t=txt('dtCtBody');
ok(!!w.document.querySelector('#dtCtBody .si-old')&&b2t.indexOf(DOC.V472.OLD_BAND.replace('{o}','v0.36.1'))>=0,'다시 만들기 실패 → 옛 저장본 + 노란 띠 「古い推薦（v0.36.1）— …」',b2t.slice(0,400));
ok($('dtSiWrite')&&$('dtSiWrite').disabled&&!!$('dtSiRemake'),'옛 저장본 = 「COMPASS に書き込む」 꺼짐 · 「推薦を作り直す」 버튼');
ok(/Trade Term（前回: CFR SAMPLE PORT KR EXCLUDING DTHC/.test(b2t)&&/不明 [1-9]/.test(txt('dtSiPills')),'옛 Trade Term 要確認 = 不明 (이유 = flag) · 不明 n ≥ 1',txt('dtSiPills'));
ok(W.writes.length===w1,'실패 = 쓰기 0');

/* L/C — 띠 + 버튼 · 자동으로 안 만듦 (AI 비용) */
const w2=W.writes.length;
await openCt('LRS-2611AA1');
await X.until(()=>!!w.document.querySelector('#dtCtBody .si-old'),10000).catch(()=>{});
const b3=txt('dtCtBody');
ok(b3.indexOf(DOC.V472.OLD_BAND.replace('{o}',DOC.V472.OLD_UNK))>=0&&!!$('dtSiRemake')&&$('dtSiRemake').textContent===DOC.V472.OLD_BTN,'L/C 옛 저장본 = 노란 띠 「古い推薦（v0.37 以前）…」 + 「推薦を作り直す」',b3.slice(0,400));
ok($('dtSiWrite')&&$('dtSiWrite').disabled&&$('dtSiWrite').title===DOC.V472.WRITE_OFF,'L/C 옛 저장본 = 「COMPASS に書き込む」 꺼짐 (이유 title)');
ok(W.writes.length===w2&&!W.req.some(r=>/^AI /.test(r)),'L/C = 자동으로 다시 만들지 않음 (AI 0 · 쓰기 0)');
ok(/2 回の判読が違う/.test(b3),'L/C 옛 flag 「要確認」 = 不明 (이유 표시)');
ok(/rmk\.onclick=\(\)=>siRun\(id,/.test(HTML),'「推薦を作り直す」 = 지금의 siRun 그대로');

console.log('④ 쓰기 함수 그대로 (v0.47.1 899b796 와 함수 단위 비교)');
let prev=''; try{ prev=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','899b796:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(prev){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(prev), b=require('./r9').fns(fns(require('./r37').html(HTML)))   /* v0.49.6.1 (R37): lcReadNow 바뀜 되돌린 꼴 */, changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined), added=Object.keys(b).filter(k=>a[k]===undefined);
  const ALLOW=['doc-core:siState38','doc-app:siTabHtml','doc-app:siTabAfter'], ADD=['doc-core:siRecKind','doc-core:siRecOld'];
  const v48=(V=>V.ge(V.cfg(HTML),'0.47.3'))(require('./ver'));   /* v0.47.3: R2B の変更もある → この版 (R2A) の関数が入っていることだけ (R2B は v473.js) */   // wip/R2 (v0.48) = R2 の変更もある → この版の 3 関数が入っていることだけ
  if(!v48) ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length&&added.every(k=>ADD.indexOf(k)>=0),'바뀐 함수 = siState38 · siTabHtml · siTabAfter · 더한 함수 = siRecKind · siRecOld 만',{changed,gone,added});
  else ok(ADD.every(k=>b[k])&&ALLOW.every(k=>changed.indexOf(k)>=0),'(v0.48) R2A 의 함수가 들어 있음',{changed});
  ['siWrite','siWrite0','dvWrite','siExecute','siRun','siLoadSaved','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  Object.keys(a).filter(k=>/:guard/.test(k)).forEach(k=>ok(b[k]===a[k],'같음 = '+k)); }
else console.log('  (git 기록 없음 — 비교 생략)');
console.log((fail?'FAIL':'PASS')+' v472 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v472 예외',e.stack); process.exit(1); });
