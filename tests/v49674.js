/* v0.49.6.74 시험 (지시서 D-00 R96X4 Part 4 · 미츠나리 M-94) — 네트워크 없음 · AI 0 · 쓰기 0. node v49674.js [html]
   (0) 판 0.49.6.74 · 푸터 ✦ · r96x4 로 되돌리면 v0.49.6.73 (9c6b417) 와 바이트 같음 · 함수 바뀜 0 (쓰기 함수 포함)
   (1) LC_LIB 고정 = CONTRACT_SEND 7f78045 tools/lc_read_lib.mjs (lc_read 1.5) · sha256 = 그 commit 의 파일 (옆 클론 ../../CONTRACT_SEND 가 있을 때)
   (2) 1.4 (24c66b6) 파일 = 1.5 파일의 앞부분과 바이트 같음 · 이 TOOL 의 lcLibEval 로 읽은 10 개 (SCHEMA · ITEMS · splitLcText · sourcesOf · buildRecord · sameContent · LC_READ_VER · mergeRecords · renderMd · indexRow) 글자 같음 · LC_READ_VER 1.4
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96h1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.75 (R96H1): R96H1 바뀜 되돌림 (새 시험 = v49675.js) */
const R=require('./r96x4'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9c6b417:index.html'],{maxBuffer:1<<27}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.74<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.74'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.74 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96x4 로 되돌리면 v0.49.6.73 (9c6b417) 와 바이트 같음');
eq(R.PAIRS.length,3,'바뀐 곳 3 (title · LC_LIB 고정 줄 · CFG version)');
ok(R.PAIRS.every(([n])=>/<title>|const LC_LIB = |version:'0\.49\.6\.74'/.test(n)),'바뀐 곳 = 판 글자 · LC_LIB 고정 줄만');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A));
  eq([changed,gone,added],[[],[],[]],'함수 바뀜 0 · 새 0 · 없어짐 0 (쓰기 함수 WRITE_FNS · guard* 포함 · '+Object.keys(B).length+' 개)'); }
else ok(false,'9c6b417 을 읽지 못함');

console.log('(1) LC_LIB 고정');
const M=HTML.match(/const LC_LIB = \{commit:'([0-9a-f]{40})', path:'([^']+)', sha256:'([0-9a-f]{64})', ver:'([\d.]+)'\}/);
eq(M&&M.slice(1),['7f78045aa7a05c74bae62d1adf83867439b19164','tools/lc_read_lib.mjs','41c2aeafe8bd887521a5d5ffeb44b2198b8b3120622c3fabf615f0ae80f82245','1.5'],'LC_LIB = 7f78045 · lc_read_lib.mjs · sha256 · ver 1.5');
const CS=path.join(__dirname,'../../CONTRACT_SEND'); let F15=null, F14=null;
try{ F15=cp.execFileSync('git',['-C',CS,'show','7f78045:tools/lc_read_lib.mjs'],{maxBuffer:1<<24}); F14=cp.execFileSync('git',['-C',CS,'show','24c66b6:tools/lc_read_lib.mjs'],{maxBuffer:1<<24}); }catch(e){}
if(F15&&F14){
  eq(crypto.createHash('sha256').update(F15).digest('hex'),M&&M[3],'sha256 = 7f78045 의 파일');
  ok(F15.length>F14.length&&F15.subarray(0,F14.length).equals(F14),'1.4 파일 = 1.5 파일의 앞부분 (더하기만)');
  console.log('(2) 이 TOOL 이 쓰는 함수 (lcLibEval) 글자 같음');
  const src=HTML.match(/function lcLibEval\(text\)\{[\s\S]*?(?=\nasync function loadLcLib\(\))/)[0];
  const lcLibEval=new Function(src+';return lcLibEval;')();
  const a=lcLibEval(F14.toString('utf8')), b=lcLibEval(F15.toString('utf8')), s=v=>typeof v==='function'?v.toString():JSON.stringify(v);
  eq(Object.keys(b),['SCHEMA','ITEMS','splitLcText','sourcesOf','buildRecord','sameContent','LC_READ_VER','mergeRecords','renderMd','indexRow'],'읽는 이름 10 개');
  eq(Object.keys(a).filter(k=>s(a[k])!==s(b[k])),[],'10 개 모두 1.4 와 글자 같음');
  eq([a.LC_READ_VER,b.LC_READ_VER],['1.4','1.4'],'LC_READ_VER 1.4 그대로 (합치기 · renderMd 출력 바이트 같음)');
} else console.log('  (CONTRACT_SEND 옆 클론 없음 — 파일 대조 건너뜀 · 고정 글자만 확인)');

console.log((fail?'FAIL':'PASS')+' v49674 — pass '+pass+' fail '+fail); process.exit(fail?1:0);
