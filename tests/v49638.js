/* v0.49.6.38 시험 (지시서 D-00 R93 · REQ-28 이어서 · 결정 #52 · #20) — 가짜 값만 (TST-0001 · TESTLC0043 · example.test) · 네트워크 없음 · 쓰기 0
   (0) 판 0.49.6.38 · 푸터 ✦ · r93 으로 되돌리면 v0.49.6.37 (823ae4f) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 바뀜 0 · 바뀐 줄 한글 0
   (a) S/I 推薦 — siDeadlineApply (siDeadlineApply0 · siLineApply71 · siLcCtx): 가짜 spText 실패 1 번 → 赤 1 行 (S.siLcNg) · 값 = 옛 판 실패 때와 같음 · 「もう一度読む」 = 다시 읽어 성공 때와 같음 · 404 · 성공 = 옛 판과 같음 · 옛 판 = 알림 0 (재현)
   (b) S/I タブ 試験の行 — siTrialAppend: 실패 = 赤 1 行 + 「もう一度読む」 · S.siCp 굳힘 0 · 성공 = trialAppend 그대로 · 옛 판 = 조용히 사라짐 (재현)
   (c) 根拠の窓 — evOpen: 실패 = 赤 1 行 「L/C を読めませんでした — 少し待ってもう一度開いてください」 (「分かりません」 0) · 성공 · 404 = 옛 판과 같은 HTML
   (d) 전수 grep — readLcJson( 부르는 곳 = 10 (정의 1 + 9) · readLcJson(…).catch(()=>null) 0 · readLcJson 의 catch 가 이유 없이 null 0
   (e) 使い方 m28 (tool v0.49.6.38 · 새 줄 2)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r94').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.39 (R94): R94 바뀜 되돌림 */
const R93=require('./r93');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('823ae4f','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.38<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.38'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.38 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R93.html(HTML)===OLD,'r93 으로 되돌리면 v0.49.6.37 (823ae4f) 와 바이트 같음');
ok(!HG.test(R93.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 = 일본어)');
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:evOpen','doc-app:siDeadlineApply','doc-app:siDeadlineApply0','doc-app:siLcCtx','doc-app:siLineApply71','doc-app:siTabAfter','doc-app:siTabHtml','doc-app:siTrialAppend','doc-core:evBlocks','doc-core:evHtml'],'바뀐 함수 = 부르는 곳 4 곳 (+ siDeadlineApply · siLineApply71) · 화면 (siTabHtml · siTabAfter · evHtml · evBlocks)');
  eq(added,['doc-app:lcTextNg38','doc-app:siTrialNg38'],'새 함수 = lcTextNg38 · siTrialNg38'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(A).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraftBuild|mailDraftLog|mail30Create|graphMail|lcReadNow\w*|saveDo|ptSave|blChkRun|oblRun|aclAutoDraftRun|reqNoteSave|fdRun|fdInsAi|blChkAtt|certAdd|dropSave|blSave|blRecord|blChkSave|insSave\w*|insHold\w*|siEditField|siRun)$/.test(k));
  ok(W.length>=30,'쓰기 함수 목록 '+W.length); eq(W.filter(k=>A[k]!==B[k]),[],'쓰기 함수 ('+W.length+') 바뀜 0 (siWrite0 · siEditField · siRun 도 그대로)'); }
else ok(false,'823ae4f 을 읽지 못함');
const DOC=core(HTML), V=DOC.V49638;
ok(V&&V.SI==='L/C を読めなかったので L/C 原文合わせをしていません — 少し待って「{b}」を押してください'&&V.EV==='L/C を読めませんでした — 少し待ってもう一度開いてください'&&V.AGAIN==='もう一度読む','문구 (지시서 꼴)');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq(DOC.lcNg38('SI', V.AGAIN, 'SP 429'),'L/C を読めなかったので L/C 原文合わせをしていません — 少し待って「もう一度読む」を押してください（SP 429）','lcNg38 = 버튼 이름 + 이유');

/* ─ 가짜 _READ ─ */
const CT='TST-0001', LCF='TST-0001_LC.json', TXTP='lc_text/TST-0001.txt';
const REC=JSON.stringify({schema:'lc_read/2', contract:CT, lc:{lc_no:'TESTLC0043', pay42:'AT SIGHT', source:{lc_text:TXTP}}});
const mkSp=plan=>{ const calls=[]; return {calls, spText:async p=>{ calls.push(p); const q=plan[p]||[]; const x=q.length>1?q.shift():q[0]; if(x instanceof Error) throw x; return x===undefined?null:x; }}; };
const mkDoc=(h, log)=>{ const D=Object.create(core(h)); Object.assign(D,{ lcForEngine:j=>j.lc, lc42:lc=>lc&&lc.pay42||'', payDeadline37:t=>t,
  siDeadlineFix:(res,t)=>log.push('fix:'+t), siLcFix:(res,x)=>log.push('lcfix:'+x.lcText), siLcNo48:()=>log.push('no48'), siPay48:()=>log.push('pay48'), siLines71:(res,c)=>{ log.push('lines:'+c.lcText); return {}; } }); return D; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const src=names.filter(n=>M['doc-app:'+n]).map(n=>M['doc-app:'+n]).join('\n');
  return new Function(...K, src+'\nreturn {'+names.filter(n=>M['doc-app:'+n]).join(',')+'};')(...K.map(k=>env[k])); };
const SIF=['readLcJson','lcTextOf','lcTextNg38','siDeadlineApply','siDeadlineApply0','siLineApply71','siLcCtx'];
const mkSi=(h, plan)=>{ const log=[], sp=mkSp(plan), S={lcText:{}, siLcNg:{}}; const env={S, DOC:mkDoc(h, log), spText:sp.spText, lcOfCt:()=>({files:[{name:LCF}]}), isLcCt:()=>true, loadAclEngine:async()=>({}), siMaxLoad:async()=>{}};
  return {S, log, calls:sp.calls, F:appFns(h, SIF, env)}; };
const resOf=()=>({no:'TST-0001', at:'2026-12-16T05:00:00Z', kind:'lc', rec:{sinos:{1:{}}}});
const P_OK={['undefined/'+LCF]:[REC], [TXTP]:['LC TEXT 42C AT SIGHT']};
const plan=(lc, tx)=>({['undefined/'+LCF]:lc, [TXTP]:tx||['LC TEXT 42C AT SIGHT']});
(async()=>{
const LCK=Object.keys(mkSp({}))&&('undefined/'+LCF);
{ /* DOC.SRC.lc 의 실제 값으로 경로 맞춤 */ }
const SRC=core(HTML).SRC.lc+'/'+LCF; const fix=p=>{ const o={}; Object.keys(p).forEach(k=>{ o[k.replace('undefined/'+LCF, SRC)]=p[k]; }); return o; };

console.log('(a) S/I 推薦 — siDeadlineApply');
const okLog=['fix:AT SIGHT','lcfix:LC TEXT 42C AT SIGHT','no48','pay48','lines:LC TEXT 42C AT SIGHT'];
{ const E=mkSi(HTML, fix(plan([REC]))), r=resOf(); await E.F.siDeadlineApply(CT, r); eq(E.log, okLog, '성공 = 支払期限 · L/C 原文合わせ · 行の照合 모두'); ok(!E.S.siLcNg[CT],'성공 = 赤 0');
  const O=mkSi(OLD, fix(plan([REC]))); await O.F.siDeadlineApply(CT, resOf()); eq(E.log, O.log, '성공 = 옛 판과 같은 손질 (판정 · 값 바뀜 0)'); }
let failLog;
{ const E=mkSi(HTML, fix(plan([new Error('SP 429'), REC]))), r=resOf(); await E.F.siDeadlineApply(CT, r); failLog=E.log.slice();
  ok(E.S.siLcNg[CT]&&E.S.siLcNg[CT].e==='SP 429'&&E.S.siLcNg[CT].at===r.at,'실패 = S.siLcNg (이유 · 그 推薦의 at)',E.S.siLcNg);
  ok(E.log.indexOf('lcfix:LC TEXT 42C AT SIGHT')<0&&E.log.indexOf('fix:AT SIGHT')<0,'실패 = L/C 원문 맞춤 안 함 (값 = 옛 판 실패 때와 같음)',E.log);
  const O=mkSi(OLD, fix(plan([new Error('SP 429'), REC]))); await O.F.siDeadlineApply(CT, resOf()); eq(E.log, O.log, '실패 때 값 = 옛 판 실패 때와 같음 (표시만 더함)');
  E.log.length=0; await E.F.siDeadlineApply(CT, r); eq(E.log, okLog, '「もう一度読む」 = 다시 읽어 성공 때와 같은 손질 (굳힘 0)'); ok(!E.S.siLcNg[CT],'읽은 뒤 赤 지움'); }
{ const E=mkSi(HTML, fix(plan([REC], [new Error('SP 503'), 'LC TEXT 42C AT SIGHT']))), r=resOf(); await E.F.siDeadlineApply(CT, r);
  ok(E.S.siLcNg[CT]&&E.S.siLcNg[CT].e==='L/C 原文','L/C 원문 (lc_text) 읽기 실패 = 赤 (「L/C 原文」)',E.S.siLcNg);
  const O=mkSi(OLD, fix(plan([REC], [new Error('SP 503'), 'LC TEXT 42C AT SIGHT']))); await O.F.siDeadlineApply(CT, resOf()); eq(E.log, O.log, 'lc_text 실패 때 값 = 옛 판과 같음'); }
{ const E=mkSi(HTML, fix(plan([null]))), r=resOf(); await E.F.siDeadlineApply(CT, r); ok(!E.S.siLcNg[CT],'404 (_READ 없음) = 赤 0 (지금처럼)');
  const O=mkSi(OLD, fix(plan([null]))); await O.F.siDeadlineApply(CT, resOf()); eq(E.log, O.log, '404 = 옛 판과 같음'); }
{ const E=mkSi(HTML, fix(plan(['{"schema":"other"}']))); await E.F.siDeadlineApply(CT, resOf()); ok(E.S.siLcNg[CT]&&/形が違う/.test(E.S.siLcNg[CT].e),'_READ 형 다름 = 읽기 실패 (赤)'); }
{ const O=mkSi(OLD, fix(plan([new Error('SP 429'), REC]))); await O.F.siDeadlineApply(CT, resOf()); ok(!Object.keys(O.S.siLcNg).length&&O.log.indexOf('fix:AT SIGHT')<0,'옛 판 실패 = 손질 빠짐 · 알림 0 (재현)'); }
{ const E=mkSi(HTML, fix(plan([new Error('SP 429'), REC]))); const x=await E.F.siLcCtx(CT); ok(x===null,'siLcCtx(id) (ng 없음 · siWrite0 · siEditField) = 실패 때 null (옛 판과 같음)');
  const y=await E.F.siLcCtx(CT); ok(y&&y.lc.lc_no==='TESTLC0043'&&y.lcText==='LC TEXT 42C AT SIGHT','siLcCtx 2 번째 = 다시 읽음 (굳힘 0)'); }
{ const E=mkSi(HTML, fix(plan([REC]))), O=mkSi(OLD, fix(plan([REC]))); eq(await E.F.siLcCtx(CT), await O.F.siLcCtx(CT), 'siLcCtx 성공 = 옛 판과 같은 값'); }
{ const s=B['doc-app:siTabHtml'], a=B['doc-app:siTabAfter'];
  ok(/S\.siLcNg\[id\]/.test(s)&&/ng38\.at===res\.at/.test(s)&&/DOC\.lcNg38\('SI', DOC\.V49638\.AGAIN/.test(s)&&/id="dtSiLcAgain38">'\+esc\(DOC\.V49638\.AGAIN\)/.test(s),'推薦 화면 = 赤 1 行 + 「もう一度読む」 버튼 (실제로 그림 · 그 推薦에만)');
  ok(/remLine\+lcNg38h\+fixHead\+/.test(s),'赤 1 行 = 표 · 「COMPASS に書き込む」 보다 위');
  ok(/\$\('dtSiLcAgain38'\)/.test(a)&&/await siDeadlineApply\(id, res\)/.test(a)&&!/siRun\(id\)\s*;\s*\}\s*;\s*\/\* v0\.49\.6\.38/.test(a),'「もう一度読む」 = siDeadlineApply 다시 (AI 0 · 쓰기 0)');
  ok(/S\.siLcNg=\{\}/.test(HTML),'S.siLcNg 초기값'); }

console.log('(b) S/I タブ 試験の行 — siTrialAppend');
const mkTrial=(h, plan)=>{ const sp=mkSp(plan), S={lcText:{}, siLcNg:{}, ct:{[CT]:{cr49f_sale_contract_no:'TST-0001'}}, sis:{[CT]:[{crcf9_sino:1, cr49f_s_iid:'s1'}]}, siCp:{[CT]:'KEEP'}, siCur:{}, siRec:{}, cur:{id:CT}, curTab:'si'}, out={trial:[], boxes:[]};
  const root={querySelectorAll:()=>[], querySelector:()=>null, appendChild:d=>out.boxes.push(d)};
  const document={createElement:()=>({attrs:{}, setAttribute(k,v){ this.attrs[k]=v; }, innerHTML:'', querySelector(){ return this._b||(this._b={onclick:null}); }, remove(){ this.gone=true; }})};
  const env={S, DOC:Object.assign(Object.create(core(h)),{lcForEngine:j=>j.lc}), spText:sp.spText, lcOfCt:()=>({files:[{name:LCF}]}), isLcCt:()=>true, loadAclEngine:async()=>({siCheck:()=>[{label:'CP', cp:'CP-T1', status:'OK'}]}), cpLoad:async()=>({rows:[{id:'CP-T1', stages:['S/I'], engine_key:'si:x'}]}),
    ctRow:()=>({country:'TESTLAND'}), $:()=>root, trialAppend:(r,items)=>out.trial.push(items.length), renderCt:()=>{}, siFixDeadline:()=>{}, esc:s=>String(s), document};
  return {S, out, F:appFns(h, ['readLcJson','lcTextOf','lcTextNg38','siTrialAppend','siTrialNg38'], env)}; };
{ const E=mkTrial(HTML, fix(plan([REC]))); await E.F.siTrialAppend({id:CT}); ok(E.out.trial.length===1&&E.out.boxes.length===0,'성공 = trialAppend (지금처럼) · 赤 0'); }
{ const E=mkTrial(HTML, fix(plan([new Error('Failed to fetch'), REC]))); await E.F.siTrialAppend({id:CT}); const d=E.out.boxes[0];
  ok(E.out.trial.length===0&&d&&/L\/C を読めなかったので 試験の行を出していません — 少し待って「もう一度読む」を押してください（Failed to fetch）/.test(d.innerHTML)&&/data-sitrial38>もう一度読む<\/button>/.test(d.innerHTML)&&d.attrs['data-trialbox']==='S/I|TST-0001','실패 = 試験の行 자리에 赤 1 行 + 「もう一度読む」 (같은 tag = 1 개)',d&&d.innerHTML);
  ok(E.S.siCp[CT]==='KEEP','실패 = S.siCp 그대로 (굳힘 0)');
  d._b.onclick(); await new Promise(r=>setTimeout(r,10)); ok(d.gone&&E.out.trial.length===1,'「もう一度読む」 = 赤 지우고 다시 읽어 試験の行'); }
{ const E=mkTrial(HTML, fix(plan([REC], [new Error('SP 503')]))); await E.F.siTrialAppend({id:CT}); ok(E.out.trial.length===0&&E.out.boxes.length===1&&/（L\/C 原文）/.test(E.out.boxes[0].innerHTML),'lc_text 실패 = 赤 (빈 글로 試験 0)',{t:E.out.trial,b:E.out.boxes.map(x=>x.innerHTML)}); }
{ const E=mkTrial(HTML, fix(plan([null]))); await E.F.siTrialAppend({id:CT}); ok(E.out.trial.length===0&&E.out.boxes.length===0,'404 = 지금처럼 (아무것도 안 냄)'); }
{ const E=mkTrial(HTML, fix(plan([new Error('SP 429')]))); E.S.curTab='lc'; await E.F.siTrialAppend({id:CT}); ok(E.out.boxes.length===0,'다른 탭 = 그리지 않음'); }
{ const E=mkTrial(OLD, fix(plan([new Error('Failed to fetch'), REC]))); await E.F.siTrialAppend({id:CT}); ok(E.out.trial.length===0&&E.out.boxes.length===0,'옛 판 실패 = 試験の行 조용히 사라짐 (재현)'); }

console.log('(c) 根拠の窓 — evOpen');
const mkEv=(h, plan)=>{ const sp=mkSp(plan), html=[]; const D=Object.create(core(h)); D.siLcDiffs=()=>[{key:'consignee', label:'Consignee', lc:'TEST BANK EXAMPLE', doc:'TEST BNK EXAMPLE'}];
  const box={querySelectorAll:()=>[]}, S={bk:[{cr49f_invoice_no:'TST2612-01', _cr49f_sale_contract_id_value:CT}], extraBk:[], aclAllow:null, folders:{}, lcText:{}};
  const env={S, DOC:D, spText:sp.spText, lcOfCt:()=>({files:[{name:LCF}], no:'TESTLC0043'}), aclOf:()=>({result:{file:'x/TST2612-01_ACL.pdf', meta:{}}}), modal:x=>html.push(x), $:k=>k==='dtModal'?{hidden:false}:box,
    openLcOriginal:()=>{}, closeModal:()=>{}, openCt:async()=>{}, toast:()=>{}};
  return {html, F:appFns(h, ['readLcJson','evOpen'], env)}; };
const REC2=JSON.stringify({schema:'lc_read/2', contract:CT, lc:{lc_no:'TESTLC0043', doc_requirements:null}});
{ const E=mkEv(HTML, fix(plan([new Error('SP 429')]))); await E.F.evOpen('TST2612-01','si'); const h=E.html[E.html.length-1];
  ok(/id="dtEvLc38">L\/C を読めませんでした — 少し待ってもう一度開いてください（SP 429）/.test(h),'실패 = 窓 위 赤 1 行 (이유)',h.slice(0,400));
  ok(h.indexOf(DOC.V4942.LC_UNK)<0,'실패 = 「分かりません」 줄 0 (다르게 보임)'); ok(h.indexOf('dtEvLc38')<h.indexOf('v4942-ev'),'赤 = 欄 보다 위'); }
{ const E=mkEv(HTML, fix(plan([REC2]))), O=mkEv(OLD, fix(plan([REC2]))); await E.F.evOpen('TST2612-01','si'); await O.F.evOpen('TST2612-01','si'); eq(E.html, O.html, '성공 = 옛 판과 같은 HTML'); ok(E.html[1].indexOf('dtEvLc38')<0,'성공 = 赤 0'); }
{ const E=mkEv(HTML, fix(plan([null]))), O=mkEv(OLD, fix(plan([null]))); await E.F.evOpen('TST2612-01','si'); await O.F.evOpen('TST2612-01','si'); eq(E.html, O.html, '404 = 옛 판과 같은 HTML (「分かりません」 그대로)'); ok(E.html[1].indexOf(DOC.V4942.LC_UNK)>0,'404 = 「分かりません」 줄'); }
{ const O=mkEv(OLD, fix(plan([new Error('SP 429')]))); await O.F.evOpen('TST2612-01','si'); ok(O.html[1].indexOf(DOC.V4942.LC_UNK)>0&&O.html[1].indexOf('読めません')<0,'옛 판 실패 = 「分かりません」 과 같게 보임 (재현)'); }

console.log('(d) 전수 grep');
const calls=[...HTML.matchAll(/readLcJson\(/g)].length; ok(calls===10,'readLcJson( = 10 곳 (정의 1 + 부르는 곳 9 · 보고서 표와 같은 수)',calls);
ok(!/readLcJson\([^()]*\)\.catch\(\(\)=>null\)/.test(HTML),'readLcJson(…).catch(()=>null) = 0');
ok(!/readLcJson\([^;]*catch\(e\)\{\s*rd=null;\s*\}/.test(HTML),'readLcJson 뒤 catch(e){ rd=null; } (이유 없이) = 0');
{ const M=B; const who=Object.keys(M).filter(k=>/^doc-app:/.test(k)&&/readLcJson\(/.test(M[k])&&k!=='doc-app:readLcJson').map(k=>k.slice(8)).sort();
  eq(who,['evOpen','gcRun','lcSumLoad','openLcOriginal','presLoad','siDeadlineApply0','siLcCtx','siTrialAppend','siTtRecommend'], '부르는 함수 9 = 보고서 표 (빠짐 0)'); console.log('   부르는 함수:', who.join(' · ')); }
ok(OLD&&[...OLD.matchAll(/readLcJson\([^()]*\)\.catch\(\(\)=>null\)/g)].length===3,'옛 판 = .catch(()=>null) 3 곳 (재현 · siTrialAppend · siDeadlineApply0 · siLcCtx)');

console.log('(e) 使い方');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), t=JSON.stringify(MJ);
  ok((MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m28 · tool v0.49.6.38',[MJ.version,MJ.tool]);
  ok(t.indexOf('L/C を読めなかったので L/C 原文合わせをしていません')>0&&t.indexOf('L/C を読めませんでした — 少し待ってもう一度開いてください')>0&&t.indexOf('試験の行を出していません')>0,'새 줄 (4 章 · 3-1)'); ok(!HG.test(t),'manual 한글 0'); }

console.log('v49638 pass', pass, 'fail', fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외', e.stack); process.exit(1); });
