/* v0.49.6.83 시험 (지시서 D-00 R96J6 · 미츠나리 M-157 · 결정 #20 · #52) — 가짜 값만 (TESTLC0001 · 00/TEST-A · 11/TEST-B) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.83 · 푸터 ✦ · r96j6 로 되돌리면 v0.49.6.82 (03f033f) 와 바이트 같음 · 바뀐 곳 3 (title · A1_ENGINE · CFG) · 함수 바뀜 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 使い方 바뀜 0
   (a) 엔진 고정 A1_ENGINE = CONTRACT_SEND 38f0209 · a1_bench v0.18 · sha256 = git 의 그 파일 · BL · ACL · FD · LC_LIB 고정 그대로
   (b) 고정한 엔진의 lcSectionText — 읽지 못한 46B (줄 안 /DELETE/ · /ADD/) = 46A 바로 뒤 「:46B: … (Amend 反映できず · 原文)」 · 옛 고정 (e4ae38a) = 없음 (되돌림 쌍) · 46B 반영됨 · 46B 없음 = 옛 고정과 같은 글
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),vm=require('vm'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j7').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.84 (R96J7): R96J7 바뀜 되돌림 (새 판은 r96j7) */
const R=require('./r96j6');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','03f033f:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'../../CONTRACT_SEND'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.83<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.83'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.83 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j6 로 되돌리면 v0.49.6.82 (03f033f) 와 바이트 같음');
eq(R.PAIRS.length,3,'바뀐 곳 3 (title · A1_ENGINE · CFG)');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ka=Object.keys(A).sort(), kb=Object.keys(B).sort();
  ok(JSON.stringify(ka)===JSON.stringify(kb)&&ka.every(k=>A[k]===B[k]),'함수 바뀜 0 (전부 글자 그대로 · '+ka.length+')');
  const keys=ka.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r96j7').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.84 (R96J7): m65 → m64 */ eq(R.manual(M),M,'使い方 바뀜 0 (r96j6.manual = 그대로)');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','03f033f:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(M,M0,'manual.json = 03f033f 과 같음 (화면 문구 바뀜 0)'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49683\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[3-9]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49683 · check.js 판 0.49.6.83'); }

console.log('(a) 엔진 고정 A1_ENGINE = a1_bench v0.18');
const pin=k=>{ const m=HTML.match(new RegExp('const '+k+' = \\{commit:\'([0-9a-f]{40})\', sha256:\'([0-9a-f]{64})\', ver:\'([\\d.]+)\'\\}')); return m?{commit:m[1],sha256:m[2],ver:m[3]}:null; };
const C='38f0209bcc9e212d3f3a3bdc0a957e7b33898ca6', H='909923a0261c96a97aa6de2760521cd2eb15d5392143395980e545ca0186d875';
eq(pin('A1_ENGINE'),{commit:C,sha256:H,ver:'0.18'},'A1_ENGINE = 38f0209 · a1_bench v0.18');
if(OLD) ['BL_ENGINE','ACL_ENGINE','FD_ENGINE','LC_LIB'].forEach(k=>{ const o=OLD.match(new RegExp('const '+k+' = [^\\n]*')), n=HTML.match(new RegExp('const '+k+' = [^\\n]*')); ok(!o&&!n||(!!o&&!!n&&o[0]===n[0]),k+' 줄 그대로'); });
const SRC=git(C,'a1_bench.html');
if(SRC){ ok(crypto.createHash('sha256').update(Buffer.from(SRC,'utf8')).digest('hex')===H,'A1_ENGINE sha256 = git 38f0209:a1_bench.html'); ok(/version:'0\.18'/.test(SRC),'고정 파일 판 0.18');
  console.log('(b) 고정한 엔진의 L/C 原文の欄');
  const load=h=>{ const c={console}; vm.createContext(c); vm.runInContext(h.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';this.A1C=A1C;',c); return c.A1C; };
  const N=load(SRC), OS=git('e4ae38a','a1_bench.html'), O=OS?load(OS):null;
  const L46=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' DOCUMENTS REQUIRED            :46A','  1. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS.','  + IMPORT LICENCE NUMBER: 00/TEST-A',' ADDITIONAL CONDITIONS         :47A','  1. ALL DOCUMENTS MUST SHOW L/C NUMBER.'];
  const U46=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTS REQUIRED            :46B','  /DELETE/ IN ITEM 1:','  + IMPORT LICENCE NUMBER: 00/TEST-A','  /ADD/ TO ITEM 1:','  + IMPORT LICENCE NUMBER: 11/TEST-B'];
  const R46=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTS REQUIRED            :46B','  /REPALL/','  .','  UNDER FIELD 46A POINT 1, AMENDED TO :','  SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS'];
  const t=N.lcSectionText(L46.concat(U46).join('\n'));
  ok(t.indexOf(':46A: DOCUMENTS REQUIRED\n1. SIGNED COMMERCIAL INVOICE IN 2 ORIGINALS.\n+ IMPORT LICENCE NUMBER: 00/TEST-A\n\n:46B: DOCUMENTS REQUIRED (Amend 反映できず · 原文)\n/DELETE/ IN ITEM 1:\n+ IMPORT LICENCE NUMBER: 00/TEST-A\n/ADD/ TO ITEM 1:\n+ IMPORT LICENCE NUMBER: 11/TEST-B\n\n:47A:')>=0,'고정 엔진: 읽지 못한 46B = 46A 바로 뒤 원문 블록 (글자 그대로)',t);
  if(O){ ok(O.lcSectionText(L46.concat(U46).join('\n')).indexOf('11/TEST-B')<0,'옛 고정 (e4ae38a) = 새 번호가 입력에 없음 (되돌림 쌍)');
    [L46, L46.concat(R46)].forEach((x,i)=>ok(O.lcSectionText(x.join('\n'))===N.lcSectionText(x.join('\n')),['46B 없음','46B 반영됨 (unk 0)'][i]+' = 옛 고정과 같은 글')); }
  ok(/A1C\.lcSectionText\(r2RawForCheck\(lcp\)\)/.test(SRC),'S/I 推薦 ③ 입력 (r2ExtraFor lcSec) = 이 함수 그대로'); }
else console.log('  (CONTRACT_SEND 클론 없음 — sha 대조 건너뜀)');

console.log(`\nv49683 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
