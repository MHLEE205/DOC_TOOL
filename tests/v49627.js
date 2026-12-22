/* v0.49.6.27 시험 (지시서 D-00 R84 · 결정 #63 D-48 (가′) 임시 · REQ-25 · #52) — 가짜 값만 (TEST · example.test · 가짜 사람 이름) · 네트워크 없음 · 메일 보내기 0
   (0) 판 0.49.6.27 · 푸터 ✦ · r84 로 되돌리면 v0.49.6.26 (8460f5b) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 使い方 m21
   (a) 船積書類送付 (en) 본문 = 본인의 지난 Shipping docs 메일 꼴 (Dear 줄 · 번호 종류 · 맺음 · 이름 줄) — 계약번호 꼴 (가짜 XSD 꼴) · PO 꼴 · 번호 없음 꼴
   (b) 지난 메일 없음 · 꼴을 못 읽음 (숫자 남음 · Dear 없음 · 묶음 IV) · 이번 값이 빔 = 지금 꼴 + 「本文を確認してください（…）」
   (c) ko · ja · depo · 件名 = 바뀜 0 (mailDraft19 · mailSubjTpl 바이트 같음)
   (d) 화면 (가짜 세계): 본인 메일만 (다른 담당의 더 새 메일 = 안 씀) · 확인 창 「前回のメール（日付）の形」 · 없음 = 노랑 줄 · 下書き 만들기 = 보내기 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const X=require('./fake');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r84a').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.28 (R84A): R84A 바뀜을 되돌려 v0.49.6.27 로 봄 (새 줄 = v49628.js) */
const R84=require('./r84');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('8460f5b','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), ODOC=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.27<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.27'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.27 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R84.html(HTML)===OLD,'r84 로 되돌리면 v0.49.6.26 (8460f5b) 와 바이트 같음');
ok(!HG.test((HTML.match(/const V84 = \{[\s\S]*?\n  \};/)||[''])[0]+(HTML.match(/v0\.49\.6\.27[^\n]*/g)||[]).join('')),'V84 문구 · v0.49.6.27 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:mail30Modal','doc-app:mailDraftModal'],'바뀐 함수 = 下書き 창 열기 (본문 꼴 적용 1 줄) · 확인 창 (본문 머리 「前回のメール」 1 곳) 만');
  eq(added,['doc-app:mailPastBody84','doc-app:mailVals84','doc-core:mailBodyForm','doc-core:mailBodyTpl'],'새 함수 (본문 꼴 = doc-core mailBodyForm 한 곳)'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|siEditField|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|chainApply|mailDraftBuild|mailDraftLog|mailDraft19|mail30Create|graphMail|mailSubjTpl|mailPastSubj|mailAtt|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave)$/.test(k));
  eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 · 下書き 만들기 (mailDraftBuild · mailDraftLog · mail30Create · graphMail · guardMail) · 件名 (mailSubjTpl · mailPastSubj) · mailDraft19 ('+W.length+') 바뀜 0'); }
else ok(false,'8460f5b 을 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(+String(MJ.version).slice(1)>=21&&/^v0\.49\.6\.(2[7-9]|[3-9]\d)$/.test(MJ.tool),'使い方 m21 이상 · tool v0.49.6.27 이상',[MJ.version,MJ.tool]);
  ok(/前回のメール（日付）の形|前回のメール（月\/日）の形/.test(JSON.stringify(MJ))&&/本文を確認してください（前回のメールが見つかりません）/.test(JSON.stringify(MJ)),'使い方 = 본문 꼴 · 못 찾음 안내 줄'); ok(!HG.test(JSON.stringify(MJ)),'manual.json 한글 0'); }

/* 가짜 값 — 지난 선적 TST2699-01 (계약 LRS-2699TS1 · PO TPO-2699-01) · 이번 TST2699-02 (LRS-2699TS2 · TPO-2699-02) · 사람 = Mr Testman · 이름 줄 TESTA */
const F=n=>[{id:'f1',name:n,size:100}];
const cur={IV:'TST2699-02', CT:'LRS-2699TS2', PO:'TPO-2699-02', BL:'TESTBL0002'}, old={IV:'TST2699-01', CT:'LRS-2699TS1', PO:'TPO-2699-01', BL:'TESTBL0001'};
const mk=(lang,o)=>Object.assign(DOC.mailDraft19('ship',Object.assign({iv:cur.IV, lang, ct:cur.CT, po:cur.PO, bl:cur.BL, name:'TEST BUYER CO', mt:'99.00', files:F(cur.IV+'_FD.pdf')},o||{})),{lang});
const AT=Date.parse('2026-12-10T03:00:00Z')+9*3600e3;   // 앱의 m.t (일본 시간 ms)
const SIG='----------------------------------------\r\n山田 太郎\r\n株式会社リニア (LEENEAR CORPORATION)\r\nTEL : +00-0-0000-0000 / FAX : +00-0-0000-0000\r\ntester@example.test';
const body=(...L)=>L.join('\r\n')+'\r\n\r\n'+SIG;
const d0=mk('en'), DEF=d0.body;

console.log('(a) 지난 본인 메일의 꼴');
ok(/^Dear TEST BUYER CO,\n\nPlease kindly find shipping documents of TST2699-02 for order #TPO-2699-02\.\n\nThanks,$/.test(DEF),'지금 꼴 (MAIL19.SHIP.en) 그대로',DEF);
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Mr Testman,','','Please kindly find shipping documents of TST2699-01 for order #LRS-2699TS1.','','Thanks,','Best regards,','TESTA'),at:AT,old},cur);
  eq(r.body.split('\n'),['Dear Mr Testman,','','Please kindly find shipping documents of TST2699-02 for order #LRS-2699TS2.','','Thanks,','Best regards,','TESTA'],'계약번호 꼴 (가짜 XSD 꼴: Mr · 계약번호 · Best regards · 이름 줄) = 이번 계약번호로');
  eq([r.warn,r.bodyFrom],[[],'前回のメール（12/10）の形 · 番号: 契約番号'],'확인 창 한 줄 「前回のメール（12/10）の形 · 番号: 契約番号」'); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Ms Sample,','Please find attached shipping docs of TST2699-01 (PO# TPO-2699-01).','Best Regards,','TESTB'),at:AT,old},cur);
  eq(r.body.split('\n'),['Dear Ms Sample,','Please find attached shipping docs of TST2699-02 (PO# TPO-2699-02).','Best Regards,','TESTB'],'PO 꼴 = 이번 PO'); ok(/番号: PO$/.test(r.bodyFrom),'번호 종류 = PO',r.bodyFrom); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear All,','','Please kindly find shipping documents of TST2699-01.','','Thanks,','TESTC'),at:AT,old},cur);
  eq(r.body.split('\n'),['Dear All,','','Please kindly find shipping documents of TST2699-02.','','Thanks,','TESTC'],'번호 없음 꼴 = 번호 없이'); ok(/番号: 番号なし$/.test(r.bodyFrom),'번호 종류 = 番号なし',r.bodyFrom); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Mr Testman,','Please kindly find shipping documents of TST2699-01 for order #LRS-2699TS9.','Best regards,','TESTA'),at:AT,old:{IV:old.IV}},cur);
  ok(/order #LRS-2699TS2\./.test(r.body),'지난 계약번호를 몰라도 계약번호 꼴 (V17.CT_RE) = {CT}',r.body); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Mr Testman,','','Please kindly find shipping documents of TST2699-01 for order #LRS-2699TS1.','','','','Best regards,','TESTA')+'\r\n\r\nFrom: someone\r\nOLD QUOTE 12345',at:AT,old},cur);
  eq(r.body.split('\n'),['Dear Mr Testman,','','Please kindly find shipping documents of TST2699-02 for order #LRS-2699TS2.','','Best regards,','TESTA'],'빈 줄 여러 개 = 1 개 · 서명 (----) · 인용 (From:) 앞에서 자름'); }
{ const r=DOC.mailBodyForm(d0,{text:'Hello,\nGood day.\nShipping documents of TST2699-01 are attached.\nRegards,\nTESTD',at:AT,old},cur);
  eq(r.body.split('\n'),['Hello,','Good day.','Shipping documents of TST2699-02 are attached.','Regards,','TESTD'],'Hello 꼴 · 가운데 줄 그대로 (숫자 없는 줄)'); }

console.log('(b) 못 찾음 · 못 읽음 = 지금 꼴 + 노랑');
eq(DOC.mailBodyForm(d0,null,cur),{body:DEF,warn:['本文を確認してください（前回のメールが見つかりません）'],bodyFrom:''},'지난 메일 없음 = 지금 꼴 + 「本文を確認してください（前回のメールが見つかりません）」');
for(const [t,m] of [
  [body('Dear Mr Testman,','Please kindly find shipping documents of TST2699-01 for order #LRS-2699TS1 TEST 99MT $999.','Best regards,','TESTA'),'단가 ($999) 남음'],
  [body('Dear Mr Testman,','Please kindly find shipping documents of TST2699-01/02.','Best regards,','TESTA'),'묶음 Invoice (/02)'],
  [body('Dear Mr Testman,','Please kindly find shipping documents of TST2699-01. ETA 12/20','Best regards,','TESTA'),'날짜 남음'],
  [body('Please kindly find shipping documents of TST2699-01.','Best regards,','TESTA'),'Dear 줄 없음'],
  [body('Dear Mr Testman,','Please find the attached files.','Best regards,','TESTA'),'Shipping docs 줄 없음'],
  ['', '본문을 못 읽음 (빈 글)'] ]){
  const r=DOC.mailBodyForm(d0,{text:t,at:AT,old},cur); eq([r.body,r.warn,r.bodyFrom],[DEF,['本文を確認してください（前回のメール（12/10）の形を読めません）'],''],'꼴 못 읽음 = 지금 꼴 + 노랑 · '+m); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Ms Sample,','Please find attached shipping docs of TST2699-01 (PO# TPO-2699-01).','TESTB'),at:AT,old},Object.assign({},cur,{PO:''}));
  eq([r.body,r.warn],[DEF,['本文を確認してください（前回のメール（12/10）の PO が今回は分かりません）']],'지난 꼴의 번호 (PO) 가 이번에 빔 = 지금 꼴 + 노랑'); }
{ const r=DOC.mailBodyForm(d0,{text:body('Dear Mr Testman,','Please kindly find shipping documents of TST2699-01 99MT.','TESTA'),at:AT,old},cur); ok(/MT が今回は分かりません/.test(r.warn[0]||''),'MT 꼴 · 이번 MT 없음 = 노랑',r.warn); }

console.log('(c) ko · ja · depo · 件名 = 바뀜 0');
for(const lg of ['ko','ja']) eq(DOC.mailBodyForm(mk(lg),{text:body('Dear X,','shipping docs TST2699-01'),at:AT,old},cur),null,lg+' = mailBodyForm null (본문 그대로)');
eq(DOC.mailBodyForm(Object.assign(DOC.mailDraft19('depo',{iv:cur.IV, po:cur.PO, files:F(cur.IV+'_DRAFT DOC.pdf')}),{lang:'en'}),{text:'Dear X,\nshipping docs',at:AT,old},cur),null,'depo = null');
if(ODOC){ for(const lg of ['en','ko','ja']){ const o=Object.assign(ODOC.mailDraft19('ship',{iv:cur.IV, lang:lg, ct:cur.CT, po:cur.PO, bl:cur.BL, name:'TEST BUYER CO', mt:'99.00', files:F(cur.IV+'_FD.pdf'), subjTpl:'[Shipping docs for {IV}] #{CT}'}),{}), n=DOC.mailDraft19('ship',{iv:cur.IV, lang:lg, ct:cur.CT, po:cur.PO, bl:cur.BL, name:'TEST BUYER CO', mt:'99.00', files:F(cur.IV+'_FD.pdf'), subjTpl:'[Shipping docs for {IV}] #{CT}'}); eq(n,o,'mailDraft19 '+lg+' = 옛 판과 같음 (件名 · 본문 · 경고)'); }
  eq(DOC.mailSubjTpl('[Shipping docs for TST2699-01] #LRS-2699TS1 TEST 99MT $999(TPO-2699-01)',DOC.MAIL20.TAG.en,old),ODOC.mailSubjTpl('[Shipping docs for TST2699-01] #LRS-2699TS1 TEST 99MT $999(TPO-2699-01)',ODOC.MAIL20.TAG.en,old),'件名 단가 자리 ($999) = 옛 판과 같음 (손대지 않음)'); }
ok(!HG.test(JSON.stringify(DOC.V84,(k,v)=>v instanceof RegExp?String(v):v)),'V84 한글 0');

console.log('(d) 화면 (가짜 세계)');
const WIP='古紙/-. 古紙書類/▲ 書類作成中', IV=X.world().bookings[0].cr49f_invoice_no, txt=(w,id)=>(w.document.getElementById(id)||{}).textContent||'';
function world84(lang){ const W=X.world(); W.masters={sales_mail:[{agent:'', buyer:'BUYER-A', to:'a@buyer-a.example.test', cc:'', doc_to:'d1@buyer-a.example.test', doc_cc:'', lang}]};
  W.sp[WIP+'/'+IV].push({id:'fd1',name:IV+'_FD.pdf',file:{},size:900,lastModifiedDateTime:'2026-11-20T00:00:00Z'}); W.itemBytes={fd1:Buffer.from('%PDF-1.4 fd')};
  W.sis[0].crcf9_po_vo='TPO-2699/1126'; return W; }
/* 지난 메일 2 통: 본인 (tester@) 12/10 · 다른 담당 (b@) 12/12 (더 새 것) — 같은 바이어 같은 선적 · 본문은 GET me/messages/{id} 로 */
const PAST=(mine)=>"(()=>{ const b=S.bk.find(x=>x.cr49f_invoice_no==='"+IV+"'), c=S.ct[b._cr49f_sale_contract_id_value]; TODO.byBk=TODO.byBk||{}; const L=[];"+
  (mine?" L.push({id:'pm1', t:Date.parse('2026-12-10T12:00:00Z'), subj:'[Shipping docs for "+IV+"] #'+c.cr49f_sale_contract_no, skind:'staff', fromAddr:'tester@example.test', uses:['FD'], att:[], body:'Dear Mr Testman,'});":"")+
  " L.push({id:'pm2', t:Date.parse('2026-12-12T12:00:00Z'), subj:'[Shipping docs for "+IV+"]', skind:'staff', fromAddr:'b@example.test', uses:['FD'], att:[], body:'Dear All,'});"+
  " TODO.byBk[b.cr49f_bookingid]=(TODO.byBk[b.cr49f_bookingid]||[]).concat(L); return c.cr49f_sale_contract_no; })()";
for(const mine of [true,false]){ const W=world84('en'); const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}}); await X.until(()=>w.eval('typeof TODO!=="undefined"&&TODO.mailSt&&TODO.mailSt!=="load"'),10000).catch(()=>0);
  const ct=w.eval(PAST(mine)); W.messages=(W.messages||[]).concat([{id:'pm1',subject:'x',from:{emailAddress:{address:'tester@example.test'}},uniqueBody:{content:'Dear Mr Testman,\r\n\r\nPlease kindly find shipping documents of '+IV+' for order #'+ct+'.\r\n\r\nBest regards,\r\nTESTA\r\n\r\n'+SIG}},
    {id:'pm2',subject:'x',from:{emailAddress:{address:'b@example.test'}},uniqueBody:{content:'Dear All,\r\nPlease kindly find shipping documents of '+IV+'.\r\nRegards,\r\nOTHER PERSON'}}]);
  const r0=W.mailReads||0; w.eval("mailDraftModal('"+IV+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdMake'),30000);
  const bd=w.document.getElementById('dtMdBody').value, page=txt(w,'dtModalBox');
  if(mine){ eq(bd.split('\n'),['Dear Mr Testman,','','Please kindly find shipping documents of '+IV+' for order #'+ct+'.','','Best regards,','TESTA'],'본인 메일 꼴 (다른 담당의 더 새 메일 = 안 씀) · 같은 선적이라 같은 번호');
    ok(/前回のメール（12\/10）の形 · 番号: 契約番号/.test(txt(w,'dtMdBodyFrom'))&&!/本文を確認してください（前回/.test(page),'확인 창 「前回のメール（12/10）の形」 · 노랑 없음',[txt(w,'dtMdBodyFrom'),(page.match(/本文を確認[^。]{0,40}/g)||[])]);
    ok(/TESTA/.test(bd),'본문 = 그 1 통의 본문 (uniqueBody · GET 읽기만 · 목록의 앞부분 아님)'); }
  else { ok(/^Dear /.test(bd)&&/Thanks,$/.test(bd)&&!/OTHER PERSON|Regards,\nOTHER/.test(bd),'본인 메일 없음 = 지금 꼴 (다른 담당 메일 꼴 = 안 씀)',bd);
    ok(/本文を確認してください（前回のメールが見つかりません）/.test(page)&&!w.document.getElementById('dtMdBodyFrom'),'노랑 「本文を確認してください（前回のメールが見つかりません）」'); }
  w.document.getElementById('dtMdMake').click(); await X.until(()=>/作りました|作れません|権限|崩れ/.test(txt(w,'dtMdSt')),5000);
  const P=(W.mailWrites||[]).filter(x=>/\/me\/messages$/.test(x.url)).map(x=>JSON.parse(x.body)); ok(P.length===1&&(mine?/TESTA/.test(P[0].body.content):!/TESTA/.test(P[0].body.content)),'下書き 1 통 (본문 = 확인 창 그대로)');
  ok((W.mailWrites||[]).every(x=>!/\/send|sendMail|forward|\/move|\/reply$/.test(x.url)),'보내기 · 전달 호출 0'); w.close(); }
{ const W=world84('ko'); const w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}}); await X.until(()=>w.eval('typeof TODO!=="undefined"&&TODO.mailSt&&TODO.mailSt!=="load"'),10000).catch(()=>0);
  w.eval(PAST(true)); w.eval("mailDraftModal('"+IV+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdBody'),30000);
  const kb=w.document.getElementById('dtMdBody').value; ok(!/本文を確認してください（前回/.test(txt(w,'dtModalBox'))&&!w.document.getElementById('dtMdBodyFrom')&&!/Dear|TESTA/.test(kb),'ko = 본문 꼴 바뀜 0 · 노랑 0',[kb,(txt(w,'dtModalBox').match(/本文を確認[^。]{0,40}/g)||[])]); w.close(); }

console.log((fail?'FAIL':'PASS')+' v49627 — pass '+pass+' fail '+fail);
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v49627 예외',e&&e.stack||e); console.log('FAIL v49627 — pass 0 fail 1'); process.exit(1); });
