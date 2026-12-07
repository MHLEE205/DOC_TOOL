/* v0.48.3 시험 (지시서 D-00 R13 · 管理者 설정 창 체크 줄 줄바꿈) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v483.js [html]
   (a) 管理者 창 dt-chk = 정확히 2 곳 (dtSvAuto · dtPtAuto label) (b) dtSvTest · dtAclAuto label = v0.48.2 와 같음
   (c) 3 체크박스 id · onchange 저장 키 (DOC.V34.AUTO_KEY · DOC.V34.PT_AUTO_KEY · DOC.V40A.AUTO_KEY) 그대로 · label 눌러도 체크 바뀜
   (d) 직원 (admin 아님) 설정 창 HTML = v0.48.2 와 같음 (e) CSS .dt-row 정의 문자 변경 0 · 바뀐 함수 = openSettings 만 (v0.48.2 f1a2bec 기준)
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),os=require('os'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r18').html(fs.readFileSync(HFILE,'utf8'));   // v0.48.4 (R18): dtAclAuto 줄 옮김 · 판만 되돌린 v0.48.3 꼴로 봄 (새 줄 = v484.js)
const CURD=fs.mkdtempSync(path.join(os.tmpdir(),'v483c-')), CUR=path.join(CURD,'cur.html'); fs.writeFileSync(CUR,HTML);
const X=require('./fake'), R13=require('./r13');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','f1a2bec:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.48\.3<\/title>/.test(HTML)&&(HTML.match(/version:'0\.48\.3'/g)||[]).length===1,'버전 0.48.3 (title · CFG 1 곳)');
ok((HTML.match(/✦ Powered by LEENAI Automation System/g)||[]).length>=1,'푸터 ✦');

console.log('(e) CSS');
const ROW='.dt-row{display:flex;gap:8px;align-items:center;flex-wrap:wrap}';
ok(HTML.split('\n').filter(l=>l===ROW).length===1&&HTML.split('\n').filter(l=>/^\.dt-row\{/.test(l)).length===1,'(e) .dt-row 정의 = 한 줄 · 문자 그대로');
ok(HTML.indexOf(ROW+'\n'+R13.CSS_LINE)>=0,'.dt-chk 한 줄 = .dt-row 바로 뒤 (주석 v0.48.3 R13)');
ok((HTML.match(/\.dt-chk\{/g)||[]).length===1,'.dt-chk 정의 1 곳');
if(OLD) ok(OLD.split('\n').filter(l=>l===ROW).length===1,'(e) v0.48.2 의 .dt-row 정의와 같음');

console.log('(a) (b) (c) 소스');
const src=(()=>{ const i=HTML.indexOf('function openSettings('); return HTML.slice(i,HTML.indexOf('\nfunction ',i+10)); })();
eq((src.match(/dt-chk/g)||[]).length,2,'(a) openSettings 안 dt-chk = 2');
eq((HTML.match(/class="dt-row dt-chk"/g)||[]).length,2,'(a) 파일 전체 class="dt-row dt-chk" = 2');
['dtSvAuto','dtPtAuto'].forEach(id=>ok(src.indexOf('<label class="dt-row dt-chk"><input type="checkbox" id="'+id+'"')>=0,'(a) dt-chk label = '+id));
const lab=(h,id)=>{ const m=h.match(new RegExp('<label class="[^"]*"><input type="checkbox" id="'+id+'"[^\\n]*?</label>')); return m?m[0]:''; };
if(OLD){
  ok((HTML.match(/class="dt-row"/g)||[]).length===(OLD.match(/class="dt-row"/g)||[]).length-2,'다른 class="dt-row" 곳 = 그대로 (2 곳만 dt-chk 로)',{now:(HTML.match(/class="dt-row"/g)||[]).length,old:(OLD.match(/class="dt-row"/g)||[]).length});
  ['dtSvTest','dtAclAuto'].forEach(id=>ok(!!lab(HTML,id)&&lab(HTML,id)===lab(OLD,id),'(b) '+id+' label 문자 = v0.48.2 와 같음'));
  ['dtSvAuto','dtPtAuto'].forEach(id=>ok(!!lab(OLD,id)&&lab(HTML,id).replace('class="dt-row dt-chk"','class="dt-row"')===lab(OLD,id),'(a) '+id+' label = 클래스 말고 문구 그대로'));
  const oc=(h,id)=>h.split('\n').filter(l=>l.indexOf("$('"+id+"').onchange")>=0).join('\n');
  [['dtSvAuto','DOC.V34.AUTO_KEY'],['dtPtAuto','DOC.V34.PT_AUTO_KEY'],['dtAclAuto','DOC.V40A.AUTO_KEY'],['dtSvTest','LS.saveTest']].forEach(([id,k])=>ok(!!oc(HTML,id)&&oc(HTML,id)===oc(OLD,id)&&oc(HTML,id).indexOf(k)>=0,'(c) '+id+' onchange 줄 = 그대로 · 키 '+k));
} else console.log('  (git 기록 없음 — v0.48.2 대조 생략)');

console.log('(a) (c) (d) 가짜 화면');
const modalHtml=async(file,email)=>{ const W=X.world(); const w=await X.page(W,Object.assign({email, ls:{doc_tool_who:'all'}},file?{html:file}:{})); w.eval('openSettings()'); await X.sleep(5); return {w,W,h:w.document.getElementById('dtModalBox').innerHTML}; };
{ const {w,W,h}=await modalHtml(CUR,'boss@example.test'); const d=w.document;
  eq([...d.querySelectorAll('#dtModalBox label.dt-chk')].map(l=>l.querySelector('input').id),['dtSvAuto','dtPtAuto'],'(a) 管理者 창 label.dt-chk = dtSvAuto · dtPtAuto 2 곳');
  ok(!!d.getElementById('dtSvTest')&&!!d.getElementById('dtAclAuto')&&!d.getElementById('dtSvTest').closest('label').classList.contains('dt-chk')&&!d.getElementById('dtAclAuto').closest('label').classList.contains('dt-chk'),'(b) dtSvTest · dtAclAuto = dt-chk 없음');
  /* label 동작: 글 (label) 을 눌러도 체크 바뀜 · 저장 키 그대로 */
  const cases=[['dtSvAuto',w.eval('DOC.V34.AUTO_KEY')],['dtPtAuto',w.eval('DOC.V34.PT_AUTO_KEY')],['dtAclAuto',w.eval('DOC.V40A.AUTO_KEY')]];
  cases.forEach(([id,key])=>{ const cb=d.getElementById(id), before=cb.checked; cb.closest('label').click();
    ok(cb.checked===!before&&w.localStorage.getItem(key)===(cb.checked?'1':'0'),'(c) '+id+' label 누름 → 체크 바뀜 · '+key+' 저장',{before,now:cb.checked,ls:w.localStorage.getItem(key)});
    cb.closest('label').click(); ok(cb.checked===before,'(c) '+id+' 다시 누름 → 되돌아감'); });
  ok(!W.writes.some(x=>/mail|messages/i.test(JSON.stringify(x))),'쓰기 기록에 메일 · 下書き 0');
  if(OLD){ const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'v483-')), f=path.join(tmp,'old.html'); fs.writeFileSync(f,OLD);
    const o=await modalHtml(f,'boss@example.test'); eq(h.replace(/ dt-chk/g,''),o.h,'管理者 창 HTML = v0.48.2 와 dt-chk 2 곳 말고 같음'); o.w.close();
    const s1=await modalHtml(CUR,'tester@example.test'), s0=await modalHtml(f,'tester@example.test');
    ok(s1.h.length>0&&s1.h===s0.h,'(d) 직원 (admin 아님) 설정 창 HTML = v0.48.2 와 같음',{len1:s1.h.length,len0:s0.h.length});
    ok(s1.h.indexOf('dt-chk')<0&&!s1.w.document.getElementById('dtSvAuto')&&!s1.w.document.getElementById('dtAclAuto'),'(d) 직원 창 = 管理者 체크 줄 없음 · dt-chk 0');
    s1.w.close(); s0.w.close(); try{ fs.rmSync(tmp,{recursive:true,force:true}); }catch(e){} }
  w.close(); }

console.log('함수 문자 대조 (v0.48.2 f1a2bec ↔ v0.48.3)');
if(OLD){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const A=fns(OLD), B=fns(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), added=Object.keys(B).filter(k=>A[k]===undefined);
  ok(JSON.stringify(changed)===JSON.stringify(['doc-app:openSettings'])&&!gone.length&&!added.length,'바뀐 함수 = openSettings 만 · 새 · 없어진 함수 0',{changed,gone,added});
  ok(R13.fn(B['doc-app:openSettings'])===A['doc-app:openSettings'],'openSettings 바뀜 = dt-chk 2 곳뿐');
  ['spPut','ptSave','ptSaveTs','ptAutoRun','mailDraftBuild','mail30Auto','mailDraftLog','urgentPut','improvePut','aclAutoDraftRun','askPut','siWrite','siWrite0','dvWrite','siExecute','saveDo','graphMail','mail30Create','chainUpdate','stateWrite','manDoneWrite','autoRecord','spMoveOld','blChkSave','dropSave','learnSave','mailMe']
    .forEach(n=>ok(A['doc-app:'+n]===undefined||B['doc-app:'+n]===A['doc-app:'+n],'같음 = '+n));
  const core=h=>h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]; ok(core(OLD)===core(HTML),'doc-core = 문자 그대로');
  ok(R13.html(HTML)===OLD,'index.html 전체 = v0.48.2 + (CSS 1 줄 · dt-chk 2 곳 · 판) 뿐');
  ok(HTML.split('\n').length===OLD.split('\n').length+1,'줄 수 = +1 (CSS 한 줄)'); }
else console.log('  (git 기록 없음 — 비교 생략)');

try{ fs.rmSync(CURD,{recursive:true,force:true}); }catch(e){}
console.log(fail?'FAIL v483 — pass '+pass+' fail '+fail:'PASS v483 — pass '+pass+' fail 0');
process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v483 — 예외',e&&e.stack||e); process.exit(1); });
