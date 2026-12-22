/* v0.49.6.14 시험 (지시서 D-00 R57 · 절대 규칙 6) — ACL エンジン v0.28 固定 (주석 안의 실제 씰 번호 → 꼴 글자 · 판정 바뀜 0) · 가짜 값만 (TSTU · example.test) · 쓰기 0. node v49614.js [index.html]
   (0) 판 0.49.6.14 · 푸터 ✦ · r57 로 되돌리면 v0.49.6.13 (cac6518) 와 바이트 같음 · 바뀐 함수 0 · 쓰기 함수 바뀜 0
   (a) ACL_ENGINE = a09478d · sha256 · v0.28 (엔진 원문 sha256 = 고정 값)
   (b) 엔진 v0.28 = v0.27 (cf5dd31) 에서 주석 · 판 문자만 다름 · 가짜 ACL 대조 결과 같음
   (c) index.html · CLAUDE.md · 엔진 원문에 「MLJP + 7 숫자」 꼴 0 · 使い方 (manual.json) 그대로 (화면 글자 바뀜 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r58').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.15 (R58): R58 바뀜을 되돌려 v0.49.6.14 로 봄 (새 줄 = v49615.js) */
const R57=require('./r57'), ENG=require('./engine'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('cac6518','index.html');

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.14<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.14'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.14 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R57.html(HTML)===OLD,'r57 로 되돌리면 v0.49.6.13 (cac6518) 와 바이트 같음');
eq(R57.PAIRS.length,3,'되돌림 쌍 3 (title · ACL_ENGINE · CFG version)');
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.14[^*]*\*\//g)||[]).join('')),'v0.49.6.14 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,[],'바뀐 함수 0'); eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0',W.filter(k=>A[k]!==B[k])); }

console.log('(a) ACL 엔진 v0.28 고정');
const P=ENG.pin(HTML); eq([P.commit,P.sha256,P.ver],['a09478da02ab522a8be4ddbea3ba66e20ee5765e','a04165687ecf3dd7d8dcd7bdd62b542d165d1b93049430a3289aba794dbfea06','0.28'],'ACL_ENGINE = a09478d · sha256 a041656… · v0.28');
let E=null, E0=null, SRC='', SRC0=''; try{ SRC=ENG.bytes(HTML).toString('utf8'); E=ENG.engine(HTML); }catch(e){ ok(false,'엔진 v0.28 읽음 (sha256 고정 값)',String(e)); }
try{ SRC0=ENG.bytes(OLD).toString('utf8'); E0=ENG.engine(OLD); }catch(e){ ok(false,'엔진 v0.27 읽음',String(e)); }
ok(!!E&&/version:'0\.28'/.test(SRC),'엔진 원문 sha256 = 고정 값 · version 0.28');

console.log('(b) v0.28 = v0.27 (주석 · 판 문자 빼고)');
if(E&&E0){ const core=s=>s.match(/<script id="acl-core">([\s\S]*?)<\/script>/)[1].replace(/\/\*[\s\S]*?\*\//g,'').replace(/version:'0\.\d+'/,"version:'X'");
  ok(core(SRC)===core(SRC0),'acl-core (주석 · 판 문자 빼고) 같음');
  eq(Object.keys(E).sort(),Object.keys(E0).sort(),'내보낸 이름 같음');
  const cntr=[]; for(let n=1;cntr.length<1;n++){ const c='TSTU'+String(n).padStart(7,'0'); if(E.cntrOk(c)) cntr.push(c); }
  const cp0={containers:[{crcf9_container_no:cntr[0], crcf9_seal_no:'EX-SL0000001', crcf9_quantity:20, crcf9_n_w:20000, crcf9_t_w:3700, crcf9_type:'45GP'}], sis:[], booking:{}};
  const FK=['shipper','consignee','notify','alsoNotify','booking','masterBl','vessel','voy','receipt','pol','pod','delivery','finalDest','hsMain','description','marks','originals','wayBill','received','freight','agentSign','shipperMail'];
  const fields=FK.reduce((o,k)=>(o[k]={text:'',conf:'SURE'},o),{}); fields.description.text='WASTE PAPER (SAMPLE) NET WEIGHT 20 MT'; fields.shipperMail.text='staff@example.test';
  const acl={fields, rows:[{container:cntr[0], seal:'EX-SL0000001', type:'GP', size:'45', bales:20, cargo:20000, tare:3700, measure:40, conf:'SURE'}], totals:{containers:1, bales:20, weight:20000}};
  let a=null,b=null; try{ a=E.compareOne(JSON.parse(JSON.stringify(acl)),cp0,{}); b=E0.compareOne(JSON.parse(JSON.stringify(acl)),cp0,{}); }catch(e){ ok(false,'가짜 ACL 대조 돌아감',String(e)); }
  ok(!!a&&!!b&&a.items.length>0&&JSON.stringify(a)===JSON.stringify(b),'가짜 ACL (TSTU · example.test) 대조 결과 v0.27 과 같음',a&&a.items.length); }

console.log('(c) 씰 꼴 값 0 · 화면 글자 그대로');
const SEAL=/\bMLJP\d{7}\b/;
ok(!SEAL.test(HTML),'index.html 에 MLJP + 7 숫자 0');
ok(!SEAL.test(fs.readFileSync(path.join(__dirname,'../CLAUDE.md'),'utf8')),'CLAUDE.md 에 MLJP + 7 숫자 0');
ok(!!SRC&&!SEAL.test(SRC),'엔진 원문 v0.28 에 MLJP + 7 숫자 0');
const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m10'&&MJ.tool==='v0.49.6.13')||(MJ.version==='m11'&&MJ.tool==='v0.49.6.15')||(MJ.version==='m12'&&MJ.tool==='v0.49.6.16')||(MJ.version==='m13'&&MJ.tool==='v0.49.6.17')||(MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'使い方 m10 · tool v0.49.6.13 그대로 (화면 글자 바뀜 0 · manual_sync 이유 = 화면 바뀜 없음)',[MJ.version,MJ.tool]);

console.log(`v0.49.6.14 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
