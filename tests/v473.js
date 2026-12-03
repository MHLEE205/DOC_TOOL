/* v0.47.3 시험 (지시서 R2B · 결정 #10 ~ #12) — 가짜 거래처 (example.test · TEST · SAMPLE) · 네트워크 없음 · AI 0 · COMPASS 쓰기 0. node v473.js [html]
   Part 0 保険 — H1 모든 S/I 明細 (sino 순 · 앞 줄 品名 빔 → 뒤 줄) · H2 CIF 자동 (N/W × 販売単価 · 없으면 S/I 明細 단가 · 단가 없음 = 不明) · H3 T/T = 회색 안내 / L/C = 지금 문구
   Part 1 E 새 판 띠 (판 읽기 · 닫기 · 같은 판 다시 안 뜸 · 실패 = 조용히) · F 「自分（管理者 = 全員）」 · D 「期限なし（CUT 未定）」 (판정 그대로 · 회색 글자)
   Part 2 D-01 판독 JSON 만 있는 L/C = 확인 (노랑) · FD 끝 계약 제외 · 이름 꼴 다른 것 = 무시 · 목록만 (내용 읽기 0)
   Part 3 S1 案 (NHÁP · DRAFT …) = 「保存しない」 먼저 · 같은 첨부 = 1 줄 · 문구 · S2 保存済み L/C 문구 + 見比べる · S3 화면 글자 「形さん」 0
   Part 4 最近 3 件で違う = 不明 · 前回 n 件のみ = 確定 · T/T Trade Term 前回 글이 길면 = 不明
   ⑤ v0.47.2 (093ad84) 와 함수 비교 — 쓰기 함수 · guard* 그대로 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const X=require('./fake');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const FVK='@OData.Community.Display.V1.FormattedValue', V=DOC.V473||{};
const VER=(HTML.match(/version:'([\d.]+)'/)||[])[1];

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.(?:47\.[3-9]|48)(?:\.\d+)?<\/title>/.test(HTML)&&(HTML.match(/version:'0\.\d+(?:\.\d+)?'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 (title · CFG 한 곳) · 푸터',VER);
ok(DOC.V473&&['insItems','insCif','verOf','verNewer','d01Index','lcDraftName','saveDupKey','saveDupMerge'].every(k=>typeof DOC[k]==='function'),'DOC 에 V473 · 새 함수');

console.log('Part 0 H1 — 모든 S/I 明細 (sino 순 · D-04 v2.2)');
const sd=n=>'0000000'+n+'-0000-4000-8000-0000000000sd';
const SIs=[{cr49f_s_iid:'si-2',crcf9_sino:2},{cr49f_s_iid:'si-1',crcf9_sino:1}];   // 순서 뒤집어 넣음
const DETS={'si-1':[{_crcf9_sale_detail_id_value:sd(1),crcf9_productname:'',crcf9_hs_code:'',crcf9_price:0},{_crcf9_sale_detail_id_value:sd(2),crcf9_productname:'SAMPLE ITEM B',crcf9_hs_code:'0000.00',crcf9_price:150}],
  'si-2':[{_crcf9_sale_detail_id_value:sd(1),crcf9_productname:'SAMPLE ITEM A',crcf9_hs_code:'1111.11',crcf9_price:90}]};
const CTS=[{_crcf9_sale_detail_id_value:sd(1),crcf9_quantity:20,crcf9_n_w:10000},{_crcf9_sale_detail_id_value:sd(1),crcf9_quantity:22,crcf9_n_w:10550},{_crcf9_sale_detail_id_value:sd(2),crcf9_quantity:10,crcf9_n_w:5123}];
const it=DOC.insItems({sis:SIs, details:DETS, containers:CTS, salePrice:{[sd(1)]:200}});
ok(it.length===2&&it[0].productname==='SAMPLE ITEM A'&&it[0].bales===42&&it[0].nwKg===20550&&it[1].productname==='SAMPLE ITEM B','sino 1 의 品名 빔 → sino 2 의 品名 (販売明細 1 줄 · 2 sino 합침)',it);
ok(it[0].hsCode==='1111.11','뒤 줄을 쓰면 HS 도 그 줄',it[0]);
const H=DOC.insPlan({items:it, iv:'TEST-IV-1', country:'KOREA', pod:'SAMPLE PORT KR'});
ok(!/PRODUCT NAME MISSING/.test(H.goods.value)&&/SAMPLE ITEM A EX JAPAN, 42BALES, 20\.55MT/.test(H.goods.value)&&/TOTAL 52BALES/.test(H.goods.value),'Goods 에 品名 (MISSING 없음) · TOTAL',H.goods.value);
const one=DOC.insItems({sis:[{cr49f_s_iid:'si-1',crcf9_sino:1}], details:{'si-1':DETS['si-1']}, containers:CTS});
ok(one[0].productname===''&&/PRODUCT NAME MISSING/.test(DOC.insPlan({items:one}).goods.value),'S/I 하나에만 品名 이 비면 = 지금처럼 MISSING (거짓 品名 0)');
const orphan=DOC.insItems({sis:SIs, details:DETS, containers:CTS.concat([{_crcf9_sale_detail_id_value:sd(9),crcf9_quantity:5,crcf9_n_w:2000}])});
ok(orphan.length===3&&orphan[2].productname===''&&orphan[2].nwKg===2000,'明細 에 없는 컨테이너 = 品名 없이 남김 (무게를 잃지 않음)',orphan);
ok(DOC.insItems({sis:SIs, details:DETS, containers:[{_crcf9_sale_detail_id_value:sd(2),crcf9_quantity:0,crcf9_n_w:0}]}).length===0,'N/W 0 明細 = 안 냄 (D-04)');
ok(DOC.insItems({sis:[Object.assign({_details:DETS['si-2']},SIs[0])], details:{}, containers:CTS.slice(0,1)})[0].productname==='SAMPLE ITEM A','S/I 의 _details 도 읽음');

console.log('Part 0 H2 — CIF 자동');
ok(it[0].price===200&&it[1].price===150,'단가 = 販売明細 → 없으면 S/I 明細',it.map(x=>x.price));
ok(DOC.insCif(it)===Math.round((Math.round(20.55*200*100)/100+Math.round(5.123*150*100)/100)*100)/100&&DOC.insCif(it)===4878.45,'CIF = Σ round(N/W MT × 단가, 2) = 4878.45',DOC.insCif(it));
ok(DOC.insCif([{nwKg:1000,price:100},{nwKg:500,price:0}])===0&&DOC.insCif([])===0,'단가 없는 줄이 있으면 0 (= 不明 · 반쪽 금액 0)');
const A1=DOC.insPlan({items:it, cif:4878.45, cifAuto:true, currency:'USD'}), A2=DOC.insPlan({items:it, cif:5000, cifAuto:false, currency:'USD'}), A0=DOC.insPlan({items:it, cif:0});
ok(A1.amount.st===DOC.V41.INS.ST_OK&&A1.amount.value==='USD 5,366.30'&&A1.amount.src.indexOf(V.CIF_AUTO)===0,'자동 CIF → 保険金額 確定 · 근거 「CIF 自動 (N/W × 単価) · 手で直せます」',A1.amount);
ok(A2.amount.st===DOC.V41.INS.ST_OK&&A2.amount.src.indexOf(V.CIF_AUTO)<0&&A2.amount.value==='USD 5,500.00','손으로 고친 값 = 그 값 · 「自動」 없음',A2.amount);
ok(A0.amount.st===DOC.V41.INS.ST_Q&&A0.amount.src==='CIF なし','단가 없음 = 지금처럼 不明');

console.log('Part 0 H3 — T/T 문구');
const T1=DOC.insPlan({items:it, tt:true}), L1=DOC.insPlan({items:it, tt:false});
ok(T1.info.indexOf(V.TT_NOLC)>=0&&T1.warn.indexOf(DOC.V41.INS.NO_LC)<0,'T/T = 회색 안내 「T/T（L/C なし）…」 (경고 아님)',T1);
ok(L1.warn.indexOf(DOC.V41.INS.NO_LC)>=0&&!L1.info.length,'L/C 계약 + 요구사항 표 없음 = 지금 문구 그대로');
const fsrc=n=>{ const m=HTML.match(new RegExp('(?:async )?function '+n+'\\([\\s\\S]*?\\n(?=(?:async )?function |/\\*|const |let |S\\.)')); return m?m[0]:''; };
const iT=fsrc('insTabAfter'), iP=fsrc('insPrices'), iR=fsrc('insRender');
ok(/DOC\.insItems\(\{sis:cp\.sis/.test(iT)&&!/pickBlSi\(cp\.sis\)\|\|cp\.sis\[0\]\|\|\{\}, dets=/.test(iT)&&/tt:!!cp\.meta\.pay&&DOC\.up\(cp\.meta\.pay\)!=='LC'/.test(iT),'insTabAfter = 모든 S/I · T/T 표시');
ok(/cr49f_sale_details\?\$filter/.test(iP)&&/crcf9_price/.test(iP)&&!/method|PATCH|POST|spPut|dvWrite/.test(iP),'단가 읽기 = GET (dvAll) 만',iP.slice(0,200));
ok(/X\.cifAuto>0&&\+X\.cif===X\.cifAuto/.test(iR)&&/P\.info/.test(iR),'insRender = 자동 표시 · 회색 안내');
ok(/年/.test(fsrc('insTabAfter'))&&/'年'\+etd\.slice\(5,7\)\+'月'/.test(HTML),'H4 Sailing on or about = 年月日 그대로');

console.log('Part 1 E · F · D');
ok(DOC.verOf(HTML)===VER&&DOC.verOf('x')===''&&DOC.verNewer('0.47.9',VER)&&!DOC.verNewer(VER,VER)&&!DOC.verNewer('',VER),'판 읽기 · 다르면 새 판',DOC.verOf(HTML));
const s1n=DOC.ttTodo({no:'LRS-2699TT1', pay:'TT', created:'2026-11-01T00:00:00Z', sis:[], hist:1, cut:''}, DOC.jst('2026-11-20T03:00:00Z'));
const s1c=DOC.ttTodo({no:'LRS-2699TT1', pay:'TT', created:'2026-11-01T00:00:00Z', sis:[], hist:1, cut:'2026-11-25'}, DOC.jst('2026-11-20T03:00:00Z'));
ok(s1n.dueText===V.NO_CUT&&s1n.noCut&&DOC.whenLabel(s1n,DOC.jst('2026-11-20T03:00:00Z'))===V.NO_CUT&&DOC.todoGroup(s1n,DOC.jst('2026-11-20T03:00:00Z'))==='today','D: CUT 없음 = 「期限なし（CUT 未定）」 · 판정 (group) 그대로',s1n);
ok(s1c.due!=null&&!s1c.noCut&&s1c.dueText===undefined,'D: CUT 있음 = 기한 그대로');
ok(/d-'\+esc\(p\.noCut\?'none':g\)/.test(fsrc('v8Next')),'D: 칩 = 회색 (글자만 · 띠 · 정렬 그대로)');

console.log('Part 2 D-01');
const IX=DOC.d01Index([{name:'LRS-2699TT1_TESTLC001.json', lastModifiedDateTime:'2026-11-30T01:00:00Z'},{name:'LRS-2699XS1_TESTLC002__20261126_052538.json', hist:true},{name:'LRS-2699XS1_TESTLC002__20261120_000000.json', hist:true},{name:'memo.json'},{name:'LRS-2699TT1_TESTLC001.pdf'}]);
ok(IX.by['LRS-2699TT1'][0].lcNo==='TESTLC001'&&IX.by['LRS-2699TT1'][0].at==='2026-11-30'&&IX.by['LRS-2699XS1'][0].at==='2026-11-26'&&IX.by['LRS-2699XS1'].length===2&&IX.other===1,'이름 꼴 (맨 위 · 履歴 __날짜) · 새 순 · 다른 꼴 = 수만',IX);
const JC=o=>DOC.judgeCt(Object.assign({pay:'LC', ct:'LRS-2699XS1', lcFiles:[], lcOrig:[], sis:[]}, o));
const j1=JC({d01:IX.by['LRS-2699XS1']});
ok(j1.lc.s==='todo'&&j1.lc.d01&&j1.lc.why.indexOf(V.D01_WHY)===0&&/TESTLC002 · 11\/26/.test(j1.lc.why),'_READ · 古紙/LC 없음 + D-01 있음 = 확인 (노랑) 「L/C 着（D-01 で読んだ …）」 · 번호 · 날짜',j1.lc);
ok(j1.arrival==='no'&&j1.si.lcNone,'판정 (L/C 도착 · S/I) 에는 D-01 을 쓰지 않음 (L/C 정보 = _READ 원칙)',j1);
ok(JC({d01:IX.by['LRS-2699XS1'], d01Done:true}).lc.s==='wait','FD 끝난 계약 = 안 뜸');
ok(JC({d01:IX.by['LRS-2699XS1'], lcFiles:['LRS-2699XS1.json']}).lc.s==='done'&&JC({d01:IX.by['LRS-2699XS1'], lcOrig:['LRS-2699XS1_TESTLC002.pdf']}).lc.s==='wait'&&!JC({d01:IX.by['LRS-2699XS1'], lcOrig:['x.pdf']}).lc.d01,'_READ · 古紙/LC 에 있으면 = 지금 그대로');
ok(JC({d01:IX.by['LRS-2699XS1'], lcFiles:undefined}).lc.s==='load'&&JC({pay:'TT', d01:IX.by['LRS-2699XS1']}).lc.s==='na'&&JC({}).lc.s==='wait','읽는 중 · T/T · D-01 없음 = 지금 그대로');

console.log('Part 3 S1 · S2 · S3');
ok(['LC NHÁP LEENEAR.pdf','LC NHÁP.pdf','LC NHAP.pdf','LC_DRAFT.pdf','DRF LC.pdf','LC 草案.pdf','LC案.pdf'].every(DOC.lcDraftName),'案 이름 = NHÁP · NHAP · DRAFT · DRF · 草案 · 案');
ok(!['LC 0000IL2699001 - TEST.pdf','LC_TESTLC001.pdf','DRAFTING LC.pdf'].some(DOC.lcDraftName),'정식 이름 = 아님');
ok(DOC.V36.SCAN_MSG==='画像の PDF なので中身を読めません。L/C の正本なら「はい」→ 契約を選ぶ · 案や別の書類なら「保存しない」','S1 ③ 문구');
const C=(id,name,size,at)=>({mailId:id, attName:name, name, size, at:at||'2026-11-30T01:00:00Z'});
const M=DOC.saveDupMerge([C('m1','LC NHÁP LEENEAR.pdf',1000),C('m2','LC NHÁP LEENEAR.pdf',1000,'2026-11-30T05:00:00Z'),C('m3','LC NHÁP LEENEAR.pdf',1001),C('m4','LC NHÁP LEENEAR.pdf',1000,'2026-11-29T01:00:00Z')]);
ok(M.length===3&&M[0].dups&&M[0].dups.length===1&&M[0].dups[0].mailId==='m2','같은 날 · 이름 · 크기 = 1 줄 (크기 · 날짜 다르면 따로)',M.map(x=>x.mailId));
const old=[C('m1','A.pdf',5)], M2=DOC.saveDupMerge([C('m9','A.pdf',5)], old);
ok(!M2.length&&old[0].dups.length===1,'두 번째 「メールを確認」 = 앞 줄에 붙임 (2 줄 0)');
ok(DOC.saveDupMerge([C('m1','A.pdf',5)],[C('m1','A.pdf',5)]).length===1,'같은 메일 = 그대로 (기존 건너뛰기 규칙이 처리)');
ok(V.LC_SAVED.replace('{no}','TESTLC001').replace('{d}','11/25')==='この L/C（TESTLC001）は保存済みです（11/25）。メールの PDF は中身が違います — 「見比べる」で確かめて、正しい方が保存済みなら「保存しない」','S2 문구');
ok(/row\.cmp=\{id:ex\.id, name:ex\.name\}/.test(HTML)&&/function saveCompare\(r\)/.test(HTML)&&!/spPut|dvWrite|method:/.test(fsrc('saveCompare')),'S2 見比べる = 두 PDF 보기만 (쓰기 0)');
{ const acorn=require('acorn'); let bad=[]; [...HTML.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ for(const t of acorn.tokenizer(m[2],{ecmaVersion:'latest'})) if((t.type.label==='string'||t.type.label==='template')&&/形さん/.test(String(t.value))) bad.push(String(t.value).slice(0,40)); });
  const body=HTML.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<!--[\s\S]*?-->/g,'');
  if(/形さん/.test(body)) bad.push('HTML'); ok(!bad.length,'S3 화면 글자 (문자열 · HTML) 에 「形さん」 0',bad); }
ok(/管理者 · 担当に確認/.test(DOC.V36.CONFLICT),'S3 CONFLICT = 管理者');

console.log('Part 4 S/I 추천 不明');
const st=(col,flag,v,p)=>DOC.siState38({col, value:v||'V', prev:p===undefined?'V':p, basis:{flag}, tt:true});
const d3=st('crcf9_consignee','要確認 · 最近 3 件で違う (SAMPLE A / SAMPLE B)');
ok(d3.s==='unk'&&d3.why==='最近 3 件で違う: SAMPLE A / SAMPLE B','① 最近 3 件で違う = 不明 「最近 3 件で違う: 값」',d3);
ok(st('crcf9_notify_party','要確認 · 前回 2 件のみ').s==='ok'&&st('crcf9_notify_party','要確認 · 前回 1 件のみ').s==='ok','① 前回 n 件のみ = 確定 그대로');
ok(st('crcf9_po_vo','要確認 · PO = 契約番号 (前回 X → 今回の番号)').s==='ok'&&st('crcf9_lc_no','要確認 · T/T なので空欄 (前回: X)','',null).s==='ok','PO = 契約番号 · T/T なので空欄 = 確定 그대로');
const P=(n,o)=>({no:'LRS-2699EX'+n, date:'2026-0'+n+'-01', sis:[Object.assign({crcf9_sino:1},DOC.SI_HEAD_COLS.reduce((a,k)=>(a[k]='TEST '+k,a),{}),{cr49f_lc_no:'',crcf9_po_vo:'PO-SAME'},o||{})]});
const TR=(term, tt)=>{ const r=DOC.ttRecommend({no:'LRS-2699EX4', prev:[P(3,{cr49f_payment_terms:tt}),P(2,{cr49f_payment_terms:tt}),P(1,{cr49f_payment_terms:tt})], sale:[], term, pod:'', country:'KOREA'}), b=r.rec.basis[1].cr49f_payment_terms;
  return {b, s:DOC.siState38({col:'cr49f_payment_terms', value:r.rec.sinos[1].cr49f_payment_terms, prev:tt, basis:b, tt:true})}; };
const tl=TR('CIF','CIF SAMPLE PORT EXCLUDING DTHC INCLUDING EBS & CAF');
ok(tl.s.s==='unk'&&tl.s.why==='今回の契約: CIF — 前回の文言でよいか確認','② 前回 글이 계약 조건보다 김 = 不明 「今回の契約: CIF — 前回の文言でよいか確認」',tl);
ok(TR('CIF','CIF').s.s==='ok'&&TR('CIF SAMPLE PORT','CIF SAMPLE PORT').s.s==='ok','② 같음 = 確定 그대로');
ok(TR('FOB','CIF SAMPLE PORT').s.s==='unk'&&/今回の契約は FOB/.test(TR('FOB','CIF SAMPLE PORT').s.why),'② 계약 조건이 안 들어 있음 = 지금처럼 不明 「今回の契約は」');

console.log('화면 (가짜 세계) — 契約 화면 D-01 · 担当 이름표 · 새 판 띠');
const W=X.world(), T=W.T;
W.sp['古紙/-. AI 活用/D-01-LC_FD_CHECKER/履歴/LC_JSON']=[{id:'d1',name:'LRS-2611CC1_TESTLC009__20261126_052538.json',file:{},size:10,lastModifiedDateTime:'2026-11-26T00:00:00Z'},{id:'d2',name:'other_name.json',file:{},size:10,lastModifiedDateTime:'2026-11-26T00:00:00Z'}];
const w=await X.page(W,{email:'boss@example.test', ls:{doc_tool_who:'me', doc_tool_board_v28:'main'}});
const $=id=>w.document.getElementById(id);
await X.until(()=>$('dtWho')&&$('dtWho').textContent.length>0&&w.document.querySelector('#dtTable table'), 20000).catch(()=>{});
ok(/自分（管理者 = 全員）/.test($('dtWho').textContent)&&!/自分の担当/.test($('dtWho').textContent),'F: 관리자 새 화면 = 「自分（管理者 = 全員）」',$('dtWho').textContent.slice(0,80));
$('dtBCt').click();
await X.until(()=>/LRS-2611CC1/.test(($('dtTable')||{}).textContent||''), 20000).catch(()=>{});
const tr=[...w.document.querySelectorAll('tr[data-row="ct"]')].find(r=>/LRS-2611CC1/.test(r.textContent));
ok(tr&&/L\/C 着（D-01 で読んだ/.test((tr.querySelector('td.v8-s0 [title]')||tr.querySelector('td.v8-s0')||{}).outerHTML||'')||(tr&&/D-01/.test(tr.innerHTML)),'契約 화면: LRS-2611CC1 L/C 칩 = D-01 설명',tr&&tr.querySelector('td.v8-s0').outerHTML.slice(0,300));
ok(tr&&tr.querySelector('.v8-next .v8-du.d-none')&&tr.querySelector('.v8-next').textContent.indexOf(V.NO_DUE)>=0&&tr.querySelector('.v8-next').textContent.indexOf(V.D01_WHAT)>=0,'契約 화면: 次にやること = 「L/C を保存の入口へ」 · 期限なし (회색)',tr&&tr.querySelector('.v8-next').textContent);
const trA=[...w.document.querySelectorAll('tr[data-row="ct"]')].find(r=>/LRS-2611AA1/.test(r.textContent));
ok(!trA||!/D-01 で読んだ/.test(trA.innerHTML),'_READ 있는 계약 (AA1) = D-01 알림 없음');
ok(!W.req.some(r=>/D-01-LC_FD_CHECKER/.test(decodeURIComponent(r))&&!/:\/children\?/.test(decodeURIComponent(r))),'D-01 = 목록만 (JSON 내용 GET 0)');
ok(!W.writes.length&&!W.req.some(r=>/^(POST|PATCH|PUT|DELETE) /.test(r)&&!/\/\$batch$/.test(r)),'쓰기 0 ($batch = 안 GET)',W.req.filter(r=>/^(POST|PATCH|PUT|DELETE) /.test(r)));
/* E: 새 판 띠 */
const inner=w.fetch; let verBody=null, verFail=false; w.fetch=async(u,i)=>{ if(/DOC_TOOL\/index\.html$/.test(String(u))){ if(verFail) throw new Error('offline'); return {ok:true, status:206, text:async()=>verBody}; } return inner(u,i); };
verBody="x\n  sys:'D-00', name:'書類ツール', version:'0.47.9', date:'2026-12-31',\n"; await w.verCheck();
ok(!$('dtNewVer').hidden&&$('dtNewVer').textContent.indexOf('新しい版 v0.47.9 があります — F5 で更新してください')>=0,'E: 다른 판 = 맨 위 띠',$('dtNewVer').textContent);
$('dtNewVerX').click(); ok($('dtNewVer').hidden&&w.localStorage.getItem(V.NEWVER_KEY)==='0.47.9','E: 닫기 = 숨김 · 그 판 기억');
await w.verCheck(); ok($('dtNewVer').hidden,'E: 같은 판 = 다시 안 뜸');
verBody="sys:'D-00', name:'書類ツール', version:'"+VER+"',"; await w.verCheck(); ok($('dtNewVer').hidden,'E: 지금 판 = 띠 없음');
verFail=true; let threw=false; try{ await w.verCheck(); }catch(e){ threw=true; } ok(!threw&&$('dtNewVer').hidden,'E: 읽기 실패 = 조용히');
ok(/renderSync\(\); verCheck\(\)\.catch\(\(\)=>\{\}\); return true; \}/.test(HTML)&&/cache:'no-store'/.test(fsrc('verCheck')),'E: 자동 갱신 때 · no-store');

console.log('⑤ v0.47.2 (093ad84) 와 함수 단위 비교 — 쓰기 함수 그대로');
let prev=''; try{ prev=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','093ad84:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(prev){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(prev), b=require('./r9').fns(fns(HTML)), changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined), added=Object.keys(b).filter(k=>a[k]===undefined);
  const ALLOW=['doc-core:judgeCt','doc-core:siState38','doc-core:ttRecommend','doc-core:ttTodo','doc-core:insPlan','doc-app:loadLcFiles','doc-app:ctRow','doc-app:renderWho','doc-app:v8Next','doc-app:renderCtTable','doc-app:insRender','doc-app:insTabAfter','doc-app:cpTrialStatsModal','doc-app:autoRefresh','doc-app:saveMailScan','doc-app:renderInbox','doc-app:saveClassify','doc-app:saveProcess','doc-app:lcJudge'];
  const ADD=['doc-core:insItems','doc-core:insCif','doc-core:d01Index','doc-core:saveDupMerge','doc-app:verCheck','doc-app:renderNewVer','doc-app:loadD01','doc-app:insPrices','doc-app:saveDupLog','doc-app:saveCompare'];
  const v48=/version:'0\.(?:48|47\.[4-9])/.test(HTML);   /* v0.47.4: R2C 의 변경도 있음 → R2B 함수가 들어 있는지만 (R2C 는 v474.js) */
  if(!v48) ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length&&added.every(k=>ADD.indexOf(k)>=0),'바뀐 함수 · 더한 함수 = 이 판의 것만',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone,added:added.filter(k=>ADD.indexOf(k)<0)});
  else ok(ADD.every(k=>b[k]),'(v0.48) R2B 의 함수가 들어 있음');
  const W8=['siWrite','siWrite0','dvWrite','siExecute','siRun','siLoadSaved','saveDo','saveLog','saveRemember','lcSaveDo','lcScanAnswer','autoRecord','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','stateWrite','saveAutoPass'];
  W8.forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  const gk=Object.keys(a).filter(k=>/:guard/.test(k)); ok(gk.length>=4&&gk.every(k=>a[k]===b[k]),'guard* '+gk.length+' 개 같음',gk);
  const sp=t=>(t.match(/function spPut[\s\S]*?\n\}/)||[''])[0]; ok(sp(prev)===sp(HTML),'spPut 같음'); }
else ok(false,'git show 093ad84 못 읽음');

console.log((fail?'FAIL':'PASS')+' v473 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v473 — 예외 '+(e&&e.stack||e)); process.exit(1); });
