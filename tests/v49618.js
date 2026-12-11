/* v0.49.6.18 시험 (지시서 D-00 R66 · 결정 #20 · #52) — FD 엔진 고정 fd_bench v0.5 (試験 CP 읽기만 · 가짜 값만 · example.test · 네트워크 없음 · 쓰기 0)
   (0) 판 0.49.6.18 · 푸터 ✦ · r66 으로 되돌리면 v0.49.6.17 (024a367) 와 바이트 같음 (= 바뀐 곳 = 판 2 곳 + FD_ENGINE 1 줄 · 함수 · 쓰기 함수 · 화면 글자 바뀜 0)
   (a) FD_ENGINE = f27f454 · sha256 · v0.5 (엔진 원문 sha256 = 고정 값 · fd-core VERSION 0.5 · 항목 수 그대로)
   (b) 엔진 v0.5: 2 품종 Invoice 金額 = 행마다 (맞음 = 一致 · 한 행 틀림 = 相違 · 단가 못 읽음 = 読取確認) · 2 쪽 P/L TOTAL 둘째 쪽 = 읽힘 · 1 쪽 · 1 품종 = v0.4 (2cc68da) 와 같은 결과
   (c) 試験 항목만 바뀜 (trial) — 有効 줄이 없는 마스터 = 전체 판정 (verdict) 같음
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r67').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.19 (R67): R67 바뀜을 되돌려 v0.49.6.18 로 봄 (새 줄 = v49619.js) */
const R66=require('./r66'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','024a3672:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.18<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.18'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.18 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R66.html(HTML)===OLD,'r66 으로 되돌리면 v0.49.6.17 (024a367) 와 바이트 같음 (쓰기 함수 · 판정 · 화면 바뀜 0)');
ok(R66.PAIRS.length===3,'되돌림 쌍 3 (title · FD_ENGINE · CFG version)',R66.PAIRS.length);
ok(!/[가-힣]/.test((HTML.match(/\/\/ v0\.49\.6\.18[^\n]*/g)||[]).join('')),'v0.49.6.18 주석 한글 0');

console.log('(a) FD 엔진 v0.5 고정');
const P=ENG.fdPin(HTML); eq([P.commit,P.sha256,P.ver],['f27f454256d957bf5b8b458e908a5df4e018e6e4','fc13a0badcd872c4eb64b2e7e6f47532c5131edd050cd6c9d574c3ade8ba9a61','0.5'],'FD_ENGINE = f27f454 · sha256 fc13a0b… · v0.5');
const F=ENG.fdEngine(HTML), F0=ENG.fdEngine(OLD||R66.html(HTML));
eq([F.VERSION,F0.VERSION,F.CHECKS.length,F0.CHECKS.length,F.CHECKS.map(k=>k.key).join()===F0.CHECKS.map(k=>k.key).join()],['0.5','0.4',44,44,true],'fd-core 0.5 (옛 0.4) · 항목 44 · 항목 열쇠 같음');

console.log('(b) 엔진 v0.5 — 2 품종 · 2 쪽 P/L · 1 쪽 같음');
const IV='NTST2699-01', pg=(n,lines)=>({page:n, lines});
const head=['COMMERCIAL INVOICE','Seller Date 2026/11/05','EXAMPLE EXPORT CORPORATION','Invoice No '+IV,'EXAMPLE BUYER PAPER CO., LTD Shipped per EXAMPLE STAR 2699S','From TOKYO, JAPAN','Trade Term CIF EXAMPLE PORT, TESTLAND','To EXAMPLE PORT, TESTLAND','L/C No. TESTLC2699001 DATED ON OCT 09, 2026','Shipping Mark NO MARK'];
const ivL=o=>{ o=o||{}; return head.concat(o.one?['WASTE PAPER TEST OCC 117 119.47 205 24,491.35','TOTAL 117 119.47 24,491.35']:['WASTE PAPER TEST OCC HS CODE 4707 10 00 117 119.47 205 24,491.35',o.l2||'WASTE PAPER TEST ONP HS CODE 4707 30 00 20 23.55 230 5,416.50','TOTAL 137 143.02 '+(o.tot||'29,907.85')],['COUNTRY OF ORIGIN : JAPAN']); };
const plH=['PACKING LIST','Seller Date 2026/11/05','Invoice No '+IV,'From TOKYO, JAPAN','To EXAMPLE PORT, TESTLAND','L/C No. TESTLC2699001 DATED ON OCT 09, 2026'];
const plOne=plH.concat(['1 WASTE PAPER TEST OCC TSTU2699001 SEAL2699 117 119.47 119.47 45GP','TOTAL 1 Containers 117 119.47 119.47','COUNTRY OF ORIGIN : JAPAN']);
const plA=plH.concat(['1 WASTE PAPER TEST OCC TSTU2699001 SEAL2699 60 60.00 60.00 45GP']), plB=['PACKING LIST','To OTHER PORT, OTHERLAND','2 WASTE PAPER TEST OCC TSTU2699002 SEAL2700 57 59.47 59.52 45GP','TOTAL 2 Containers 117 119.47 119.52','COUNTRY OF ORIGIN : JAPAN'];
const lc=g=>({schema:'lc_read/1', lc_no:'TESTLC2699001', amount:{number:102500, currency:'USD'}, tolerance:{pct:5}, goods:g||[{grade:'WASTE PAPER TEST OCC', quantity:'500MT', unit_price:'USD205/MT'},{grade:'WASTE PAPER TEST ONP', quantity:'100MT', unit_price:'USD230/MT'}], docs_46A:[], conditions_47A:[]});
const run=(E,pages,g)=>E.check({iv:IV, files:[{name:IV+'_.pdf', modified:'2026-11-05T01:00:00Z', pages}], lc:lc(g), lcText:'', meta:{}, today:'2026-11-10'});
const it=(r,k)=>r.items.find(i=>i.key===k)||{}, W=i=>i.trial?i.would:i.status;
{ const r=run(F,[pg(1,ivL()),pg(2,plOne)]), r0=run(F0,[pg(1,ivL()),pg(2,plOne)]);
  eq([W(it(r,'fd:iv:amount')),W(it(r0,'fd:iv:amount'))],['MATCH','DIFF'],'2 품종 · 행마다 맞음 = 一致 (옛 = 합계 무게 × 1 행 단가 → 相違)');
  ok(it(r,'fd:iv:amount').trial===true&&r.verdict===r0.verdict,'試験 항목 · 전체 판정 같음',[r.verdict,r0.verdict]);
  const d=it(run(F,[pg(1,ivL({l2:'WASTE PAPER TEST ONP HS CODE 4707 30 00 20 23.55 230 5,416.60',tot:'29,907.95'})),pg(2,plOne)]),'fd:iv:amount'); ok(W(d)==='DIFF'&&/2 行目/.test(d.detail),'한 행 금액 틀림 = 相違 (2 行目)',d);
  eq(W(it(run(F,[pg(1,ivL({l2:'WASTE PAPER TEST ONP 23.55'})),pg(2,plOne)]),'fd:iv:amount')),'READ_CHECK','단가 못 읽는 행 = 読取確認 (一致 아님)');
  const t=run(F,[pg(1,ivL({one:true})),pg(2,plA),pg(3,plB)]), t0=run(F0,[pg(1,ivL({one:true})),pg(2,plA),pg(3,plB)]);
  eq([W(it(t,'fd:pl:qty')),W(it(t,'fd:pl:gross')),W(it(t0,'fd:pl:qty')),W(it(t0,'fd:pl:gross'))],['MATCH','MATCH','READ_CHECK','READ_CHECK'],'2 쪽 P/L TOTAL 둘째 쪽 = 一致 (옛 = 読取確認)');
  const one=E=>{ const x=run(E,[pg(1,ivL({one:true})),pg(2,plOne)],[{grade:'WASTE PAPER TEST OCC', quantity:'500MT', unit_price:'USD205/MT'}]); delete x.version; return x; };
  eq(one(F),one(F0),'1 쪽 · 1 품종 = v0.4 와 같은 결과 (판 글자 빼고)'); }

console.log(`v49618 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
