/* v0.49.6.47 시험 (지시서 D-00 R96K · 결정 #103 · C-01 #303 · #306 · REQ-29 · REQ-32) — 가짜 값만 (EXAMPLE · TEST · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.47 · 푸터 ✦ · r96k 로 되돌리면 v0.49.6.46 (34708ca) 와 바이트 같음 · 쓰기 함수 바뀜 0 · 화면 글자 한글 0
   (a) pickIvSi = D-03 v4.23 d03aPickIvSi 와 같은 번호 (베트남 2 세트 · 1 세트 · XX · 仲介 Notify · 三国間 의심 · 모두 XX · 번호 글자) · 빨강 = S/I① (D-03 처음 값)
   (b) fdcCross — IV · PL 품명 = IV 의 S/I · B/L = S/I① · 같은 품명 = 전과 같은 행 (id · 판정)
   (c) 부르는 곳 — FD ③ 만 pickIvSi · B/L 照合 · B/L チェック · 保険 · ACL = pickBlSi 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96f').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.48 (R96F): R96F 바뀜 먼저 되돌림 */
const R=require('./r96k');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('34708ca','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=core(OLD||HTML);
const fnSrc=(h,name)=>{ const i=h.search(new RegExp('(?:async\\s+)?function\\s+'+name+'\\s*\\(')); if(i<0) return null; let d=0, j=h.indexOf('{',i); for(let k=j;k<h.length;k++){ const c=h[k]; if(c==='{') d++; else if(c==='}'){ d--; if(!d) return h.slice(i,k+1); } } return null; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.47<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.47'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.47 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96k 로 되돌리면 v0.49.6.46 (34708ca) 와 바이트 같음');
eq(R.PAIRS.length,7,'바뀐 곳 7 (title · CFG · fdcCross 품명 1 줄 · DOC pickIvSi 덩어리 · DOC 내보내기 · FD ③ 2 줄)');
{ const W=['siWrite','siWrite0','dvWrite','spPut','chainUpdate','siExecute','saveDo','ptSave','graphMail','mail30Create','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','guardDv','guardOut','guardChain'];
  const diff=W.filter(n=>fnSrc(HTML,n)!==fnSrc(OLD,n)); eq(diff,[],'쓰기 함수 (siWrite · siWrite0 · dvWrite · spPut · chainUpdate · guard* …) 글자 그대로');
  ok(R.PAIRS.every(([n,o])=>!/function\s+(?:siWrite0?|dvWrite|spPut|chainUpdate|guard\w*)\s*\(/.test(n.split(o).join(''))),'바뀐 곳에 쓰기 함수 몸 0'); }
ok(!HG.test(fnSrc(HTML,'pickIvSi'))&&!HG.test(R.PAIRS.map(p=>p[0]).join('\n')),'바뀐 글자 (pickIvSi · 주석) 한글 0');

console.log('(a) pickIvSi = D-03 d03aPickIvSi');
const D03F=path.join(__dirname,'../../Shipping_Document/index.html'), D03=fs.existsSync(D03F)?fs.readFileSync(D03F,'utf8'):'';
{ const V=require('./ver'), dv=(D03.match(/version:'([\d.]+)'/)||[])[1];   /* v0.49.6.106 (R99ZE · M-241): 판 「이상」 = 숫자 비교 (4.2[3-9] 정규식이 4.30 을 못 받던 것) */
  ok(V.ge(dv,'4.23'),'D-03 v4.23 뒤 (같은 PC 의 레포)',D03.match(/version:'[\d.]+'/));
  eq(['4.23','4.29','4.30','4.31','4.100','4.22','3.99','5.0','4.2','x'].map(v=>V.ge(v,'4.23')),[true,true,true,true,true,false,false,true,false,false],'판 비교 표 (4.23 · 4.29 · 4.30 · 4.31 · 4.100 · 5.0 = ok · 4.22 · 3.99 · 4.2 · 글 = 아님)'); }
const d03=(()=>{ if(!D03) return null; const pick=n=>{ const m=D03.match(new RegExp('const '+n+'=[^\\n]*')); return m?m[0]:''; };
  return new Function(pick('D03A_INT')+'\n'+pick('D03A_BANK')+'\n'+fnSrc(D03,'d03aNorm')+'\n'+fnSrc(D03,'d03aCompany')+'\n'+fnSrc(D03,'d03aHasXx')+'\n'+fnSrc(D03,'d03aPickIvSi')+'\nreturn d03aPickIvSi;')(); })();
const si=(no,ntf,cons,po)=>({crcf9_sino:no, crcf9_notify_party:ntf||'EXAMPLE PAPER CO., LTD.', crcf9_consignee:cons||'TO THE ORDER OF EXAMPLE TEST BANK', crcf9_po_vo:po||'PO-TEST-001'});
const CASES={
  vn2:[si(1,'0000000001#TEST#DEPOSIT #EXAMPLE PAPER CO., LTD.***'), si(2)], one:[si(1)], vn2str:[si('1'), si('2')],
  xx2:[si(1), si(2,'EXAMPLE PAPER XX')], poxx:[si(1), si(2,null,null,'PO-XX')], int2:[si(1), si(2,'TEST LOGISTICS CO.')], fwd:[si(1), si(2,'TEST FORWARDING')],
  tri:[si(1), si(2,'OTHER TEST TRADING LTD.','OTHER TEST TRADING LTD.\n9 TEST AVE'), si(3,'THIRD TEST PAPER JSC','THIRD TEST PAPER JSC\n8 TEST ST')],
  three_bank:[si(1), si(2), si(3)], allxx:[si(1,'XX TEST'), si(2,'TEST XX')], none:[] };
Object.keys(CASES).forEach(k=>{ const L=CASES[k], a=DOC.pickIvSi(L), b=d03?d03(L):null, want=b?(b.red||b.v==null?(L.length?(+((L.find(s=>+s.crcf9_sino===1)||L[0]).crcf9_sino)||1):null):+b.v):undefined;
  ok(b&&a.v===want&&!!a.red===!!b.red&&(a.red&&b.v!=null&&b.v!==want?a.auto===undefined||a.auto===+b.v:true),'pickIvSi '+k+' = D-03 ('+(b&&b.v)+(b&&b.red?' 빨강 → S/I①':'')+')',{a,b}); });
eq([DOC.pickIvSi(CASES.vn2).v, DOC.pickIvSi(CASES.vn2).si===CASES.vn2[1]],[2,true],'베트남 2 세트 = S/I② (객체 그대로)');
ok(DOC.pickIvSi(CASES.tri).red&&DOC.pickIvSi(CASES.tri).v===1&&/三国間/.test(DOC.pickIvSi(CASES.tri).why),'三国間 의심 = 빨강 · S/I①');
ok(DOC.pickIvSi(CASES.none).si===null&&DOC.pickIvSi(CASES.none).red,'S/I 0 = null · 빨강');

console.log('(b) fdcCross 품명');
const T={IV:'COMMERCIAL INVOICE TEST VESSEL OCC GRADE A 100 BALES', PL:'PACKING LIST OCC GRADE A', BL:'BILL OF LADING OCC GRADE B TEST VESSEL'};
const base={vessel:'TEST VESSEL', pol:'TOKYO, JAPAN', pod:'CAT LAI, VIETNAM', containers:[], seals:[]};
const g=(o,id)=>(DOC.fdcCross(Object.assign({},base,o),T).find(x=>x.id===id)||null);
eq(DOC.fdcCross(Object.assign({},base,{goods:['OCC GRADE B']}),T), DOC0.fdcCross(Object.assign({},base,{goods:['OCC GRADE B']}),T),'goodsIv なし = 전 판과 같은 결과 (행 · 판정)');
eq(DOC.fdcCross(Object.assign({},base,{goods:['OCC GRADE B'], goodsIv:undefined}),T).map(x=>x.id), DOC0.fdcCross(Object.assign({},base,{goods:['OCC GRADE B']}),T).map(x=>x.id),'goodsIv undefined (같은 품명) = 같은 id');
{ const a=g({goods:['OCC GRADE B'], goodsIv:['OCC GRADE A']},'x_goods0'), b=g({goods:['OCC GRADE B'], goodsIv:['OCC GRADE A']},'x_goodsiv0');
  ok(a&&a.ok===true&&/BL ✓/.test(a.got)&&!/IV|PL/.test(a.got),'B/L 품명 = S/I① 품명 (B/L 만)',a);
  ok(b&&b.ok===true&&/IV ✓/.test(b.got)&&/PL ✓/.test(b.got)&&!/BL/.test(b.got),'IV · PL 품명 = IV 의 S/I 품명 (IV · PL 만)',b);
  const c=g({goods:['OCC GRADE B']},'x_goods0'); ok(c&&c.ok===false&&/IV ✗/.test(c.got),'(전) S/I① 품명으로 IV 를 보면 ✗ — 규칙대로 만든 IV 를 다르다고 봄 (고친 이유)',c);
  const d=g({goods:['OCC GRADE B'], goodsIv:['OCC GRADE C']},'x_goodsiv0'); ok(d&&d.ok===false,'IV · PL 가 IV 의 S/I 품명과 다름 = ✗ (엄격 그대로)',d); }

console.log('(c) 부르는 곳');
const n=(re)=>(HTML.match(re)||[]).length;
eq(n(/DOC\.pickIvSi\(/g),1,'pickIvSi 부르는 곳 1 (FD ③ 当社書類)');
ok(/const siIv=DOC\.pickIvSi\(cp\.sis\)\.si\|\|si/.test(HTML)&&/goodsIv:/.test(fnSrc(HTML,'fdcRun')||HTML),'FD ③ = IV 의 S/I 품명을 goodsIv 로');
eq(n(/ACLX\.pickBlSi\(|E\.pickBlSi\(/g),(OLD.match(/ACLX\.pickBlSi\(|E\.pickBlSi\(/g)||[]).length,'pickBlSi (B/L · B/L チェック · 保険 · ACL meta · FD ③ B/L) 수 = 전 판과 같음');
ok(fnSrc(HTML,'blCheckIv0')===fnSrc(OLD,'blCheckIv0')&&fnSrc(HTML,'insTabAfter')===fnSrc(OLD,'insTabAfter')&&fnSrc(HTML,'gcSi1')===fnSrc(OLD,'gcSi1'),'B/L チェック · 保険 · ESL (gcSi1 = D-03 ESL S/I① 고정) 함수 글자 그대로');

console.log(fail?`❌ FAIL ${fail} (PASS ${pass})`:`✅ ALL PASS (${pass})`);
process.exit(fail?1:0);
