/* v0.49.6.95 시험 (지시서 D-00 R99N · 형님 #128 · 미츠나리 M-202 · 결정 #20 · #47) — 가짜 값만 (TESTLC9001 · 번호 04.TS-01.25.9001 / 04.TS-02.26.9002 · TS-9001-0001 · example.test) · 네트워크 없음 (NET=1 일 때만 raw 대조) · 쓰기 0 · AI 0
   (0) 판 0.49.6.95 · r99n 로 되돌리면 v0.49.6.94 (47be111) 와 바이트 같음 · 바뀐 함수 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 바뀐 줄 = title · ACL_ENGINE · FD_ENGINE · CFG 4 곳 · 使い方 m72 그대로
   (가) 고정 값 3 개 — ACL_ENGINE = 6b59dab · sha256 45119df… · v0.31 / FD_ENGINE = 6b59dab · sha256 bf8a8a8… · v0.11 / BL_ENGINE 그대로 (b4ae718 · v0.13)
   (나) sha 대조 — CONTRACT_SEND git 6b59dab 의 acl_bench.html · fd_bench.html sha256 = 고정 값 (NET=1 = raw.githubusercontent 도)
   (다) OR 묶음 꼴 = MATCH — acl:id_il · bl:id_hsil (따옴표 꼴 · 따옴표 없는 꼴) 2 번째 번호 = MATCH · 둘 다 없음 = DIFF · fd:iv:47a 2 번째 = MATCH
   (라) 묶음 아님 = 옛 고정 (acl v0.30 b4ae718 · fd v0.10 b18b66a) 과 같은 결과
   OLDCODE=1 node r99n_test.js = 옛 판 (47be111) 으로 (가) ~ (다) 를 돌려 FAIL 수만 보임 (되돌림 쌍)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const R=require('./r99n'), ENG=require('./engine');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','47be111:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99o').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.96 (R99O): R99O 바뀜 되돌림 (새 시험 = r99o_test.js) */
let pass=0,fail=0; const J=JSON.stringify; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':J(info).slice(0,900));} };
const eq=(a,b,m)=>ok(J(a)===J(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const CS=process.env.ACL_REPO||path.join(__dirname,'../../CONTRACT_SEND');
const gitCS=(c,f)=>{ try{ return cp.execFileSync('git',['-C',CS,'show',c+':'+f],{maxBuffer:1<<27,stdio:['ignore','pipe','ignore']}); }catch(e){ return null; } };
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const C='6b59dabb40a424da8d1166a8fb7ad5333d5e3ee9', ACL_SHA='45119dfdc3c31b7cabe9d6aa55dcfaf6cd9496fa053cd4948a5b50db3aac44c6', FD_SHA='bf8a8a8998c074fdd66b743419bfd702e4cb780570be95ad690eb33ef44dd547';
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

if(!OLDCODE){
  console.log('(0) 판 · 바뀐 곳');
  ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.95<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.95'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.95 (title · CFG 1 곳)');
  ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
  ok(!!OLD&&R.html(HTML)===OLD,'r99n 로 되돌리면 v0.49.6.94 (47be111) 와 바이트 같음');
  eq(R.PAIRS.length,4,'바뀐 줄 = title · ACL_ENGINE · FD_ENGINE · CFG 4 곳');
  ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0');
  ok(R.PAIRS.every(([n])=>!/function |=>/.test(n)),'바뀐 줄에 함수 몸 0');
  ok(R.PAIRS.filter(([n])=>/_ENGINE = /.test(n)).every(([n])=>/R99N · M-202/.test(n)),'엔진 줄 주석 「R99N · M-202」');
  if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
    eq([ch,add,gone],[[],[],[]],'함수 바뀜 · 새 · 지움 0');
    const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
  { const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(require('./r99o').manual(M).version==='m72','使い方 m72 그대로 (화면 글 바뀜 0)'); }
}

console.log('(가) 고정 값 3 개');
const pA=(()=>{ try{ return ENG.pin(HTML); }catch(e){ return null; } })(), pF=(()=>{ try{ return ENG.fdPin(HTML); }catch(e){ return null; } })(), pB=(()=>{ try{ return ENG.blPin(HTML); }catch(e){ return null; } })();
eq(pA,{commit:C,sha256:ACL_SHA,ver:'0.31'},'ACL_ENGINE = 6b59dab · sha256 45119df… · v0.31');
eq(pF,{commit:C,sha256:FD_SHA,ver:'0.11'},'FD_ENGINE = 6b59dab · sha256 bf8a8a8… · v0.11');
eq(pB&&[pB.commit,pB.ver],['b4ae718c74a6669dfe0af9378f0d699f44fc9d9b','0.13'],'BL_ENGINE 그대로 (b4ae718 · v0.13)');

console.log('(나) sha 대조 (git 6b59dab)');
{ const a=gitCS(C,'acl_bench.html'), f=gitCS(C,'fd_bench.html');
  if(a&&f){ eq([sha(a),sha(f)],[pA&&pA.sha256,pF&&pF.sha256],'git 6b59dab acl_bench.html · fd_bench.html sha256 = 고정 값'); }
  else console.log('  (CONTRACT_SEND 클론 없음 — git sha 대조 건너뜀)'); }

let E=null, F=null; try{ E=ENG.engine(HTML); F=ENG.fdEngine(HTML); }catch(e){ ok(false,'고정 엔진 읽기',String(e.message||e)); }
console.log('(다) OR 묶음 꼴 = MATCH');
const A='04.TS-01.25.9001', B='04.TS-02.26.9002', ID={country:'INDONESIA'};
const LC=q=>({schema:'lc_read/1', lc_no:'TESTLC9001', hs:null, docs_46A:[{doc_type:'B/L', quote:'FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING'}], conditions_47A:[{quote:q}]});
const QQ="ALL DOCUMENTS EXCEPT SHIPPING LINE CERTIFICATE MUST MENTION 'IMPORT LICENCE' NO."+A+" DATED ON DECEMBER 18, 2025. OR 'IMPORT LICENCE' NO "+B+" DATED ON DECEMBER 8.2026";
const QU="ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED ON DECEMBER 18, 2025 OR IMPORT LICENCE NO. "+B+" DATED ON DECEMBER 8, 2026.";
const cx=(X,k,q,t)=>X.CP_CODE[k]({lc:LC(q), lcText:'', meta:ID, acl:{fullText:t}, text:t});
if(E) for(const [nm,q] of [['따옴표 꼴',QQ],['따옴표 없는 꼴',QU]]){
  eq(cx(E,'acl:id_il',q,'IMPORT LICENCE NO '+B).st,'MATCH',nm+': ACL 2 번째 번호 = MATCH');
  eq(cx(E,'acl:id_il',q,'IMPORT LICENCE NO '+A).st,'MATCH',nm+': ACL 1 번째 번호 = MATCH');
  eq(cx(E,'acl:id_il',q,'WASTE PAPER').st,'DIFF',nm+': ACL 둘 다 없음 = DIFF');
  eq(cx(E,'acl:id_il',q,'IMPORT LICENCE NO 04.TS-02.26.9003').st,'DIFF',nm+': ACL 1 자 다름 = DIFF');
  eq(cx(E,'bl:id_hsil',q,'IMPORT LICENCE NO '+B).st,'MATCH',nm+': B/L Draft 2 번째 번호 = MATCH'); }
if(F){ const FQ="ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO TS-9001-0001 DATED ON DECEMBER 18, 2025 OR IMPORT LICENCE NO TS-9001-0002 DATED ON DECEMBER 8, 2026";
  const lc=LC(FQ), req=F.req47(lc, F.lcBits(lc,'')), ck=F.CHECKS.find(x=>x.key==='fd:iv:47a');
  eq(req,[{k:'Import Licence', v:'TS-9001-0001 / TS-9001-0002', alt:['TS-9001-0001','TS-9001-0002']}],'FD req47 = 「A / B」 · alt 2');
  ok(!!ck&&ck.fn({req47:req, docs:{IV:{U:'COMMERCIAL INVOICE IMPORT LICENCE NO TS-9001-0002'}}}).st==='MATCH','FD fd:iv:47a Invoice 2 번째 = MATCH');
  ok(!!ck&&ck.fn({req47:req, docs:{IV:{U:'COMMERCIAL INVOICE'}}}).st==='DIFF','FD fd:iv:47a 둘 다 없음 = DIFF'); }

if(!OLDCODE){
  console.log('(라) 묶음 아님 = 옛 고정 (acl v0.30 · fd v0.10) 과 같은 결과');
  let E0=null, F0=null; try{ const H0=R.html(HTML); E0=ENG.engine(H0); F0=ENG.fdEngine(H0); }catch(e){ ok(false,'옛 고정 엔진 읽기',String(e.message||e)); }
  ok(!!E0&&!!F0&&E0!==E,'옛 고정 (b4ae718 · b18b66a) 엔진 읽음');
  const NOG=["ALL DOCUMENTS MUST MENTION 'IMPORT LICENCE' NO."+A+" DATED ON DECEMBER 18, 2025.", "ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" IN COPY OR ORIGINAL.",
    "ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" OR IMPORT PERMIT NO. "+B+".", "ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO. "+A+" DATED ON DECEMBER 18, 2025 OR IMPORT LICENCE NO. "+B+".", "ALL DOCUMENTS MUST SHOW TAX CODE 0100000001.", ""];
  let same=0, n=0;
  if(E&&E0) NOG.forEach(q=>['IMPORT LICENCE NO '+A,'IMPORT LICENCE NO '+B,'NONE',''].forEach(t=>['acl:id_il','bl:id_hsil'].forEach(k=>{ n++; const c0={lc:LC(q), lcText:'', meta:ID, acl:{fullText:t}, text:t}, c1=JSON.parse(J(c0)); if(J(E.CP_CODE[k](c1))===J(E0.CP_CODE[k](c0))) same++; else console.log('  다름',k,q.slice(0,60),t); })));
  ok(n===48&&same===48,'ACL 묶음 아님 48 꼴 = v0.30 과 같은 결과',{n,same});
  if(F&&F0) ["ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO TS-9001-0001", "ALL DOCUMENTS MUST SHOW IMPORT LICENCE NO TS-9001-0001 IN COPY OR ORIGINAL", QQ, "ALL DOCUMENTS MUST SHOW L/C NO TESTLC9001"].forEach((q,i)=>{ const lc=LC(q); eq(F.req47(lc,F.lcBits(lc,'')), F0.req47(lc,F0.lcBits(lc,'')), 'FD 묶음 아님 #'+(i+1)+' = v0.10 과 같음'); });
  if(E0) eq(cx(E0,'acl:id_il',QU,'IMPORT LICENCE NO '+B).st,'DIFF','옛 고정 v0.30 = 2 번째 번호 DIFF (이번에 바뀌는 곳 · #128)');
}

if(process.env.NET){ console.log('(나+) raw 대조 (NET=1)');
  const raw=f=>cp.execFileSync(process.execPath,['-e',"fetch(process.argv[1]).then(r=>r.arrayBuffer()).then(x=>process.stdout.write(Buffer.from(x)))",'https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+C+'/'+f],{maxBuffer:1<<27});
  eq([sha(raw('acl_bench.html')),sha(raw('fd_bench.html'))],[ACL_SHA,FD_SHA],'raw 6b59dab acl_bench.html · fd_bench.html sha256 = 고정 값'); }

console.log(`${OLDCODE?'(옛 판 47be111) ':''}r99n: PASS ${pass} · FAIL ${fail}`); process.exitCode=fail?1:0;
