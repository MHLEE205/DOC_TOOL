/* v0.49.6.15 시험 (지시서 D-00 R58 · 결정 #56 D-37 ① (나)) — ACL 決まり文句 규칙 하나 (AI 判読 · 글자 읽기 모두 R55 규칙) · 가짜 값만 (TST… · example.test) · 쓰기 0. node v49615.js [index.html]
   (0) 판 0.49.6.15 · 푸터 ✦ · r58 로 되돌리면 v0.49.6.14 (3544475) 와 바이트 같음 · 바뀐 함수 = aclTidy 만 · 쓰기 함수 바뀜 0 · manual m11
   (a) 글자 읽기 ACL (NACCS · D/R): 字のとおり 2 문구 = △ · AND 꼴 ✗ · 「S.T.C.」 ✗ · 「SL&C」 ✗ · 소문자 ✗ · 다른 낱말 섞임 ✗
   (b) AI 判読 ACL (SCAN · OTHER): 같은 규칙 (字のとおり = △ · AND · 약어 = ✗) — v0.46 의 ✓ 없음
   (c) 그 밖 aclTidy (両方 空 = 読めず · 原本 (3 ORIGINALS) = 3) = 옛 판과 같음 · 決まり文句가 S/I 에도 있으면 그 줄은 보통 비교
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r60').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.16 (R60): R60 바뀜을 되돌려 v0.49.6.15 로 봄 (새 줄 = v49616.js) */
const R58=require('./r58'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('3544475','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.15<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.15'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.15 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R58.html(HTML)===OLD,'r58 로 되돌리면 v0.49.6.14 (3544475) 와 바이트 같음');
eq(R58.PAIRS.length,3,'되돌림 쌍 3 (title · aclTidy · CFG version)');
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.15[^*]*\*\//g)||[]).join('')),'v0.49.6.15 주석 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:aclTidy'],'바뀐 함수 = aclTidy 만'); eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0',W.filter(k=>A[k]!==B[k])); }
const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok(((MJ.version==='m11'&&MJ.tool==='v0.49.6.15')||(MJ.version==='m12'&&MJ.tool==='v0.49.6.16')||(MJ.version==='m13'&&MJ.tool==='v0.49.6.17')||(MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))))&&/S\.T\.C\./.test(JSON.stringify(MJ))&&/AI で読む ACL（スキャン）も 同じ決まり/.test(JSON.stringify(MJ)),'使い方 m11 · tool v0.49.6.15 · 5-1 決まり文句 줄 (AND · 略語 ✗ · AI も同じ)',[MJ.version,MJ.tool]);

/* 가짜 ACL 결과 (aclTidy 앞 꼴) — description 1 줄 */
const E='WASTE PAPER TEST\nHS CODE 4707.10';
const mk=(lines,fmt,desc)=>({verdict:'相違あり', format:fmt, ai:/^(SCAN|OTHER)$/.test(fmt)?{other:true}:undefined, kinds:{'相違:Description':1},
  items:[{group:'S/I 文面', key:'description', label:'Description of Goods', status:'DIFF', kind:'相違:Description', expected:E, actual:lines.join('\n')+'\n'+E, desc:desc?{n:2, missing:[], extra:lines}:undefined}]});
const st=(lines,fmt,desc)=>{ const c=DOC.aclTidy(mk(lines,fmt,desc)); return [c.items[0].status,c.verdict]; };
const CASES=[
  ['字のとおり 2 つ',['"SHIPPER\'S LOAD & COUNT"','"SAID TO CONTAIN"'],'NOTATION'],
  ['字のとおり 1 つ (SAID TO CONTAIN)',['SAID TO CONTAIN'],'NOTATION'],
  ['字のとおり 1 行に 2 つ',['"SHIPPER\'S LOAD & COUNT" "SAID TO CONTAIN"'],'NOTATION'],
  ['AND 꼴',['"SHIPPER\'S LOAD AND COUNT"','"SAID TO CONTAIN"'],'DIFF'],
  ['약어 S.T.C.',['S.T.C.'],'DIFF'],
  ['약어 STC',['STC'],'DIFF'],
  ['약어 SL&C',['SL&C'],'DIFF'],
  ['STOW 꼴',['SHIPPER\'S LOAD, STOW & COUNT'],'DIFF'],
  ['소문자',['said to contain'],'DIFF'],
  ['「\'」 없음 (SHIPPERS)',['"SHIPPERS LOAD & COUNT"'],'DIFF'],
  ['다른 낱말 섞임',['"SHIPPER\'S LOAD & COUNT" EXTRA WORD'],'DIFF']];

console.log('(a) 글자 읽기 ACL (NACCS · D/R)');
for(const fmt of ['NACCS','DR']) for(const [n,l,want] of CASES){ const desc=fmt==='NACCS'; const [s,v]=st(l,fmt,desc); ok(s===want&&v===(want==='NOTATION'?'表記差のみ':'相違あり'),fmt+' '+n+' = '+(want==='NOTATION'?'△':'✗'),[s,v]); }
{ const c=DOC.aclTidy(mk(['"SHIPPER\'S LOAD & COUNT"'],'NACCS',true)); ok(c.items[0].kind==='表記差:船社の決まり文句'&&c.kinds['表記差:船社の決まり文句']===1&&!c.kinds['相違:Description']&&/字のとおりのときだけ/.test(c.items[0].detail),'△ = 種類 「表記差:船社の決まり文句」 · 数え直し · 理由 文',c); }

console.log('(b) AI 判読 ACL (SCAN · OTHER) — 같은 규칙');
for(const fmt of ['SCAN','OTHER']) for(const [n,l,want] of CASES){ const [s]=st(l,fmt,false); ok(s===want,fmt+' '+n+' = '+(want==='NOTATION'?'△':'✗')+' (v0.46 의 ✓ 없음)',s); }
if(DOC0){ const [s0]=(()=>{ const c=DOC0.aclTidy(mk(['"SHIPPER\'S LOAD AND COUNT"','"SAID TO CONTAIN"'],'NACCS',true)); return [c.items[0].status]; })();
  ok(s0==='MATCH','옛 판 (v0.49.6.14) = AND 꼴도 ✓ (v0.46) — 실제 記録 2 건의 꼴 (이번에 ✗)',s0); }

console.log('(c) 그 밖 aclTidy = 옛 판과 같음');
if(DOC0){ const other=()=>({verdict:'相違あり', format:'OTHER', ai:{other:true}, items:[
    {group:'コンテナ', key:'set:TSTU1234567', label:'コンテナ', status:'DIFF', actual:'', expected:''},
    {group:'L/C', key:'lc:originals', label:'原本の通数', status:'DIFF', actual:'(3ORIGINALSwithNON-NEGOTIABLECOPY)', expected:'3'},
    {group:'S/I 文面', key:'description', label:'Description of Goods', status:'DIFF', actual:'"SAID TO CONTAIN"\nWASTE PAPER', expected:'"SAID TO CONTAIN"\nWASTE PAPER TEST'},
    {group:'L/C', key:'blform', label:'B/L の形', status:'DIFF', actual:'Surrendered', expected:'OBL'}]});
  eq(JSON.stringify(DOC.aclTidy(other())),JSON.stringify(DOC0.aclTidy(other())),'両方 空 · 原本 3 · S/I にもある決まり文句 (中身が違う = ✗) · B/L の形 = 옛 판과 같음');
  const c=DOC.aclTidy(other()); eq(c.items.map(i=>i.status),['READ_CHECK','MATCH','DIFF','DIFF'],'読めず · ✓ · ✗ · ✗'); }

console.log(`v0.49.6.15 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
