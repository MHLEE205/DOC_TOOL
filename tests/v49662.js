/* v0.49.6.62 시험 (지시서 D-00 R96X1 · 미츠나리 M-66 · M-70 · M-71 · M-75 · #20 · #55) — 가짜 값만 (TST2699-01 · example.test · 가짜 번호 99/99/TEST) · 네트워크 없음 · AI 0 · 메일 보내기 0
   (0) 판 0.49.6.62 · 푸터 ✦ · r96x1 로 되돌리면 v0.49.6.61 (2509dbe) 와 바이트 같음 · 바뀐 함수 = fdcLed51 (대리점 1 줄) · fdcRun (③ 1 줄) · scRequest (card.mail) · gcRun · genCheck (Deposit) 만 · 쓰기 함수 (WRITE_FNS · guard* · askPut · lgDepoMail) 글자 그대로 · 使い方 m50
   (a) fdcNetGross62 — PL 의 표 (TOTAL · 見出し 順 · MT/KG · 「|」 표) · B/L 라벨 (NET WEIGHT AND GROSS WEIGHT · TOTAL NET WEIGHT) · NET > GROSS = ✗ (10 g 차이도 = 丸め 相違 #55) · NET = GROSS = ✓ · GROSS 못 읽음 = ? · NET 낱말 없음 = 행 없음 · 컨테이너 줄 = 합계 아님
   (b) agent62 · fdcLed51 — B/L 船社代理店 + AI 「無い」 = ✗ (△ 아님) · AI 인용 확인 = ✓ 그대로 · 保険의 AGENT = 이 규칙 밖 (△ 그대로)
   (c) gcDepo62 — 메일 마지막 값 = Invoice → ✓ · 다름 = ✗ · Invoice 에 번호 자리 없음 = 행 없음 · 바뀜 (A → B) = △ · 메일 번호 없음 = 행 없음
   (d) 앱 글: scMail62 = lgDepoMail 재사용 (GET 만 · 쓰기 0) · scRequest card = scCard + scMail62 · gcRun depo = DEPO60 · depoNumsMail60 재사용
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96r').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.63 (R96R): R96R 바뀜 되돌림 (새 시험 = v49663.js) */
const R=require('./r96x1');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('2509dbe','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=fnMap(OLD), B=fnMap(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.62<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.62'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.62 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x1 로 되돌리면 v0.49.6.61 (2509dbe) 와 바이트 같음');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:fdcRun','doc-app:gcRun','doc-app:scRequest','doc-core:fdcLed51','doc-core:genCheck'],'바뀐 함수 = fdcRun · gcRun · scRequest · fdcLed51 · genCheck 만');
  eq(add,['doc-app:scMail62','doc-core:agent62','doc-core:fdcNetGross62','doc-core:gcDepo62','doc-core:plTable62','doc-core:wtSum62','doc-core:wtVals62'],'새 함수 = *62 만');
  eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut','lgDepoMail','depoNumsMail60'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=25&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut · lgDepoMail · depoNumsMail60) 글자 그대로',keys.filter(k=>A[k]!==B[k]));
  const d62=Object.keys(B).filter(k=>/62$/.test(k)).map(k=>B[k]).join('\n');
  ok(!/spPut|dvWrite|graphMail|mail30Create|askPut|urgentPut|improvePut|method\s*:\s*['"](?:POST|PATCH|PUT|DELETE)|createReply/.test(d62),'*62 = 쓰기 0 (메일 GET = lgDepoMail 재사용 · SharePoint · COMPASS 0)');
  const sr=B['doc-app:scRequest'].split('\n').filter(l=>!A['doc-app:scRequest'].split('\n').includes(l)); ok(sr.length===1&&/card:Object\.assign\(scCard\(x\), await scMail62\(x\)\)/.test(sr[0]),'scRequest = card.mail 1 줄만',sr);
  const fr=B['doc-app:fdcRun'].split('\n').filter(l=>!A['doc-app:fdcRun'].split('\n').includes(l)); ok(fr.length===1&&/DOC\.fdcNetGross62\(\{PL:T\.PL, BL:blText\}\)/.test(fr[0]),'fdcRun = ③ NET ≦ GROSS 1 줄만',fr);
  const gr=B['doc-app:gcRun'].split('\n').filter(l=>!A['doc-app:gcRun'].split('\n').includes(l)); ok(gr.length===2&&/depoNumsMail60\(b, iv\)/.test(gr[0])&&/, depo\}\);$/.test(gr[1]),'gcRun = Deposit 번호 읽기 1 줄 + genCheck 의 depo',gr);
  ok(/spPut\(DOC\.genCheckPath\(iv\)/.test(B['doc-app:gcRun'])&&(B['doc-app:gcRun'].match(/spPut\(/g)||[]).length===(A['doc-app:gcRun'].match(/spPut\(/g)||[]).length,'gcRun 기록 경로 그대로 (spPut 1 곳 · 문지기 그대로)');
  ok(/scMail62/.test(B['doc-app:scMail62'])&&/lgDepoMail\(b, DOC\.up\(b\.cr49f_invoice_no\)\)/.test(B['doc-app:scMail62']),'scMail62 = lgDepoMail 재사용'); }
ok(!HG.test(JSON.stringify(D.V49662,(k,v)=>v instanceof RegExp?'':v)),'화면 글자 (V49662) 한글 0');
{ const man=require('./r96r').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(man.version==='m50'&&man.tool==='v0.49.6.62','使い方 m50 · tool v0.49.6.62');
  const t=JSON.stringify(man); ok(/NET と GROSS/.test(t)&&/B\/L Draft で船社記載を確認/.test(t)&&/Deposit 番号/.test(t)&&!HG.test(t),'使い方 4-2 · 8 · 8-2 새 줄 · 한글 0'); }

console.log('(a) fdcNetGross62');
const PL=(n,g,o)=>['PACKING LIST','Invoice No','TST2699-01','Container NO.','Seal NO.','Bales',(o&&o.gFirst)?'Gross Weight':'Net Weight',(o&&o.kg)?'(KGS)':'(MT)',(o&&o.gFirst)?'Net Weight':'Gross Weight',(o&&o.kg)?'(KGS)':'(MT)','Type',
  '1','WASTE PAPER','TEST1234567','SEAL01','20','20.00','20.00','45GP','TOTAL','1 Containers','20',(o&&o.gFirst)?g:n,(o&&o.gFirst)?n:g,'COUNTRY OF ORIGIN : JAPAN'].join('\n');
const st=x=>x.ok===true?'✓':x.ok===false?'✗':'?';
{ let r=D.fdcNetGross62({PL:PL('20.00','20.00')}); eq(r.map(x=>[x.id,st(x)]),[['x_netgross_PL','✓']],'NET = GROSS = ✓'); ok(/NET 20,000 · GROSS 20,000/.test(r[0].got),'값 (KG)',r[0]);
  r=D.fdcNetGross62({PL:PL('20.01','20.00')}); eq(r.map(st),['✗'],'NET 20.01 > GROSS 20.00 MT = ✗'); ok(/NET が GROSS より大きい/.test(r[0].why)&&r[0].grp==='CROSS','이유 · ③ 그룹',r[0]);
  r=D.fdcNetGross62({PL:PL('20.001','20.000')}); eq(r.map(st),['✗'],'1 kg 차이도 ✗ (丸め 相違 #55)');
  r=D.fdcNetGross62({PL:PL('19.99','20.00')}); eq(r.map(st),['✓'],'NET < GROSS = ✓');
  r=D.fdcNetGross62({PL:PL('20.05','20.00',{gFirst:true})}); eq(r.map(st),['✗'],'見出し Gross → Net 순서 = 그 순서대로 (NET 20.05 > GROSS 20.00)');
  r=D.fdcNetGross62({PL:PL('20000','20000',{kg:true})}); ok(st(r[0])==='✓'&&/NET 20,000/.test(r[0].got),'(KGS) 단위',r[0]);
  r=D.fdcNetGross62({PL:'DESCRIPTION | Bales | Net Weight (MT) | Gross Weight (MT) | Type\n1 WASTE | TEST1234567 | 20 | 20.92 | 20.92 | 45GP\nTOTAL | 1 Containers | | | | 20 | 20.92 | 20.90 |\n'}); eq(r.map(st),['✗'],'「|」 표 (OCR) 도 읽음 · 20.92 > 20.90 = ✗');
  r=D.fdcNetGross62({PL:'PACKING LIST\nBales\nNet Weight\nGross Weight\nTOTAL\n20\n20.00\n20.00'}); eq(r.map(st),['?'],'단위 못 읽음 = ? (지어내지 않음)');
  r=D.fdcNetGross62({PL:'PACKING LIST\nBales 20\nWASTE PAPER\nTOTAL 20'}); eq(r,[],'NET 낱말 없음 = 행 없음 (ACL 과 같음)');
  r=D.fdcNetGross62({PL:'', BL:''}); eq(r,[],'글 없음 = 행 없음'); }
{ const bl=(n,g)=>'BILL OF LADING\nSHIPPER: LEENEAR CORPORATION\nTEST1234567 / SEAL01 / 20 BALES 20000.000 KGS\nWASTE PAPER#4707#20BALES\n#NET WEIGHT AND GROSS WEIGHT\n'+n+'\nGROSS WEIGHT\n'+g+'\n';
  let r=D.fdcNetGross62({BL:bl('20.00 MT','20.00 MT')}); eq(r.map(x=>[x.id,st(x)]),[['x_netgross_BL','✓']],'B/L 「NET WEIGHT AND GROSS WEIGHT 20.00 MT」 = ✓');
  r=D.fdcNetGross62({BL:bl('20.50 MT','20.00 MT')}); eq(r.map(st),['✗'],'B/L NET 20.50 > GROSS 20.00 = ✗');
  r=D.fdcNetGross62({BL:'BILL OF LADING\nDESCRIPTION OF GOODS | GROSS WEIGHT\nTOTAL GROSS WEIGHT/ TOTAL NET WEIGHT: 20000KGS | 20000.000KGS | 40.000CBM\n'}); eq(r.map(st),['✓'],'B/L 「TOTAL NET WEIGHT: 20000KGS」 + 欄 20000.000KGS = ✓');
  r=D.fdcNetGross62({BL:'BILL OF LADING\nDESCRIPTION OF GOODS | GROSS WEIGHT\nTOTAL NET WEIGHT: 20500KGS | 20000.000KGS\n'}); eq(r.map(st),['✗'],'B/L NET 20500 > 欄 20000 = ✗');
  r=D.fdcNetGross62({BL:'BILL OF LADING\nTOTAL NET WEIGHT: 20500KGS\n'}); eq(r.map(st),['?'],'B/L GROSS 없음 = ?');
  r=D.fdcNetGross62({BL:'BILL OF LADING\nTEST1234567 NET WEIGHT 21000 KGS\nGROSS WEIGHT 20000 KGS\n'}); eq(r,[],'컨테이너 줄의 NET = 합계 아님 → NET 없음 = 행 없음');
  r=D.fdcNetGross62({BL:'BILL OF LADING\nGROSS WEIGHT 20000.000 KGS\n'}); eq(r,[],'B/L 에 NET 낱말 없음 = 행 없음'); }

console.log('(b) agent62 · fdcLed51');
{ const L={units:[{id:'47A-2', tag:'47A', no:'2', doc:'BL', docs:['BL'], kind:'val', text:'B/L MUST SHOW NAME, ADDRESS AND TEL OF SHIPPING AGENT IN EXAMPLELAND', keys:{quote:[], vals:[], lcno:'', phrase:''}},
    {id:'46A-5#2', tag:'46A', no:'5', doc:'INS', docs:['INS'], kind:'word', text:'INSURANCE CERTIFICATE MUST SHOW THE NAME OF INSURANCE AGENT IN EXAMPLELAND', keys:{quote:[], vals:[], lcno:'', phrase:''}}]};
  ok(D.agent62(L.units[0])===true&&D.agent62(L.units[1])===false,'agent62 = B/L 船社代理店만 (保険 AGENT 아님)');
  const X=a=>({T:{}, bl:{text:'BILL OF LADING\nEXAMPLE LINES (EXAMPLELAND) LTD TEL 99-99-1234', rows:false}, ins:[{name:'TST2699-01_IP.pdf', text:'INSURANCE CERTIFICATE EXAMPLE'}], ai:a});
  let r=D.fdcLed51(L, X({'47A-2':{found:false, quote:''}, '46A-5#2':{found:false, quote:''}})), g=id=>r.find(x=>x.id==='L'+id);
  ok(g('47A-2').ok===false&&g('47A-2').minor===false&&/船社の代理店/.test(g('47A-2').why),'B/L 船社代理店 · AI 「無い」 = ✗ (△ 아님)',g('47A-2'));
  ok(g('46A-5#2').ok===false&&g('46A-5#2').minor===true,'保険 AGENT · AI 「無い」 = △ 그대로',g('46A-5#2'));
  r=D.fdcLed51(L, X({'47A-2':{found:true, quote:'EXAMPLE LINES (EXAMPLELAND) LTD TEL 99-99-1234'}})); ok(g('47A-2').ok===true,'AI 인용이 B/L 글에 있음 = ✓ 그대로',g('47A-2'));
  r=D.fdcLed51(L, X({'47A-2':{found:true, quote:'OTHER LINES LTD'}})); ok(g('47A-2').ok===false&&g('47A-2').minor===true,'AI 인용이 B/L 글에 없음 = △ 그대로 (目で確認)',g('47A-2'));
  r=D.fdcLed51(L, X(null)); ok(g('47A-2').ok===null,'AI 안 물음 = ? 그대로',g('47A-2')); }

console.log('(c) gcDepo62');
{ const iv='TST2699-01', T='COMMERCIAL INVOICE\nInvoice No TST2699-01\nSECURITY DEPOSIT NUMBER: 99/99/TEST-01\n';
  let r=D.gcDepo62(T, iv, {seq:['99/99/TEST-01'], last:'99/99/TEST-01', multi:false}); eq(r.map(x=>x.sev),['ok'],'메일 마지막 값 = Invoice = ✓');
  r=D.gcDepo62(T, iv, {seq:['99/99/TEST-02'], last:'99/99/TEST-02', multi:false}); eq(r.map(x=>x.sev),['ng'],'다름 = ✗'); ok(/99\/99\/TEST-01/.test(r[0].label)&&/99\/99\/TEST-02/.test(r[0].label),'✗ 글 = Invoice 값 · 메일 값',r[0]);
  r=D.gcDepo62(T, iv, {seq:['99/99/TEST-02','99/99/TEST-01'], last:'99/99/TEST-01', multi:true}); eq(r.map(x=>x.sev),['warn','ok'],'바뀜 (A → B) = △ + 마지막 값 = ✓');
  r=D.gcDepo62('COMMERCIAL INVOICE\nInvoice No TST2699-01\n', iv, {seq:['99/99/TEST-01'], last:'99/99/TEST-01', multi:false}); eq(r,[],'Invoice 에 번호 자리 없음 = 행 없음 (S/I 와 같은 규칙)');
  r=D.gcDepo62(T, iv, {seq:[], last:'', multi:false}); eq(r,[],'메일 번호 없음 = 행 없음');
  const R2=D.genCheck([{key:'IV', lines:T.split('\n'), text:T}], {iv, depo:{seq:['99/99/TEST-02'], last:'99/99/TEST-02', multi:false}, now:'2026-12-18T00:00:00Z'});
  ok(R2.items.some(x=>x.group==='IV'&&x.sev==='ng'&&/Deposit/.test(x.label)),'genCheck 에 Deposit 줄 (depo 있을 때만)');
  const R3=D.genCheck([{key:'IV', lines:T.split('\n'), text:T}], {iv, now:'2026-12-18T00:00:00Z'}); ok(!R3.items.some(x=>/Deposit/.test(x.label)),'depo 없음 = 옛 판과 같은 행'); }

console.log('\n'+pass+' PASS · '+fail+' FAIL'); process.exitCode=fail?1:0;
})();
