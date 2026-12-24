/* v0.49.6.105 시험 (지시서 D-00 R99ZB · 미츠나리 M-235 · 결정 #52) — 가짜 값만 (TESTLC0001 · 번호 = 가짜) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.105 · 푸터 ✦ · r99zb 로 되돌리면 v0.49.6.104 (8d3e6f6) 와 바이트 같음 · 바뀐 곳 3 (title · A1_ENGINE · CFG) · 함수 바뀜 0 (쓰기 함수 WRITE_FNS · guard* 포함) · 使い方 바뀜 0
   (a) 엔진 고정 A1_ENGINE = CONTRACT_SEND 0e3826b · a1_bench v0.19 · sha256 = git 의 그 파일 · BL · ACL · FD · LC_LIB 고정 그대로
   (b) 고정한 엔진의 HS 머리 — 「H.S CODE NO.」 · 「H.S. CODE:」 = 읽음 · 옛 고정 (38f0209) = 빈칸 · 옛 꼴 (HS CODE: · H/S CODE:) = 옛 고정과 같은 답
   OLDCODE=1 node r99zb_test.js = 옛 판 (8d3e6f6) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),vm=require('vm'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','8d3e6f6:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99ze').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.106 (R99ZE): R99ZE 바뀜 먼저 되돌림 */
const R=require('./r99zb');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'../../CONTRACT_SEND'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.105<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.105'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.105 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zb 로 되돌리면 v0.49.6.104 (8d3e6f6) 와 바이트 같음');
eq(R.PAIRS.length,3,'바뀐 곳 3 (title · A1_ENGINE · CFG)');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,''))),'바뀐 줄 (주석 뺌) 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ka=Object.keys(A).sort(), kb=Object.keys(B).sort();
  ok(JSON.stringify(ka)===JSON.stringify(kb)&&ka.every(k=>A[k]===B[k]),'함수 바뀜 0 (전부 글자 그대로 · '+ka.length+')');
  const keys=ka.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const M=require('./r99zf').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));   /* v0.49.6.107 (R99ZF): m82 → m81 */ eq(R.manual(M),M,'使い方 바뀜 0 (r99zb.manual = 그대로)');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','8d3e6f6:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(M,M0,'manual.json = 8d3e6f6 과 같음 (화면 문구 바뀜 0)'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99zb\.js',/.test(t)&&(V=>V.ge(V.runAll(t),'0.49.6.105'))(require('./ver')),'run_all = r99zb · check.js 판 0.49.6.105'); }

console.log('(a) 엔진 고정 A1_ENGINE = a1_bench v0.19');
const pin=k=>{ const m=HTML.match(new RegExp('const '+k+' = \\{commit:\'([0-9a-f]{40})\', sha256:\'([0-9a-f]{64})\', ver:\'([\\d.]+)\'\\}')); return m?{commit:m[1],sha256:m[2],ver:m[3]}:null; };
const C='0e3826b02219b1faf50e6f0c16fabee3c5ae61a8', H='b28a5ebe3ca81f0286e8200d8b28a845a4ab6b056829a1b62b302e1528b80f2a';
eq(pin('A1_ENGINE'),{commit:C,sha256:H,ver:'0.19'},'A1_ENGINE = 0e3826b · a1_bench v0.19');
if(OLD) ['BL_ENGINE','ACL_ENGINE','FD_ENGINE','LC_LIB','LC_REQ'].forEach(k=>{ const o=OLD.match(new RegExp('const '+k+' = [^\\n]*')), n=HTML.match(new RegExp('const '+k+' = [^\\n]*')); ok(!o&&!n||(!!o&&!!n&&o[0]===n[0]),k+' 줄 그대로'); });
const SRC=git(C,'a1_bench.html');
if(SRC){ ok(crypto.createHash('sha256').update(Buffer.from(SRC,'utf8')).digest('hex')===H,'A1_ENGINE sha256 = git 0e3826b:a1_bench.html'); ok(/version:'0\.19'/.test(SRC),'고정 파일 판 0.19');
  console.log('(b) 고정한 엔진의 HS 머리');
  const load=h=>{ const c={console,window:{},document:{getElementById:()=>null,addEventListener(){},querySelector:()=>null},LEENAI:{init(){}}}; vm.createContext(c);
    vm.runInContext(h.match(/<script id="a1-core">([\s\S]*?)<\/script>/)[1]+'\n;'+h.match(/<script id="a1-d01">([\s\S]*?)<\/script>/)[1]+';this.F={parseHSCode,parseInvoiceText};',c); return c.F; };
  const N=load(SRC), OS=git('38f0209','a1_bench.html'), O=OS?load(OS):null;
  const c45=t=>'COMMODITY: WASTE PAPER\nTRADE TERM: CIF TEST PORT\n'+t+'\nCOUNTRY OF ORIGIN: JAPAN';
  eq(N.parseHSCode(c45('H.S CODE NO.      : 4707.20.00')),'HS CODE: 4707.20.00','고정 엔진: 「H.S CODE NO.」 = 읽음');
  eq(N.parseHSCode(c45('H.S. CODE: 4707.30.0000')),'HS CODE: 4707.30.0000','고정 엔진: 「H.S. CODE:」 = 읽음');
  ok(N.parseInvoiceText({commodity45A:c45('H.S CODE NO. : 4707.20.00'),addCond47A:''}).split('\n').indexOf('H.S CODE NO. : 4707.20.00')>=0,'고정 엔진: Invoice 문 = 「H.S CODE NO.」 줄 원문');
  if(O){ eq(O.parseHSCode(c45('H.S CODE NO.      : 4707.20.00')),'','옛 고정 (38f0209) = 빈칸 (되돌림 쌍)');
    ['HS CODE: 4707.1000','H/S CODE: 4707.10.00','HS CODE 4707.20.00'].forEach(t=>eq(N.parseHSCode(c45(t)),O.parseHSCode(c45(t)),'옛 꼴 「'+t+'」 = 옛 고정과 같은 답')); }
  ok(/hscode:parseHSCode\(c45\)/.test(SRC),'S/I 推薦 입력 (parseContractLc hscode) = 이 함수 그대로'); }
else console.log('  (CONTRACT_SEND 클론 없음 — sha 대조 건너뜀)');

console.log(`\nr99zb pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
