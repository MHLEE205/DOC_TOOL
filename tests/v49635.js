/* v0.49.6.35 시험 (지시서 D-00 R87C · REQ-34 · REQ-35 · 결정 #52) — 가짜 값만 (TST2612-01 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.35 · 푸터 ✦ · r87c 로 되돌리면 v0.49.6.34 (d45d4d7) 와 바이트 같음 · 바뀐 함수 = dvDocsFor 만 · 새 함수 0 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) dvDocsFor FD タブ — 부품 (res.read) → FD 본체 (fdFiles · 새 순) → TO BANK · 仮 (FD DRAFT) 0 · 겹침 0 · fdRes 없음 = FD 본체 + TO BANK · 하위 폴더 · 다른 IV 0
   (b) 다른 탭 (ACL · B/L · 通関) 목록 = 옛 판과 같음
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r88').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.36 (R88): R88 바뀜 먼저 되돌림 */
const R87C=require('./r87c');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('d45d4d7','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.35<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.35'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.35 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R87C.html(HTML)===OLD,'r87c 로 되돌리면 v0.49.6.34 (d45d4d7) 와 바이트 같음');
ok(!HG.test(R87C.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:dvDocsFor'],'바뀐 함수 = dvDocsFor 만'); eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0'); }
else ok(false,'d45d4d7 을 읽지 못함');

/* dvDocsFor 를 떼어 가짜 S · FDX · CU_SUB 로 돌림 (DOC = 진짜 doc-core) */
const mk=(h,env)=>{ const src=fnMap(h)['doc-app:dvDocsFor'];
  return new Function('S','DOC','FDX','CU_SUB','drv','graphFetch', 'const dvItemDoc = f => ({id:f.id, name:f.name, label:f.name, webUrl:f.webUrl||\'\'});\n'+src+'\nreturn dvDocsFor;')(env.S, core(h), env.FDX, env.CU_SUB||{}, ()=>'', null); };
const IV='TST2612-01', F=(id,name,lm,sub)=>({id, name, lastModified:lm, sub:sub||'', webUrl:'https://example.test/'+id});
const FILES=[F('a',IV+'_FD_DATA.pdf','2026-12-15T05:00:00Z'), F('b',IV+'_FD.pdf','2026-12-15T06:00:00Z'), F('c',IV+'_FD_REV.pdf','2026-12-15T07:00:00Z'),
  F('d',IV+'_TO BANK.pdf','2026-12-15T04:00:00Z'), F('e',IV+'_BL_DRAFT.pdf','2026-12-14T04:00:00Z'), F('f',IV+'_FD DRAFT.pdf','2026-12-15T08:00:00Z'),
  F('g',IV+'_FD.pdf','2026-12-15T09:00:00Z',IV), F('h','TST2612-02_FD.pdf','2026-12-15T09:00:00Z'), F('i',IV+'_DOC DRAFT.pdf','2026-12-15T03:00:00Z'), F('j',IV+'_FD.xlsx','2026-12-15T09:00:00Z')];
const READ=[{type:'IV', file:IV+'_FD_DATA.pdf'}, {type:'BL', file:IV+'_BL_DRAFT.pdf'}, {type:'SI', file:IV+'_DOC DRAFT.pdf'}];
const FDX={TYPES:{IV:'Invoice', BL:'B/L', SI:'S/Iの写し'}};
const env=(fdRes)=>({S:{folders:{[IV]:{files:FILES}}, fdRes:fdRes||{}, blRes:{}}, FDX});
const row={iv:IV, cells:{}};
const L=list=>list.map(o=>o.label), I=list=>list.map(o=>o.id);

console.log('(a) dvDocsFor FD タブ');
{ const D=mk(HTML, env({[IV]:{res:{read:READ}}})), out=D(row,'fd');
  eq(L(out),['Invoice · '+IV+'_FD_DATA.pdf','B/L · '+IV+'_BL_DRAFT.pdf','S/Iの写し · '+IV+'_DOC DRAFT.pdf','FD · '+IV+'_FD_REV.pdf','FD · '+IV+'_FD.pdf','TO BANK · '+IV+'_TO BANK.pdf'],'부품 → FD 본체 2 (REV 먼저 = 새 순) → TO BANK');
  eq(new Set(I(out)).size,out.length,'겹침 0 (_FD_DATA = 부품 1 번만)');
  ok(!I(out).includes('f'),'FD DRAFT (仮) 0'); ok(!I(out).includes('g')&&!I(out).includes('h')&&!I(out).includes('j'),'하위 폴더 · 다른 IV · PDF 아님 0');
  const O=mk(OLD, env({[IV]:{res:{read:READ}}}))(row,'fd'); eq(L(O),['Invoice · '+IV+'_FD_DATA.pdf','B/L · '+IV+'_BL_DRAFT.pdf','S/Iの写し · '+IV+'_DOC DRAFT.pdf','TO BANK · '+IV+'_TO BANK.pdf'],'옛 판 = FD 본체 없음 (REQ-35 재현)');
  eq(L(out).filter(x=>!/^FD · /.test(x)),L(O),'FD 본체 줄 밖 = 옛 판과 같음 (순서 그대로)'); }
{ const out=mk(HTML, env({}))(row,'fd');
  eq(L(out),['FD · '+IV+'_FD_REV.pdf','FD · '+IV+'_FD.pdf','FD · '+IV+'_FD_DATA.pdf','TO BANK · '+IV+'_TO BANK.pdf'],'fdRes 없음 (FD チェック 전) = FD 이름 규칙 (새 순) + TO BANK');
  eq(L(mk(OLD, env({}))(row,'fd')),['TO BANK · '+IV+'_TO BANK.pdf'],'옛 판 fdRes 없음 = TO BANK 만'); }
{ const e=env({}); e.FDX=null; const out=mk(HTML, e)(row,'fd'); ok(out.length===4&&/^FD · /.test(out[0].label),'FDX 아직 없음 = 라벨 「FD」'); }
{ const e=env({}); e.FDX={TYPES:{FD:'FD本体'}}; ok(mk(HTML, e)(row,'fd')[0].label==='FD本体 · '+IV+'_FD_REV.pdf','FDX.TYPES.FD 가 있으면 그 라벨'); }
{ const e=env({}); e.S.folders={}; eq(mk(HTML, e)(row,'fd'),[],'폴더 없음 = 빈 목록'); }
{ const e=env({}); e.S.folders[IV].files=[F('x',IV+'_FD.pdf','')]; eq(I(mk(HTML, e)(row,'fd')),['x'],'lastModified 없음 = 그대로 1 개'); }

console.log('(b) 다른 탭 = 옛 판과 같음');
{ const e=()=>{ const v=env({[IV]:{res:{read:READ}}}); v.S.blRes={[IV]:{res:{fileId:'e', file:IV+'_BL_DRAFT.pdf'}}}; return v; };
  const r2={iv:IV, cells:{acl:{pick:{f:F('k',IV+'_ACL.pdf','')}}}};
  for(const t of ['acl','bl','customs','x']) eq(JSON.stringify(mk(HTML, e())(r2,t)),JSON.stringify(mk(OLD, e())(r2,t)),'탭 '+t+' 목록 옛 판과 같음'); }

console.log(`v49635: ${pass} pass, ${fail} fail`); process.exit(fail?1:0);
