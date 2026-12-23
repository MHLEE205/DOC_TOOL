/* v0.49.6.80 시험 (지시서 D-00 R96X5 · 미츠나리 M-135 · 결정 #119 · #52 · #20) — 가짜 값만 (TESTLC0001 · SAMPLE BUYER) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.80 · 푸터 ✦ · r96x5 로 되돌리면 v0.49.6.79 (2d4fb00) 와 바이트 같음 · 함수 바뀜 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 使い方 바뀜 0
   (a) 엔진 고정 A1_ENGINE = CONTRACT_SEND cf20d7c · a1_bench v0.16 · sha256 = git 의 그 파일 · BL · ACL · FD 고정 그대로
   (b) 고정한 엔진의 lcSectionText — MT700 + 701 = 이음 (Amend 라벨 0) · MT707 = (Amend 1) 그대로 · :27 없는 L/C = 옛 고정 (b4ae718) 과 같은 글
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),vm=require('vm'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96l1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.81 (R96L1): R96L1 바뀜 되돌림 (새 판은 v49681) */
const R=require('./r96x5');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','2d4fb00:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const CS=path.join(__dirname,'../../CONTRACT_SEND');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',CS,'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.80<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.80'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.80 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x5 로 되돌리면 v0.49.6.79 (2d4fb00) 와 바이트 같음');
eq(R.PAIRS.length,3,'바뀐 곳 3 (title · A1_ENGINE · CFG)');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ka=Object.keys(A).sort(), kb=Object.keys(B).sort();
  ok(JSON.stringify(ka)===JSON.stringify(kb)&&ka.every(k=>A[k]===B[k]),'함수 바뀜 0 (전부 글자 그대로 · '+ka.length+')');
  const keys=ka.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r96l1').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))));   /* v0.49.6.81 (R96L1): m64 → m63 */ eq(R.manual(M),M,'使い方 바뀜 0 (r96x5.manual = 그대로)');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','2d4fb00:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(M,M0,'manual.json = 2d4fb00 과 같음 (화면 문구 바뀜 0)'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49680\.js',/.test(t)&&/\[html,'0\.49\.6\.(80|81|82|83|84|85|86|87|88|89|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49680 · check.js 판 0.49.6.80 (v0.49.6.81 = v49681)'); }

console.log('(a) 엔진 고정');
const pin=k=>{ const m=HTML.match(new RegExp('const '+k+' = \\{commit:\'([0-9a-f]{40})\', sha256:\'([0-9a-f]{64})\', ver:\'([\\d.]+)\'\\}')); return m?{commit:m[1],sha256:m[2],ver:m[3]}:null; };
const C='cf20d7c06422292f928e5de4f093a9c272e72d63', H='7983afb808ff571d80c707824ebe6fbee95c7d6af2fd58af4a9cb5d58b92ce57';
eq(pin('A1_ENGINE'),{commit:C,sha256:H,ver:'0.16'},'A1_ENGINE = cf20d7c · a1_bench v0.16');
const SRC=git(C,'a1_bench.html');
if(SRC){ ok(crypto.createHash('sha256').update(Buffer.from(SRC,'utf8')).digest('hex')===H,'A1_ENGINE sha256 = git cf20d7c:a1_bench.html'); ok(/version:'0\.16'/.test(SRC),'고정 파일 판 0.16'); }
else console.log('  (CONTRACT_SEND 클론 없음 — sha 대조 건너뜀)');
if(OLD) ['BL_ENGINE','ACL_ENGINE','FD_ENGINE'].forEach(k=>{ const o=OLD.match(new RegExp('const '+k+' = [^\\n]*')), n=HTML.match(new RegExp('const '+k+' = [^\\n]*')); ok(!!o&&!!n&&o[0]===n[0],k+' 줄 그대로'); });

console.log('(b) 고정한 엔진의 L/C 原文の欄');
if(SRC){ const load=h=>{ const c={console}; vm.createContext(c); vm.runInContext(h.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+';this.A1C=A1C;',c); return c.A1C; };
  const N=load(SRC), OS=git('b4ae718c74a6669dfe0af9378f0d699f44fc9d9b','a1_bench.html'), O=OS?load(OS):null;
  const M700=[' SEQUENCE OF TOTAL             :27   1/2',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' APPLICANT                     :50',' SAMPLE BUYER CO., LTD.',' ADDITIONAL CONDITIONS         :47A','  1. ALL DOCUMENTS MUST SHOW L/C NUMBER.'];
  const M701=[' SEQUENCE OF TOTAL             :27   2/2',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' ADDITIONAL CONDITIONS         :47A','  2. TEST CONDITION TWO.'];
  const M707=[' SEQUENCE OF TOTAL             :27   1/1',' DOCUMENTARY CREDIT NUMBER     :20   TESTLC0001',' ADDITIONAL CONDITIONS         :47A','  1. TEST CONDITION AMENDED.'];
  const t1=N.lcSectionText(M700.concat(M701).join('\n'));
  ok(t1.indexOf('(Amend')<0&&t1.indexOf(':47A: ADDITIONAL CONDITIONS\n1. ALL DOCUMENTS MUST SHOW L/C NUMBER.\n2. TEST CONDITION TWO.')>=0&&(t1.match(/:20:/g)||[]).length===1,'700 + 701 = 47A 이음 · :20 1 번 · Amend 라벨 0',t1);
  if(O) ok(/:47A: ADDITIONAL CONDITIONS \(Amend 1\)/.test(O.lcSectionText(M700.concat(M701).join('\n'))),'옛 고정 (b4ae718) 재현 = 701 이 「(Amend 1)」');
  ok(/:47A: ADDITIONAL CONDITIONS \(Amend 1\)\n1\. TEST CONDITION AMENDED\./.test(N.lcSectionText(M700.concat(M701,M707).join('\n'))),'MT707 = (Amend 1) 그대로');
  const plain=M700.slice(1).concat([' AMENDMENT',' ADDITIONAL CONDITIONS         :47A','  1. TEST CONDITION AMENDED.']).join('\n');
  if(O) ok(N.lcSectionText(plain)===O.lcSectionText(plain),':27 없는 L/C = 옛 고정과 같은 글');
  ok(/lcSectionText:lcSectionText/.test(SRC)&&/A1C\.lcSectionText\(r2RawForCheck\(lcp\)\)/.test(SRC),'S/I 推薦 ③ 입력 (r2ExtraFor lcSec) = 이 함수 그대로'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')'); process.exit(fail?1:0);
