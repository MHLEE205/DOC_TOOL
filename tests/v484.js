/* v0.48.4 시험 (지시서 D-00 R18 · 결정 #17 · #18 「C」) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0 (aclAutoDraftRun = 가짜로 바꿔 셈). node v484.js [html]
   ACL 自動 下書き 스위치 (dtAclAuto) 를 담당 본인 설정 창에도:
   (a) 담당 (docStaff 에 코드 있음) = 체크박스 1 개 · 기본 해제 (b) 補助 · 다른 직원 = 안 보임 (c) 관리자 = 보임 · dtAclAuto id = 문서에 1 개
   (d) 켜면 doc_tool_acl_autodraft_v482 = '1' + aclAutoDraftRun 1 번 · 끄면 '0' + 0 번 (e) 글자 12 px 이상 · 일본어만 (가로 넘침 = Chromium 화면 시험 · relay staged\R18)
   바뀐 함수 = openSettings 만 (v0.48.3 5f508df 기준) · aclAutoOn · aclAutoDraftRun · 쓰기 함수 · doc-core 문자 그대로
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r21').html(fs.readFileSync(HFILE,'utf8'));   // v0.48.5 (R21): 詳細画面 위 띠 · 印の順 · 판만 되돌린 v0.48.4 꼴로 봄 (새 줄 = v485.js)
const X=require('./fake'), R18=require('./r18');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5f508df:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const TITLE='ACL の下書き（自動）', TEXT='新しい ACL が届いたら、Outlook の下書きに自動で作る（自分の担当の Invoice だけ · 送るのは自分で確認してから）', KEY='doc_tool_acl_autodraft_v482';
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/;

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.4<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.4'/g)||[]).length===1,'버전 0.48.4 (title · CFG 1 곳)');
ok((HTML.match(/✦ Powered by LEENAI Automation System/g)||[]).length>=1,'푸터 ✦');

console.log('소스');
const src=(()=>{ const i=HTML.indexOf('function openSettings('); return HTML.slice(i,HTML.indexOf('\nfunction ',i+10)); })();
eq((HTML.match(/id="dtAclAuto"/g)||[]).length,1,'(c) 파일 전체 id="dtAclAuto" = 1 곳');
const line=HTML.split('\n').find(l=>l.indexOf('id="dtAclAuto"')>=0)||'';
ok(line.indexOf("((S.me.admin||(S.me.code&&Object.values(S.docStaff||{}).includes(S.me.code)))?")===4,'조건 = 管理者 또는 담당 (docStaff 값에 내 코드 · 빈 코드 = 아님)',line.slice(0,140));
ok(line.indexOf('>'+TITLE+'</div>')>0&&line.indexOf('> '+TEXT+'</label>')>0&&line.indexOf('<label class="dt-row dt-chk"')>0,'제목 · 체크 문구 = 지시서 그대로 · label.dt-chk');
const iE=src.indexOf('ETD の既定の範囲'), iA=src.indexOf('id="dtAclAuto"'), iS=src.indexOf('保存の入口（管理者）');
ok(iE>0&&iE<iA&&iA<iS,'위치 = ETD の既定の範囲 다음 · 管理者 블록 위',{iE,iA,iS});
ok(!HANGUL.test(TITLE+TEXT),'(e) 제목 · 문구 = 한글 0');
const oc=HTML.split('\n').filter(l=>l.indexOf("$('dtAclAuto').onchange")>=0);
ok(oc.length===1&&oc[0].indexOf("lsSet(DOC.V40A.AUTO_KEY,$('dtAclAuto').checked?'1':'0'); if($('dtAclAuto').checked) aclAutoDraftRun().catch(()=>{});")>=0,'onchange = 저장 그대로 + 켰을 때만 aclAutoDraftRun',oc);

console.log('가짜 화면 (a) ~ (e)');
const W0=()=>{ const W=X.world(); W.staff.push({code:'STAFF_H',name_ja:'補助 一郎',email:'h@example.test',active:true,portal_admin:false,doc_role:'書類補助'},{code:'STAFF_C',name_ja:'営業 次郎',email:'c@example.test',active:true,portal_admin:false}); return W; };
const open=async(email,ls)=>{ const W=W0(); const w=await X.page(W,{email, ls:Object.assign({doc_tool_who:'all'},ls||{})}); w.eval('openSettings()'); await X.sleep(5); return {w,W,d:w.document}; };
for(const [email,who] of [['tester@example.test','담당 STAFF_A'],['b@example.test','담당 STAFF_B']]){ const {w,W,d}=await open(email);
  const cbs=d.querySelectorAll('#dtModalBox #dtAclAuto');
  ok(cbs.length===1&&cbs[0].type==='checkbox'&&!cbs[0].checked,'(a) '+who+' = 체크박스 1 개 · 기본 해제',{n:cbs.length});
  ok(w.localStorage.getItem(KEY)===null,'(a) '+who+' 저장값 없음 (기본 = 끔)');
  const lab=cbs[0]&&cbs[0].closest('label'); ok(!!lab&&lab.classList.contains('dt-chk')&&lab.textContent.trim()===TEXT,'(a) '+who+' 문구 · dt-chk');
  ok(d.getElementById('dtModalBox').textContent.indexOf(TITLE)>=0,'(a) '+who+' 제목 보임');
  ok(!d.getElementById('dtSvTest')&&!d.getElementById('dtNoReq'),'(a) '+who+' 管理者 줄은 그대로 안 보임');
  w.close(); }
for(const [email,who] of [['h@example.test','補助 STAFF_H'],['c@example.test','다른 직원 STAFF_C'],['nobody@example.test','마스터에 없는 사람']]){ const {w,d}=await open(email);
  ok(!d.getElementById('dtAclAuto')&&d.getElementById('dtModalBox').textContent.indexOf(TITLE)<0&&d.getElementById('dtModalBox').innerHTML.length>0,'(b) '+who+' = 안 보임'); w.close(); }
{ const {w,W,d}=await open('boss@example.test');
  ok(d.querySelectorAll('[id="dtAclAuto"]').length===1,'(c) 管理者 = 보임 · 문서 안 dtAclAuto = 1 개');
  ok(!!d.getElementById('dtNoReq')&&!!d.getElementById('dtSvTest'),'(c) 管理者 줄 (dtNoReq · dtSvTest) 그대로');
  w.close(); }

console.log('(d) 켜기 · 끄기');
{ const {w,W,d}=await open('tester@example.test'); let calls=0; w.eval('aclAutoDraftRun=async function(){ window.__aclRun=(window.__aclRun||0)+1; }; mailDoneLoad=async function(){}');   /* v0.49.6.69 (R96H): 켬 = 下書き記録 (mailDoneLoad) 을 읽고 나서 → 가짜 · 한 박자 기다림 */
  const cb=()=>d.getElementById('dtAclAuto');
  cb().click(); await X.sleep(5); calls=w.__aclRun||0;
  ok(cb().checked&&w.localStorage.getItem(KEY)==='1'&&calls===1,"(d) 켬 → '1' · aclAutoDraftRun 1 번",{ls:w.localStorage.getItem(KEY),calls});
  ok(w.eval('aclAutoOn()')===true,'(d) 켬 → aclAutoOn() = true');
  cb().click(); await X.sleep(5); calls=w.__aclRun||0;
  ok(!cb().checked&&w.localStorage.getItem(KEY)==='0'&&calls===1,"(d) 끔 → '0' · 더 부름 0 번",{ls:w.localStorage.getItem(KEY),calls});
  cb().closest('label').click(); await X.sleep(5); ok(cb().checked&&w.localStorage.getItem(KEY)==='1'&&(w.__aclRun||0)===2,'(d) 글 (label) 눌러 켬 → 1 번 더');
  w.eval('closeModal(); openSettings()'); await X.sleep(5); ok(cb().checked,'(d) 다시 열면 켬 그대로 (저장값)');
  ok(!W.writes.some(x=>/mail|messages/i.test(JSON.stringify(x))),'(d) 쓰기 기록에 메일 · 下書き 0');
  w.close(); }
{ /* 가짜로 바꾸지 않은 원래 aclAutoDraftRun — 가짜 세계 (새 ACL 없음) 에서 켜도 메일 · 下書き 쓰기 0 · 오류 0 */
  const {w,W,d}=await open('tester@example.test'); const before=W.req.length; d.getElementById('dtAclAuto').click(); await X.sleep(50);
  ok(w.localStorage.getItem(KEY)==='1'&&!W.writes.some(x=>/mail|messages/i.test(JSON.stringify(x)))&&!W.req.slice(before).some(r=>/messages|sendMail/i.test(JSON.stringify(r))),'(d) 원래 함수로 켜도 메일 · 下書き 0 (가짜 세계)');
  w.close(); }

console.log('(e) 글자 크기 · 일본어');
{ const {w,d}=await open('tester@example.test'); const box=d.getElementById('dtAclAuto').closest('div');
  const small=[...box.querySelectorAll('[style]')].filter(e=>{ const m=/font-size:\s*(\d+(?:\.\d+)?)px/.exec(e.getAttribute('style')); return m&&+m[1]<12; });
  ok(small.length===0,'(e) 새 줄 안 12 px 미만 글자 지정 0');
  ok(!HANGUL.test(box.textContent),'(e) 새 줄 글자 = 한글 0',box.textContent); w.close(); }

console.log('함수 문자 대조 (v0.48.3 5f508df ↔ v0.48.4)');
if(OLD){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(OLD), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined);
  ok(JSON.stringify(changed)===JSON.stringify(['doc-app:openSettings'])&&!gone.length&&!added.length,'바뀐 함수 = openSettings 만 · 새 · 없어진 함수 0',{changed,gone,added});
  ok(R18.fn(B['doc-app:openSettings'])===A['doc-app:openSettings'],'openSettings 바뀜 = 줄 옮김 · onchange 뿐');
  const lineOfH=(h,re)=>{ const m=h.match(re); return m?m[0]:''; };
  ok(!!lineOfH(HTML,/^const aclAutoOn = .*$/m)&&lineOfH(HTML,/^const aclAutoOn = .*$/m)===lineOfH(OLD,/^const aclAutoOn = .*$/m),'aclAutoOn = 문자 그대로');
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','autoRecord','spMoveOld','blChkSave','dropSave','learnSave','mailMe','lsSet','lsGet']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  ok(Object.keys(A).filter(k=>/:guard/.test(k)).every(k=>A[k]===B[k]),'guard* = 문자 그대로');
  const core=h=>h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]; ok(core(OLD)===core(HTML),'doc-core = 문자 그대로 (키 doc_tool_acl_autodraft_v482 그대로)');
  ok(R18.html(HTML)===OLD,'index.html 전체 = v0.48.3 + (새 줄 1 · 옛 label 지움 · onchange · 판) 뿐');
  ok(HTML.split('\n').length===OLD.split('\n').length+1,'줄 수 = +1'); }
else console.log('  (git 기록 없음 — 비교 생략)');

console.log(fail?'FAIL v484 — pass '+pass+' fail '+fail:'PASS v484 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v484 — 예외',e&&e.stack||e); process.exit(1); });
