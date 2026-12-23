/* v0.49.6.91 시험 (지시서 D-00 R99J · 미츠나리 M-192 ~ M-195 · 결정 #20 · #47 · #52) — 가짜 값만 (TST2699-01 · TESTLC9001 · TEST BANK · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.91 · r99j 로 되돌리면 v0.49.6.90 (20977ae) 와 바이트 같음 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 鎖 (chainUpdate · chainStagesFromRec) 그대로 · 使い方 m72
   (가) 폴더 S/I 비교 (R99I siFold99I 그대로) — 꺾인 줄 · 「**」 (양쪽 같은 자리) · 두 칸 넘침 = 같음 / THE 1 개 차이 = △ (진짜 COMPASS 회귀는 못 함 · 보고서)
   (나) FD 済 IV = 今日やること 빨강 0 · B/L 탭 회색 정보 줄 1 · FD 아님 = 빨강 그대로
   (다) L/C 前 결과 = B/L 照合 · B/L チェック (S/I 照合) · FD チェック 노랑 / 새 결과 = 없음 · 같은 기억 (계약마다 1 번 읽기)
   OLDCODE=1 node r99j_test.js = 옛 판 (20977ae) 으로 (나) · (다) 를 돌려 FAIL 수만 보임
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99k').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.92 (R99K): R99K 바뀜 되돌림 (새 판은 r99k) */
const R=require('./r99j');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','20977ae:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idx98Put','idxPut98'];
const L1=(p,x,y,t)=>({p,x,y,t});
const siPdf=(con,ntf)=>{ const a=[L1(1,28,12,'SHIPPER'), L1(1,28,24,'TEST SELLER CO'), L1(1,388,53,'SHIPPING INSTRUCTION'), L1(1,28,78,'CONSIGNEE'), L1(1,369,79,'FORWARDING AGENT')];
  con.forEach((t,i)=>a.push(L1(1,28,87+i*8,t))); a.push(L1(1,28,128,'NOTIFY PARTY/INTERMEDIATE CONSIGNEE'), L1(1,369,128,'FAX NUMBER:'), L1(1,369,141,'00-0000-0000'));
  ntf.forEach((t,i)=>a.push(L1(1,28,137+i*10,t))); a.push(L1(1,369,170,'ALSO NOTIFY/DOMESTIC ROUTING/'), L1(1,28,221,'INITIAL CARRIAGE (MODE)'), L1(1,208,221,'PLACE OF RECEIPT')); return a; };
const SI={crcf9_sino:1, crcf9_consignee:'TO THE ORDER OF TEST BANK', crcf9_notify_party:'TEST BUYER CO', crcf9_address:'1 TEST ROAD, TEST CITY', crcf9_tel:'TEL: 00 0000 0000', crcf9_fax:''};
const NTF=['TEST BUYER CO','1 TEST ROAD, TEST CITY','TEL: 00 0000 0000'];
const M0={ng:1, first:'2026-12-17T05:39:00Z', last:'2026-12-22T05:28:00Z', file:'TST2699-01_BL_DRAFT.pdf', labels:['Consignee']};
const BLX={text:'B/L チェック ✗ 1 件が 5 日 残っています（12/17 から）— 発行依頼の前に船社へ訂正', why:'Draft x · ✗ Consignee', m:M0};

/* 화면 함수 (doc-app) 를 가짜 S 로 돌림 — lcAt99J · lcOld99JOf · aclOld99IOf · blx99ILine · fdDone99J · bkOf99J · ctOf99J */
function appBox(H, DOC, opt){ const F=fnMap(H), o=opt||{}, need=['lcAt99J','lcOld99JOf','aclOld99IOf','bkOf99J','ctOf99J','fdDone99J','blx99ILine'];
  if(need.some(n=>!F['doc-app:'+n])) return null;
  const calls=[], S={bk:[{cr49f_invoice_no:'TST2699-01', _cr49f_sale_contract_id_value:'c1'}], ct:{c1:{cr49f_sale_contract_no:'TESTLC9001'}}, lcFiles:{TESTLC9001:[{name:'TESTLC9001.json'}]}, cur:{iv:'TST2699-01'}, curTab:o.tab||'bl', today:'2026-12-22', blx99I:{'TST2699-01':M0}, blChk:{}, folders:{}};
  const spText=p=>{ calls.push(p); return Promise.resolve(JSON.stringify({created_at:o.lcAt||'2026-12-17T05:11:00Z'})); };
  let rendered=0; const renderIv=()=>{ rendered++; }, jstHM=t=>'J'+String(t).slice(5,16), ivFdDone=b=>!!o.fd, blIssuedFor=()=>null;
  const src=need.map(n=>F['doc-app:'+n]).join('\n');
  const f=new Function('S','DOC','spText','renderIv','jstHM','ivFdDone','blIssuedFor', src+';return {lcAt99J, lcOld99JOf, aclOld99IOf, bkOf99J, ctOf99J, fdDone99J, blx99ILine};');
  return {A:f(S, DOC, spText, renderIv, jstHM, ivFdDone, blIssuedFor), S, calls, rendered:()=>rendered}; }
const tick=()=>new Promise(r=>setTimeout(r,5));

async function suite(DOC, H, T){ const ok=T.ok, eq=T.eq; const has=['lcOld99J','blxFd99J'].every(k=>typeof DOC[k]==='function')&&!!DOC.V99J;
  console.log('(가) 폴더 S/I 비교 (R99I 그대로 · 엄격)');
  eq(DOC.siFold99I(siPdf(['TO THE ORDER OF','TEST BANK'], ['TEST BUYER CO','1 TEST ROAD,','TEST CITY','TEL: 00 0000 0000']), [SI], SI, {}),null,'꺾인 줄 (줄바꿈만 다름) = 같음');
  { const s2=Object.assign({}, SI, {crcf9_consignee:'TO THE ORDER OF TEST BANK **'}); eq(DOC.siFold99I(siPdf(['TO THE ORDER OF TEST BANK **'], NTF), [s2], s2, {}),null,'「**」 이어짐 표시가 양쪽 같은 자리 = 같음'); }
  { const ov=siPdf(['TO THE ORDER OF'], ['TEST BANK'].concat(NTF)); eq(DOC.siFold99I(ov, [SI], SI, {}),null,'Consignee 가 NOTIFY 칸까지 넘침 = 같음'); }
  { const it=DOC.siFold99I(siPdf(['TO ORDER OF TEST BANK'], NTF), [SI], SI, {at:'12/08 16:58'}); ok(it&&it.ok===false&&it.minor===true&&/Consignee が違います/.test(it.why),'THE 1 개 차이 = △ 그대로 (느슨해짐 0)',it); }
  { const s2=Object.assign({}, SI, {crcf9_consignee:'TO THE ORDER OF TEST BANK'}), it=DOC.siFold99I(siPdf(['TO THE ORDER OF TEST BANK **'], NTF), [s2], s2, {at:'x'}); ok(it&&/Consignee/.test(it.why),'「**」 가 한쪽에만 = △ (규칙 안 바꿈 · 진짜 값 없이 고치지 않음)',it&&it.why); }
  if(!has){ for(let i=0;i<16;i++) ok(false,'R99J 함수 없음 ('+i+')'); return T; }
  console.log('(나) FD 済 IV 의 B/L ✗ 남은 날');
  { const now=Date.parse('2026-12-22T01:00:00Z')+9*3600e3;
    eq(DOC.todoExtra({iv:'TST2699-01', blx99I:BLX, fdDone:true}, now).filter(e=>e.blx99I).length,0,'FD 済 = 今日やること 빨강 0 (v0.17 G3 규칙)');
    const r=DOC.todoExtra({iv:'TST2699-01', blx99I:BLX}, now).filter(e=>e.blx99I); ok(r.length===1&&r[0].red===true&&r[0].gkey==='draft'&&r[0].what===BLX.text,'FD 아님 = 빨강 1 줄 그대로',r);
    const b=DOC.todoExtra({iv:'TST2699-01', blx99I:BLX, fdDone:true, fdBad:[{t:now, recent:true, subject:'FD', bad:['x.pdf']}]}, now); ok(b.length===1&&b[0].gkey==='fname','FD 済 · 5 営業日 안 添付名 다름 = 그 줄만 (R99I 앞 그대로)',b.map(e=>e.gkey)); }
  eq(DOC.blxFd99J(M0),'FD 済 · B/L チェック ✗ 1 件（12/17 から）— 銀行から連絡が来た時の参考','B/L 탭 회색 정보 줄 문구 (✗ 수 · 첫 날짜 그대로)');
  eq(DOC.blxFd99J(Object.assign({}, M0, {ng:2})),'FD 済 · B/L チェック ✗ 2 件（12/17 から）— 銀行から連絡が来た時の参考','✗ 2');
  eq([DOC.blxFd99J(null), DOC.blxFd99J({ng:0, first:M0.first}), DOC.blxFd99J({ng:1})],['','',''],'✗ 없음 · 0 · 날짜 없음 = 줄 없음');
  { const X=appBox(H, DOC, {fd:true}); ok(!!X,'화면 함수 있음'); if(X){ const b=X.A.blx99ILine('TST2699-01'); ok(b&&b.m===M0&&b.text===BLX.text,'blx99ILine = m 도 돌려줌 (화면 줄 = 같은 기록)',b); eq(X.A.fdDone99J('tst2699-01'),true,'fdDone99J = 표의 船積 → ivFdDone'); eq(X.A.fdDone99J('TST2699-99'),false,'표에 없는 IV = FD 済 아님'); } }
  { const X=appBox(H, DOC, {fd:false}); if(X) eq(X.A.fdDone99J('TST2699-01'),false,'FD 아님'); }
  console.log('(다) L/C 前 결과 — B/L 照合 · B/L チェック · FD チェック');
  { const o=DOC.lcOld99J('2026-12-08T07:47:35Z','2026-12-17T05:11:00Z'); ok(o&&o.a==='2026-12-08T07:47:35Z'&&o.l==='2026-12-17T05:11:00Z','결과 12/08 < L/C 12/17 = 노랑',o);
    eq([DOC.lcOld99J('2026-12-18T00:00:00Z','2026-12-17T05:11:00Z'), DOC.lcOld99J('', '2026-12-17T05:11:00Z'), DOC.lcOld99J('2026-12-08T00:00:00Z','')],[null,null,null],'새 결과 · 시각 없음 = 없음');
    ok(DOC.V99J.OLD==='L/C を読む前の結果です（結果 {a} · L/C 読み取り {l}）— もう一度'&&!HG.test(JSON.stringify(DOC.V99J)),'문구 (일본어 · 한글 0)'); }
  { const X=appBox(H, DOC, {tab:'fd'}); if(X){ eq(X.A.lcOld99JOf('TST2699-01','2026-12-08T07:47:35Z'),'','처음 = 빈 줄 (읽는 중)'); await tick();
      eq(X.A.lcOld99JOf('TST2699-01','2026-12-08T07:47:35Z'),'L/C を読む前の結果です（結果 J12-08T07:47 · L/C 読み取り J12-17T05:11）— もう一度','읽은 뒤 = 노랑 (契約 = 표의 船積)');
      eq(X.A.lcOld99JOf('TST2699-01','2026-12-18T00:00:00Z'),'','L/C 뒤 결과 = 없음');
      eq(X.A.lcOld99JOf('TST2699-01','2026-12-08T07:47:35Z','testlc9001')!=='',true,'결과의 契約 (rec.contract) 도 같음');
      eq(X.A.aclOld99IOf('TST2699-01',{at:'2026-12-08T07:47:35Z', meta:{contract:'TESTLC9001'}}),'L/C を読む前の照合です（照合 J12-08T07:47 · L/C 読み取り J12-17T05:11）— もう一度照合','ACL (R99I 문구) 도 같은 기억');
      eq(X.calls.length,1,'L/C 판독 파일 읽기 = 契約마다 1 번 (ACL · B/L · FD 같은 기억)',X.calls); ok(X.rendered()===1,'FD 탭에서도 읽은 뒤 다시 그림',X.rendered()); } }
  { const X=appBox(H, DOC, {tab:'si'}); if(X){ X.A.lcOld99JOf('TST2699-01','2026-12-08T07:47:35Z'); await tick(); eq(X.rendered(),0,'다른 탭 = 다시 안 그림'); } }
  { const X=appBox(H, DOC, {}); if(X){ X.S.lcFiles={}; eq(X.A.lcOld99JOf('TST2699-01','2026-12-08T07:47:35Z'),'','L/C 판독 없음 = 줄 없음'); eq(X.calls.length,0,'판독 없으면 안 읽음'); } }
  return T; }

(async()=>{
if(process.env.OLDCODE){ const D0=core(OLD); let f=0,p=0; const T={ok:(c,m)=>{ if(c) p++; else { f++; console.log('  옛 판 FAIL',m); } }, eq:(a,b,m)=>{ if(JSON.stringify(a)===JSON.stringify(b)) p++; else { f++; console.log('  옛 판 FAIL',m); } }}; try{ await suite(D0,OLD,T); }catch(e){ f++; console.log('  옛 판 예외',e.message); } console.log('옛 판 (20977ae): PASS',p,'FAIL',f); return; }
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.91<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.91'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.91 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
if(OLD){ ok(R.html(HTML)===OLD,'r99j 로 되돌리면 v0.49.6.90 (20977ae) 와 바이트 같음');
  const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:aclOld99IOf','doc-app:blChkPanel','doc-app:blTabHtml','doc-app:blx99ILine','doc-app:fdcHtml','doc-app:todoExtraOf','doc-core:todoExtra'],'바뀐 함수 = 7 (표시 · 읽기만)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }),[],'쓰기 함수 (WRITE_FNS · guard*) 바뀜 0');
  eq(Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).filter(k=>A[k]!==B[k]),[],'쓰기 함수 글자 그대로 (함수 단위)');
  eq(gone,[],'지운 함수 0'); eq(add,['doc-app:bkOf99J','doc-app:ctOf99J','doc-app:fdDone99J','doc-app:lcAt99J','doc-app:lcOld99JOf','doc-core:blxFd99J','doc-core:lcOld99J'],'새 함수 7 (guard* 새로 0)');
  ok(['doc-core:chainStagesFromRec','doc-app:chainUpdate','doc-app:blChkRun','doc-app:fdcRun','doc-app:blx99ILoad','doc-core:siFold99I','doc-core:siPdf99I','doc-core:blx99I','doc-core:drNg99I','doc-core:aclOld99I','doc-app:siFold99IRead','doc-app:loadAll'].every(k=>A[k]===B[k]),'鎖 · B/L チェック 실행 · FD チェック 실행 · B/L ✗ 읽기 · 폴더 S/I 판정 · loadAll 글자 그대로');
  const nw=['doc-app:lcAt99J','doc-app:lcOld99JOf','doc-app:fdDone99J','doc-app:blChkPanel','doc-app:fdcHtml','doc-app:blTabHtml'].map(k=>B[k]).join('\n'), nw0=['doc-app:blChkPanel','doc-app:fdcHtml','doc-app:blTabHtml'].map(k=>A[k]).join('\n');
  ok((nw.match(/spPut|chainUpdate|aiPost|graphMail|dvWrite|blChkRun\(|fdcRun\(/g)||[]).length===(nw0.match(/spPut|chainUpdate|aiPost|graphMail|dvWrite|blChkRun\(|fdcRun\(/g)||[]).length,'노랑 · 회색 줄 = 쓰기 0 · AI 0 · 자동으로 다시 돌리지 않음 (#47)'); }
else ok(false,'git 20977ae 를 읽지 못함');
console.log('(1) 화면 연결 · 문구');
ok(/id="dtBlx99J"/.test(HTML)&&/id="dtBlChk99J"/.test(HTML)&&/id="dtBl99J"/.test(HTML)&&/id="dtFdc99J"/.test(HTML),'B/L 탭 회색 · B/L チェック · B/L 照合 · FD チェック 노랑 줄');
ok(/x\.blx99I\?ivFdDone\(b\):false/.test(HTML),'今日やること: B/L ✗ 남은 IV 는 FD 済 를 조사');
{ const D=core(HTML); await suite(D,HTML,{ok,eq}); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99j\.js',/.test(t)&&/\[html,'0\.49\.6\.(9[1-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99j · check.js 판 0.49.6.91'); }
{ const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(M); ok(M.version==='m72'&&M.tool==='v0.49.6.91','使い方 m72 · tool v0.49.6.91',{v:M.version,t:M.tool});
  ok(J.indexOf('FD 済の Invoice には出ません')>=0&&J.indexOf('FD 済 · B/L チェック ✗ n 件（m/d から）— 銀行から連絡が来た時の参考')>=0&&J.indexOf('L/C を読む前の結果です')>=0,'使い方 = 2 장 今日やること · 6 장 회색 줄 · L/C 前 노랑'); ok(!HG.test(J),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','20977ae:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99j.manual = m71 (20977ae) 그대로'); } }
console.log((fail?'❌':'✅')+' r99j: PASS '+pass+' · FAIL '+fail); if(fail) process.exitCode=1;
})();
