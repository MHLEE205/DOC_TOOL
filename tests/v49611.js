/* v0.49.6.11 시험 (지시서 D-00 R54 · 결정 D-35 ①) — ACL エンジン v0.26 固定 (가짜 값만 · example.test)
   (0) 판 0.49.6.11 · 푸터 ✦ · r54 로 되돌리면 v0.49.6.10 (1163d9e) 와 바이트 같음 (= 바뀐 곳 = 판 2 곳 + 엔진 고정 1 줄 · 쓰기 함수 바뀜 0)
   (a) ACL_ENGINE = d91ed69 · sha256 · v0.26 (엔진 원문 sha256 = 고정 값)
   (b) 엔진 v0.26: 하이픈 없는 씰이 シール 칸에 있어도 컨테이너 행이 아님 (컨테이너 칸 = 行の始まり) · COMPASS 씰 번호와 같은 「컨테이너」 = INFO · ADD 0
       · COMPASS 씰에 없는 진짜 ACL のみ 컨테이너 = ADD 그대로 (엄격)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r55').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.12 (R55): R55 바뀜을 되돌려 v0.49.6.11 로 봄 (새 줄 = v49612.js) */
const R54=require('./r54'), ENG=require('./engine');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1163d9e:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.11<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.11'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.11 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R54.html(HTML)===OLD,'r54 로 되돌리면 v0.49.6.10 (1163d9e) 와 바이트 같음 (쓰기 함수 · 판정 · 화면 바뀜 0)');
ok(R54.PAIRS.length===3,'되돌림 쌍 3 (title · ACL_ENGINE · CFG version)',R54.PAIRS.length);
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.11[^*]*\*\//g)||[]).join('')),'v0.49.6.11 주석 한글 0');

console.log('(a) ACL 엔진 v0.26 고정');
const P=ENG.pin(HTML); eq([P.commit,P.sha256,P.ver],['d91ed69d67901842f5fff43d1c25774791f6051c','88dbb69541aca5202abf867306d7e23f33455bff8cb10124474bb706e7d207f7','0.26'],'ACL_ENGINE = d91ed69 · sha256 88dbb69… · v0.26');
const E=ENG.engine(HTML);

console.log('(b) 엔진 v0.26 — 씰 칸 · notCntr');
{ const cntr=[]; for(let n=1;cntr.length<2;n++){ const s='EXMU'+String(n).padStart(7,'0'); if(E.cntrOk(s)) cntr.push(s); }
  const seal=[]; for(let n=1;seal.length<1;n++){ const s='EXSL'+String(n).padStart(7,'0'); if(E.cntrOk(s)) seal.push(s); }
  const cp={containers:[{crcf9_container_no:cntr[0], crcf9_seal_no:seal[0], crcf9_quantity:20, crcf9_n_w:20000, crcf9_t_w:3700, crcf9_type:'45GP'}], sis:[], booking:{}};
  const row=(c,s)=>({container:c, seal:s, type:'GP', size:'45', bales:20, cargo:20000, tare:3700, measure:40, conf:'SURE'});
  const FK=['shipper','consignee','notify','alsoNotify','booking','masterBl','vessel','voy','receipt','pol','pod','delivery','finalDest','hsMain','description','marks','originals','wayBill','received','freight','agentSign','shipperMail'], fields=()=>FK.reduce((o,k)=>(o[k]={text:'',conf:'SURE'},o),{});
  const acl=(rows)=>({fields:fields(), rows, totals:{containers:1, bales:20, weight:20000}});
  const r1=E.compareOne(acl([row(cntr[0],seal[0]), Object.assign(row(seal[0],''),{bales:0,cargo:0})]),cp,{});
  const it=k=>r1.items.find(i=>i.key===k);
  ok(it('notCntr')&&it('notCntr').status==='INFO'&&!it('aclOnly:'+seal[0])&&it('set:'+cntr[0]).status==='MATCH','COMPASS 씰 번호 (체크 디지트 맞음) 가 컨테이너 행 = INFO · 「ACL のみ」 0 · 세트 一致',r1.items.filter(i=>i.group==='コンテナ').map(i=>[i.key,i.status]));
  const r2=E.compareOne(acl([row(cntr[0],seal[0]), row(cntr[1],'EX-SL0000002')]),cp,{});
  ok(r2.items.some(i=>i.key==='aclOnly:'+cntr[1]&&i.status==='ADD'),'진짜 ACL のみ 컨테이너 = ADD 그대로 (엄격)');
  const r3=E.compareOne(acl([row(cntr[0],'EX-SL0000009')]),cp,{});
  ok(r3.items.find(i=>i.key==='set:'+cntr[0]).status==='DIFF','씰 대조 그대로 (ACL 씰 ≠ COMPASS 씰 = 相違)'); }

console.log(`v49611 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
