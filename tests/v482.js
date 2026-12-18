/* v0.48.2 시험 (지시서 D-00 R9 · 결정 #16) — 가짜 거래처 (example.test · TEST) · 네트워크 없음 · Graph 호출 0. node v482.js [html]
   ACL 自動 下書き (N80 ①): 담당 비교 = 코드끼리 (S.docStaff[IV 코드] === S.me.code · 「自分の担当」 과 같은 방식) · 기본 = 끔 · 새 키 doc_tool_acl_autodraft_v482 (옛 키 v40 안 읽음)
   (a) 끔 = 전원 0 (b) 옛 키만 '1' = 0 (c) 켬 · 담당 본인 = 그 담당 IV 만 · 5 건까지 (d) 補助 = 0 (e) 다른 담당 = 0 (f) S.me.code 빈칸 = 0 (g) CUT late · 이미 下書き · c.ref = 0
   mailDraftBuild · mail30Auto = 가짜 (만들려고 한 IV 목록만 셈) · 바뀐 함수 = aclAutoDraftRun 만 (v0.48.1 8cf4e77 기준) · 쓰기 함수 그대로
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=fs.readFileSync(HFILE,'utf8'), HTML0=HTML;   // HTML0 = 원문 · 문자 대조만 r13 으로 v0.48.2 꼴
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const X=require('./fake');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});

console.log('버전 · 푸터 · 키');
ok(/<title>LEENAI D-00 書類ツール v0\.(?:48\.(?:[2-9]|[1-9]\d+)|49(?:\.\d+){1,2})<\/title>/.test(HTML)&&(HTML.match(/version:'0\.(?:48\.(?:[2-9]|[1-9]\d+)|49(?:\.\d+){1,2})'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.48.2 이상 (title · CFG 1 곳) · 푸터 (v0.48.3 R13)');
ok(DOC.V40A.AUTO_KEY==='doc_tool_acl_autodraft_v482','AUTO_KEY = doc_tool_acl_autodraft_v482',DOC.V40A.AUTO_KEY);
ok(HTML.indexOf("'doc_tool_acl_autodraft_v40'")<0,'옛 키 doc_tool_acl_autodraft_v40 을 읽는 곳 0');

/* 화면 코드에서 lsGet · aclAutoOn · aclAutoDraftRun 원문을 그대로 떼어 가짜 세계에서 돌림 */
const lineOf=re=>{ const m=HTML.match(re); return m?m[0]:''; };
const LSGET=lineOf(/^const lsGet = .*$/m), ON=lineOf(/^const aclAutoOn = .*$/m);
const RUN=(()=>{ const i=HTML.indexOf('async function aclAutoDraftRun('); const j=HTML.indexOf('\n/* ',i); return i<0?'':HTML.slice(i,j); })();
ok(!!LSGET&&!!ON&&/finally\{ S\.aclAutoBusy=false;/.test(RUN),'원문 떼기 (lsGet · aclAutoOn · aclAutoDraftRun)');
ok(/lsGet\(DOC\.V40A\.AUTO_KEY,'0'\)==='1'/.test(ON),"aclAutoOn = 저장값이 '1' 일 때만 켬 (기본 '0')",ON);
ok(/if\(!S\.me\|\|!S\.me\.code\|\|S\.docStaff\[DOC\.ivCode\(iv\)\]!==S\.me\.code\) continue;/.test(RUN)&&!/indexOf\(me\.name\)/.test(RUN),'담당 비교 = 코드끼리 (이름 비교 0)');
const make=new Function('DOC','S','MAILD','ivRow','mailMe','mailDraftBuild','mail30Auto','localStorage','toast','render', LSGET+'\n'+ON+'\n'+RUN+'\nreturn {aclAutoOn, aclAutoDraftRun};');

const TODAY=new Date(), iso=n=>{ const d=new Date(TODAY.getTime()+n*864e5); return d.toISOString().slice(0,10); };
const FM='2026-12-01T00:00:00Z';
/* 가짜 Invoice — IV 코드 ST = STAFF_A · ES = STAFF_B · XX = 담당 빈칸 (가짜 번호 TST · TES · XXX + 2699) */
const bk=(iv,o)=>Object.assign({cr49f_invoice_no:iv, cr49f_cy_cut:iso(3), _acl:{fresh:true, s:'diff', ref:false, pick:{f:{lastModified:FM}}}},o||{});
const STAFF=[{code:'STAFF_A',name_ja:'山田 太郎',email:'a@example.test'},{code:'STAFF_B',name_ja:'佐藤 花子',email:'b@example.test'},{code:'STAFF_H',name_ja:'補助 一郎',email:'h@example.test',doc_role:'書類補助'},{code:'BOSS',name_ja:'管理 者',email:'boss@example.test',portal_admin:true}];
const DS={ST:'STAFF_A', ES:'STAFF_B', XX:''};
async function run({ls={}, me, bks, done={}}){
  const store=Object.assign({},ls), tried=[], toasts=[];
  const S={bk:bks, docStaff:DS, staff:STAFF, me:me||{code:'',name:'',admin:false}, aclAutoBusy:false};
  const env=make(DOC, S, {done, loaded:true}, b=>({iv:b.cr49f_invoice_no, cells:{acl:b._acl}}),
    ()=>{ const r=STAFF.find(x=>x.code===S.me.code)||{}; return {name:r.name_ja||'', email:r.email||''}; },
    async(iv,kind)=>({iv, kind, to:['fwd@example.test']}),
    async d=>{ tried.push(d.iv); return true; },
    {getItem:k=>Object.prototype.hasOwnProperty.call(store,k)?store[k]:null, setItem:(k,v)=>{ store[k]=String(v); }},
    (m,t)=>toasts.push(m), ()=>{});
  await env.aclAutoDraftRun(); return {tried, toasts, on:env.aclAutoOn()};
}
const meOf=c=>DOC.meOf((STAFF.find(x=>x.code===c)||{}).email, STAFF);
const AA=n=>Array.from({length:n},(_,i)=>bk('TST2699-'+String(i+1).padStart(2,'0')));
const MIX=[...AA(7), bk('TES2699-01'), bk('TES2699-02'), bk('XXX2699-01')];
const ON1={doc_tool_acl_autodraft_v482:'1'};

console.log('(a) 끔 (저장값 없음)');
for(const c of ['STAFF_A','STAFF_B','STAFF_H','BOSS']){ const r=await run({me:meOf(c), bks:MIX}); ok(!r.on&&r.tried.length===0&&!r.toasts.length,'(a) 저장값 없음 = 끔 · 0 건 — '+c,r); }
{ const r=await run({ls:{doc_tool_acl_autodraft_v482:'0'}, me:meOf('STAFF_A'), bks:MIX}); ok(!r.on&&r.tried.length===0,"(a) 새 키 '0' = 0 건",r); }
{ const r=await run({ls:{doc_tool_acl_autodraft_v482:'true'}, me:meOf('STAFF_A'), bks:MIX}); ok(!r.on&&r.tried.length===0,"(a) 새 키 '1' 이 아닌 값 = 끔",r); }

console.log('(b) 옛 키만 1');
{ const r=await run({ls:{doc_tool_acl_autodraft_v40:'1'}, me:meOf('STAFF_A'), bks:MIX}); ok(!r.on&&r.tried.length===0,"(b) 옛 키 doc_tool_acl_autodraft_v40 = '1' 만 = 0 건",r); }

console.log('(c) 켬 · 담당 본인');
{ const r=await run({ls:ON1, me:meOf('STAFF_A'), bks:MIX}); eq(r.tried,['TST2699-01','TST2699-02','TST2699-03','TST2699-04','TST2699-05'],'(c) STAFF_A = ST 만 · 한 번 5 건까지');
  ok(r.toasts.length===1&&/5 件/.test(r.toasts[0]),'(c) 알림 1 번 (5 件)',r.toasts); }
{ const r=await run({ls:ON1, me:meOf('STAFF_B'), bks:MIX}); eq(r.tried,['TES2699-01','TES2699-02'],'(c) STAFF_B = ES 만'); }
{ const r=await run({ls:ON1, me:meOf('STAFF_A'), bks:AA(2)}); eq(r.tried,['TST2699-01','TST2699-02'],'(c) 5 건보다 적으면 그 수만'); }

console.log('(d) 켬 · 補助');
{ const r=await run({ls:ON1, me:meOf('STAFF_H'), bks:MIX}); ok(r.tried.length===0,'(d) 補助 (書類補助) = 0 건 (모든 담당 일을 보지만 자동 下書き 은 담당 본인만)',r); }
{ const r=await run({ls:ON1, me:meOf('BOSS'), bks:MIX}); ok(r.tried.length===0,'(d) 관리자 (담당 아님) = 0 건',r); }

console.log('(e) 켬 · 다른 담당');
{ const r=await run({ls:ON1, me:meOf('STAFF_B'), bks:AA(7)}); ok(r.tried.length===0,'(e) STAFF_B · ST 만 있는 목록 = 0 건',r); }
{ const r=await run({ls:ON1, me:{code:'STAFF_A2',name:'山田 太郎',admin:false}, bks:AA(3)}); ok(r.tried.length===0,'(e) 이름이 같아도 코드가 다르면 0 건 (이름 비교 0)',r); }

console.log('(f) 켬 · S.me.code 빈칸');
{ const r=await run({ls:ON1, me:{code:'',name:'',admin:false}, bks:MIX}); ok(r.tried.length===0,'(f) S.me.code 빈칸 = 0 건 (담당 빈칸 XX 와도 맞지 않음)',r); }
{ const r=await run({ls:ON1, me:meOf('NOBODY'), bks:MIX}); ok(r.tried.length===0,'(f) 마스터에 없는 메일 (meOf → code 빈칸) = 0 건',r); }
{ const r=await run({ls:ON1, me:null, bks:MIX}); ok(r.tried.length===0,'(f) S.me 없음 = 0 건',r); }

console.log('(g) 켬 · 기존 조건 그대로');
{ const late=bk('TST2699-11',{cr49f_cy_cut:iso(-3)}), today=bk('TST2699-12',{cr49f_cy_cut:iso(0)}),
    drafted=bk('TST2699-13'), oldDraft=bk('TST2699-14'), ref=bk('TST2699-15'), dn=bk('TST2699-16'), stale=bk('TST2699-17'), noAcl=bk('TST2699-18');
  ref._acl.ref=true; dn._acl.s='done'; stale._acl.fresh=false; noAcl._acl=null;
  const done={'TST2699-13|acl':'2026-12-02T00:00:00Z', 'TST2699-14|acl':'2026-11-30T00:00:00Z'};
  const r=await run({ls:ON1, me:meOf('STAFF_A'), bks:[late,today,drafted,oldDraft,ref,dn,stale,noAcl], done});
  ok(r.tried.indexOf('TST2699-11')<0,'(g) CUT+2 부터 (late) = 0 건',r.tried);
  ok(r.tried.indexOf('TST2699-13')<0,'(g) 이 ACL 보다 뒤에 下書き 있음 = 0 건',r.tried);
  ok(r.tried.indexOf('TST2699-15')<0,'(g) c.ref (参考) = 0 건',r.tried);
  ok(r.tried.indexOf('TST2699-16')<0&&r.tried.indexOf('TST2699-17')<0&&r.tried.indexOf('TST2699-18')<0,'(g) 済 · 새 ACL 아님 · ACL 없음 = 0 건',r.tried);
  eq(r.tried,['TST2699-12','TST2699-14'],'(g) 남는 것 = CUT 당일 · 옛 ACL 에만 下書き (새 ACL) 뿐 (기존 조건 그대로)'); }
{ const r=await run({ls:ON1, me:meOf('STAFF_A'), bks:[bk('TST2699-21',{cr49f_cy_cut:iso(-3)}), bk('TST2699-22',{_acl:{fresh:true,s:'diff',ref:true,pick:null}})], done:{}}); ok(r.tried.length===0,'(g) late · ref 만 = 0 건 · 알림 0',r); }

console.log('겹쳐 돌기 0');
{ const store={...ON1}, tried=[]; const S={bk:AA(3), docStaff:DS, staff:STAFF, me:meOf('STAFF_A'), aclAutoBusy:true};
  const env=make(DOC,S,{done:{}, loaded:true},b=>({iv:b.cr49f_invoice_no,cells:{acl:b._acl}}),()=>({}),async iv=>({iv}),async d=>{ tried.push(d.iv); return true; },{getItem:k=>store[k]??null,setItem:()=>{}},()=>{},()=>{});
  await env.aclAutoDraftRun(); ok(tried.length===0,'이미 도는 중 (aclAutoBusy) = 0 건'); }

console.log('설정 창 체크박스 (가짜 세계 · 관리자) = 새 키');
{ const W=X.world(); const w=await X.page(W,{email:'boss@example.test', ls:{doc_tool_who:'all', doc_tool_acl_autodraft_v40:'1'}}); const d=w.document, ev=s=>w.eval(s);
  ok(ev('aclAutoOn()')===false,'화면: 옛 키 1 이어도 처음 = 끔');
  ev('openSettings()'); await X.sleep(5); const cb=d.getElementById('dtAclAuto');
  ok(!!cb&&cb.checked===false,'체크박스 있음 (관리자) · 처음 = 체크 없음');
  cb.checked=true; cb.dispatchEvent(new w.Event('change'));
  ok(w.localStorage.getItem('doc_tool_acl_autodraft_v482')==='1'&&w.localStorage.getItem('doc_tool_acl_autodraft_v40')==='1'&&ev('aclAutoOn()')===true,'체크 → 새 키 = 1 (옛 키는 손대지 않음) · 켬');
  cb.checked=false; cb.dispatchEvent(new w.Event('change'));
  ok(w.localStorage.getItem('doc_tool_acl_autodraft_v482')==='0'&&ev('aclAutoOn()')===false,'체크 풀기 → 새 키 = 0 · 끔');
  ok(!W.writes.some(x=>/mail|messages/i.test(JSON.stringify(x))),'쓰기 기록에 메일 · 下書き 0');
  w.close(); }
{ /* v0.48.4 (R18 · #18): 담당에게도 보임 (v484.js) — 여기서는 R18 바뀜만 되돌린 v0.48.3 꼴로 v0.48.2 의 뜻을 확인 */
  const os=require('os'); const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'v482-')), f=path.join(tmp,'r18rev.html'); fs.writeFileSync(f,require('./r18').html(HTML0));
  const W=X.world(); const w=await X.page(W,{email:'tester@example.test', html:f, ls:{doc_tool_who:'all'}}); const d=w.document;
  w.eval('openSettings()'); await X.sleep(5); ok(!d.getElementById('dtAclAuto'),'담당 (관리자 아님) 화면 = 체크박스 없음 (위치 · 문구 그대로 · v0.48.3 꼴)'); w.close(); try{ fs.rmSync(tmp,{recursive:true,force:true}); }catch(e){} }
ok(/<label class="dt-row"><input type="checkbox" id="dtAclAuto"'\+\(aclAutoOn\(\)\?' checked':''\)\+'> ACL の下書きを自動で作る（担当の Invoice · 照合済み · CUT\+1 まで · 送るのは人）<\/label>/.test(require('./r18').html(HTML0)),'체크박스 문구 · 자리 그대로 (v0.48.3 꼴 · v0.48.4 = v484.js)');

console.log('쓰기 함수 문자 대조 (v0.48.1 8cf4e77 ↔ v0.48.2)');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','8cf4e77:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const HTML=require('./r13').html(HTML0); const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(old), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined);
  ok(JSON.stringify(changed)===JSON.stringify(['doc-app:aclAutoDraftRun'])&&!gone.length&&!added.length,'바뀐 함수 = aclAutoDraftRun 만 · 새 · 없어진 함수 0',{changed,gone,added});
  const R9=require('./r9'); ok(R9.fn(B['doc-app:aclAutoDraftRun'])===A['doc-app:aclAutoDraftRun'],'aclAutoDraftRun 바뀜 = 담당 비교 1 줄뿐');
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','autoRecord','spMoveOld','blChkSave','dropSave','learnSave','mailMe','openSettings']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  const core=h=>h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1];
  ok(core(old)===R9.core(core(HTML)),'doc-core = AUTO_KEY 새 키 말고 문자 그대로');
  const strip=h=>h.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"`])\/\/[^\n]*/g,'$1');
  ok(strip(HTML).split('\n').filter(l=>/method:'PUT'/.test(l)).length===strip(old).split('\n').filter(l=>/method:'PUT'/.test(l)).length,'PUT 줄 = 전과 같음');
  const lines=(h)=>h.split('\n'); const a=lines(old), b=lines(HTML); const diff=b.map((l,i)=>l!==a[i]?i+1:0).filter(Boolean);
  ok(a.length===b.length&&diff.length===5,'바뀐 줄 = 5 (title · AUTO_KEY · aclAutoOn · 담당 비교 · CFG 판)',{diff,la:a.length,lb:b.length}); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v482 — pass '+pass+' fail '+fail:'PASS v482 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v482 — 예외',e&&e.stack||e); process.exit(1); });
