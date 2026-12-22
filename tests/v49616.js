/* v0.49.6.16 시험 (지시서 D-00 R60 · 결정 #57 ① ② ③ · 절대 규칙 6) — 화면 글 이름 · 보험 Open Policy No. = 레포 밖 설정 · 가짜 값만 (XXX-000001 · example.test) · 네트워크 없음 · 쓰기 0. node v49616.js [index.html]
   (0) 판 0.49.6.16 · 푸터 ✦ · r60 로 되돌리면 v0.49.6.15 (d031465) 와 바이트 같음 · 바뀐 함수 = insPlan · insFieldHtml · insRender · insTabAfter · cpReportsModal · 새 함수 = insCfgParse · insCfgLoad · 쓰기 함수 바뀜 0 · manual m12
   (a) AI相談 停止 글 = 「MITSUNARI_LEENAI · D-00」 · 見落とし報告 글 = MITSUNARI_LEENAI · 옛 이름 (@LEENEAR_RPA · リナイ) 0
   (b) 보험 번호 = index.html · r60.js 에 0 (옛 값은 git 에서만) · 설정 읽기 (insCfgParse) · 읽기 실패 · 값 없음 = ✗ 「設定を読めません」 (빈 칸 ✓ 아님) · 경고 1 줄
   (c) 같은 설정 값 = 옛 판과 같은 번호 · 같은 표 (그 밖 칸 · Goods · 금액 · 경고 바뀜 0)
   (d) insCfgLoad = 읽기만 (spText) · 실패 = null · 성공만 기억 · 도구가 config/ 에 쓰지 못함 (문지기)
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r64').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.17 (R64): R64 바뀜을 되돌려 v0.49.6.16 으로 봄 (새 줄 = v49617.js) */
const R60=require('./r60'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('d031465','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.16<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.16'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.16 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R60.html(HTML)===OLD,'r60 로 되돌리면 v0.49.6.15 (d031465) 와 바이트 같음');
eq(R60.PAIRS.length,20,'되돌림 쌍 20 (자동 diff · 주석의 Invoice 꼴 8 포함)');
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.16[^*]*\*\//g)||[]).join('')+(HTML.match(/const V49616 = \{[\s\S]*?\};/)||[''])[0]),'v0.49.6.16 주석 · 문구 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:cpReportsModal','doc-app:fdSearchRun','doc-app:insFieldHtml','doc-app:insRender','doc-app:insTabAfter','doc-app:saveJudgeRow','doc-core:insPlan'],'바뀐 함수 = insPlan · insFieldHtml · insRender · insTabAfter · cpReportsModal (글 1 곳) + 주석만 fdSearchRun · saveJudgeRow');
  const noCm=src=>{ const cs=[]; acorn.parse(src,{ecmaVersion:2022,sourceType:'script',allowReturnOutsideFunction:true,onComment:(b,t,st,en)=>cs.push([st,en])}); let o='',k=0; cs.forEach(([a,b])=>{ o+=src.slice(k,a); k=b; }); return o+src.slice(k); };
  ['doc-app:fdSearchRun','doc-app:saveJudgeRow'].forEach(k=>ok(noCm(A[k])===noCm(B[k]),'주석 뺀 코드 같음 '+k));
  eq(added,['doc-app:insCfgLoad','doc-core:insCfgParse'],'새 함수 = insCfgParse · insCfgLoad'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0',W.filter(k=>A[k]!==B[k])); }
else ok(false,'d031465 를 읽지 못함');
const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok((MJ.version==='m12'&&MJ.tool==='v0.49.6.16')||(MJ.version==='m13'&&MJ.tool==='v0.49.6.17')||(MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'使い方 m12 · tool v0.49.6.16 (m13 · v0.49.6.17 허용)',[MJ.version,MJ.tool]);
{ const s7=MJ.sections.find(s=>s.id==='7'); ok(!!s7&&/✗「設定を読めません」/.test(s7.md)&&/空欄のまま申請せず/.test(s7.md)&&s7.keys.includes('設定を読めません'),'使い方 7 (保険) = 設定を読めない時 ✗ 1 줄 · keys'); }
ok(!/[가-힣]/.test(JSON.stringify(MJ)),'manual.json 한글 0');

console.log('(a) 화면 글 이름');
eq(DOC.V48R3.STOP,'AI相談 停止中 — Teams 「MITSUNARI_LEENAI · D-00」で連絡してください','AI相談 停止 글 = 새 이름 (使い方 12 장과 같은 말)');
ok(MJ.sections.some(s=>s.md.includes('Teams 「MITSUNARI_LEENAI · D-00」で連絡してください')),'使い方에 같은 글 있음');
ok(!HTML.includes('@LEENEAR_RPA'),'index.html 에 「@LEENEAR_RPA」 0');
ok(!HTML.includes('リナイ'),'index.html 에 「リナイ」 0 (화면 · 주석)');
ok(/チェックポイントに足すときは MITSUNARI_LEENAI が 1 行を作り、/.test(fnSrc('cpReportsModal')),'見落とし報告 창 글 = MITSUNARI_LEENAI');
ok(!/[가-힣]/.test(DOC.V48R3.STOP),'停止 글 한글 0');

console.log('(b) 보험 번호 = 레포 밖');
const POL=R60.pol(), dig=String(POL).replace(/\D/g,'');
ok(POL.length>=6&&dig.length>=5,'옛 값 = git d031465 에서만 꺼냄 (값 출력 0)');
ok(!HTML.includes(POL)&&!HTML.includes(dig)&&!/OPEN_POLICY/.test(HTML),'index.html 에 옛 번호 · 숫자 · OPEN_POLICY 0');
{ const T=fs.readdirSync(__dirname).filter(f=>/\.(js|json|css|md)$/.test(f)).filter(f=>fs.readFileSync(path.join(__dirname,f),'utf8').includes(dig)); eq(T,[],'tests/ 파일에 옛 번호 숫자 0'); }
ok(!fs.readFileSync(path.join(__dirname,'../CLAUDE.md'),'utf8').includes(dig)&&!JSON.stringify(MJ).includes(dig),'CLAUDE.md · manual.json 에 옛 번호 0');
eq(DOC.V41.INS.OPEN_POLICY,undefined,'V41.INS 에 OPEN_POLICY 없음');
eq([DOC.V49616.INS_CFG, DOC.V49616.INS_CFG_SCHEMA, DOC.OUT_ROOT+DOC.V49616.INS_CFG],['config/ins_policy.json','ins_policy/1','古紙/-. AI 活用/D-00/doc_tool/config/ins_policy.json'],'설정 = doc_tool/config/ins_policy.json · schema ins_policy/1');
const CFG=v=>JSON.stringify({schema:'ins_policy/1', open_policy:v});
eq(DOC.insCfgParse(CFG('XXX-000001')),'XXX-000001','읽기: 바른 설정 = 값');
eq(DOC.insCfgParse(CFG('  XXX-000001 ')),'XXX-000001','앞뒤 빈칸 = 지움');
eq(DOC.insCfgParse({schema:'ins_policy/1', open_policy:'XXX-000001'}),'XXX-000001','객체도 됨');
eq([null, undefined, '', '{', 'null', '[]', JSON.stringify({open_policy:'XXX-000001'}), JSON.stringify({schema:'ins_policy/2', open_policy:'XXX-000001'}), CFG(''), CFG('   '), CFG(null), CFG(123456), CFG('xxx-000001'), CFG('XXX-0001\nYYY'), CFG('<b>XXX-0001</b>'), CFG('X'.repeat(60))].map(DOC.insCfgParse),
  Array(16).fill(''),'읽기 실패 · schema 다름 · 빈 값 · 숫자 · 소문자 · 줄바꿈 · 태그 · 너무 김 = 빈 (→ ✗)');
const ctx0={iv:'TST2611-01', pod:'HO CHI MINH, VIETNAM', country:'VIETNAM', vessel:'TEST VESSEL', voyage:'001S', etd:'2026年12月20日', pol:'OSAKA', podCands:['HO CHI MINH, VIETNAM'],
  items:[{productname:'TEST PAPER', nwKg:1000, price:1}], cif:1000, currency:'USD', req:null, tt:false};
const pf=P=>P.s1.find(f=>f.key==='policy');
{ const P=DOC.insPlan(ctx0), f=pf(P);
  eq([f.value, f.st, f.why, f.src],['', '✗', '設定を読めません', '固定'],'설정 없음 = ✗ 「設定を読めません」 · 값 빈 (✓ 아님)');
  ok(P.warn.includes(DOC.V49616.CFG_WARN),'설정 없음 = 경고 1 줄 (空欄のまま申請しない)');
  ok(f.st!==DOC.V41.INS.ST_OK&&f.st!==DOC.V41.INS.ST_Q,'✗ = 確定도 不明도 아님'); }
[null, '', '{bad', CFG(''), JSON.stringify({schema:'x', open_policy:'XXX-000001'})].forEach((c,i)=>{ const P=DOC.insPlan(Object.assign({}, ctx0, {insCfg:c})); eq([pf(P).value, pf(P).st],['', '✗'],'읽기 실패 꼴 '+i+' = ✗'); });
{ const P=DOC.insPlan(Object.assign({}, ctx0, {insCfg:CFG('XXX-000001')})), f=pf(P);
  eq([f.value, f.st, f.why, f.src],['XXX-000001', '確定', '', '固定'],'설정 있음 = 값 · 確定');
  ok(!P.warn.includes(DOC.V49616.CFG_WARN),'설정 있음 = 경고 없음'); }

console.log('(c) 옛 판과 같음 (같은 번호 · 그 밖 바뀜 0)');
if(DOC0){ const ctxs=[ctx0, Object.assign({}, ctx0, {country:'THAILAND', pod:'BANGKOK, THAILAND', podCands:['BANGKOK, THAILAND','LAEM CHABANG, THAILAND']}), Object.assign({}, ctx0, {country:'KOREA', pod:'BUSAN, KOREA', vessel:'', etd:''}), Object.assign({}, ctx0, {tt:true, cif:0})];
  ctxs.forEach((c,i)=>{ const P0=DOC0.insPlan(c), P1=DOC.insPlan(Object.assign({}, c, {insCfg:CFG(POL)}));
    ok(JSON.stringify(P1)===JSON.stringify(P0)&&pf(P1).value===POL,'설정 = 옛 값 → 옛 판과 insPlan 결과 바이트 같음 (같은 번호 · 출처 「固定」 · 그 밖 칸 · 경고 같음) '+i, pf(P1).value===POL);
  });
}
else ok(false,'옛 판 없음');

console.log('(e) 주석 · CLAUDE.md 의 Invoice 꼴 = 가짜 (XXX26nn) · 결정 #57 ⑤ (나)');
{ const IV=/(?<![A-Z0-9])[A-Z]{3}\d{4}-\d{2}(?![0-9])/g, FAKE=/^(?:TST|TES|ABC|XXX|ZZZ|AAA|DMY|DUM|FAK|SMP|XYZ)/;
  const cmt=[]; (HTML.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach(sc=>{ const body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); try{ acorn.parse(body,{ecmaVersion:2022,sourceType:'script',onComment:(b,t)=>cmt.push(t)}); }catch(e){} });
  const n26=cmt.join('\n').match(/XXX26\d\d-\d\d/g)||[]; ok(n26.length>=13,'주석의 가짜 꼴 XXX26nn-NN (13 곳 이상)',n26.length);
  ok(!/XXX26\d\d-\d\d/.test(HTML.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'')),'가짜 꼴은 주석에만 (코드 · 화면 글 0)');
  const CM=fs.readFileSync(path.join(__dirname,'../CLAUDE.md'),'utf8'); ok(/XXX2600-03\/04\/06|XXX26\d\d-\d\d\/\d\d/.test(CM),'CLAUDE.md 줄임 번호 예 = 가짜 꼴'); }

console.log('(d) 읽기만 · 문지기');
const ls=fnSrc('insCfgLoad');
ok(/spText\(DOC\.OUT_ROOT\+DOC\.V49616\.INS_CFG\)/.test(ls)&&!/spPut|graphFetch|method|PUT|POST|PATCH|DELETE/.test(ls),'insCfgLoad = spText (GET) 만 · 쓰기 0');
ok(/const insCfg=await insCfgLoad\(\);/.test(fnSrc('insTabAfter'))&&/ctx:\{insCfg, tt:/.test(fnSrc('insTabAfter')),'保険タブ = 설정을 읽어 ctx 에 넣음');
ok(/ok:f\.st===I\.ST_OK\?true:\(f\.st===DOC\.V49616\.ST_NG\?false:null\)/.test(fnSrc('insRender')),'chain 항목: ✗ = ok:false (확정 아님)');
{ const S={}, calls=[]; let mode='ok';
  const spText=async p=>{ calls.push(p); if(mode==='throw') throw new Error('SP 500'); if(mode==='null') return null; if(mode==='bad') return '{bad'; return CFG('XXX-000001'); };
  const load=new Function('S','spText','DOC','return '+ls)(S, spText, DOC);
  mode='throw'; eq(await load(),null,'읽기 오류 = null'); mode='null'; eq(await load(),null,'파일 없음 (404) = null'); mode='bad'; eq(await load(),null,'고장 json = null');
  eq(S.insCfg,undefined,'실패는 기억 안 함 (다음에 다시 읽음)');
  mode='ok'; const t=await load(); eq(DOC.insCfgParse(t),'XXX-000001','읽기 성공 = 설정 글'); const n=calls.length; await load(); eq(calls.length,n,'성공 뒤 = 기억 (다시 안 읽음)');
  ok(calls.every(p=>p==='古紙/-. AI 活用/D-00/doc_tool/config/ins_policy.json'),'읽는 곳 = 설정 파일 1 곳'); }
{ const p=DOC.OUT_ROOT+DOC.V49616.INS_CFG; let n=0; [{}, {create:true}, {ifMatch:'"e"'}, {learn:true, create:true}, {chain:true, create:true}].forEach(sv=>{ try{ DOC.guardOut(p, sv); }catch(e){ n++; } });
  eq(n,5,'문지기 guardOut = config/ins_policy.json 저장 · 덮어쓰기 · learn · chain 꼴 거부 (5) — save 없는 spPut = 새 파일만 (conflictBehavior=fail · 파일이 있으면 409 · 쓰기 함수 그대로)');
  const other=(HTML.match(/<script id="doc-app">([\s\S]*?)<\/script>/)||['',''])[1].split('\n').filter(l=>/INS_CFG|ins_policy/.test(l)&&/spPut|insHoldPut|askPut|urgentPut|improvePut|graphFetch\([^)]*PUT/.test(l)); eq(other.length,0,'앱에 설정 파일로 쓰는 줄 0'); }
{ const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
  const fh=new Function('DOC','esc','return '+fnSrc('insFieldHtml'))(DOC, esc);
  const P=DOC.insPlan(ctx0), h=fh(pf(P)); ok(/<b class="dt-c-diff">✗<\/b> 設定を読めません/.test(h)&&!/data-copy/.test(h),'화면: ✗ 設定を読めません (빨강) · 값 없음 = コピー 버튼 없음',h);
  const h2=fh(P.s1.find(f=>f.key==='kind')); eq(h2,new Function('DOC','esc','return '+fnSrc('insFieldHtml',OLD))(DOC0, esc)(P.s1.find(f=>f.key==='kind')),'화면: 다른 칸 = 옛 판과 같은 HTML');
  const P2=DOC.insPlan(Object.assign({}, ctx0, {insCfg:CFG('XXX-000001')})); ok(/data-copy="XXX-000001"/.test(fh(pf(P2)))&&!/✗/.test(fh(pf(P2))),'화면: 설정 있음 = 값 · コピー'); }

function fnSrc(name, h){ h=h||HTML; const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach(sc=>{ const body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id&&n.id.name===name&&!m.s) m.s=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m.s||''; }

console.log(`v0.49.6.16 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e&&e.stack); process.exit(1); });
