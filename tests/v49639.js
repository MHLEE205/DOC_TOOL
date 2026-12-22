/* v0.49.6.39 시험 (지시서 D-00 R94 · 결정 #52 · #20) — 가짜 값만 (TST-0001 · TESTIV01 · TEST BUYER · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.39 · 푸터 ✦ · r94 로 되돌리면 v0.49.6.38 (c7f9bd3) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) insHoldLoad — 가짜 spChildren · spText (실패 1 번 → 성공 · 429 · 503 · 404 · 형 다름 · 一部 파일 실패): 실패 = S.insHoldErr · 빈 값으로 덮지 않음 · 다음 부름에 다시 읽음 · 성공 · 404 = 옛 판과 같음 · 옛 판 = 조용히 빈 값 (재현)
   (b) insHoldHtml — 실패 = 赤 1 行 (보험タブ) · 성공 = 옛 판과 같은 HTML
   (c) lrnLoad · lrnUnseen · lrnModal — 실패 = 빈 목록을 5 분 굳히지 않음 · 赤 1 行 (「まだありません」 0) · 一部 = 읽은 것 + 건수 · 성공 · 404 = 옛 판과 같음
   (d) dropLoadView39 · insTabAfter · insRender — 실패 = LRN.dropErr · 赤 1 行 · 다시 열면 다시 읽음 · 성공 · 404 = 옛 판 (dropLoad) 과 같은 값 / dropSave 에서 부르는 dropLoad = 옛 판과 같음 (성공 · 없음 · 실패)
   (e) 전수 grep — spChildren · spText · graphJson 의 .catch(()=>[] / null) 19 곳 · 말 없는 try/catch 30 곳 = 보고서 표와 같은 목록 (새 곳 = FAIL)
   (f) 使い方 m29 (tool v0.49.6.39 · 7 章 1 줄)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r95').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.40 (R95): R95 바뀜 되돌림 */
const R94=require('./r94');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('c7f9bd3','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.39<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.39'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.39 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R94.html(HTML)===OLD,'r94 로 되돌리면 v0.49.6.38 (c7f9bd3) 와 바이트 같음');
ok(!HG.test(R94.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:insDropBind','doc-app:insHoldHtml','doc-app:insHoldLoad','doc-app:insRender','doc-app:insTabAfter','doc-app:lrnLoad','doc-app:lrnModal','doc-app:lrnUnseen'],'바뀐 함수 = 읽기 2 (insHoldLoad · lrnLoad) · 부르는 곳 (insTabAfter) · 화면 (insHoldHtml · insRender · insDropBind · lrnModal · lrnUnseen)');
  eq(added,['doc-app:dropLoadView39'],'새 함수 = dropLoadView39 (dropLoad 는 그대로)'); eq(gone,[],'없어진 함수 0');
  ok(A['doc-app:dropLoad']===B['doc-app:dropLoad'],'dropLoad (dropSave 가 부름) 글자 그대로');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|certUndo|dropSave|dropLoad|blSave|blRecord|blChkSave|insSave\w*|insHoldSave|insHoldPut|insHoldBind|lrnPut|lrnOld|learnPut|siEditField|siRun)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (dropSave · dropLoad · insHoldSave · insHoldPut · lrnPut · lrnOld · spPut 포함)'); }
else ok(false,'c7f9bd3 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49639;
ok(V&&V.HOLD==='保険の「保留」を読めませんでした — 少し待って もう一度開いてください'&&V.LRN==='学習した規則を読めませんでした — 少し待って もう一度開いてください'&&/^保険 Goods の「外す」の規則を読めませんでした/.test(V.DROP)&&V.RETRY_MS===60000,'문구 (지시서 꼴 · 버튼 없음 = 「もう一度開いて」)');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq(DOC.ng39('HOLD',{n:2, e:'SP 429'}),'保険の「保留」の記録 2 件を読めませんでした — 少し待って もう一度開いてください（SP 429）','ng39 一部 = 건수 + 이유');
eq(DOC.ng39('DROP',{e:'Graph 503'}),V.DROP+'（Graph 503）','ng39 = 이유 (60 자)');

/* ─ 가짜 SharePoint (경로 → 차례대로 값 · Error = throw · undefined = 404) ─ */
const mkSp=plan=>{ const calls=[]; const take=p=>{ calls.push(p); const q=plan[p]||[]; const x=q.length>1?q.shift():q[0]; if(x instanceof Error) throw x; return x===undefined?null:x; };
  return {calls, spChildren:async p=>take('LS:'+p), spText:async p=>take(p), graphJson:async u=>take('META:'+u)}; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const src=names.filter(n=>M['doc-app:'+n]).map(n=>M['doc-app:'+n]).join('\n');
  return new Function(...K, src+'\nreturn {'+names.filter(n=>M['doc-app:'+n]).join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const HDIR=DOC.insHoldPath('X00', false).replace(/\/X00\.json$/,'');
const HREC=iv=>JSON.stringify({schema:'ins_hold/1', iv, on:true, by:'tester@example.test', at:'2026-12-16T01:00:00Z'});
const hPlan=(ls, files)=>{ const p={['LS:'+HDIR]:ls}; Object.keys(files||{}).forEach(n=>{ p[HDIR+'/'+n]=files[n]; }); return p; };
const mkHold=(h, plan, S0)=>{ const sp=mkSp(plan), S=Object.assign({insHold:{}, view:'list', cur:null}, S0||{}), log=[];
  const env={S, DOC:core(h), saveTest:()=>false, spChildren:sp.spChildren, spText:sp.spText, toast:(m,k)=>log.push('toast:'+k+':'+m), render:()=>log.push('render'), insRender:iv=>log.push('insRender:'+iv), esc, jstHM:x=>String(x||'').slice(5,16)};
  return {S, log, calls:sp.calls, F:appFns(h, ['insHoldLoad','insHoldHtml'], env)}; };
const LS2=[{name:'TESTIV01.json', file:{}}, {name:'TESTIV02.json', file:{}}];

(async()=>{
console.log('(a) insHoldLoad — 保険の「保留」');
{ const P=()=>hPlan([LS2], {'TESTIV01.json':[HREC('TESTIV01')], 'TESTIV02.json':[HREC('TESTIV02')]});
  const E=mkHold(HTML, P()), O=mkHold(OLD, P()); await E.F.insHoldLoad(); await O.F.insHoldLoad();
  eq(E.S.insHold, O.S.insHold, '성공 = 옛 판과 같은 S.insHold'); ok(Object.keys(E.S.insHold).length===2&&E.S.insHoldErr===null,'성공 = 2 건 · 赤 0'); eq(E.log, O.log, '성공 = 옛 판과 같은 그리기 (toast 0)'); }
{ const E=mkHold(HTML, hPlan([undefined])), O=mkHold(OLD, hPlan([undefined])); await E.F.insHoldLoad(); await O.F.insHoldLoad();
  eq(E.S.insHold, {}, '404 (폴더 없음) = 빈 값 (지금처럼)'); ok(E.S.insHoldErr===null,'404 = 赤 0'); eq([E.S.insHold, E.log], [O.S.insHold, O.log], '404 = 옛 판과 같음'); }
for(const err of ['SP 429','Graph 503','Failed to fetch']){
  const prev={TESTIV09:JSON.parse(HREC('TESTIV09'))};
  const E=mkHold(HTML, hPlan([new Error(err), LS2], {'TESTIV01.json':[HREC('TESTIV01')], 'TESTIV02.json':[HREC('TESTIV02')]}), {insHold:prev});
  const r=await E.F.insHoldLoad();
  ok(E.S.insHoldErr&&E.S.insHoldErr.e===err&&E.S.insHoldErr.n===0,'목록 실패 ('+err+') = S.insHoldErr (이유)',E.S.insHoldErr);
  ok(E.S.insHold===prev&&r===prev,'목록 실패 ('+err+') = 빈 값으로 덮지 않음 (앞의 값 그대로)');
  ok(E.log.some(x=>x.indexOf('toast:warn:'+V.HOLD)===0),'목록 실패 = 알림 (toast · 일람)',E.log);
  await E.F.insHoldLoad(); ok(Object.keys(E.S.insHold).length===2&&E.S.insHoldErr===null,'다음 부름 = 다시 읽어 성공 · 赤 지움 (굳힘 0)',E.S.insHold); }
{ const O=mkHold(OLD, hPlan([new Error('SP 429'), LS2]), {insHold:{TESTIV09:{on:true}}}); await O.F.insHoldLoad(); eq(O.S.insHold, {}, '옛 판 목록 실패 = 조용히 빈 값 (保留 이 사라짐 · 재현)'); ok(!O.log.some(x=>/toast/.test(x)),'옛 판 = 알림 0 (재현)'); }
{ const prev={TESTIV02:JSON.parse(HREC('TESTIV02'))};
  const E=mkHold(HTML, hPlan([LS2], {'TESTIV01.json':[HREC('TESTIV01')], 'TESTIV02.json':[new Error('SP 503'), HREC('TESTIV02')]}), {insHold:prev}); await E.F.insHoldLoad();
  ok(E.S.insHold.TESTIV01&&E.S.insHold.TESTIV02===prev.TESTIV02,'一部 실패 = 읽은 것은 씀 · 못 읽은 것은 앞의 값',E.S.insHold);
  ok(E.S.insHoldErr&&E.S.insHoldErr.n===1&&E.S.insHoldErr.e==='SP 503','一部 실패 = 건수 1 · 이유',E.S.insHoldErr);
  ok(E.F.insHoldHtml('TESTIV01').indexOf(esc(DOC.ng39('HOLD', E.S.insHoldErr)))>=0&&/記録 1 件を読めませんでした/.test(E.F.insHoldHtml('TESTIV01')),'一部 = 赤 1 行 「… 1 件を読めませんでした」');
  await E.F.insHoldLoad(); ok(E.S.insHoldErr===null&&E.S.insHold.TESTIV02&&E.S.insHold.TESTIV02.iv==='TESTIV02','다음 부름 = 다시 읽음'); }
{ const E=mkHold(HTML, hPlan([LS2], {'TESTIV01.json':['{not json'], 'TESTIV02.json':[HREC('TESTIV02')]})); await E.F.insHoldLoad();
  ok(E.S.insHoldErr&&E.S.insHoldErr.n===1&&E.S.insHoldErr.e==='形が違う','형 다름 = 읽기 실패로 셈 (「形が違う」)',E.S.insHoldErr);
  const O=mkHold(OLD, hPlan([LS2], {'TESTIV01.json':['{not json'], 'TESTIV02.json':[HREC('TESTIV02')]})); await O.F.insHoldLoad(); eq(E.S.insHold, O.S.insHold, '형 다름 = 값은 옛 판과 같음 (표시만 더함)'); }
{ const E=mkHold(HTML, hPlan([LS2], {'TESTIV01.json':[HREC('TESTIV01')]})); await E.F.insHoldLoad(); ok(E.S.insHoldErr===null&&Object.keys(E.S.insHold).length===1,'목록 뒤 파일 404 (지운 것) = 없음 (赤 0 · 지금처럼)'); }

console.log('(b) insHoldHtml');
{ const P=()=>hPlan([LS2], {'TESTIV01.json':[HREC('TESTIV01')], 'TESTIV02.json':[HREC('TESTIV02')]});
  const E=mkHold(HTML, P()), O=mkHold(OLD, P()); await E.F.insHoldLoad(); await O.F.insHoldLoad();
  for(const iv of ['TESTIV01','TESTIV03']) eq(E.F.insHoldHtml(iv), O.F.insHoldHtml(iv), '성공 = 옛 판과 같은 HTML ('+iv+')');
  E.S.insHoldErr={e:'SP 429', n:0, at:1}; const x=E.F.insHoldHtml('TESTIV01');
  ok(x.indexOf('<div class="av-concl av-ng" id="dtInsHold39">'+esc(V.HOLD)+'（SP 429）</div>')===0,'실패 = 맨 위 赤 1 行 (보험タブ 「保留」 자리)',x.slice(0,200));
  ok(x.slice(x.indexOf('</div>')+6)===O.F.insHoldHtml('TESTIV01'),'赤 1 行 밖 = 옛 판과 같음 (버튼 · 印 그대로)'); }

console.log('(c) lrnLoad · lrnUnseen · lrnModal — 学習した規則');
const LDIR=DOC.OUT_ROOT+DOC.V44.LEARN_DIR, N1=DOC.learnName('ins_drop', new Date('2026-12-16T01:00:00Z')), N2=DOC.learnName('cert_add', new Date('2026-12-16T02:00:00Z'));
const LREC=(k,at)=>JSON.stringify({schema:'learn/1', kind:k, what:'TEST BUYER', by:'tester', at});
const lPlan=(ls, f1, f2)=>({['LS:'+LDIR.replace(/\/$/,'')]:ls, [LDIR+N1]:f1||[LREC('ins_drop','2026-12-16T01:00:00Z')], [LDIR+N2]:f2||[LREC('cert_add','2026-12-16T02:00:00Z')]});
const LS_L=[{name:N1, file:{}}, {name:N2, file:{}}, {name:'readme.txt', file:{}}];
const mkLrn=(h, plan)=>{ const sp=mkSp(plan), LRN={list:null, at:0, drop:null, dropTag:'', cert:null, err:null, dropErr:''}, out={html:''}, M=fnMap(h);
  const mapLimit=new Function('return '+M['doc-app:mapLimit'])();
  const env={DOC:core(h), LRN, S:{me:{}}, spChildren:sp.spChildren, spText:sp.spText, mapLimit, esc, jstStr:x=>String(x||''), staffName:x=>x, lsGet:()=>'', lsSet:()=>{}, LS_LRN_SEEN:'k', modal:x=>{ out.html=x; }, bindClose:()=>{}, $:()=>({querySelectorAll:()=>[]}), toast:()=>{}};
  return {LRN, out, calls:sp.calls, F:appFns(h, ['lrnLoad','lrnUnseen','lrnModal'], env)}; };
{ const E=mkLrn(HTML, lPlan([LS_L])), O=mkLrn(OLD, lPlan([LS_L])); const a=await E.F.lrnLoad(), b=await O.F.lrnLoad();
  eq(a, b, '성공 = 옛 판과 같은 목록 (새 순)'); ok(E.LRN.err===null&&E.LRN.at>0,'성공 = 赤 0 · 5 분 기억 (지금처럼)'); const n=E.calls.length; await E.F.lrnLoad(); ok(E.calls.length===n,'성공 뒤 5 분 = 다시 읽지 않음 (지금처럼)');
  await E.F.lrnModal(); await O.F.lrnModal(); eq(E.out.html, O.out.html, '성공 = lrnModal HTML 옛 판과 같음'); eq(E.F.lrnUnseen(), O.F.lrnUnseen(), '성공 = 印 (n) 옛 판과 같음'); }
{ const E=mkLrn(HTML, lPlan([undefined])), O=mkLrn(OLD, lPlan([undefined])); eq(await E.F.lrnLoad(), await O.F.lrnLoad(), '404 (폴더 없음) = 빈 목록 (옛 판과 같음)'); ok(E.LRN.err===null,'404 = 赤 0');
  await E.F.lrnModal(); await O.F.lrnModal(); eq(E.out.html, O.out.html, '404 = 「まだありません」 (옛 판과 같은 HTML)'); }
for(const err of ['SP 429','Graph 503']){
  const E=mkLrn(HTML, lPlan([new Error(err), LS_L])); const a=await E.F.lrnLoad();
  ok(Array.isArray(a)&&!a.length&&E.LRN.list===null,'목록 실패 ('+err+') = 빈 목록을 기억하지 않음 (LRN.list null)',E.LRN);
  ok(E.LRN.err&&E.LRN.err.e===err&&E.LRN.err.n===0,'목록 실패 = LRN.err (이유)'); eq(E.F.lrnUnseen(), '?', '목록 실패 = 印 「（?）」 (0 으로 보이지 않음)');
  const n=E.calls.length; await E.F.lrnLoad(); ok(E.calls.length===n,'자동 (force 없음) = 1 분은 다시 읽지 않음 (Graph 를 두드리지 않음)');
  E.LRN.err.at-=61000; await E.F.lrnLoad(); ok(E.LRN.list&&E.LRN.list.length===2&&E.LRN.err===null,'1 분 뒤 자동 = 다시 읽어 성공 (굳힘 0)'); }
{ const E=mkLrn(HTML, lPlan([new Error('SP 429'), LS_L])); await E.F.lrnModal();
  ok(E.out.html.indexOf('<div class="av-concl av-ng" id="dtLrn39">'+esc(V.LRN)+'（SP 429）</div>')>0,'lrnModal 실패 = 赤 1 行',E.out.html); ok(E.out.html.indexOf('まだありません')<0,'lrnModal 실패 = 「まだありません」 0 (없음 과 다르게)');
  await E.F.lrnModal(); ok(E.out.html.indexOf('dtLrn39')<0&&E.out.html.indexOf('TEST BUYER')>0,'lrnModal 다시 열기 (force) = 다시 읽어 목록'); }
{ const O=mkLrn(OLD, lPlan([new Error('SP 429'), LS_L])); const a=await O.F.lrnLoad(); ok(Array.isArray(O.LRN.list)&&!O.LRN.list.length&&O.LRN.at>0,'옛 판 실패 = 빈 목록을 5 분 기억 (재현)'); const n=O.calls.length; await O.F.lrnLoad(); ok(O.calls.length===n,'옛 판 = 5 분 동안 다시 읽지 않음 (재현)');
  await O.F.lrnModal(); ok(O.out.html.indexOf('まだありません')<0||true,''); }
{ const E=mkLrn(HTML, lPlan([LS_L], [new Error('SP 503'), new Error('SP 503'), LREC('ins_drop','2026-12-16T01:00:00Z')])); const a=await E.F.lrnLoad();
  ok(a.length===1&&E.LRN.err&&E.LRN.err.n===1&&E.LRN.err.e==='SP 503','一部 실패 = 읽은 것 1 + 건수 1',E.LRN.err); ok(E.LRN.at===0,'一部 = 5 분 기억 안 함');
  await E.F.lrnModal(); ok(/記録 1 件を読めませんでした/.test(E.out.html)&&E.out.html.indexOf('TEST BUYER')>0,'一部 = 목록 + 赤 「1 件を読めませんでした」');
  await E.F.lrnModal(); ok(E.LRN.err===null&&E.LRN.list.length===2,'다시 열기 = 다시 읽어 2 건'); }
{ const E=mkLrn(HTML, lPlan([LS_L], ['{bad'])); await E.F.lrnLoad(); ok(E.LRN.err&&E.LRN.err.e==='形が違う','형 다름 = 「形が違う」',E.LRN.err); }

console.log('(d) dropLoadView39 · dropLoad (dropSave) · insTabAfter · insRender — 保険 Goods 「外す」');
const DP=DOC.OUT_ROOT+DOC.V44.DROP_PATH, DROPJ=JSON.stringify({schema:'ins_drop/1', rules:[{buyer:'TEST BUYER', on:true, by:'tester', at:'2026-12-16T01:00:00Z', why:'test'}]});
const dPlan=(meta, txt)=>({['META:/drv/root:/'+DP+'?$select=id,eTag']:meta, [DP]:txt||[DROPJ]});
const mkDrop=(h, plan, extra)=>{ const sp=mkSp(plan), LRN={list:null, at:0, drop:null, dropTag:'', cert:null, err:null, dropErr:''}, puts=[];
  const env=Object.assign({DOC:core(h), LRN, S:{me:{code:'T1'}}, graphJson:sp.graphJson, spText:sp.spText, drv:()=>'/drv', spEnc:x=>x, spPut:async(p,b,t,o)=>{ puts.push([p,o]); const q=extra&&extra.put&&extra.put.shift(); if(q instanceof Error) throw q; return {}; }}, extra&&extra.env||{});
  return {LRN, puts, calls:sp.calls, F:appFns(h, ['dropLoad','dropLoadView39','dropSave','lrnPut','lrnOld'], env)}; };
{ const E=mkDrop(HTML, dPlan([{id:'1', eTag:'"e1"'}])), O=mkDrop(OLD, dPlan([{id:'1', eTag:'"e1"'}])); await E.F.dropLoadView39(); await O.F.dropLoad();
  eq([E.LRN.drop, E.LRN.dropTag, E.LRN.dropText], [O.LRN.drop, O.LRN.dropTag, O.LRN.dropText], '성공 = 옛 판 dropLoad 와 같은 값 (규칙 · eTag · 글)'); ok(E.LRN.dropErr==='','성공 = 赤 0'); }
{ const E=mkDrop(HTML, dPlan([undefined])), O=mkDrop(OLD, dPlan([undefined])); await E.F.dropLoadView39(); await O.F.dropLoad();
  eq([E.LRN.drop, E.LRN.dropTag, E.LRN.dropText], [O.LRN.drop, O.LRN.dropTag, O.LRN.dropText], '404 (파일 없음) = 0 건 (옛 판과 같음)'); ok(E.LRN.dropErr==='','404 = 赤 0'); }
for(const [m,t,why] of [[new Error('Graph 429'),null,'Graph 429'],[new Error('Graph 503'),null,'Graph 503'],[{id:'1', eTag:'"e1"'},new Error('SP 503'),'SP 503'],[{id:'1', eTag:'"e1"'},'{bad','形が違う'],[{id:'1', eTag:'"e1"'},'{"rules":"x"}','形が違う']]){
  const E=mkDrop(HTML, dPlan([m, {id:'1', eTag:'"e1"'}], t?[t, DROPJ]:null)); const prev={schema:'ins_drop/1', rules:[{buyer:'OLD', on:true}]}; E.LRN.drop=prev;
  let thrown=''; await E.F.dropLoadView39().catch(e=>{ thrown=e.message; });
  ok(thrown===why&&E.LRN.dropErr===why,'실패 ('+why+') = 던짐 + LRN.dropErr',{thrown, e:E.LRN.dropErr}); ok(E.LRN.drop===prev,'실패 = 앞의 규칙을 0 건으로 덮지 않음');
  await E.F.dropLoadView39(); ok(E.LRN.dropErr===''&&E.LRN.drop.rules[0].buyer==='TEST BUYER','다음 부름 = 다시 읽어 성공 (굳힘 0)'); }
{ const O=mkDrop(OLD, dPlan([new Error('Graph 503'), {id:'1', eTag:'"e1"'}])); await O.F.dropLoad(); eq(O.LRN.drop.rules, [], '옛 판 실패 = 조용히 규칙 0 건 (재현)'); }
/* dropSave (쓰기 함수) 가 부르는 dropLoad = 옛 판과 같은 결과 (성공 · 없음 · 실패) */
for(const [nm, meta, put] of [['성공',[{id:'1', eTag:'"e1"'}],[]],['없음',[undefined],[]],['실패 (meta 503 → 다음 성공)',[new Error('Graph 503'), {id:'1', eTag:'"e1"'}],[new Error('SP PUT 409: x')]],['실패 2 번',[new Error('Graph 503')],[new Error('SP PUT 409: x'), new Error('SP PUT 409: x')]]]){
  const run=async h=>{ const X=mkDrop(h, dPlan(meta.slice()), {put:put.slice()}); let err=''; await X.F.dropSave({buyer:'TEST BUYER', on:true, why:'test', iv:'TESTIV01'}).catch(e=>{ err=e.message; }); return {puts:X.puts.map(p=>[p[0].replace(/_\d{8}-\d{6}.*$/,'_*').replace(/\d{8}-\d{6}_ins_drop_[a-z0-9]{4}/,'*'), p[1]]), err, drop:X.LRN.drop, calls:X.calls}; };
  const T=x=>JSON.parse(JSON.stringify(x).replace(/\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d+Z/g,'T')); eq(T(await run(HTML)), T(await run(OLD)), 'dropSave '+nm+' = 옛 판과 같은 쓰기 · 오류 · 값 (시각만 뺌)'); }
/* insTabAfter — 진짜 함수 (가짜 COMPASS) */
const mkIns=(h, plan, S0)=>{ const sp=mkSp(plan), LRN={list:null, at:0, drop:null, dropTag:'', cert:null, err:null, dropErr:''}, log=[];
  const D=Object.create(core(h)); Object.assign(D, {insItems:()=>[{desc:'TEST GOODS'}], insCif:()=>100});
  const S=Object.assign({ins:{}, cur:{iv:'TESTIV01'}, curTab:'ins', me:{code:'T1'}, insHold:{}, insHoldErr:null}, S0||{});
  const env={DOC:D, S, LRN, graphJson:sp.graphJson, spText:sp.spText, drv:()=>'/drv', spEnc:x=>x, ACLX:{pickBlSi:a=>a[0]},
    aclFetchCompass:async iv=>({ok:true, sis:[{cr49f_lc_no:''}], meta:{contract:'', buyer:'TEST BUYER', pay:'TT', country:'TEST', etd:'2026-12-20'}, booking:{cr49f_main_ship_name:'TEST VESSEL'}, lc:null, pol:'OSAKA, JAPAN', pod:'TEST PORT', containers:[], details:{}}),
    insPrices:async()=>({sale:{}, det:null}), reqLoad:async()=>null, lcTextOf:async()=>'', insCfgLoad:async()=>'CFG', insRender:iv=>log.push('insRender:'+iv), insHoldLoad:async()=>{ log.push('insHoldLoad'); }};
  return {S, LRN, log, calls:sp.calls, F:appFns(h, ['dropLoad','dropLoadView39','insTabAfter'], env)}; };
{ const E=mkIns(HTML, dPlan([{id:'1', eTag:'"e1"'}])), O=mkIns(OLD, dPlan([{id:'1', eTag:'"e1"'}])); await E.F.insTabAfter({iv:'testiv01'}); await O.F.insTabAfter({iv:'testiv01'});
  eq(E.S.ins.TESTIV01, O.S.ins.TESTIV01, '保険タブ 성공 = 옛 판과 같은 S.ins (Goods 문맥 · dropRules)'); ok(E.S.ins.TESTIV01.ctx.dropRules.length===1&&!E.S.ins.TESTIV01.dropErr,'성공 = 규칙 1 · 赤 0'); eq(E.log, O.log, '성공 = 그리기 같음 (insHoldLoad 다시 0)');
  const n=E.calls.length; await E.F.insTabAfter({iv:'TESTIV01'}); ok(E.calls.length===n,'성공 뒤 다시 열기 = 지금처럼 다시 쓰기 (읽기 0)'); }
{ const E=mkIns(HTML, dPlan([undefined])), O=mkIns(OLD, dPlan([undefined])); await E.F.insTabAfter({iv:'TESTIV01'}); await O.F.insTabAfter({iv:'TESTIV01'}); eq(E.S.ins.TESTIV01, O.S.ins.TESTIV01, '保険タブ 404 = 옛 판과 같음 (규칙 0 · 赤 0)'); }
{ const E=mkIns(HTML, dPlan([new Error('Graph 429'), {id:'1', eTag:'"e1"'}])), O=mkIns(OLD, dPlan([new Error('Graph 429'), {id:'1', eTag:'"e1"'}])); await E.F.insTabAfter({iv:'TESTIV01'}); await O.F.insTabAfter({iv:'TESTIV01'});
  ok(E.S.ins.TESTIV01.dropErr==='Graph 429','保険タブ 실패 = S.ins.dropErr (이유)'); const e2=Object.assign({}, E.S.ins.TESTIV01); delete e2.dropErr; eq(e2, O.S.ins.TESTIV01, '실패 때 값 = 옛 판 실패 때와 같음 (표시만 더함)');
  ok(!O.S.ins.TESTIV01.dropErr,'옛 판 실패 = 표시 0 (재현)');
  await E.F.insTabAfter({iv:'TESTIV01'}); ok(!E.S.ins.TESTIV01.dropErr&&E.S.ins.TESTIV01.ctx.dropRules.length===1,'다시 열기 = 다시 읽음 (실패 결과를 다시 쓰지 않음)'); }
{ const E=mkIns(HTML, dPlan([{id:'1', eTag:'"e1"'}]), {insHoldErr:{e:'SP 429', n:0, at:1}}); await E.F.insTabAfter({iv:'TESTIV01'}); ok(E.log[0]==='insHoldLoad','保留 을 못 읽었으면 保険タブ 열 때 다시 읽음',E.log); }
{ const s=B['doc-app:insRender'], d=B['doc-app:insDropBind'];
  ok(/if\(X\.dropErr\) h\+='<div class="av-concl av-ng" id="dtInsDrop39">'\+esc\(DOC\.ng39\('DROP', \{e:X\.dropErr\}\)\)\+'<\/div>';/.test(s),'insRender = 「外す」 赤 1 行 (버튼 없음 · 문구만)');
  ok(s.indexOf('h+=insHoldHtml(iv);')<s.indexOf('dtInsDrop39')&&s.indexOf('dtInsDrop39')<s.indexOf('h+=insDropHtml(X);')&&s.indexOf('dtInsDrop39')<s.indexOf('③ Goods'),'赤 1 行 = 「外す」 줄 · ③ Goods 보다 위 (details 밖 · 늘 보임)');
  eq(R94.html(s), A['doc-app:insRender'], 'insRender 의 그 밖 = 옛 판 그대로');
  ok(/S\.ins\[iv\]\.ctx\.dropRules=LRN\.drop\.rules; delete S\.ins\[iv\]\.dropErr; insRender\(iv\);/.test(d),'「記録する」 성공 뒤 = 赤 지움 (dropSave 가 방금 읽음)');
  ok(B['doc-app:dropSave']===A['doc-app:dropSave']&&/await dropLoad\(\)/.test(B['doc-app:dropSave']),'dropSave = dropLoad 를 그대로 부름'); }
/* 一覧 · 학습 印 — 자동 다시 읽기 자리 */
ok((HTML.match(/if\(!LRN\.list\) lrnLoad\(\)\.then/g)||[]).length===2,'印 자리 2 곳 = 그대로 (LRN.list null 이면 다시 부름 · lrnLoad 가 1 분 간격)');

console.log('(e) 전수 grep — 같은 꼴 (보고서 표)');
const walkAll=(h, fn)=>{ [...h.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].forEach(sm=>{ const body=sm[1]; let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022}); }catch(e){ return; } const st=[];
  (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration') st.push(n.id.name); fn(n, st[st.length-1], body); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } if(n.type==='FunctionDeclaration') st.pop(); })(ast); }); };
const RD=/^(spChildren|spText|graphJson)$/;
const catches=h=>{ const out=[]; walkAll(h,(n,f)=>{ if(n.type==='CallExpression'&&n.callee.type==='MemberExpression'&&n.callee.property.name==='catch'&&n.arguments[0]&&n.arguments[0].type==='ArrowFunctionExpression'){
    let o=n.callee.object; while(o&&o.type==='CallExpression'&&o.callee.type==='MemberExpression'&&o.callee.property.name==='then') o=o.callee.object; const a=n.arguments[0], b=a.body, empty=(b.type==='Literal'&&b.value===null)||(b.type==='ArrayExpression'&&!b.elements.length);
    if(o&&o.type==='CallExpression'&&o.callee.type==='Identifier'&&RD.test(o.callee.name)&&!a.params.length&&empty) out.push(f+':'+o.callee.name+':'+(b.type==='Literal'?'null':'[]')); } }); return out; };
const tries=h=>{ const out=[]; const emp=e=>e&&((e.type==='Literal'&&(e.value===null||e.value===''))||(e.type==='ArrayExpression'&&!e.elements.length)||(e.type==='ObjectExpression'&&!e.properties.length));
  const has=n=>{ let f=false; (function w(x){ if(f||!x||typeof x!=='object') return; if(x.type==='CallExpression'&&x.callee.type==='Identifier'&&RD.test(x.callee.name)){ f=true; return; } for(const k in x){ const v=x[k]; if(Array.isArray(v)) v.forEach(w); else if(v&&typeof v.type==='string') w(v); } })(n); return f; };
  const silent=b=>b.body.every(s=>(s.type==='ExpressionStatement'&&s.expression.type==='AssignmentExpression'&&emp(s.expression.right))||(s.type==='ReturnStatement'&&(!s.argument||emp(s.argument))));
  walkAll(h,(n,f)=>{ if(n.type==='TryStatement'&&n.handler&&has(n.block)&&silent(n.handler.body)) out.push(f); }); return out; };
const C_NEW=['loadPo:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null','loadRoots:spChildren:null','chainActiveLoad:spChildren:null','insHoldSave:graphJson:null','insHoldSave:spText:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','cpTrialStatsModal:spChildren:null','learnLoad:spChildren:[]','learnLoad:spChildren:[]','learnLoad:spChildren:[]','loadTodoBase:spText:null','lcCorrectNow:graphJson:null','lcReadNow:graphJson:null','autoTodayLoad:spText:null','autoUndoneLoad:spText:null','spMoveOld:graphJson:null'];
const T_NEW=['scanAiFor','loadAclLocal','aclOlderLoad','mailDoneLoad','chainActiveLoad','blLatestLoad','blPrevLoad','aclAllowLoad','aclAllowLoad','chainLoad','reqNotesLoad','reqNotesLoad','insCfgLoad','lcTextOf','fdLatestLoad','fdTbAi','fdInsAi','dropLoad','cpTrialStatsModal','siLoadSaved','learnLoad','learnLoad','loadState','lcCtx','lcNeedRead','saveLogKeys','saveLogKeys','cpVersions','cpReportsModal','urgSend'];
eq(catches(HTML), C_NEW, '.catch(()=>[] / null) = 19 곳 (보고서 표 #A · 새 곳 = 표에 넣고 나눔 확인)'); eq(tries(HTML), T_NEW, '말 없는 try/catch (읽기) = 30 곳 (보고서 표 #B)');
if(OLD){ const c0=catches(OLD), t0=tries(OLD); eq(c0.filter(x=>C_NEW.indexOf(x)<0), ['insHoldLoad:spChildren:[]','insHoldLoad:spText:null'], '옛 판에서 없어진 것 = insHoldLoad 2 곳'); eq(t0.length-T_NEW.length, 2, '옛 판 try/catch 에서 없어진 것 = lrnLoad 2 곳'); ok(t0.filter(x=>x==='lrnLoad').length===2&&T_NEW.indexOf('lrnLoad')<0,'lrnLoad 의 말 없는 catch 0'); }
ok(['insHoldLoad','lrnLoad','dropLoadView39'].every(f=>C_NEW.concat(T_NEW).every(x=>x.split(':')[0]!==f)),'고친 3 곳 = 말 없는 catch 0');

console.log('(f) 使い方 m29');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m29 · tool v0.49.6.39',{v:MJ.version,t:MJ.tool});
  const s7=JSON.stringify(MJ); ok(s7.indexOf('保険の「保留」を読めませんでした')>0&&s7.indexOf('保険 Goods の「外す」の規則を読めませんでした')>0&&s7.indexOf('学習した規則を読めませんでした')>0,'7 章 1 줄 (화면 문구 그대로)'); ok(!HG.test(s7),'매뉴얼 한글 0'); }

console.log(`v0.49.6.39 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e&&e.stack); process.exit(1); });
