/* v0.49.6.85 시험 (지시서 D-00 R99A1 · 형님 #126 · 미츠나리 M-166 · M-167 · 결정 #20 · #52) — 가짜 값만 (TST2699-01 · LRS-2699TS1 · example.test) · 네트워크 없음 · 메일 보내기 0 · 진짜 SharePoint 쓰기 0
   (0) 판 0.49.6.85 · 푸터 ✦ · r99a1 로 되돌리면 v0.49.6.84 (4317c60) 와 바이트 같음 · 바뀐 함수 = 허용 쓰기 함수 4 (mailDraftBuild · mailDraftLog · spPut · guardOut) + 화면 2 (mailDraftModal · openSettings) · 使い方 m66
   (가) 판매처 꼴 8 가지 × (1 건 · 묶음 2 건) 下書き 제목 · 본문 · 첨부 이름 스냅샷 (r99a1_snap.json) · 남은 {…} 0
   (나) 첨부 없음 = 下書き 0 + 빨강 「… がフォルダにありません」 (화면 = 「下書きを作る」 단추 없음)
   (다) 규칙 없는 판매처 (파일 없음 · 다른 키만) = 옛 판 (4317c60) 과 같은 下書き (제목 · 본문 · 첨부 · 宛先)
   (라) UNF Contract 괄호 빈칸 + 노랑 · Korindo LS# 줄 + 노랑 · PHOTO 자리 + 노랑
   (마) 보내기 호출 0 · 기록 = rule · att_files
   (바) guardOut = ship_mail_rules.json 1 경로만 (다른 master 경로 거부) · spPut 처음 = 새 파일만 · 고침 = If-Match · ship99Valid
   (사) 규칙 파일 못 읽음 (500 · JSON 깨짐) = 下書き 0 + 빨강
   UPDATE=1 node r99a1_test.js = 스냅샷 다시 만듦 (사람이 보고 커밋)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r99e').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.86 (R99E): R99E 바뀜 되돌림 (새 판은 r99e) */
const R=require('./r99a1'), X=require('./fake');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','4317c60:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.85<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.85'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.85 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99a1 로 되돌리면 v0.49.6.84 (4317c60) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/[^\n]*/g,'').replace(/^\s*(?:ko_std:\[|ko_re:\[|ko_jeonju_table:\[|GREET:\{ko_std:).*$/mg,''))),'바뀐 줄 (주석 · 한국어 메일 본문 표 4 줄 뺌) 한글 0');
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(A).filter(k=>B[k]!==undefined&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined), add=Object.keys(B).filter(k=>A[k]===undefined).sort();
  eq(ch,['doc-app:mailDraftBuild','doc-app:mailDraftLog','doc-app:mailDraftModal','doc-app:openSettings','doc-app:spPut','doc-core:guardOut'],'바뀐 함수 = 허용 쓰기 함수 4 + 화면 2 (下書き 창 열기 · ⚙ 設定)');
  eq(ch.filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }).map(k=>k.split(':')[1]).sort(),['guardOut','mailDraftBuild','mailDraftLog','spPut'],'쓰기 함수 바뀜 = 지시서 허용 줄 4 개만 (mailDraftBuild · mailDraftLog · spPut · guardOut)');
  eq(gone,[],'지운 함수 0'); ok(add.every(k=>/ship99/.test(k))&&add.length>=10,'새 함수 = ship99* 만 (guard* 새로 0)',add); }
{ const M=require('./r99e').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), s=JSON.stringify(M);
  ok(M.version==='m66'&&M.tool==='v0.49.6.85','使い方 m66 · tool v0.49.6.85',{v:M.version,t:M.tool});
  ok(s.indexOf('船積書類送付（販売先ごとの形）')>=0&&s.indexOf('PHOTO リンクは今まで通り 自分で貼ってください')>=0,'使い方 9-3 船積書類送付 (販売先ごとの形)');
  ok(!HG.test(s),'使い方 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','4317c60:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(R.manual(M),M0,'r99a1.manual = m65 (4317c60) 그대로'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99a1\.js',/.test(t)&&/\[html,'0\.49\.6\.(8[56789]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = r99a1 · check.js 판 0.49.6.85'); }

const DOC=core(HTML), D0=OLD?core(OLD):null, V=DOC.V99A;
const F=(iv,names)=>names.map((n,i)=>({id:iv+'-'+i, name:n, size:1000, lastModified:'2026-12-1'+(i%9)+'T00:00:00Z'}));
const FILES=iv=>F(iv,[iv+'_FD.pdf',iv+'_FD_REV.pdf',iv+'_FD_DATA.pdf',iv+'_RR.pdf',iv+'_ESL.pdf',iv+'_DHL.pdf',iv+'.zip','Shipping Schedule TEST 20261214.xlsx','Shipping Schedule TEST 20261207.xlsx']);
const item=(iv,i)=>({iv, ct:'LRS-2699TS'+(i+1), mt:(20+i)+'.50', po:'TPO-2699-0'+(i+1), bl:'TESTBL000'+(i+1), etd:'2026-12-14', eta:'2026-12-20', vessel:'TEST VESSEL 001E', pod:'TEST PORT', vol:'40FT*'+(i+1)+'Container', cntr:i+1, files:FILES(iv)});
const SUBJ={ko_std:'[TEST-KO]#{契約}_{IV}_{MT}MT', ko_re:'[TEST-KO]#{契約}_{IV}', ko_jeonju_table:'[TEST-KO] # {PO}) (BL#{BL})', ja_unf:'船積書類送付_{IVS}: TEST', ja_ncl:'[船積書類送付_{IVS} #{PO}', en_agent:'', en_korindo_ls:'[Shipping docs for {IV}]', en_app_2step:''};
const MORE={ko_std:' / {IV}_{MT}MT', ko_jeonju_table:'({BL})'};
const ATT={ko_std:['FD','RR'], ko_re:['FD','RR'], ko_jeonju_table:['FD','RR','SCHEDULE'], ja_unf:['FD'], ja_ncl:['ZIP'], en_agent:['FD'], en_korindo_ls:['FD','ESL'], en_app_2step:['FD','DHL']};
const LANG=f=>f.slice(0,2);
const ruleOf=f=>({id:'t-'+f, key:'iv:TST', lang:LANG(f), form:f, subject:SUBJ[f], subject_more:MORE[f]||'', iv_join:f==='ja_ncl'?' /':',', attach:ATT[f], photo_link:/^ko_|en_korindo/.test(f), rr_link:f==='ko_re', bundle:{mode:'same_day', max:2}, checks:[], note:''});
const draft=(f,n,files)=>{ const its=[0,1].slice(0,n).map(i=>item('TST2699-0'+(i+1),i)); if(files) its.forEach(it=>{ it.files=files(it.iv); });
  const d=DOC.mailDraft19('ship',{iv:its[0].iv, lang:LANG(f), ct:its[0].ct, po:its[0].po, bl:its[0].bl, name:'TEST BUYER CO', mt:its[0].mt, files:its[0].files, to:['a@example.test'], rcpDom:'example.test', subjTpl:'[Shipping docs for {IV}]', subjFrom:'[Shipping docs for TST2600-01]'});
  return DOC.ship99Apply(d, ruleOf(f), its, {name:'TEST BUYER CO'}); };

console.log('(가) 판매처 꼴 8 × (1 건 · 묶음) 스냅샷');
eq(V.FORMS.slice().sort(),Object.keys(SUBJ).sort(),'꼴 8 가지 = 지시서 그대로');
const SNAPF=path.join(__dirname,'r99a1_snap.json'), snap={};
V.FORMS.forEach(f=>[1,2].forEach(n=>{ const d=draft(f,n); snap[f+'#'+n]={subject:d.subject, body:d.body, att:d.att.map(a=>a.as), block:d.block, warn:d.warn};
  ok(!/\{[A-Z契約宛名]+\}/.test(d.subject+d.body),'남은 {…} 0: '+f+' × '+n,[d.subject,d.body]); ok(!d.block,'첨부 다 있음 = 막지 않음: '+f+' × '+n,d.block);
  ok(d.att.every(a=>!/FD_DATA/.test(a.as))&&(ATT[f].indexOf('FD')<0||d.att.filter(a=>/_FD/.test(a.as)).every(a=>/_FD_REV\.pdf$/.test(a.as))),'FD = REV 쪽 · FD_DATA 안 붙임: '+f+' × '+n,d.att.map(a=>a.as));
  ok(d.warn[0]===V.RULE.replace('{k}','iv:TST').replace('{f}',f),'노랑 맨 위 = 규칙 이름: '+f);
  if(n===2&&f!=='ja_ncl'&&f!=='en_agent'&&f!=='en_app_2step') ok(d.body.indexOf('TST2699-02')>=0,'묶음 = 두 번째 IV 줄 있음: '+f,d.body); }));
if(process.env.UPDATE==='1'){ fs.writeFileSync(SNAPF, JSON.stringify(snap,null,1)+'\n'); console.log('스냅샷 다시 만듦'); }
const SN=fs.existsSync(SNAPF)?JSON.parse(fs.readFileSync(SNAPF,'utf8')):{}; eq(Object.keys(SN).length,16,'스냅샷 16 (8 × 2)');
Object.keys(snap).forEach(k=>eq(snap[k],SN[k],'스냅샷 같음: '+k));
eq(snap['ja_unf#2'].subject,'船積書類送付_TST2699-01,TST2699-02: TEST','UNF 묶음 제목 = IV 를 「,」 로');
eq(snap['ko_std#2'].subject,'[TEST-KO]#LRS-2699TS1_TST2699-01_20.50MT / TST2699-02_21.50MT','ko 묶음 제목 = 「 / IV_MT」 더함');
eq(snap['ko_jeonju_table#1'].att,['TST2699-01_FD_REV.pdf','TST2699-01_RR.pdf','Shipping Schedule TEST 20261214.xlsx'],'전주 = Shipping Schedule 최신 1 개');
ok(snap['en_agent#1'].subject==='[Shipping docs for TST2699-01]','en 규칙 제목 빔 = 前回 件名 꼴 그대로');

console.log('(나) 첨부 없음');
{ const d=draft('ko_std',1,iv=>F(iv,[iv+'_FD.pdf'])); eq(d.block,'RR（TST2699-01） がフォルダにありません','RR 없음 = 빨강 「RR（IV） がフォルダにありません」'); eq(d.att.map(a=>a.as),['TST2699-01_FD.pdf'],'있는 것만 (만들지는 않음)');
  const d2=draft('ko_jeonju_table',2,iv=>F(iv,[iv+'_FD.pdf',iv+'_RR.pdf'])); ok(/Shipping Schedule がフォルダにありません/.test(d2.block),'Schedule 없음 = 빨강',d2.block);
  const d3=draft('ja_unf',2,iv=>iv==='TST2699-02'?[]:F(iv,[iv+'_FD.pdf'])); eq(d3.block,'FD（TST2699-02） がフォルダにありません','묶음 중 하나 FD 없음 = 빨강 (빠진 채 나가는 길 0)'); }

console.log('(라) 빈칸 · 노랑');
ok(/-Contract :LRS-2699TS1（）/.test(snap['ja_unf#1'].body)&&snap['ja_unf#1'].warn.indexOf(V.SUP_W)>=0,'UNF Contract 괄호 빈칸 + 노랑 「Contract の括弧内は確認してから」');
ok(/LS# for each shipment is as below;\n\* TST2699-01  \n/.test(snap['en_korindo_ls#1'].body+'\n')&&snap['en_korindo_ls#1'].warn.indexOf(V.LS_W)>=0,'Korindo LS# 줄 (번호 자리 빔) + 노랑',snap['en_korindo_ls#1'].body);
ok(snap['ko_std#1'].body.split('\n')[0]===V.PHOTO&&snap['ko_std#1'].warn.indexOf(V.PHOTO_W)>=0,'PHOTO 자리 맨 위 + 노랑 (링크 자동 0)');
ok(snap['ko_re#1'].body.indexOf(V.RRLINK)>=0,'RE = RR 링크 자리');
ok(snap['ko_std#1'].body.indexOf(V.NAME)>=0&&snap['ko_std#1'].warn.indexOf(V.NAME_W)>=0,'ko = 宛名 자리 + 노랑');
ok(!HG.test(JSON.stringify(V,(k,v)=>v instanceof RegExp?String(v):k==='BODY'||k==='GREET'?undefined:v)),'V99A 화면 글 (본문 표 뺌) 한글 0');

console.log('(바) guardOut · ship99Valid');
ok(DOC.guardOut(V.PATH,{ship99:true})===true,'ship_mail_rules.json + ship99 = 허용');
const thr=f=>{ try{ f(); return false; }catch(e){ return true; } };
ok(thr(()=>DOC.guardOut(DOC.OUT_ROOT+'master/other.json',{ship99:true})),'다른 master 경로 (ship99) = 거부');
ok(thr(()=>DOC.guardOut(DOC.OUT_ROOT+'master/other.json'))&&thr(()=>DOC.guardOut(V.PATH)),'master/ 아래 (save 없음) = 거부 (ship_mail_rules.json 도 ship99 길만)');
ok(thr(()=>DOC.guardOut('古紙/-. AI 活用/MASTER/master_sales_mail.json',{ship99:true})),'공통 마스터 master_sales_mail = 거부');
ok(DOC.guardOut(DOC.OUT_ROOT+'mail_draft/TST2699-01_ship_20261222-000000.json')===true,'다른 doc_tool 경로 = 옛 판 그대로');
if(D0){ ['mail_draft/X_ship_20261222-000000.json','state/fd/X_20261222-000000.json','fd/x.json','learn/a.json'].forEach(p=>{ const a=thr(()=>DOC.guardOut(DOC.OUT_ROOT+p)), b=thr(()=>D0.guardOut(DOC.OUT_ROOT+p)); ok(a===b,'옛 판과 같은 문지기 답: '+p); }); }
const G={schema:V.SCHEMA, rules:[ruleOf('ko_std')]};
eq(DOC.ship99Valid(G),[],'좋은 꼴 = 틀림 0');
ok(DOC.ship99Valid({schema:'x',rules:[]}).length===1,'schema 다름');
ok(DOC.ship99Valid({schema:V.SCHEMA,rules:[Object.assign({},ruleOf('ko_std'),{form:'zz'})]}).some(e=>/form/.test(e)),'form 밖');
ok(DOC.ship99Valid({schema:V.SCHEMA,rules:[ruleOf('ko_std'),ruleOf('ko_re')]}).some(e=>/重なって/.test(e)),'같은 key 두 번');
ok(DOC.ship99Valid({schema:V.SCHEMA,rules:[Object.assign({},ruleOf('ko_std'),{attach:['FD','PHOTO']})]}).some(e=>/attach/.test(e)),'attach 밖 (PHOTO = 첨부 아님)');
ok(DOC.ship99Valid({schema:V.SCHEMA,rules:[Object.assign({},ruleOf('ko_std'),{bundle:{mode:'same_day',max:9}})]}).some(e=>/bundle/.test(e)),'bundle max 넘음');
eq(DOC.ship99Keys('TEST AGENT','TEST BUYER','XYZ9999-01'),['TEST AGENT::TEST BUYER','TEST AGENT::','::TEST BUYER','iv:XYZ','iv:YZ'],'키 순서 = master_sales_mail (AGENT::BUYER → AGENT:: → ::BUYER) → IV 머리 글자');
eq(DOC.ship99Keys('123','B','TS2699-01'),['::B','iv:TS'],'AGENT 숫자 = 없음');
eq(DOC.ship99Find({rules:[{key:'iv:TS'},{key:'::B'}]},['::B','iv:TS']).key,'::B','앞 키 먼저');

console.log('(다) (마) (사) 화면 (가짜 세계)');
const WIP='古紙/-. 古紙書類/▲ 書類作成中', IV=X.world().bookings[0].cr49f_invoice_no, txt=(w,id)=>(w.document.getElementById(id)||{}).textContent||'', RP=V.PATH;
function worldR(lang, rules, opt){ const W=X.world(); W.masters={sales_mail:[{agent:'', buyer:'BUYER-A', to:'a@buyer-a.example.test', cc:'', doc_to:'d1@buyer-a.example.test', doc_cc:'', lang}]};
  W.sp[WIP+'/'+IV].push({id:'fd1',name:IV+'_FD.pdf',file:{},size:900,lastModifiedDateTime:'2026-11-20T00:00:00Z'}); W.itemBytes={fd1:Buffer.from('%PDF-1.4 fd'), rr1:Buffer.from('%PDF-1.4 rr')};
  if(!(opt&&opt.noRR)) W.sp[WIP+'/'+IV].push({id:'rr1',name:IV+'_RR.pdf',file:{},size:800,lastModifiedDateTime:'2026-11-20T00:00:00Z'});
  if(rules!=null) W.content[RP]=typeof rules==='string'?rules:JSON.stringify(rules); return W; }
/* v0.49.6.88 (R99G): 화면 시험 = 되돌린 판 (r99e → r99f → r99g · RR 날짜 확인 전 · RR 날짜 시험 = r99g_test) */
const NEWF=path.join(require('os').tmpdir(),'r99a1_new_'+process.pid+'.html'); fs.writeFileSync(NEWF,HTML);
async function open(W, html){ const w=await X.page(W,{html:html||NEWF, ls:{doc_tool_who:'all'}}); await X.until(()=>w.eval('typeof TODO!=="undefined"&&TODO.mailSt&&TODO.mailSt!=="load"'),10000).catch(()=>0); return w; }
async function modalOf(W, html){ const w=await open(W, html); w.eval("mailDraftModal('"+IV+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdBody')||!!w.document.getElementById('dtMdBlock'),8000).catch(()=>0); return w; }
const snapM=w=>({subj:(w.document.getElementById('dtMdSubj')||{}).value, to:(w.document.getElementById('dtMdToIn')||{}).value, cc:(w.document.getElementById('dtMdCcIn')||{}).value, body:(w.document.getElementById('dtMdBody')||{}).value, att:txt(w,'dtMdAtt'), make:!!w.document.getElementById('dtMdMake')});
const OLDF=path.join(require('os').tmpdir(),'r99a1_old_'+process.pid+'.html'); if(OLD) fs.writeFileSync(OLDF,OLD);
for(const lang of ['ko','en','ja']){ for(const rules of [null,{schema:V.SCHEMA, rules:[Object.assign(ruleOf('ko_std'),{key:'iv:ZZZ'})]}]){
  if(!OLD) break; const wN=await modalOf(worldR(lang, rules)), wO=await modalOf(worldR(lang, null), OLDF), a=snapM(wN), b=snapM(wO);
  eq(a,b,'규칙 없음 ('+(rules?'다른 키만':'파일 없음')+' · '+lang+') = 옛 판과 같은 下書き 창 (제목 · 宛先 · 본문 · 첨부 · 단추)'); ok(!/販売先のルール/.test(txt(wN,'dtModalBox')),'규칙 줄 없음 · '+lang); wN.close(); wO.close(); } }
{ const rule=Object.assign(ruleOf('ko_std'),{key:'::BUYER-A', bundle:{mode:'none'}}), W=worldR('en',{schema:V.SCHEMA, rules:[rule]}), w=await modalOf(W);
  const m=snapM(w); ok(m.make&&/^\[TEST-KO\]#.+_.+_[\d.]+MT$/.test(m.subj)&&/TEST-KO/.test(m.subj),'규칙 (::BUYER-A · ko_std) = 제목 꼴 · lang = 규칙 (마스터 en 이어도)',m.subj);
  ok(m.body.split('\n')[0]===V.PHOTO&&m.body.indexOf('1\uac74')>=0,'본문 = ko_std (PHOTO 자리 · 1건)',m.body);
  ok(/販売先のルール ::BUYER-A（ko_std）/.test(txt(w,'dtModalBox'))&&/PHOTO リンクは今まで通り/.test(txt(w,'dtModalBox')),'노랑 = 규칙 이름 · PHOTO');
  ok(/_FD\.pdf/.test(m.att)&&/_RR\.pdf/.test(m.att),'첨부 = FD · RR',m.att); eq(m.to,'d1@buyer-a.example.test','받는 사람 = 마스터 書類メール To 그대로');
  w.document.getElementById('dtMdMake').click(); await X.until(()=>/作りました|作れません|権限|崩れ/.test(txt(w,'dtMdSt')),8000).catch(()=>0);
  ok((W.mailWrites||[]).length>0&&(W.mailWrites||[]).every(x=>!/\/send|sendMail|forward|\/move|\/reply$/.test(x.url)),'下書き 만듦 · 보내기 · 전달 호출 0');
  await X.until(()=>W.writes.some(x=>/mail_draft/.test(decodeURIComponent(x.url))),3000).catch(()=>0);
  const L=[]; for(const x of W.writes.filter(x=>/mail_draft/.test(decodeURIComponent(x.url)))) L.push(JSON.parse(typeof x.body==='string'?x.body:await x.body.text())); ok(L.length===1&&L[0].rule&&L[0].rule.form==='ko_std'&&L[0].rule.key==='::BUYER-A'&&Array.isArray(L[0].att_files)&&L[0].att_files.length===2,'기록 = rule (key · form) · att_files',L);
  ok(W.writes.every(x=>!/master\//.test(decodeURIComponent(x.url))),'下書き 때 규칙 파일 쓰기 0'); w.close(); }
{ const rule=Object.assign(ruleOf('ko_std'),{key:'::BUYER-A', bundle:{mode:'none'}}), W=worldR('ko',{schema:V.SCHEMA, rules:[rule]},{noRR:true}), w=await modalOf(W);
  ok(!w.document.getElementById('dtMdMake')&&/RR（.+） がフォルダにありません — 下書きを作りません/.test(txt(w,'dtMdBlock')),'화면: RR 없음 = 빨강 · 「下書きを作る」 단추 없음',txt(w,'dtMdBlock')); w.close(); }
{ const rule=Object.assign(ruleOf('ko_std'),{key:'::BUYER-A'}), W=worldR('ko',{schema:V.SCHEMA, rules:[rule]}), w=await open(W);
  const IV2=w.eval("(()=>{ const b=S.bk.find(x=>x.cr49f_invoice_no==='"+IV+"'), bid=S.ct[b._cr49f_sale_contract_id_value]._cr49f_buyer_id_value, o=S.bk.find(x=>x.cr49f_invoice_no!=='"+IV+"'&&S.ct[x._cr49f_sale_contract_id_value]._cr49f_buyer_id_value===bid); return o?o.cr49f_invoice_no:''; })()");
  if(IV2){ await w.eval("(async()=>{ for(const v of ['"+IV+"','"+IV2+"']){ const b=S.bk.find(x=>x.cr49f_invoice_no===v); if(!S.folders[v]||!S.folders[v].files) await loadFolder(v,b); } })()");
    w.eval("(()=>{ const f=S.folders['"+IV+"'].files.find(x=>/_FD\\.pdf$/.test(x.name)); S.folders['"+IV2+"']=Object.assign({}, S.folders['"+IV+"'], {files:[{name:'"+IV2+"_FD.pdf', id:'fd2', size:900, lastModified:f.lastModified},{name:'"+IV2+"_RR.pdf', id:'rr2', size:800, lastModified:f.lastModified}]}); })()");
    w.eval("mailDraftModal('"+IV+"','ship')"); await X.until(()=>!!w.document.getElementById('dtShip99Go'),8000).catch(()=>0);
    ok(!!w.document.querySelector('[data-sb99="'+IV2+'"]')&&w.document.querySelector('[data-sb99="'+IV2+'"]').checked,'같은 날 FD · 같은 판매처 = まとめ 창 (처음 ✓)');
    w.document.getElementById('dtShip99Go').click(); await X.until(()=>!!w.document.getElementById('dtMdBody')||!!w.document.getElementById('dtMdBlock'),8000).catch(()=>0);
    const m=snapM(w); ok(m.body.indexOf('2\uac74')>=0&&m.body.indexOf(IV2)>=0&&m.subj.indexOf(' / '+IV2)>=0,'묶음 下書き = 2건 · 두 IV 줄 · 제목 더함',[m.subj,m.body]); }
  else ok(false,'가짜 세계에 같은 바이어 선적 2 개 없음'); w.close(); }
for(const bad of ['{not json',500]){ const W=worldR('ko',bad===500?null:bad); if(bad===500){ W.content[RP]='x'; W.failPaths=(W.failPaths||[]); }
  let w; if(bad===500){ w=await open(W); w.eval("graphFetch=(o=>async function(u,i){ if(String(u).indexOf(encodeURI('master/ship_mail_rules.json'))>=0||decodeURIComponent(String(u)).indexOf('master/ship_mail_rules.json')>=0) return new Response('err',{status:500}); return o.apply(this,arguments); })(graphFetch)"); w.eval("mailDraftModal('"+IV+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdBody')||!!w.document.getElementById('dtMdBlock'),8000).catch(()=>0); } else w=await modalOf(W);
  ok(!w.document.getElementById('dtMdMake')&&/船積書類送付のルールを読めません/.test(txt(w,'dtMdBlock')),'규칙 파일 못 읽음 ('+(bad===500?'500':'JSON 깨짐')+') = 빨강 · 下書き 0',txt(w,'dtModalBox').slice(0,200)); w.close(); }
{ const W=worldR('ko',null), w=await open(W); w.eval('S.me.admin=true');
  const G1=JSON.stringify({schema:V.SCHEMA, rules:[Object.assign(ruleOf('ko_std'),{key:'::BUYER-A'})]});
  const e1=await w.eval("ship99Save("+JSON.stringify(G1)+").then(()=>'',e=>e.message)"); eq(e1,'','처음 저장 = 됨');
  W.content[RP]=G1;   /* 가짜 세계는 PUT 한 파일을 남기지 않음 → 있는 것으로 (eTag 를 읽게) */
  const P1=W.writes.filter(x=>/master\/ship_mail_rules\.json/.test(decodeURIComponent(x.url))); ok(P1.length===1&&/conflictBehavior=fail/.test(P1[0].url),'처음 = 새 파일만 (conflictBehavior=fail · If-Match 없음)',P1.map(x=>x.url));
  const e2=await w.eval("ship99Save("+JSON.stringify(G1)+").then(()=>'',e=>e.message)"); eq(e2,'','두 번째 저장 = 됨');
  const P2=W.writes.filter(x=>/master\/ship_mail_rules\.json/.test(decodeURIComponent(x.url))); ok(P2.length===2&&!/conflictBehavior=fail/.test(P2[1].url),'고침 = If-Match (덮어쓰기는 읽은 eTag 로만)',P2.map(x=>x.url));
  const e3=await w.eval("ship99Save('{\"schema\":\"x\"}').then(()=>'',e=>e.message)"); ok(/ルールの形が違います/.test(e3)&&W.writes.filter(x=>/ship_mail_rules/.test(decodeURIComponent(x.url))).length===2,'꼴 틀림 = 안 씀',e3);
  w.eval('S.me.admin=false'); const e4=await w.eval("ship99Save("+JSON.stringify(G1)+").then(()=>'',e=>e.message)"); ok(/管理者/.test(e4),'관리자 아님 = 안 씀');
  w.eval('S.me.admin=true; openSettings()'); await X.until(()=>!!w.document.getElementById('dtShip99T'),5000).catch(()=>0); ok(!!w.document.getElementById('dtShip99T')&&!!w.document.getElementById('dtShip99J'),'⚙ 設定 = 규칙 표 + 관리자 JSON 고치기');
  ok(!HG.test(txt(w,'dtShip99').replace(/\[[^\]]*\]#\{[^}]*\}[^\s]*/g,'')),'설정 표 화면 글 한글 0 (가짜 규칙은 TEST 제목)');
  w.eval('closeModal(); S.me.admin=false; openSettings()'); await X.until(()=>!!w.document.getElementById('dtShip99T'),5000).catch(()=>0); ok(!!w.document.getElementById('dtShip99T')&&!w.document.getElementById('dtShip99J'),'직원 = 보기만 (고치기 없음)'); w.close(); }
try{ fs.unlinkSync(OLDF); }catch(e){} try{ fs.unlinkSync(NEWF); }catch(e){}
console.log(`\nr99a1 pass ${pass} fail ${fail}`); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL r99a1 예외',e&&e.stack||e); console.log('r99a1 pass 0 fail 1'); process.exit(1); });
