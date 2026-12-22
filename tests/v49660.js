/* v0.49.6.60 시험 (지시서 D-00 R96V · 형님 #113 · #61 · #20) — 가짜 값만 (TST2699-01 · example.test · 가짜 사람 이름 · 가짜 번호 99/99/TEST) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.60 · 푸터 ✦ · r96v 로 되돌리면 v0.49.6.59 (0aa915e) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 (mailDraftBuild · mailDraftLog · mail30Create · graphMail · guardMail …) 글자 그대로 · 使い方 m49 (9-2 · 탭 「？」 DEPO)
   (a) 添付 = 폴더 이름 그대로 ({IV}_DOC DRAFT · _DOC_DRAFT · _DRAFT DOC · REV = 새 것) · 다른 Invoice 의 DOC DRAFT = 下書き 막음 그대로 · D0C → DOC (v0.19 그대로) · 없음 = 「添付がありません: {IV}_DRAFT DOC.pdf」 (옛 문 그대로)
   (b) depoBodyTpl · depoForm — 前回 꼴 (Dear · Invoice No. (ETD m/d) · IV# / BL# · 맺음 · 이름) · 같은 계약 = 前回 件名 · 宛先 = 前回 To / CC · 다른 담당 = 宛先 · 件名만 · 숫자 남음 · Dear 없음 = 지금 꼴 + 노랑 · PHOTO 링크 = 노랑
   (c) depoNums (정정 A → B → A · 마지막 값 · 다른 Invoice 줄 제외 · DPS No.) · depoSiNos (SDN BHD 제외) · depoState (未依頼 · 依頼中 · 返事あり · 番号受領 · 番号が変わっています · S/I と違う = 赤 · ベトナム外)
   (d) 화면 (가짜 세계): DEPO タブ 맨 위 = 상태 1 줄 + 「下書きを作る」 1 개 · 「詳細」 = 단계 · LG · 폴더 · 下書き 창 = 前回 宛先 · 件名 · 본문 · 下書き 1 통 · 보내기 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96w').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.61 (R96W): R96W 바뀜 되돌림 (새 시험 = v49661.js) */
const R=require('./r96v');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('0aa915e','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), OD=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=fnMap(OLD), B=fnMap(HTML);
const IV='TST2699-01', IV2='TST2699-02', IV0='TST2699-03';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.60<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.60'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.60 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96v 로 되돌리면 v0.49.6.59 (0aa915e) 와 바이트 같음');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:ivTabHtml','doc-app:mail30Modal','doc-app:mailDraftModal','doc-app:renderIv','doc-core:mailAtt'],'바뀐 함수 = DEPO タブ (ivTabHtml · renderIv 1 줄) · 下書き 창 (mailDraftModal 1 줄 · mail30Modal 宛先 머리 1 곳) · mailAtt (이름 그대로) 만');
  eq(add,['doc-app:depoAfter60','doc-app:depoApply60','doc-app:depoNumsMail60','doc-app:depoPast60','doc-app:depoStHtml60','doc-app:depoTab60','doc-core:depoBodyTpl','doc-core:depoForm','doc-core:depoNums','doc-core:depoSiNos','doc-core:depoState'],'새 함수 = depo* 만');
  eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut','lgDepoMail','lgOpen','mailDraft19','mailPastSubj','mailPastBody84'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=25&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · mailDraftBuild · mail30Create · graphMail …) · mailDraft19 · lgDepoMail 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  const d60=Object.keys(B).filter(k=>/:depo[A-Z]/.test(k)).map(k=>B[k]).join('\n');
  ok(!/spPut|dvWrite|graphMail|mail30Create|askPut|urgentPut|improvePut|method\s*:\s*['"](?:POST|PATCH|PUT|DELETE)/.test(d60),'depo* = 쓰기 0 (메일 GET 만 · SharePoint · COMPASS 0)');
  ok(!/confirm\(|alert\(|prompt\(/.test(d60),'confirm · alert · prompt 0');
  const md=B['doc-app:mailDraftModal'].split('\n').filter(l=>!A['doc-app:mailDraftModal'].split('\n').includes(l)); ok(md.length===1&&/depoApply60\(d, iv, await depoPast60\(iv\)\)/.test(md[0]),'mailDraftModal = depo 1 줄만',md);
  ok(B['doc-app:renderIv'].replace(" depoAfter60(r); }"," }")===A['doc-app:renderIv'],'renderIv = depoAfter60(r) 1 곳만'); }
ok(!HG.test(JSON.stringify(D.V49660,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49660) 한글 0');

console.log('(a) 添付 = 폴더 이름 그대로');
{ const f=(n,t,s)=>({id:n, name:n, size:s||1000, lastModified:t||'2026-12-01T00:00:00Z'});
  for(const nm of [IV+'_DOC DRAFT.pdf', IV+'_DOC_DRAFT.pdf', IV+'_DRAFT DOC.pdf', IV+'_DRAFT_DOC.pdf', IV+' DOC DRAFT.pdf']){ const a=D.mailAtt('depo', IV, [f(nm)]); ok(a.att.length===1&&a.att[0].as===nm&&!a.miss.length&&!a.bad.length,'찾음 · 이름 그대로: '+nm,a); }
  const r=D.mailAtt('depo', IV, [f(IV+'_DOC DRAFT.pdf','2026-12-01T00:00:00Z'), f(IV+'_DOC DRAFT_REV.pdf','2026-12-05T00:00:00Z')]); ok(r.att[0].as===IV+'_DOC DRAFT_REV.pdf','REV (새 것) 를 붙임',r);
  const o=D.mailAtt('depo', IV, [f(IV2+'_DOC DRAFT.pdf')]); ok(!o.att.length&&o.bad.length===1,'다른 Invoice 의 DOC DRAFT = 添付名が違う (막음 그대로)',o);
  const m=D.mailAtt('depo', IV, [f(IV+'_FD.pdf')]); eq(m.miss,[IV+'_DRAFT DOC.pdf'],'없음 = 「添付がありません: {IV}_DRAFT DOC.pdf」 (옛 문 그대로)');
  const z=D.mailAtt('depo', IV, [f(IV+'_DOC DRAFT D0C.pdf'), f(IV+'_DRAFT D0C.pdf')]); ok(z.att.length===1&&!/D0C/.test(z.att[0].as)&&/DOC/.test(z.att[0].as),'D0C → DOC 바로잡음 (v0.19 규칙 그대로)',z.att);
  const old=OD.mailAtt('depo', IV, [f(IV+'_DOC DRAFT.pdf')]); ok(!old.att.length&&old.miss.length===1,'옛 판 = DOC DRAFT 를 못 찾음 (원인 재현)',old);
  const d=D.mailDraft19('depo',{iv:IV, lang:'en', po:'TPO-1', buyer:'BUYER-A', name:'BUYER A CO., LTD.', bl:'TESTBL0001', files:[f(IV+'_DOC_DRAFT.pdf')], rcpDom:'example.test', to:['a@buyer-a.example.test']});
  ok(!d.block&&d.att.length===1,'mailDraft19 depo = 下書き 만듦 (막지 않음)',d.block);
  eq(D.mailAtt('ship', IV, [f(IV+'_FD.pdf')]).att.map(a=>a.as),OD.mailAtt('ship', IV, [f(IV+'_FD.pdf')]).att.map(a=>a.as),'船積書類 첨부 = 옛 판 같음'); }

console.log('(b) depoBodyTpl · depoForm');
const SIG='\r\n[cid:img001]\r\n株式会社リニア (Leenear Corporation)\r\nテスト 太郎 / Taro Test\r\nTel. 00-0000-0000';
const BODY1='​[cid:z1]PHOTO 9.zip<https://example.test/p>​\r\nDear Ms. Testa\r\nPlease kindly find attached file and let us know the deposit number for this shipment.\r\nInvoice No. '+IV0+' (ETD 11/3).\r\nThanks,\r\nBest regards\r\nTESTO'+SIG;
const BODY2='Dear Mr Testb,\r\nPlease kindly find attached file and let us know the deposit number for this shipment.\r\nIV#'+IV0+'\r\nBL#TESTBL0003\r\n'+SIG;
{ const t=D.depoBodyTpl(BODY1,{IV:IV0}); eq(t&&t.lines,['Dear Ms. Testa','Please kindly find attached file and let us know the deposit number for this shipment.','Invoice No. {IV} (ETD {ETD}).','Thanks,','Best regards','TESTO'],'꼴 1 (Invoice No. · ETD · 이름 줄 · 서명 · 그림 줄 뺌)'); ok(t&&t.photo===true,'PHOTO zip 링크 = photo');
  const u=D.depoBodyTpl(BODY2,{IV:IV0}); eq(u&&u.lines,['Dear Mr Testb,','Please kindly find attached file and let us know the deposit number for this shipment.','IV#{IV}','BL#{BL}'],'꼴 2 (IV# · BL# = 본문의 B/L 번호)'); ok(u&&u.photo===false,'PHOTO 없음');
  eq(D.depoBodyTpl('Hello\r\nplease find docs\r\n',{IV:IV0}),null,'deposit number 줄 없음 = null');
  eq(D.depoBodyTpl('Please let us know the deposit number for '+IV0,{IV:IV0}),null,'Dear 없음 = null');
  eq(D.depoBodyTpl('Dear A,\r\nPlease let us know the deposit number.\r\nIV#'+IV0+' 1000MT USD 215\r\n',{IV:IV0}),null,'숫자 남음 (수량 · 단가) = null'); }
{ const d0=D.mailDraft19('depo',{iv:IV, lang:'en', po:'TPO-1', buyer:'BUYER-A', name:'BUYER A CO., LTD.', bl:'', etd:'2026-12-24', files:[], rcpDom:'example.test', to:['m@buyer-a.example.test']});
  const cur={IV, BL:'TESTBL0001', ETD:'2026-12-04'};
  const none=D.depoForm(d0, null, cur); ok(none.body===d0.body&&none.to===null&&none.warn[0]===D.V49660.NO_PAST,'前回 없음 = 지금 꼴 · 마스터 宛先 + 노랑',none.warn);
  const past={at:Date.parse('2026-12-01T03:00:00Z'), subj:'[Deposit Request for '+IV0+']Re: New SC TEST for BUYER A', sameCt:true, old:{IV:IV0, BL:''}, to:['Pa@buyer-a.example.test'], cc:['pb@buyer-a.example.test','rcp@example.test'], mine:{text:BODY1, at:Date.parse('2026-12-01T03:00:00Z'), old:{IV:IV0}}};
  const f=D.depoForm(d0, past, cur);
  eq(f.body.split('\n'),['Dear Ms. Testa','Please kindly find attached file and let us know the deposit number for this shipment.','Invoice No. '+IV+' (ETD 12/4).','Thanks,','Best regards','TESTO'],'본문 = 前回 꼴 + 이번 Invoice · ETD (12/4 = 0 안 붙임)');
  eq([f.to,f.cc],[['pa@buyer-a.example.test'],['pb@buyer-a.example.test','rcp@example.test']],'宛先 = 前回 To / CC');
  eq(f.subject,'[Deposit Request for '+IV+']Re: New SC TEST for BUYER A','같은 계약 = 前回 件名 (] 뒤 띄어쓰기 그대로 · Invoice 만 이번)');
  ok(/前回の Deposit 依頼（12\/01）の形/.test(f.bodyFrom)&&/前回の Deposit 依頼（12\/01）の宛先/.test(f.toFrom),'표시 「前回の Deposit 依頼（12/01）の形 · 宛先」',[f.bodyFrom,f.toFrom]);
  eq(f.warn,[D.V49660.PHOTO],'PHOTO 링크 = 노랑 1 줄');
  const g=D.depoForm(d0, Object.assign({}, past, {sameCt:false}), cur); eq(g.subject,null,'다른 계약 = 件名 그대로 (mailSubjTpl 의 꼴 · 지금 규칙)');
  const h=D.depoForm(d0, Object.assign({}, past, {mine:null}), cur); ok(h.body===d0.body&&h.to&&h.warn[0]===D.V49660.OTHER,'前回 = 다른 담당 = 宛先 · 件名만 · 본문 지금 꼴 + 노랑',h.warn);
  const p2=Object.assign({}, past, {mine:{text:BODY2, at:past.at, old:{IV:IV0}}}); const k=D.depoForm(d0, p2, {IV, BL:'', ETD:'2026-12-24'}); ok(k.body===d0.body&&/B\/L 番号/.test(k.warn[0]),'前回 꼴에 B/L 번호 · 이번 B/L 빔 = 지금 꼴 + 노랑 「B/L 番号 が今回は分かりません」',k.warn);
  const k2=D.depoForm(d0, p2, cur); eq(k2.body.split('\n').slice(2),['IV#'+IV,'BL#TESTBL0001'],'IV# · BL# 꼴 = 이번 값');
  const n=D.depoForm(d0, Object.assign({}, past, {mine:{text:'Dear A,\r\nPlease let us know the deposit number.\r\nIV#'+IV0+' 1000MT',at:past.at,old:{IV:IV0}}}), cur); ok(n.body===d0.body&&/形を読めません/.test(n.warn[0]),'꼴 못 읽음 = 지금 꼴 + 노랑',n.warn);
  eq(D.depoForm(Object.assign({},d0,{kind:'ship'}), past, cur),null,'depo 밖 = null (바뀜 0)'); }

console.log('(c) 번호 · 상태');
{ const T=['Deposit number : 99/26/TEST','Sorry please revise deposit number 88/26/TEST\n\nin stead of 99/26/TEST\n\nfor Invoice number : '+IV,'Anyway let use deposit number : Deposit No. 99/26/TEST\nnot change anymore','so confirmed?'];
  const n=D.depoNums(T, IV); eq([n.last,n.multi,n.seq],['99/26/TEST',true,['99/26/TEST','88/26/TEST','99/26/TEST']],'정정 A → B → A = 마지막 값 + 변했음');
  const o=OD.lgDepoFind(T, IV); ok(o.pick==='88/26/TEST','옛 판 = 가운데 값 (원인 재현)',o.pick);
  const m=D.depoNums(['Deposit number : 438/2026/TEST for Invoice '+IV,'Deposit number : 442/2026/TEST for '+IV2], IV); eq([m.last,m.multi],['438/2026/TEST',false],'다른 Invoice 줄의 번호 = 뺌');
  eq(D.depoNums(['Please find the DPS No.: 424.2026/TEST-BANK\n\nThe draft doc is OK.'], IV).last,'424.2026/TEST-BANK','「DPS No.」 꼴'); eq(D.lgDepoFind(['DPS No.: 424.2026/TEST-BANK'],IV).pick,'424.2026/TEST-BANK','LG 쪽 (lgDepoFind) 도 DPS');
  eq(D.depoSiNos([{a:'TEST PAPER SDN BHD, 09000 KULIM, TEL: 604-1234567'},{b:'#SECURITY DEPOSIT NUMBER: 99/26/TEST#'},{c:'#DEPOSIT#'}]),['99/26/TEST'],'S/I 번호 = DEPOSIT 줄만 (SDN BHD · 빈 자리 뺌)');
  const V=D.V49660, t=Date.parse('2026-12-09T01:00:00Z');
  eq(D.depoState({vn:true}).text,V.NONE,'未依頼'); eq(D.depoState({vn:true, req:t}).text,'依頼中 12/09','依頼中 날짜');
  ok(/^返事あり 12\/09/.test(D.depoState({vn:true, req:t, rep:t}).text),'返事 있음 · 번호 없음 = 「返事あり — 番号が見つかりません」');
  const g=D.depoState({vn:true, req:t, nums:n, siNos:['88/26/TEST']}); ok(g.k==='got'&&g.text==='番号受領 99/26/TEST'&&g.red.length===1&&/88\/26\/TEST/.test(g.red[0])&&/99\/26\/TEST → 88\/26\/TEST → 99\/26\/TEST/.test(g.warn[0]),'番号受領 + 変わった (노랑) + S/I 와 다름 (빨강)',g);
  ok(D.depoState({vn:true, nums:m, siNos:['438/2026/TEST']}).red.length===0,'S/I 와 같음 = 빨강 0'); ok(D.depoState({vn:true, nums:m, siNos:[]}).red.length===0,'S/I 번호 없음 = 빨강 0 (자리만)');
  ok(D.depoState({vn:true, pending:true}).warn[0]===V.WAIT,'메일 읽는 중 = 노랑'); eq(D.depoState({vn:false}).k,'na','ベトナム外'); }

console.log('(d) 화면 (가짜 세계)');
{ const W=X.world(), b0=W.bookings[0], IVW=b0.cr49f_invoice_no, WIP='古紙/-. 古紙書類/▲ 書類作成中', txt=(w,id)=>(w.document.getElementById(id)||{}).textContent||'';
  W.masters={sales_mail:[{agent:'', buyer:'BUYER-A', to:'m@buyer-a.example.test', cc:'', doc_to:'m@buyer-a.example.test', doc_cc:'', lang:'en'}]};
  (W.sp[WIP+'/'+IVW]=W.sp[WIP+'/'+IVW]||[]).push({id:'dd1',name:IVW+'_DOC DRAFT.pdf',file:{},size:900,lastModifiedDateTime:'2026-12-01T00:00:00Z'}); W.itemBytes=Object.assign(W.itemBytes||{},{dd1:Buffer.from('%PDF-1.4 dd')});
  const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}}); await X.until(()=>w.eval('typeof TODO!=="undefined"&&TODO.mailSt&&TODO.mailSt!=="load"'),10000).catch(()=>0);
  const vn=w.eval("(()=>{ const b=S.bk.find(x=>x.cr49f_invoice_no==='"+IVW+"'); return ivRow(b).country; })()"); ok(/VIETNAM/i.test(vn),'가짜 세계 첫 선적 = ベトナム',vn);
  const ivp=w.eval("(()=>{ const b=S.bk.find(x=>x.cr49f_invoice_no==='"+IVW+"'), c=S.ct[b._cr49f_sale_contract_id_value]; TODO.byBk=TODO.byBk||{};"+
    " TODO.byBk[b.cr49f_bookingid]=(TODO.byBk[b.cr49f_bookingid]||[]).concat([{id:'dp1', t:Date.parse('2026-12-01T03:00:00Z'), subj:'[Deposit Request for "+IVW+"]Re: New SC TEST', skind:'staff', fromAddr:'tester@example.test', uses:['DEPO'], att:[], body:'Dear Ms. Testa'},"+
    " {id:'dr1', t:Date.parse('2026-12-02T03:00:00Z'), subj:'Re: [Deposit Request for "+IVW+"]', skind:'buyer', fromAddr:'pa@buyer-a.example.test', uses:['DEPO'], att:[], body:'Deposit number'},"+
    " {id:'dr2', t:Date.parse('2026-12-03T03:00:00Z'), subj:'Revise deposit number: [Deposit Request for "+IVW+"]', skind:'buyer', fromAddr:'pa@buyer-a.example.test', uses:['DEPO'], att:[], body:'revise'}]); return b.cr49f_bl_number||''; })()");
  W.messages=(W.messages||[]).concat([{id:'dp1',subject:'[Deposit Request for '+IVW+']Re: New SC TEST',from:{emailAddress:{address:'tester@example.test'}},toRecipients:[{emailAddress:{address:'pa@buyer-a.example.test'}}],ccRecipients:[{emailAddress:{address:'pb@buyer-a.example.test'}},{emailAddress:{address:'rcp@example.test'}}],uniqueBody:{content:'PHOTO 1.zip<https://example.test/p>\r\nDear Ms. Testa\r\nPlease kindly find attached file and let us know the deposit number for this shipment.\r\nInvoice No. '+IVW+' (ETD 12/1).\r\nThanks,\r\nBest regards\r\nTESTO'+SIG}},
    {id:'dr1',subject:'x',from:{emailAddress:{address:'pa@buyer-a.example.test'}},uniqueBody:{content:'Deposit number : 77/26/TEST'}},
    {id:'dr2',subject:'x',from:{emailAddress:{address:'pa@buyer-a.example.test'}},uniqueBody:{content:'Sorry please revise deposit number 66/26/TEST for Invoice '+IVW}}]);
  w.eval("openIv('"+IVW+"','depo')"); await X.until(()=>/番号受領/.test(txt(w,'dtDepoSt')),6000).catch(()=>0);
  const st=txt(w,'dtDepoSt'); ok(/番号受領 66\/26\/TEST/.test(st)&&/番号が変わっています（77\/26\/TEST → 66\/26\/TEST）/.test(st),'DEPO タブ 맨 위 = 「番号受領 66/26/TEST」 + 바뀜 노랑',st);
  const card=w.document.getElementById('dtDepoSt').closest('section'), top=[...card.children].filter(e=>e.tagName!=='DETAILS'), btns=top.flatMap(e=>[...e.querySelectorAll('button')]);
  ok(btns.length===1&&btns[0].textContent==='下書きを作る','맨 위 단추 = 「下書きを作る」 1 개',btns.map(b=>b.textContent));
  const det=w.document.getElementById('dtDepoDet'); ok(det&&!det.open&&/② 番号の受け取り/.test(det.textContent)&&/Invoice フォルダ/.test(det.textContent),'「詳細」 (닫힘) = 단계 · LG · 폴더');
  w.document.getElementById('dtDepoMail').click(); await X.until(()=>!!w.document.getElementById('dtMdMake'),6000).catch(()=>0);
  const bd=(w.document.getElementById('dtMdBody')||{}).value||'', page=txt(w,'dtModalBox');
  eq(bd.split('\n').slice(0,3),['Dear Ms. Testa','Please kindly find attached file and let us know the deposit number for this shipment.','Invoice No. '+IVW+' (ETD '+w.eval("(()=>{ const e=DOC.etdOf(S.bk.find(x=>x.cr49f_invoice_no==='"+IVW+"')); return (+e.slice(5,7))+'/'+(+e.slice(8,10)); })()")+').'],'下書き 본문 = 前回 꼴 (이번 ETD)');
  eq([(w.document.getElementById('dtMdToIn')||{}).value,(w.document.getElementById('dtMdCcIn')||{}).value],['pa@buyer-a.example.test','pb@buyer-a.example.test; rcp@example.test'],'宛先 = 前回 To / CC (마스터 아님)');
  ok((w.document.getElementById('dtMdSubj')||{}).value==='[Deposit Request for '+IVW+']Re: New SC TEST','件名 = 前回 그대로 (같은 계약)');
  ok(/元のメールに全員に返信/.test(page)&&/前回の Deposit 依頼（12\/01）の形/.test(page)&&/写真の zip のリンク/.test(page),'확인 창 = 「元のメールに全員に返信」 (v0.49.6.64 R96X2 M-75 · 같은 계약 = 前回 依頼 스레드) · 「前回の Deposit 依頼（12/01）の形」 + PHOTO 노랑');
  ok(/DOC DRAFT\.pdf/.test(txt(w,'dtMdAtt'))&&!w.document.getElementById('dtMdBlock'),'添付 = '+IVW+'_DOC DRAFT.pdf (막지 않음)',txt(w,'dtMdAtt'));
  w.document.getElementById('dtMdMake').click(); await X.until(()=>/作りました|作れません|権限|崩れ/.test(txt(w,'dtMdSt')),6000).catch(()=>0);
  const RA=(W.mailWrites||[]).filter(x=>/\/me\/messages\/dp1\/createReplyAll$/.test(x.url)), PT=(W.mailWrites||[]).filter(x=>x.method==='PATCH'&&/\/me\/messages\/[^/]+$/.test(x.url)).map(x=>JSON.parse(x.body)), NEWM=(W.mailWrites||[]).filter(x=>/\/me\/messages$/.test(x.url));
  ok(RA.length===1&&NEWM.length===0&&PT.length>=1&&/Dear Ms. Testa/.test(PT[PT.length-1].body.content)&&PT[PT.length-1].toRecipients[0].emailAddress.address==='pa@buyer-a.example.test','下書き 1 통 = 前回 依頼 (dp1) 에 全員に返信 (v0.49.6.64 R96X2 M-75) · 확인 창 그대로',(W.mailWrites||[]).map(x=>x.method+' '+x.url));
  ok((W.mailWrites||[]).every(x=>!/\/send|sendMail|forward|\/move|\/reply$/.test(x.url)),'보내기 · 전달 호출 0');
  w.close(); }

console.log('(e) 使い方 m49');
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=(M.sections||[]).find(z=>z.id==='9-2')||{};
  ok(M.version==='m49'&&M.tool==='v0.49.6.60'||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91'),'manual.json m49 · tool v0.49.6.60',[M.version,M.tool]);
  ok(/Deposit 依頼/.test(s.title||'')&&/下書きを作る/.test(s.md||'')&&/DOC DRAFT/.test(s.md||'')&&/番号が変わっています/.test(s.md||''),'9-2 절 (상태 1 줄 · 下書きを作る · DOC DRAFT · 번호 바뀜)');
  ok(!HG.test(JSON.stringify(M)),'manual.json 한글 0'); ok(!/#\d{2,3}\b|\bN\d{2,3}\b|M-\d{2}\b/.test(s.md||''),'결정 · N · M 번호 0');
  ok(D.V491M.TABS.depo==='9-2','탭 「？」 DEPO = 9-2');
  eq(JSON.stringify(R.manual(M)),JSON.stringify(JSON.parse(git('0aa915e','manual/manual.json'))),'r96v.manual (m49 → m48) = 0aa915e 의 manual.json'); }

console.log((fail?'FAIL':'PASS')+' v49660 — pass '+pass+' fail '+fail);
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v49660 예외',e&&e.stack||e); console.log('FAIL v49660 — pass 0 fail 1'); process.exit(1); });
