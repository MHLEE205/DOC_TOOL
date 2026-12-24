/* v0.49.6.106 시험 (지시서 D-00 R99ZE · 미츠나리 M-241 · 결정 #52) — 가짜 값만 · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.106 · 푸터 ✦ · r99ze 로 되돌리면 v0.49.6.105 (7245d8d) 와 바이트 같음 · 바뀐 곳 2 (title · CFG) · 함수 바뀜 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 使い方 바뀜 0
   (a) ver.js 판 비교 = 숫자 (4.23 · 4.29 · 4.30 · 4.31 · 4.100 = 이상 · 4.22 · 3.99 = 아님 · 0.49.6.106 ≥ 0.49.6.84 · 0.49.6.99 < 0.49.6.100)
   (b) 시험 폴더에 「이상」 판을 자리 수로 늘어놓은 정규식 0 (run_all check.js 판 · title · CFG · D-03 version · A1_ENGINE ver) — 같은 원인 다시 0
   OLDCODE=1 node r99ze_test.js = 옛 판 (7245d8d) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','7245d8d:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zf').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.107 (R99ZF): R99ZF 바뀜 먼저 되돌림 */
const R=require('./r99ze'), V=require('./ver');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.106<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.106'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.106 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99ze 로 되돌리면 v0.49.6.105 (7245d8d) 와 바이트 같음');
eq(R.PAIRS.length,2,'바뀐 곳 2 (title · CFG)');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ka=Object.keys(A).sort(), kb=Object.keys(B).sort();
  ok(JSON.stringify(ka)===JSON.stringify(kb)&&ka.every(k=>A[k]===B[k]),'함수 바뀜 0 (전부 글자 그대로 · '+ka.length+')');
  const keys=ka.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r99zf').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.107 (R99ZF): m82 → m81 */ eq(R.manual(M),M,'使い方 바뀜 0 (r99ze.manual = 그대로)');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','7245d8d:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(M,M0,'manual.json = 7245d8d 과 같음 (화면 문구 바뀜 0)'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99ze\.js',/.test(t)&&V.ge(V.runAll(t),'0.49.6.106'),'run_all = r99ze · check.js 판 0.49.6.106 이상'); }

console.log('(a) ver.js 판 비교 = 숫자');
eq(['4.23','4.29','4.30','4.31','4.100','4.22','3.99'].map(v=>V.ge(v,'4.23')),[true,true,true,true,true,false,false],'D-03 4.23 이상 표');
eq([V.ge('0.49.6.106','0.49.6.84'),V.ge('0.49.6.99','0.49.6.100'),V.ge('0.49.6.100','0.49.6.99'),V.ge('0.22.1','0.22'),V.ge('0.22','0.22.1'),V.ge(null,'0.1'),V.ge('v0.49','0.1')],[true,false,true,true,false,false,false],'書類ツール 판 · 자리 수 다른 판 · null · 글');
eq([V.title(HTML),V.cfg(HTML)],OLDCODE?['0.49.6.105','0.49.6.105']:['0.49.6.106','0.49.6.106'],'title · CFG 판 꺼내기');

console.log('(b) 시험 폴더 = 「이상」 판 늘어놓은 정규식 0');
{ const bad=[]; fs.readdirSync(__dirname).filter(f=>/\.js$/.test(f)&&f!=='r99ze_test.js').forEach(f=>{ fs.readFileSync(path.join(__dirname,f),'utf8').split('\n').forEach((l,i)=>{
    if(/\\\[html,'0\\\.49\\\.6\\\.(?:\(|10\[)/.test(l)||/書類ツール v0\\\.\(/.test(l)||/version:'0\\\.\(/.test(l)||/version:'4\\\.2\[/.test(l)||/ver:'0\\\.1\[/.test(l)||/\^D-00 v0\\\.49\\\.6\\\.\(/.test(l)) bad.push(f+':'+(i+1)); }); });
  eq(bad,[],'run_all check.js 판 · title · CFG · D-03 version · A1_ENGINE ver · fixture tool 판 = ver.js 숫자 비교'); }

console.log(`\nr99ze pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
