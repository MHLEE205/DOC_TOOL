/* v0.49.6.97 시험 (지시서 D-00 R99P · 미츠나리 M-207 · M-208 · 결정 #84 · M-53 · #20 · #47) — 가짜 값만 (TST2699-01 · TST2699-02 · TEST12345678 · example.test) · 네트워크 없음 · 쓰기 0 · 메일 보내기 0 · AI 0
   (0) 판 0.49.6.97 · r99p 로 되돌리면 v0.49.6.96 (08c646e) 과 바이트 같음 · 바뀐 함수 = 정한 것만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m74
   (가) ③ B/L 번호 — 앞 4 글자를 떼어 같다고 보는 것 = 그 Invoice 선사의 SCAC (ACL 엔진 acl_bench 의 SCAC 표 · 고정 커밋 · sha256) 일 때만 · 다른 선사 SCAC · 표에 없는 선사 · 선사 이름 빔 = 노랑
   (나) 送付済 — 返信形 (ko_re · en_app_2step) 판매처만 RE: 件名도 (staff · 下書き 아님 · 件名에 그 IV · 규칙 件名 꼴 / Shipping Information for) · 규칙 없음 · 다른 形 = R99O 와 같음
   OLDCODE=1 node r99p_test.js = 옛 판 (08c646e) 으로 (가) (나) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const R=require('./r99p');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','08c646e:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99q').html(fs.readFileSync(HFILE,'utf8')), NEW=require('./r99q').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.98 (R99Q): R99Q 바뀜 되돌림 (새 시험 = r99q_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const lines=(t)=>String(t).split('\n').map((x,i)=>({p:1,y:i*12,x:10,t:x}));

/* ACL 엔진 (CONTRACT_SEND acl_bench.html · 書類ツール 고정 커밋 · sha256 같을 때만) — SCAC 표 1 곳 */
const ENG=(()=>{ try{ const c=(NEW.match(/const ACL_ENGINE = \{commit:'([0-9a-f]{40})', sha256:'([0-9a-f]{64})'/)||[]); const repo=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
  const buf=cp.execFileSync('git',['-C',repo,'show',c[1]+':acl_bench.html'],{maxBuffer:1<<28}); if(crypto.createHash('sha256').update(buf).digest('hex')!==c[2]) return null;
  return new Function('module',buf.toString('utf8').match(/<script id="acl-core">([\s\S]*?)<\/script>/)[1]+';return ACL;')(undefined); }catch(e){ return null; } })();

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.97<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.97'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.97 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99p 로 되돌리면 v0.49.6.96 (08c646e) 과 바이트 같음');
  ok(!HG.test((HTML.match(/const V99P = \{[^\n]*/)||[''])[0]+(HTML.match(/[^\n]*v0\.49\.6\.97[^\n]*/g)||[]).join('')),'V99P · v0.49.6.97 줄 한글 0');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), nw=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
    eq(ch,['doc-app:pre99O','doc-app:ship99OOf','doc-core:blNo99O','doc-core:shipRow99O','doc-core:shipSent99O'],'바뀐 함수 = pre99O (SCAC) · ship99OOf (rp) · blNo99O · shipRow99O · shipSent99O 만');
    eq(nw,['doc-app:rp99P','doc-core:re99P'],'새 함수 = rp99P · re99P');
    eq(gone,[],'지운 함수 0');
    const wf=Object.keys(B).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
    ok(wf.length>=20&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 ('+wf.length+')');
    ['doc-app:mailSalesRow','doc-app:ship99Load','doc-app:mailDraftModal','doc-app:mailDraftBuild','doc-app:blCarrierName','doc-app:loadAclEngine','doc-app:todoOf','doc-core:ship99Find','doc-core:ship99Keys','doc-core:todoRow','doc-core:fdInputRow'].forEach(k=>ok(A[k]&&A[k]===B[k],k+' 글자 그대로'));
    const P=B['doc-app:pre99O']+B['doc-app:ship99OOf']+B['doc-app:rp99P']+B['doc-core:re99P'];
    ok(!/graphMail|sendMail|mail30Create|spPut|graphFetch|stateWrite|mailDraftLog|dvWrite|\.block\s*=/.test(P),'pre99O · ship99OOf · rp99P · re99P = 보내기 · 쓰기 · 막기 0 (읽기 = ship99Load · mailSalesRow · loadAclEngine · blCarrierName 만)'); }
  else ok(false,'git 08c646e 를 읽지 못함');
  { const M=JSON.parse(require('./r99q').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), s=J(M); ok(M.version==='m74'&&M.tool==='v0.49.6.97','使い方 m74 · tool v0.49.6.97',{v:M.version,t:M.tool});
    ok(s.indexOf('船会社の SCAC だけ同じとみる')>=0&&s.indexOf('返信で送る販売先は 件名に Invoice 番号がある返信も')>=0,'使い方 9-3 = SCAC · 返信 2 곳'); ok(!HG.test(s),'使い方 한글 0');
    if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','08c646e:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99p.manual = m73 (08c646e) 그대로'); } }
  { const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99p\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[7-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99p · check.js 판 0.49.6.97'); }
}

const DOC=core(HTML), DOC0=OLD?core(OLD):null;
console.log('(가) ③ B/L 番号 — その船会社の SCAC だけ');
ok(!!ENG&&typeof ENG.scacOf==='function','ACL 엔진 (고정 커밋 · sha256 같음) 의 scacOf 를 읽음');
const sc=n=>ENG?ENG.scacOf(n):'';
{ const FD=v=>'COMMERCIAL INVOICE TST2699-01 ................\nB/L NO. '+v, NE=/B\/L 番号（.*）が COMPASS の B\/L 番号（.*）と違います/;
  eq(sc('ONE'),'ONEY','엔진 표: ONE = ONEY'); eq(sc('MAERSK'),'MAEU','엔진 표: MAERSK = MAEU'); eq(sc('TEST LINE'),'','엔진 표에 없는 선사 = 빈 값');
  eq(DOC.blNo99O(FD('ONEYTEST12345678'),'TEST12345678',sc('ONE')),'','① 그 선사 (ONE) + 그 SCAC (ONEY) + 같은 번호 = 경고 0');
  eq(DOC.blNo99O(FD('TEST12345678'),'ONEYTEST12345678',sc('ONE')),'','① COMPASS 쪽에 SCAC · FD 쪽에 없음 = 경고 0');
  ok(NE.test(DOC.blNo99O(FD('MAEUTEST12345678'),'TEST12345678',sc('ONE'))),'② 다른 선사의 SCAC (MAEU) + 같은 번호 · 선사 ONE = 노랑',DOC.blNo99O(FD('MAEUTEST12345678'),'TEST12345678',sc('ONE')));
  ok(NE.test(DOC.blNo99O(FD('ONEYTEST12345678'),'TEST12345678',sc('MAERSK'))),'② ONEY + 선사 MAERSK = 노랑');
  ok(NE.test(DOC.blNo99O(FD('ABCDTEST12345678'),'TEST12345678',sc('TEST LINE'))),'③ 표에 없는 선사 = 앞 4 자 붙은 것 노랑');
  ok(NE.test(DOC.blNo99O(FD('ONEYTEST12345678'),'TEST12345678','')),'③ 선사 이름 빔 (SCAC 빈 값) = 노랑');
  ok(NE.test(DOC.blNo99O(FD('ONEYTEST12345678'),'TEST12345678',undefined)),'③ SCAC 안 넘김 = 노랑 (엄격 쪽)');
  ok(NE.test(DOC.blNo99O(FD('ONETEST12345678'),'TEST12345678','ONE')),'③ 4 자가 아닌 값 = SCAC 로 보지 않음');
  eq(DOC.blNo99O(FD('TEST12345678'),'TEST12345678',''),'','④ 글자 완전 같음 = 경고 0 (선사 없어도)');
  eq(DOC.blNo99O(FD('TEST-1234-5678'),'TEST 1234 5678',''),'','④ 기호 · 빈칸만 다름 = 같음 (R99O 그대로)');
  ok(/違います/.test(DOC.blNo99O(FD('ONEYTEST12345679'),'TEST12345678','ONEY')),'그 SCAC 라도 번호 1 자 다름 = 노랑');
  if(DOC0&&!OLDCODE){ const C=[[FD('TEST12345678'),'TEST12345678'],[FD('TEST12345679'),'TEST12345678'],['짧음','TEST12345678'],[FD('TEST12345678'),''],['COMMERCIAL INVOICE TST2699-01 ................ no number here','TEST12345678']];
    ok(C.every(([t,c])=>DOC.blNo99O(t,c,'ONEY')===DOC0.blNo99O(t,c)),'SCAC 와 무관한 경우 (같음 · 다름 · 글자 없음 · COMPASS 없음 · 칸 없음) = R99O 와 같은 글'); } }

/* pre99O 가짜 세계 — 선사 이름 → 엔진 scacOf → blNo99O · 엔진 · 선사 못 읽음 = 엄격 · 막기 0 */
const pre=async()=>{ const src=fnMap(HTML)['doc-app:pre99O']; if(!src){ ok(false,'pre99O 없음'); return; }
  const TXT={'f1':'COMMERCIAL INVOICE TST2699-01 ................\nB/L NO. ONEYTEST12345678'};
  const S={bk:[{cr49f_invoice_no:'TST2699-01',cr49f_bl_number:'TEST12345678',_cr49f_sale_contract_id_value:'c1',_cr49f_carrier_id_value:'car1'}], extraBk:[], folders:{'TST2699-01':{files:[{name:'TST2699-01_FD.pdf',lastModified:'2026-12-16T00:00:00Z'}]}}, sis:{}};
  const run=async(car, engOk)=>{ const n={eng:0,car:0}; const f=new Function('DOC','S','loadBlEngine','blChkPdf','loadAclEngine','blCarrierName','return ('+src+');')(DOC,S,async()=>({}),async a=>({L:lines(TXT[a.id])}),async()=>{ n.eng++; if(!engOk) throw new Error('x'); return ENG; },async id=>{ n.car++; return id==='car1'?car:''; });
    const d={kind:'ship', iv:'TST2699-01', att:[{id:'f1',name:'TST2699-01_FD.pdf'}], warn:[], block:''}; await f(d); return {w:d.warn.filter(x=>/B\/L 番号/.test(x)), block:d.block, n}; };
  const a=await run('ONE',true); eq(a.w,[],'pre99O: 선사 ONE (COMPASS 선사표 이름) + FD ONEY… = ③ 경고 0'); eq(a.block,'','막기 0');
  const b=await run('MAERSK',true); ok(b.w.length===1,'pre99O: 선사 MAERSK + FD ONEY… = ③ 노랑 1 줄',b.w);
  const c=await run('ONE',false); ok(c.w.length===1,'pre99O: ACL 엔진 못 읽음 = ③ 노랑 (엄격 쪽)',c.w);
  const e=await run('',true); ok(e.w.length===1,'pre99O: 선사 이름 못 읽음 = ③ 노랑',e.w); };

console.log('(나) 送付済 — 返信で送る販売先');
const now=DOC.at('2026-12-20','10:00'), x0={iv:'TST2699-01', etd:'2026-12-15', mails:[], fdState:null}, X=o=>Object.assign({},x0,o), Sg={fd:DOC.at('2026-12-16','09:00')};
const row=(D,x,o)=>D.shipRow99O(x,Sg,Object.assign({now, mailSt:'ok'},o||{}));
const m=(t,o)=>Object.assign({t:DOC.at('2026-12-17','11:00'), subj:t, skind:'staff'},o||{});
const APP={form:'en_app_2step', subject:'Shipping Information for {IV}', iv:'TST2699-01'}, KO={form:'ko_re', subject:'', iv:'TST2699-01'};
{ const st=(x,rp)=>(row(DOC,x,rp?{rp}:{})||{}).st;
  const r5=row(DOC,X({mails:[m('RE: Shipping Information for TST2699-01')]}),{rp:APP}); ok(r5&&r5.st==='sent'&&r5.what==='送付済 12/17','⑤ en_app_2step + 「RE: Shipping Information for TST2699-01」 (IV 있음 · staff) = 送付済 12/17',r5);
  eq(st(X({mails:[m('RE: RE: Shipping Information for TST2699-01 / TST2699-02')]}),APP),'sent','⑤ RE: 두 번 · 묶음 件名 (그 중 하나) = 送付済');
  eq(st(X({mails:[m('Re： shipping information for tst2699-01')]}),APP),'sent','⑤ 소문자 · 전각 콜론 = 送付済');
  eq(st(X({mails:[m('RE: [Shipping docs for TST2699-01]')]}),KO),'sent','⑤ ko_re + RE: 今までの件名の形 (Shipping docs for) + IV = 送付済');
  eq(st(X({mails:[m('RE: \uc120\uc801\uc11c\ub958\uc548\ub0b4 TST2699-01')]}),KO),'sent','⑤ ko_re + RE: 한국어 꼴 + IV = 送付済');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-02')]}),APP),'todo','⑥ 같은 꼴인데 그 IV 번호 없음 (다른 IV) = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for your order')]}),APP),'todo','⑥ IV 번호 없음 = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-012')]}),APP),'todo','⑥ 더 긴 번호 (TST2699-012) = 그 IV 아님');
  eq(st(X({mails:[m('RE: Payment for TST2699-01')]}),APP),'todo','⑥ IV 는 있으나 件名 꼴 다름 = 送付済 아님');
  eq(st(X({mails:[m('FW: Shipping Information for TST2699-01')]}),APP),'todo','⑥ FW: = 送付済 아님 (RE: 만)');
  eq(st(X({mails:[m('RE: FW: Shipping Information for TST2699-01')]}),APP),'todo','⑥ RE: FW: = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-01')]}),null),'todo','⑦ 규칙 없는 판매처 + RE: = 送付済 아님 (R99O 와 같음)');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-01')]}),{form:'en_agent', subject:'Shipping Information for {IV}', iv:'TST2699-01'}),'todo','⑦ 다른 形 (en_agent) + RE: = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-01',{draft:true})]}),APP),'todo','⑧ 下書き = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-01',{skind:'buyer'})]}),APP),'todo','⑧ 바이어가 보낸 RE: = 送付済 아님');
  eq(st(X({mails:[m('RE: Shipping Information for TST2699-01')]}),Object.assign({},APP,{iv:''})),'todo','⑧ rp 의 IV 빔 = 받지 않음');
  eq(st(X({mails:[m('RE: Proforma for TST2699-01')]}),{form:'en_app_2step', subject:'{IV}', iv:'TST2699-01'}),'todo','규칙 件名이 {IV} 뿐 (글자 4 자 미만) = 규칙 꼴로 보지 않음 (Shipping Information for · 今までの形 만)');
  eq(st(X({mails:[m('RE: Doc set TST2699-01 / Contract 77')]}),{form:'ko_re', subject:'Doc set {IV} / Contract {CT}', iv:'TST2699-01'}),'sent','규칙 件名 꼴 (Doc set {IV} / Contract {CT}) 과 맞음 + IV = 送付済');
  /* 回帰 — rp 없음 · 다른 形 = R99O (08c646e) 와 같은 결과 */
  if(DOC0&&!OLDCODE){ const cases=[[],[m('[Shipping docs for TST2699-01]')],[m('RE: [Shipping docs for TST2699-01]')],[m('RE: Shipping Information for TST2699-01')],[m('[Shipping docs for TST2699-01]',{draft:true})],[m('船積書類送付_TST2699-01')],[m('[Shipping docs for TST2699-01]',{skind:'buyer'})]];
    const same=o=>cases.every(ms=>J(row(DOC,X({mails:ms}),o))===J(row(DOC0,X({mails:ms}),{})));
    ok(same({}),'⑦ 回帰: rp 없음 = R99O 와 같은 행 (7 꼴)'); ok(same({rp:{form:'ko_std', subject:'', iv:'TST2699-01'}}),'⑦ 回帰: 다른 形 (ko_std) = R99O 와 같은 행');
    ok(['error','load'].every(ms=>J(row(DOC,X({mails:[m('RE: Shipping Information for TST2699-01')]}),{mailSt:ms, rp:APP})&&{})!==undefined),'메일 읽기 실패 · 읽는 중 = 깨짐 0');
    eq(J(DOC.shipSent99O([m('[Shipping docs for TST2699-01]')],null)),J(DOC0.shipSent99O([m('[Shipping docs for TST2699-01]')],null)),'shipSent99O 두 인자 = R99O 와 같음'); }
  const fx=X({mails:[m('RE: Shipping Information for TST2699-01')], fdState:{at:'2026-12-18T02:00:00Z', subject:'RE: Shipping Information for TST2699-01'}});
  eq((row(DOC,X({fdState:fx.fdState}),{rp:APP})||{}).st,'todo','FD 메일 검색 기록 (fdState) 의 RE: = 그대로 (받지 않음 · 이번 범위 밖)'); }

/* rp99P 가짜 세계 — 규칙 읽기 (ship99Load) · AGENT (mailSalesRow) · RE: 메일 없으면 읽지 않음 · 읽기 실패 = null */
const rp=async()=>{ const src=fnMap(HTML)['doc-app:rp99P'], sp=(HTML.match(/const SHIP99P=\{[^\n]*/)||[''])[0]; if(!src||!sp){ ok(false,'rp99P · SHIP99P 없음'); return; }
  const mk=(load, agent)=>{ const n={load:0, ag:0, draw:0}, MAILD={}, S={ct:{c1:{_cr49f_buyer_id_value:'by1'}}, buyers:{by1:{cr49f_buyer:'TEST BUYER'}}};
    const f=new Function('DOC','S','MAILD','ship99Load','mailSalesRow','renderTodo','setTimeout','clearTimeout', sp+'\nreturn ('+src+');')(DOC,S,MAILD,async()=>{ n.load++; return load(); },async(b)=>{ n.ag++; MAILD.agent[b._cr49f_sale_contract_id_value]=agent; return null; },()=>{ n.draw++; },fn=>{ fn(); return 1; },()=>{});
    return {f, n}; };
  const b={_cr49f_sale_contract_id_value:'c1'}, xr={mails:[m('RE: Shipping Information for TST2699-01')]}, rules={schema:'ship_mail_rules/1', rules:[{key:'::TEST BUYER', lang:'en', form:'en_app_2step', subject:'Shipping Information for {IV}', attach:['FD']}]};
  const tick=()=>new Promise(r=>setImmediate(r));
  { const {f,n}=mk(()=>rules,''); eq(f('TST2699-01',b,{mails:[m('[Shipping docs for TST2699-01]')]}),null,'rp99P: 担当の RE: 메일 없음 = null'); eq(n.load,0,'rp99P: RE: 없음 = 규칙 읽지 않음');
    eq(f('TST2699-01',b,xr),null,'rp99P: 첫 부름 = 읽는 중 null'); await tick(); await tick(); eq(n.load,1,'규칙 1 번 읽음'); ok(n.draw>=1,'읽은 뒤 표 다시 그림');
    eq(f('TST2699-01',b,xr),null,'AGENT 읽는 중 = null'); await tick(); await tick(); eq(n.ag,1,'AGENT 1 번 (mailSalesRow · 下書きと同じ)');
    eq(f('TST2699-01',b,xr),{form:'en_app_2step', subject:'Shipping Information for {IV}', iv:'TST2699-01'},'rp99P: ::BUYER 규칙 = {form, subject, iv}'); f('TST2699-01',b,xr); eq(n.load+n.ag,2,'다시 읽지 않음'); }
  { const {f}=mk(()=>{ throw new Error('read'); },''); f('TST2699-01',b,xr); await tick(); await tick(); eq(f('TST2699-01',b,xr),null,'rp99P: 규칙 파일 읽기 실패 = null (RE: 받지 않음)'); }
  { const {f}=mk(()=>null,''); f('TST2699-01',b,xr); await tick(); await tick(); eq(f('TST2699-01',b,xr),null,'rp99P: 규칙 파일 없음 = null'); }
  { const {f}=mk(()=>rules,'AG1'); f('TST2699-01',b,xr); await tick(); await tick(); f('TST2699-01',b,xr); await tick(); await tick(); eq(f('TST2699-01',b,xr),{form:'en_app_2step', subject:'Shipping Information for {IV}', iv:'TST2699-01'},'rp99P: AGENT 있음 → AG1::TEST BUYER 없으면 ::TEST BUYER (ship99Keys 순서 그대로)'); }
  { const r2={schema:'ship_mail_rules/1', rules:[{key:'::OTHER', lang:'en', form:'en_app_2step', subject:'', attach:['FD']}]}; const {f}=mk(()=>r2,''); f('TST2699-01',b,xr); await tick(); await tick(); f('TST2699-01',b,xr); await tick(); await tick(); eq(f('TST2699-01',b,xr),null,'rp99P: 그 판매처 규칙 없음 = null'); } };

(async()=>{ try{ await pre(); }catch(e){ ok(false,'pre99O 실행 '+e.message); } try{ await rp(); }catch(e){ ok(false,'rp99P 실행 '+e.message); }
  console.log((fail?'❌':'✅')+' r99p '+pass+' PASS · '+fail+' FAIL'); if(fail) process.exitCode=1; })();
