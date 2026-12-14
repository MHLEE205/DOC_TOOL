/* v0.49.6.19 시험 (지시서 D-00 R67 · 결정 #20 · #52) — FD 엔진 고정 fd_bench v0.6 (試験 CP 읽기 · 판정만 · 엄격해지는 쪽만 · 가짜 값만 · example.test · 네트워크 없음 · 쓰기 0)
   (0) 판 0.49.6.19 · 푸터 ✦ · r67 로 되돌리면 v0.49.6.18 (3b53249) 와 바이트 같음 (= 바뀐 곳 = 판 2 곳 + FD_ENGINE 1 줄 · 함수 · 쓰기 함수 · 화면 글자 바뀜 0)
   (a) FD_ENGINE = 8d5de92 · sha256 · v0.6 (엔진 원문 sha256 = 고정 값 · fd-core VERSION 0.6 · 항목 수 · 열쇠 그대로)
   (b) 단가 (fd:iv:price): 품명 2 행 단가 같음 = 一致 · 1 행 다름 = 相違 (옛 v0.5 = 一致) · 1 행 못 읽음 = 読取確認 · 옛 판 一致 아님 → 새 판 一致 0
   (c) 띄어진 금액: 수량 × 단가와 맞음 = 붙여 읽어 一致 · 안 맞음 = v0.5 결과 그대로 · 품명 1 행 · 띄어짐 없음 = v0.5 와 같은 결과
   (d) 試験 항목만 바뀜 (trial) — 有効 줄이 없는 마스터 = 전체 판정 (verdict) 같음
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r69').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.20 (R69): R69 바뀜을 되돌려 v0.49.6.19 로 봄 (새 줄 = v49620.js) */
const R67=require('./r67'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','3b532492:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.19<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.19'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.19 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R67.html(HTML)===OLD,'r67 로 되돌리면 v0.49.6.18 (3b53249) 와 바이트 같음 (쓰기 함수 · 판정 · 화면 바뀜 0)');
ok(R67.PAIRS.length===3,'되돌림 쌍 3 (title · FD_ENGINE · CFG version)',R67.PAIRS.length);
ok(!/[가-힣]/.test((HTML.match(/\/\/ v0\.49\.6\.19[^\n]*/g)||[]).join('')),'v0.49.6.19 주석 한글 0');

console.log('(a) FD 엔진 v0.6 고정');
const P=ENG.fdPin(HTML); eq([P.commit,P.sha256,P.ver],['8d5de92b103bb52a814975f72c399d80486acf77','af3fc13d825b239037932360d18768abac68c049d72445e63c7df38c8af77d97','0.6'],'FD_ENGINE = 8d5de92 · sha256 af3fc13… · v0.6');
const F=ENG.fdEngine(HTML), F0=ENG.fdEngine(OLD||R67.html(HTML));
eq([F.VERSION,F0.VERSION,F.CHECKS.length,F0.CHECKS.length,F.CHECKS.map(k=>k.key).join()===F0.CHECKS.map(k=>k.key).join()],['0.6','0.5',44,44,true],'fd-core 0.6 (옛 0.5) · 항목 44 · 항목 열쇠 같음');

const IV='NTST2699-01', pg=(n,lines)=>({page:n, lines});
const head=['COMMERCIAL INVOICE','Seller Date 2026/11/05','EXAMPLE EXPORT CORPORATION','Invoice No '+IV,'EXAMPLE BUYER PAPER CO., LTD Shipped per EXAMPLE STAR 2699S','From TOKYO, JAPAN','Trade Term CIF EXAMPLE PORT, TESTLAND','To EXAMPLE PORT, TESTLAND','L/C No. TESTLC2699001 DATED ON OCT 09, 2026','Shipping Mark NO MARK'];
const tail=['COUNTRY OF ORIGIN : JAPAN'];
const plOne=['PACKING LIST','Seller Date 2026/11/05','Invoice No '+IV,'From TOKYO, JAPAN','To EXAMPLE PORT, TESTLAND','L/C No. TESTLC2699001 DATED ON OCT 09, 2026','1 WASTE PAPER TEST OCC TSTU2699001 SEAL2699 117 119.47 119.47 45GP','TOTAL 1 Containers 117 119.47 119.47','COUNTRY OF ORIGIN : JAPAN'];
const lc1={schema:'lc_read/1', lc_no:'TESTLC2699001', amount:{number:102500, currency:'USD'}, tolerance:{pct:5}, goods:[{grade:'WASTE PAPER TEST OCC', quantity:'500MT', unit_price:'USD205/MT'}], docs_46A:[], conditions_47A:[]};
const run=(E,ivLines)=>E.check({iv:IV, files:[{name:IV+'_.pdf', modified:'2026-11-05T01:00:00Z', pages:[pg(1,head.concat(ivLines,tail)),pg(2,plOne)]}], lc:lc1, lcText:'', meta:{}, today:'2026-11-10'});
const it=(r,k)=>r.items.find(i=>i.key===k)||{}, W=i=>i.trial?i.would:i.status;

console.log('(b) 단가 = 모든 품명 행');
{ const two=(l2,tot)=>['WASTE PAPER TEST OCC 117 119.47 205 24,491.35', l2, 'TOTAL 137 143.02 '+tot];
  const same=two('WASTE PAPER TEST OCC 20 23.55 205 4,827.75','29,319.10'), diff=two('WASTE PAPER TEST OCC 20 23.55 230 5,416.50','29,907.85'), noread=two('WASTE PAPER TEST OCC 23.55','29,319.10');
  const a=it(run(F,same),'fd:iv:price'); eq([W(a),a.trial],['MATCH',true],'품명 2 행 · 두 행 단가 = L/C 205 → 一致 (試験)');
  const b=it(run(F,diff),'fd:iv:price'), b0=it(run(F0,diff),'fd:iv:price'); ok(W(b)==='DIFF'&&/2 行目/.test(b.detail)&&W(b0)==='MATCH','1 행 단가 230 → 相違 (2 行目) · 옛 v0.5 = 一致 (고친 느슨함)',[b,b0]);
  const c=it(run(F,noread),'fd:iv:price'); ok(W(c)==='READ_CHECK'&&/2 行目/.test(c.detail),'1 행 단가 못 읽음 → 読取確認',c);
  const cases=[same,diff,noread,two('WASTE PAPER TEST OCC 20 23.55 210 4,945.50','29,436.85'),['WASTE PAPER TEST OCC 117 119.47 210 25,088.70','TOTAL 117 119.47 25,088.70']];
  ok(cases.every(L=>{ const x=run(F0,L), y=run(F,L); return y.items.every(i=>{ const o=x.items.find(z=>z.key===i.key); return !o||W(o)==='MATCH'||W(i)!=='MATCH'; }); }),'옛 v0.5 一致 아님 → 새 v0.6 一致 0 (모든 항목 · 5 가지)');
  ok(cases.every(L=>run(F,L).verdict===run(F0,L).verdict),'전체 판정 (verdict) 같음 (FD 항목 = 試験)'); }

console.log('(c) 띄어진 금액 붙여 읽기');
{ const sp=(a,t)=>['WASTE PAPER TEST OCC 117 119.47 205 '+a,'TOTAL 117 119.47 '+(t||a)];
  const m=it(run(F,sp('24 , 49 1 .35')),'fd:iv:amount'), m0=it(run(F0,sp('24 , 49 1 .35')),'fd:iv:amount');
  ok(W(m)==='MATCH'&&m.actual==='24491.35'&&W(m0)!=='MATCH','띄어진 금액 = 수량 119.47 × 단가 205 → 붙여 읽어 一致 (옛 = 一致 아님)',[m,m0]);
  const strip=r=>{ delete r.version; return JSON.stringify(r); };
  ok(strip(run(F,sp('24 , 49 1 .36')))===strip(run(F0,sp('24 , 49 1 .36'))),'수량 × 단가와 안 맞음 → v0.5 와 결과 같음 (붙이지 않음)');
  ok(strip(run(F,sp('24,491.35','24 , 49 1 .30')))===strip(run(F0,sp('24,491.35','24 , 49 1 .30'))),'TOTAL 이 행 금액 합과 안 맞음 → v0.5 와 결과 같음');
  ok(strip(run(F,sp('24,491.35')))===strip(run(F0,sp('24,491.35'))),'품명 1 행 · 띄어짐 없음 = v0.5 와 같은 결과 (판 글자 빼고)'); }

console.log(`v49619 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
