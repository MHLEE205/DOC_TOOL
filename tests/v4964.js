/* v0.49.6.4 시험 (지시서 D-00 R38 · 결정 #49) — 管理者 「COMPASS 固定資料を受け取る（試験用）」
   가짜 세계 (example.test) · 네트워크 없음 · COMPASS · SharePoint 쓰기 0 · 메일 · 下書き 0. node v4964.js [html]
   (0) 판 0.49.6.4 · 푸터 ✦ · r38 로 되돌리면 v0.49.6.3 (6d49ccf) 와 바이트 같음 · 바뀐 함수 = openSettings 만 · 쓰기 함수 바뀜 0
   (a) fxIvs · fxMethod · fxKey (= D-03 시험 d03_harness 의 키 · Python unquote 와 같음) · fxTrimBuyers · fxAlias · fxName
   (b) D-03 (로컬 Shipping_Document) 에 BUYERS 주소 · LC 폴더 · D03AUTO · loadInvoice · dvGet 그대로 있음
   (c) GET 만 — fxHook: GET 이외 = 보내지 않고 막음 (가짜 fetch 0 번) · COMPASS GET 답 = 기록 · 다른 곳 = 기록 안 함 · 원래 fetch 로 돌림
   (d) fxOne — 자동 모드 run + loadInvoice 의 GET · L/C JSON (LEENAI.sp.getJson) · pdf_b64 안 넣음 · 대화창 되돌림
   (e) ⚙ 設定 — 管理者 = 버튼 · 담당 · 다른 직원 = 없음 · fxModal / fxRun 도 管理者 아니면 막음 (f) fxRun = 다운로드 1 개 (가짜) · 쓰기 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r39').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.5 (R39): R39 바뀜 되돌린 꼴 (새 줄 = v4965.js) */
const R38=require('./r38'), acorn=require('acorn'), X=require('./fake');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','6d49ccf:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const V=DOC.V4964, DVB='https://orgtest.crm7.dynamics.com/api/data/v9.2/', GRB='https://graph.microsoft.com/v1.0/';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.4<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.4'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.4 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R38.html(HTML)===OLD,'r38 로 되돌리면 v0.49.6.3 (6d49ccf) 와 바이트 같음');
eq(R38.PAIRS.length,6,'바뀐 곳 6 곳 (title · doc-core · ⚙ 1 줄 · ⚙ 연결 · doc-app · CFG)');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:openSettings'],'바뀐 함수 = openSettings 만 (⚙ 管理者 줄에 버튼 1 개 · 연결 1 줄)'); eq(gone,[],'없어진 함수 0');
  eq(added,['doc-app:fxFrame','doc-app:fxHook','doc-app:fxIdle','doc-app:fxModal','doc-app:fxOne','doc-app:fxRun','doc-app:fxSave','doc-app:fxSpHook','doc-core:fxAlias','doc-core:fxIvs','doc-core:fxKey','doc-core:fxMethod','doc-core:fxTrimBuyers','doc-core:fxUrl'],'새 함수 = fx* 만');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|genCheck)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow …) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k])); }
else ok(false,'6d49ccf 를 읽지 못함');
{ const add=R38.PAIRS.map(p=>p[0]).join('\n'); ok(!/[fF]etch\(/.test(add.replace(/\/\*[\s\S]*?\*\//g,'')),'새 코드에 fetch( 호출 0 (D-03 의 fetch 를 감쌀 뿐)'); ok(!/spPut\(|dvWrite\(|graphMail\(|'DELETE'|method:'(PUT|POST|PATCH)'/.test(add),'새 코드에 쓰기 호출 0 (spPut · dvWrite · 메일 · PUT/POST/PATCH/DELETE)'); }

console.log('(a) DOC 함수');
eq(DOC.fxIvs(' tst9912-01\nZZZ9912-91, TST9912-01\n\n x \n<script>\nAB-CD-123'),['TST9912-01','ZZZ9912-91','AB-CD-123'],'fxIvs = 대문자 · 중복 · 이상한 글 뺌 (D-03 ?iv= 와 같은 꼴)');
eq([DOC.fxMethod('u'),DOC.fxMethod('u',{method:'put'}),DOC.fxMethod({url:'u',method:'POST'}),DOC.fxMethod({url:'u',method:'POST'},{method:'GET'}),DOC.fxMethod('u',{})],['GET','PUT','POST','GET','GET'],'fxMethod (문자 · init · Request 꼴)');
const U1=DVB+"cr49f_bookings?$filter=cr49f_invoice_no%20eq%20%27TST9912-01%27&$select=cr49f_bookingid,cr49f_etd&$expand=cr49f_carrier_id($select=crcf9_carrier)&$top=1";
const U2=DVB+'cr49f_sale_details(00000000-0000-0000-0000-000000000003)?$select=cr49f_price_yen', U3=DVB+'crcf9_region_japans(00000000-0000-0000-0000-000000000004)';
eq([DOC.fxKey(U1),DOC.fxKey(U2),DOC.fxKey(U3)],["cr49f_bookings?$filter=cr49f_invoice_no eq 'TST9912-01'&$select=cr49f_bookingid,cr49f_etd&$expand=cr49f_carrier_id($select=crcf9_carrier)&$top=1",'cr49f_sale_details(00000000-0000-0000-0000-000000000003)?$select=cr49f_price_yen','crcf9_region_japans(00000000-0000-0000-0000-000000000004)'],'fxKey = 표 + ?물음 (%xx 되돌림)');
eq([DOC.fxKey(GRB+'drives/x/root:/a.json:/content'),DOC.fxKey('https://example.test/api/data/v9.2/x'),DOC.fxKey('not a url'),DOC.fxKey('https://evil.example.test/dynamics.com/api/data/v9.2/x')],['','','',''],'fxKey = COMPASS (dynamics.com) 밖 = 빈 문자');
{ let py=null; try{ py=cp.execFileSync('python',['-I','-c','import sys,json\nfrom urllib.parse import urlsplit,unquote\nout=[]\nfor url in json.loads(sys.stdin.read()):\n u=urlsplit(url); out.append(unquote(u.path.split("/api/data/v9.2/",1)[-1])+("?"+unquote(u.query) if u.query else ""))\nprint(json.dumps(out))'],{input:JSON.stringify([U1,U2,U3])}).toString(); }catch(e){}
  if(py) eq(JSON.parse(py),[U1,U2,U3].map(DOC.fxKey),'fxKey = d03_harness.py 의 키 (Python urlsplit · unquote) 와 같음'); else ok(false,'python 을 부를 수 없음 (fxKey 대조 못 함)'); }
{ const dv={'cr49f_sale_contracts(C1)?$select=a':{_cr49f_buyer_id_value:'B2'},'cr49f_buyers?$select=x&$top=500':{value:[{cr49f_buyerid:'B1',cr49f_buyer_name:'OTHER CO'},{cr49f_buyerid:'B2',cr49f_buyer_name:'TEST BUYER CO'}]}};
  eq(DOC.fxTrimBuyers(dv)['cr49f_buyers?$select=x&$top=500'].value.map(b=>b.cr49f_buyerid),['B2'],'fxTrimBuyers = 이 계약의 회사만');
  eq(DOC.fxTrimBuyers({'cr49f_buyers?$top=500':{value:[{cr49f_buyerid:'B1'}]}})['cr49f_buyers?$top=500'].value,[],'계약을 못 읽음 = 회사 0 (다른 회사 안 넣음)');
  eq(dv['cr49f_buyers?$select=x&$top=500'].value.length,2,'원본은 그대로 (복사)'); }
{ const a=DOC.fxAlias({'cr49f_bookings?$filter=1':{value:[1]},'cr49f_bookings?$filter=2':{value:[2]},'cr49f_s_is?$top=4':{value:[3]},'crcf9_region_japans(R1)':{p:1}});
  eq(Object.keys(a),['cr49f_bookings?$filter=1','cr49f_bookings?$filter=2','cr49f_s_is?$top=4','crcf9_region_japans(R1)','cr49f_bookings','cr49f_s_is'],'fxAlias = 앞 (표 · id) 키 · 첫 답');
  eq(a.cr49f_bookings,{value:[1]},'앞 키 = 1 번째 답'); }
ok(/^d03_fixtures_\d{8}-\d{6}\.json$/.test(DOC.fxName(new Date('2026-12-09T07:30:00Z')))&&DOC.fxName(new Date('2026-12-09T07:30:00Z'))==='d03_fixtures_20261209-073000.json','fxName = d03_fixtures_{UTC}.json');
ok(!/[가-힣ᄀ-ᇿ]/.test(JSON.stringify(V)),'V4964 화면 글 = 한글 0');
ok(V.MAX===20&&/^https:\/\/mhlee205\.github\.io\/Shipping_Document\/index\.html\?auto=1$/.test(V.D03),'20 건까지 · D-03 = 같은 출처 자동 모드');

console.log('(b) D-03 (로컬) 과 맞음');
{ const P3=path.join(__dirname,'../../Shipping_Document/index.html'); const D3=fs.existsSync(P3)?fs.readFileSync(P3,'utf8'):'';
  ok(!!D3,'로컬 Shipping_Document/index.html 있음');
  ok(D3.includes('`'+V.BUYERS+'`'),'BUYERS = D-03 initBuyerSelector 의 GET 그대로');
  ok(V.LC_DIRS.every(d=>D3.includes("'"+d)),'LC_DIRS = D-03 autoLoadLcJson 의 경로');
  ok(/window\.D03AUTO=\{version:'[\d.]+', ready:/.test(D3)&&/\nasync function loadInvoice\(ivOverride\)\{/.test(D3)&&/\nasync function dvGet\(path\)\{/.test(D3)&&/LEENAI\.sp\.getJson\(spPaths\[_si\]\)/.test(D3),'D03AUTO.run · loadInvoice · dvGet · LEENAI.sp.getJson 있음');
  ok(/var res=await fetch\(DV_BASE\+path,\{/.test(D3),'D-03 dvGet = 창의 fetch (fxHook 로 보임)'); }

console.log('(c) ~ (f) 가짜 화면');
const W0=()=>{ const W=X.world(); W.staff.push({code:'STAFF_C',name_ja:'営業 次郎',email:'c@example.test',active:true,portal_admin:false}); return W; };
const fakeRes=(j,st)=>({ok:(st||200)<300, status:st||200, json:async()=>JSON.parse(JSON.stringify(j)), clone(){ return fakeRes(j,st); }});
const fakeCw=(o)=>{ o=o||{}; const calls=[]; const DATA={
    'cr49f_bookings?$filter=cr49f_invoice_no eq \'TST9912-01\'&$top=1':{value:[{cr49f_bookingid:'BK1',cr49f_invoice_no:'TST9912-01'}]},
    'cr49f_sale_contracts(C1)?$select=_cr49f_buyer_id_value':{_cr49f_buyer_id_value:'B2'},
    [V.BUYERS]:{value:[{cr49f_buyerid:'B1',cr49f_buyer_name:'OTHER CO'},{cr49f_buyerid:'B2',cr49f_buyer_name:'TEST BUYER CO'}]}};
  const cw={calls, alert:'A0', confirm:'C0', print:'P0'};
  cw.fetch=function(input, init){ const u=typeof input==='string'?input:input.url; calls.push([(init&&init.method)||(typeof input==='object'&&input.method)||'GET', u]);
    const k=DOC.fxKey(u); if(k) return Promise.resolve(k in DATA?fakeRes(DATA[k]):fakeRes({error:{}},404)); return Promise.resolve(fakeRes({graph:1})); };
  cw.dvGet=async p=>{ const r=await cw.fetch(DVB+encodeURI(p)); if(!r.ok) throw new Error('API '+r.status); return r.json(); };
  cw.D03AUTO={version:'4.19', run:async({iv})=>{ cw.seen={alert:cw.alert, confirm:cw.confirm}; await cw.dvGet("cr49f_bookings?$filter=cr49f_invoice_no eq '"+iv+"'&$top=1");
    if(o.put){ try{ await cw.fetch(GRB+'drives/D/root:/x.pdf:/content',{method:'PUT',body:'x'}); }catch(e){ cw.putErr=e.message; } }
    return {ok:true, version:'4.19', iv, file:iv+'_IV_PL_SI.pdf', pages:4, pdf_b64:'QUJD', bytes:3, sha256:'00', picks:{ivSino:{v:1}}, warnings:[], info:{buyer_id:'B2'}}; }};
  cw.loadInvoice=async iv=>{ await cw.dvGet('cr49f_sale_contracts(C1)?$select=_cr49f_buyer_id_value'); await cw.fetch(GRB+'me'); cw.lc=await cw.top.LEENAI.sp.getJson(V.LC_DIRS[0]+'SCTEST-001_TESTLC001.json'); await cw.dvGet('cr49f_nothing'); };
  return cw; };
const open=async email=>{ const W=W0(); const w=await X.page(W,{email, ls:{doc_tool_who:'all'}}); w.LEENAI.sp=w.LEENAI.sp||{}; w.LEENAI.sp.getJson=async p=>/TESTLC001/.test(p)?{lcNo:'TESTLC001'}:null; return {w,W,d:w.document}; };
{ const {w,W,d}=await open('boss@example.test');
  /* (c) fxHook */
  const cw=fakeCw(), rec={dv:{}, sp:{}, gets:0, pending:0, last:0, errs:[], blocked:[]}; const orig=cw.fetch; const un=w.fxHook(cw, rec);
  let rj=[]; for(const [i,init] of [[DVB+'cr49f_s_is(1)',{method:'PATCH',body:'{}'}],[GRB+'drives/D/root:/a.json:/content',{method:'PUT'}],[{url:DVB+'cr49f_s_is',method:'POST'},undefined],[DVB+'cr49f_s_is(1)',{method:'DELETE'}]]){ try{ await cw.fetch(i,init); rj.push('sent'); }catch(e){ rj.push(e.message.indexOf(V.NG_GET)===0?'blocked':'err'); } }
  eq(rj,['blocked','blocked','blocked','blocked'],'(c) PATCH · PUT · POST (Request 꼴) · DELETE = 막음');
  eq(cw.calls.length,0,'(c) 막은 요청 = 원래 fetch 0 번 (보내지 않음)'); eq(rec.blocked.length,4,'(c) 막은 것 기록 4');
  await cw.fetch(DVB+encodeURI("cr49f_bookings?$filter=cr49f_invoice_no eq 'TST9912-01'&$top=1")); await cw.fetch(GRB+'me'); await cw.fetch(DVB+'cr49f_nothing');
  eq(Object.keys(rec.dv),["cr49f_bookings?$filter=cr49f_invoice_no eq 'TST9912-01'&$top=1"],'(c) COMPASS GET 답만 기록 (Graph · 404 = 기록 안 함)');
  ok(rec.gets===3&&rec.errs.length===1&&/^404 cr49f_nothing/.test(rec.errs[0])&&rec.pending===0,'(c) GET 3 · 404 1 줄 · 남은 요청 0',rec);
  un(); ok(cw.fetch===orig,'(c) 끝나면 원래 fetch');
  /* (d) fxOne */
  const spOrig=w.LEENAI.sp.getJson; const c2=fakeCw(); c2.top=w; const r=await w.fxOne(c2,'TST9912-01');
  ok(r.ok===true&&r.fake===false&&r.iv==='TST9912-01','(d) ok · fake:false',{ok:r.ok,errs:r.errs});
  ok(Object.keys(r.dv).includes("cr49f_bookings?$filter=cr49f_invoice_no eq 'TST9912-01'&$top=1")&&Object.keys(r.dv).includes('cr49f_sale_contracts(C1)?$select=_cr49f_buyer_id_value')&&Object.keys(r.dv).includes('cr49f_bookings'),'(d) 자동 모드 run · loadInvoice 의 GET + 앞 키',Object.keys(r.dv));
  eq(r.dv[V.BUYERS].value.map(b=>b.cr49f_buyerid),['B2'],'(d) 회사 마스터 = 이 계약 1 사');
  eq(r.sp,{[V.LC_DIRS[0]+'SCTEST-001_TESTLC001.json']:{lcNo:'TESTLC001'}},'(d) L/C JSON (LEENAI.sp.getJson) 도 기록');
  ok(r.auto&&r.auto.ok&&r.auto.pages===4&&r.auto.file==='TST9912-01_IV_PL_SI.pdf'&&r.auto.d03==='4.19'&&!('pdf_b64' in r.auto)&&!JSON.stringify(r).includes('QUJD'),'(d) 자동 모드 결과 (쪽 · 파일 · 판) · PDF 본문 안 넣음');
  ok(c2.seen.confirm!=='C0'&&c2.alert==='A0'&&c2.confirm==='C0'&&c2.print==='P0'&&w.LEENAI.sp.getJson===spOrig,'(d) 도중 D-03 창의 대화창 막음 · 끝나면 되돌림 · sp.getJson 되돌림');
  ok(r.errs.some(e=>/^404 cr49f_nothing/.test(e)),'(d) 못 읽은 주소 = errs');
  const c3=fakeCw({put:true}); c3.top=w; const r3=await w.fxOne(c3,'TST9912-01');
  ok(r3.ok===false&&r3.blocked.length===1&&/^PUT https:\/\/graph/.test(r3.blocked[0])&&!c3.calls.some(x=>x[0]!=='GET')&&c3.putErr.indexOf(V.NG_GET)===0,'(d) D-03 이 PUT 하려 함 = 안 보냄 · ok:false · blocked',r3.blocked);
  /* (e) 관리자 ⚙ */
  w.eval('openSettings()'); await X.sleep(5);
  ok(!!d.getElementById('dtFxAdm')&&d.getElementById('dtFxAdm').textContent===V.BTN+'（管理者）','(e) 管理者 = ⚙ 에 「'+V.BTN+'（管理者）」');
  d.getElementById('dtFxAdm').click(); await X.sleep(5);
  ok(!!d.getElementById('dtFxIvs')&&d.getElementById('dtModalBox').textContent.includes(V.TITLE),'(e) 누르면 Invoice 칸 · 제목');
  d.getElementById('dtFxRun').click(); await X.sleep(5); eq(d.getElementById('dtFxSt').textContent,V.NG_IV,'(e) 빈 칸 = 「Invoice 番号がありません」');
  d.getElementById('dtFxIvs').value=Array.from({length:21},(_,i)=>'TST99'+String(i).padStart(2,'0')+'-01').join('\n'); d.getElementById('dtFxRun').click(); await X.sleep(5); eq(d.getElementById('dtFxSt').textContent,V.NG_MANY,'(e) 21 건 = 「20 件まで」');
  /* (f) fxRun (iframe · 다운로드 = 가짜) */
  const saved=[]; const w0=W.writes.length, req0=W.req.length;
  w.fxFrame=async()=>({contentWindow:Object.assign(fakeCw(),{top:w}), remove(){ saved.push('rm'); }}); w.fxSave=(n,o)=>saved.push({n,o});
  d.getElementById('dtFxIvs').value='tst9912-01\nTST9912-01\nTST9912-02'; d.getElementById('dtFxRun').click(); await X.until(()=>/ダウンロードしました/.test(d.getElementById('dtFxSt').textContent),20000);
  const S1=saved.find(x=>x.n); ok(!!S1&&/^d03_fixtures_\d{8}-\d{6}\.json$/.test(S1.n)&&S1.o.schema==='d03_fixture_pack/1'&&/^D-00 v0\.49\.6\.([4-9]|1\d|2[0-9]|3[0-9]|4[0-9]|5[0-9]|6[0-9]|70|71|72)$/.test(S1.o.tool)&&S1.o.by==='BOSS','(f) 다운로드 1 개 · schema · 판 · 누른 사람',S1&&{n:S1.n,schema:S1.o.schema,tool:S1.o.tool,by:S1.o.by});
  ok(S1&&S1.o.items.length===2&&S1.o.items[0].ok===true&&S1.o.items[1].ok===false&&saved.filter(x=>x==='rm').length===2,'(f) 2 건 (중복 뺌) · 없는 IV = ok:false · iframe 2 번 지움',S1&&S1.o.items.map(x=>[x.iv,x.ok]));
  ok(/1 件 受け取り · 1 件 だめ/.test(d.getElementById('dtFxSt').textContent),'(f) 결과 줄',d.getElementById('dtFxSt').textContent);
  eq(W.writes.length-w0,0,'(f) SharePoint · COMPASS 쓰기 0 (가짜 세계 writes)');
  eq(W.req.slice(req0).filter(x=>x&&x.method&&x.method!=='GET').length,0,'(f) GET 밖 요청 0');
  w.close(); }
for(const [email,who] of [['tester@example.test','담당 STAFF_A'],['c@example.test','다른 직원'],['nobody@example.test','마스터에 없는 사람']]){ const {w,d}=await open(email);
  w.eval('openSettings()'); await X.sleep(5);
  ok(!d.getElementById('dtFxAdm')&&!d.getElementById('dtModalBox').textContent.includes(V.BTN),'(e) '+who+' = 버튼 없음');
  w.eval('closeModal(); fxModal()'); await X.sleep(5); ok(!d.getElementById('dtFxIvs'),'(e) '+who+' = fxModal 직접 불러도 안 열림');
  let thrown=''; try{ await w.fxRun(['TST9912-01'],()=>{}); }catch(e){ thrown=e.message; } eq(thrown,V.ADMIN,'(e) '+who+' = fxRun 막음');
  w.close(); }

console.log(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ ALL PASS '+pass+'/'+pass);
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exit(1); });
