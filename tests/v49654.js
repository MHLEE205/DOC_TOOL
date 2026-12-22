/* v0.49.6.54 시험 (지시서 D-00 R96D · 결정 #78 D-57 ③ (가) · #79 D-58 (가) · #80 D-63 (나) · #84 D-67 (나) · #52 · #20) — 가짜 값만 (TST2699-01 · LRS-2699TS1 · TESTLC0001 · TESTBL…) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.54 · 푸터 ✦ · r96d 로 되돌리면 v0.49.6.53 (85f0ef7) 와 바이트 같음 · 바뀐 함수 = judgeIv · todoSignals · lcOrigOf · aclFetchCompass · folderFromChildren · siRecommend (+ 새 fdBody) · 쓰기 함수 글자 그대로 · 使い方 m43 → m42
   (a) 엔진 고정 = CONTRACT_SEND b4ae718 (a1_bench v0.15 · bl_bench v0.13 · acl_bench v0.30 · sha256 = git 의 그 파일)
   (b) 電文の保管 _MT{nnn}_n = 本 L/C でない (LC_MSG_FILE = a1_bench v0.15 와 같은 규칙 1 개) · S/I 推薦の一覧
   (c) FD あり = FD 本体だけ (現況 FD · B/L 「FD 作成済」 · 今日やること · 台湾のまとめ) · FD タブ一覧 (fdFiles) 그대로
   (d) ACL 照合 Master B/L = SCAC 꼴만 表記差 (meta.carrierName · 엔진 v0.30) · B/L 照合 Consignee R1 없음 (엔진 v0.13)
   (e) 使い方 m43 (2-1 · 5-1 · 6 장 · 한글 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96e').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.55 (R96E): R96E 바뀜 되돌림 (새 시험 = v49655.js) */
const R=require('./r96d');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f,repo)=>{ try{ return cp.execFileSync('git',['-C',repo||path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('85f0ef7','index.html'), OLDM=git('85f0ef7','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.54<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.54'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.54 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96d 로 되돌리면 v0.49.6.53 (85f0ef7) 와 바이트 같음');
eq(R.PAIRS.length,15,'바뀐 곳 15 (엔진 고정 3 · LC_MSG_FILE · lcOrigOf · 내보내기 2 · fdBody · judgeIv 2 · todoSignals · 台湾 · aclFetchCompass · siRecommend · CFG · title)');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:aclFetchCompass','doc-app:folderFromChildren','doc-app:siRecommend','doc-core:judgeIv','doc-core:lcOrigOf','doc-core:todoSignals'],'바뀐 함수 = judgeIv · todoSignals · lcOrigOf · aclFetchCompass · folderFromChildren · siRecommend 만'); eq(add,['doc-core:fdBody'],'새 함수 = fdBody 하나'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r96e').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.55: m44 → m43 */
  ok(M.version==='m43'&&M.tool==='v0.49.6.54','manual.json m43 · tool v0.49.6.54');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m43 → m42 = 85f0ef7 manual.json 과 같음'); }

console.log('(a) 엔진 고정');
const pin=k=>{ const m=HTML.match(new RegExp('const '+k+' = \\{commit:\'([0-9a-f]{40})\', sha256:\'([0-9a-f]{64})\', ver:\'([\\d.]+)\'\\}')); return m?{commit:m[1],sha256:m[2],ver:m[3]}:null; };
const CS=path.join(__dirname,'../../CONTRACT_SEND'), C='b4ae718c74a6669dfe0af9378f0d699f44fc9d9b';
[['A1_ENGINE','a1_bench.html','0.15','eb5f41f709ce40b0db5e13091fcc48aa3879dbeab0d5891f322982896701fa14'],['BL_ENGINE','bl_bench.html','0.13','dae1b830a9339ecce3015bab1cfe94a3969b5475ace58985b287fb9ad7ec2d3f'],['ACL_ENGINE','acl_bench.html','0.30','824cfbe9cdb172b0340a47e104178e79bf2717213851e5fd717d3dc2b861d544']].forEach(([k,f,v,h])=>{
  const p=pin(k); eq(p,{commit:C,sha256:h,ver:v},k+' = b4ae718 · '+f+' v'+v);
  const src=git(C,f,CS); if(src) ok(crypto.createHash('sha256').update(Buffer.from(src,'utf8')).digest('hex')===h,k+' sha256 = git b4ae718:'+f); else console.log('  (CONTRACT_SEND 클론 없음 — sha 대조 건너뜀)'); });
eq(pin('FD_ENGINE'),{commit:'b18b66a256246a0ccb64af28c1663ff254b39f47',sha256:'33536bafb675d47e9587e2f9f5972a5571cdcf8aca757920e9bc84485f513649',ver:'0.10'},'FD_ENGINE 그대로 (b18b66a)');

console.log('(b) 電文の保管 _MT{nnn}_n');
{ const N=['LRS-2699TS1_TESTLC0001.pdf','LRS-2699TS1_TESTLC0001_AMEND1.pdf','LRS-2699TS1_TESTLC0001_MT799_1.pdf','LRS-2699TS1_TESTLC0001_MT730_1.pdf','LRS-2699TS2_TESTLC0002.pdf'];
  eq(DOC.lcOrigOf(N,'LRS-2699TS1'),['LRS-2699TS1_TESTLC0001.pdf'],'lcOrigOf = 본 L/C 만 (Amend · MT799 · MT730 빠짐)');
  if(D0) eq(D0.lcOrigOf(N,'LRS-2699TS1'),['LRS-2699TS1_TESTLC0001.pdf','LRS-2699TS1_TESTLC0001_MT730_1.pdf'],'옛 판 = MT730 을 본 L/C 로 셈 (MT799 만 뺐음 · 이번에 같은 규칙 1 개)');
  eq(DOC.lcOrigOf(['LRS-2699TS1_TESTLC0001_MT799_1.pdf'],'LRS-2699TS1'),[],'MT799 만 있음 = L/C 未着 그대로 (본 L/C 아님)');
  eq(String(DOC.LC_MSG_FILE),'/_MT\\d{3}_\\d+\\.pdf$/i','LC_MSG_FILE');
  const a1=git(C,'a1_bench.html',CS); if(a1){ const A1C=new Function(a1.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';return A1C;')(); eq(String(A1C.LC_MSG_FILE),String(DOC.LC_MSG_FILE),'書類ツール LC_MSG_FILE = a1_bench v0.15 LC_MSG_FILE (같은 규칙 1 개)');
    eq(N.map(n=>!!A1C.parseLcFileName(n)&&A1C.parseLcFileName(n).amend===0&&A1C.parseLcFileName(n).contract==='LRS-2699TS1'),N.map(n=>DOC.lcOrigOf([n],'LRS-2699TS1').length===1),'a1 parseLcFileName 본 L/C = lcOrigOf (같은 이름들)'); }
  ok(/const p=A\.A1C\.parseLcFileName\(f\.name\); if\(!p\|\|DOC\.LC_MSG_FILE\.test\(f\.name\)\) return;/.test(HTML),'S/I 推薦 (siRecommend) 의 L/C 목록 = 같은 규칙'); }

console.log('(c) FD 本体だけ');
const IV='TST2699-01', fl=ns=>ns.map(n=>({name:n, lastModified:'2026-12-16T00:00:00Z', sub:''}));
{ eq(DOC.fdBody(fl([IV+'_FD_DATA.pdf',IV+'_FD_DATA_2.pdf']),IV),[],'FD_DATA 만 = FD 本体 없음');
  eq(DOC.fdBody(fl([IV+'_FD_DATA.pdf',IV+'_FD.pdf',IV+'_FD_REV.pdf',IV+' FD.pdf',IV+'_FD1.pdf',IV+'_FD DATA.pdf']),IV).map(x=>x.name),[IV+'_FD.pdf',IV+'_FD_REV.pdf',IV+' FD.pdf',IV+'_FD1.pdf'],'FD · FD_REV · 「 FD」 · FD1 = 本体 · FD_DATA · 「FD DATA」 = 부품');
  eq(DOC.fdFiles(fl([IV+'_FD_DATA.pdf',IV+'_FD.pdf']),IV).map(x=>x.name),[IV+'_FD_DATA.pdf',IV+'_FD.pdf'],'fdFiles (FD タブ一覧) = 그대로 (부품도)');
  if(D0) eq(JSON.stringify(D0.fdFiles(fl([IV+'_FD_DATA.pdf',IV+'_FD.pdf',IV+'_FD DRAFT.pdf']),IV)),JSON.stringify(DOC.fdFiles(fl([IV+'_FD_DATA.pdf',IV+'_FD.pdf',IV+'_FD DRAFT.pdf']),IV)),'fdFiles = 옛 판과 같음');
  const J=(E,files,o)=>E.judgeIv(Object.assign({iv:IV,country:'TAIWAN',term:'CFR',premium:0,etdPast:false,folder:{files},acl:null,mailRules:[],bookingNo:'TESTBK0001',blNo:'TESTBL00001',otherBookings:[]},o||{}));
  const only=fl([IV+'_FD_DATA.pdf']), both=fl([IV+'_FD_DATA.pdf',IV+'_FD.pdf']);
  const n1=J(DOC,only).fd; ok(n1.s!=='done'||!/FINAL DOCUMENT あり/.test(n1.why),'FD_DATA 만 = FD 칸 「FINAL DOCUMENT あり」 아님',n1);
  if(D0){ const o1=J(D0,only).fd; ok(o1.s==='done'&&/FINAL DOCUMENT あり/.test(o1.why),'옛 판 = FD_DATA 만으로 「FINAL DOCUMENT あり」 (이번에 고친 꼴)',o1); }
  const n2=J(DOC,both).fd; ok(n2.s==='done'&&/FINAL DOCUMENT あり/.test(n2.why)&&JSON.stringify(n2.files)===JSON.stringify([IV+'_FD.pdf']),'FD 本体 있음 = 「FINAL DOCUMENT あり」 (파일 = 本体)',n2);
  if(D0) ok(J(D0,both).fd.s==='done','옛 판도 済 (本体 있으면 같음)');
  const n3=J(DOC,only,{fdState:{at:'2026-12-10T00:00:00Z',subject:'FD TEST'}}).fd; ok(n3.s==='done'&&/FD 送付メールあり/.test(n3.why),'FD_DATA 만 + FD 送付メール 기록 = 「FD 送付メールあり」 (그대로)',n3);
  const blOnly=fl([IV+'_BL DRAFT.pdf',IV+'_FD_DATA.pdf']), b1=J(DOC,blOnly).bl; ok(!/FD 作成済/.test(b1.why||''),'B/L 칸 「FD 作成済」 = FD 本体 있을 때만 (FD_DATA 만 = 아님)',b1);
  if(D0){ const b0=J(D0,blOnly).bl; ok(/FD 作成済/.test(b0.why||''),'옛 판 B/L 칸 = FD_DATA 로 「FD 作成済」',b0); }
  const at=(d,hm)=>Date.parse(d+'T'+hm+':00+09:00'), base={iv:IV, country:'INDONESIA', term:'CFR', carrier:'TEST', cut:'2026-12-10', portal:{}, hon:[], mails:[], now:at('2026-12-17','09:00')};
  const T=(E,ns)=>E.todoSignals(Object.assign({},base,{files:ns.map(n=>({name:n, lastModified:'2026-12-15T01:00:00Z', sub:''}))}));
  const s1=T(DOC,[IV+'_FD_DATA.pdf']), s2=T(DOC,[IV+'_FD_DATA.pdf',IV+'_FD.pdf']);
  ok(s1.fd==null,'今日やること FD 신호: FD_DATA 만 = 없음',s1.fd); ok(s2.fd!=null&&s2.fdSrc==='フォルダ FD','FD 本体 있음 = フォルダ FD',[s2.fd,s2.fdSrc]);
  if(D0) ok(T(D0,[IV+'_FD_DATA.pdf']).fd!=null,'옛 판 = FD_DATA 로 신호 (이번에 고친 꼴)');
  ok(/const fdTop=DOC\.fdBody\(files, iv\)\.length;/.test(HTML),'台湾のまとめフォルダ を読むか = fdBody (FD 本体 없으면 읽음)');
  ok(/DOC\.fdFiles\(files, r\.iv\)\.slice\(\)\.sort/.test(HTML),'FD タブ 書類一覧 = fdFiles 그대로 (R87C)'); }

console.log('(d) ACL Master B/L · B/L Consignee (엔진)');
{ ok(/if\(b\._cr49f_carrier_id_value\) meta\.carrierName=await blCarrierName\(b\._cr49f_carrier_id_value\);/.test(HTML),'aclFetchCompass meta.carrierName = 船社表の名前 (blCarrierName · 캐시 · 읽기 실패 = 빈칸)');
  const acl=git(C,'acl_bench.html',CS); if(acl){ const ACL=new Function('module',acl.match(/<script id="acl-core">([\s\S]*?)<\/script>/)[1]+';return ACL;')(undefined);
    eq([ACL.mblScac('ONEYTESTBL0000123','TESTBL0000123','ONE'),ACL.mblScac('ONEYTESTBL0000123','TESTBL0000124','ONE'),ACL.mblScac('ONEYTESTBL0000123','TESTBL0000123',''),ACL.mblScac('MAEUTESTBL0000123','TESTBL0000123','ONE')],['ONEY','','',''],'엔진 v0.30 mblScac — SCAC 꼴만 · 다른 번호 · 이름 없음 · 다른 선사 SCAC = 없음'); }
  const bl=git(C,'bl_bench.html',CS); if(bl){ ok(!/R1 はみ出しの続き/.test(bl)&&/CONS_OVF_MIN=2/.test(bl),'엔진 bl v0.13 — R1 없음 · Consignee 「*」 2 개부터'); } }

console.log('(e) 使い方 m43');
{ const M=require('./r96e').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.55: m44 → m43 */
  R.ADDS.forEach(a=>{ const x=M.sections.find(s=>s.title===a.title); ok(!!x&&a.lines.every(l=>x.md.split('\n').indexOf(l)>=0)&&JSON.stringify(x.keys.slice(-a.keys.length))===JSON.stringify(a.keys),'manual 「'+a.title+'」 줄 · keys'); ok(a.lines.every(l=>!HG.test(l)),'manual 「'+a.title+'」 한글 0'); }); }

console.log(`v49654 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
