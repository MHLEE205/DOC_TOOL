/* v0.49.6.65 시험 (지시서 D-00 R96S · 형님 결정 #108 · #109 · #17 · #47 · #20) — 가짜 값만 (TEST · 2699 · example.test) · 네트워크 없음 · AI 0 · 메일 보내기 0
   (0) 판 0.49.6.65 · 푸터 ✦ · r96s 로 되돌리면 v0.49.6.64 (3637081) 와 바이트 같음 · 바뀐 함수 목록 · 쓰기 함수 (WRITE_FNS · guard* · askPut · mailDraftBuild · mail30*) 글자 그대로 · 使い方 m53
   (a) #109 sentRows65 — FD送付日 60 日 · 미래 · 형 틀림 · 빈칸 · 국내 · 같은 IV
   (b) #109 v8Compute — 「送付済みも表示」 끔 = 옛 판과 같은 행 · 켬 = 送付済 행 (t 없음 = 要対応 0) · 화면 v8IvRowH 「送付済 m/d」
   (c) #109 runSearch — 브킹 번호 · B/L 번호 → openIv (표에 없음 = COMPASS GET 1 회) · 없음 = 옛 L/C 길 · 표에 행 없음 = 「開く」 단추 · 送付後の再確認 머리
   (d) #108 fdAuto65 — fdRun 끝난 뒤 → fdcRun(auto) → fdcAi51(auto) 한 번씩 · fdcRun auto = oblRun 0 · chainUpdate 0 (버튼 = 옛 판 그대로)
   (e) #108 fdcAi51 — 같은 물음 = 이 PC 의 답 (AI 0) · AI 비용 = ai_cost (guardOut 통과 꼴) · 실패 = △ 「もう一度」 · 키 없음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96g').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.66 (R96G): R96G 바뀜 되돌림 (새 시험 = v49666.js) */
const R=require('./r96s');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('3637081','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=OLD?core(OLD):null;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=fnMap(OLD), B=fnMap(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.65<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.65'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.65 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96s 로 되돌리면 v0.49.6.64 (3637081) 와 바이트 같음');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:fdTabAfter','doc-app:fdcAi51','doc-app:fdcLedFoot51','doc-app:fdcRun','doc-app:renderCtTable','doc-app:renderIv','doc-app:renderIvTable','doc-app:renderMain','doc-app:runSearch','doc-app:v8Compute','doc-app:v8IvRowH','doc-app:v8Start'],'바뀐 함수 = 12 개 (지시 범위 · 쓰기 함수 0)',ch);
  eq(add,['doc-app:fdAuto65','doc-app:fdcAiCost65','doc-app:fdcAiGet65','doc-app:fdcAiSet65','doc-app:sent65Html','doc-app:sent65Of','doc-app:v65OpenBind','doc-app:v65OpenBtn','doc-core:aiKey65','doc-core:sentRows65'],'새 함수 10 개'); eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut','mail30Modal'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return W.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut · mailDraftBuild · mail30Create · mail30Modal) 글자 그대로 — fdRun · fdInsAi 도 그대로 (부르는 곳만)',keys.filter(k=>A[k]!==B[k]));
  ['sentRows65','aiKey65'].forEach(n=>ok(!/spPut|graphMail|fetch\(|\.put\(|localStorage|aiPost/.test(B['doc-core:'+n]),n+' = 쓰기 · 네트워크 · AI 0'));
  ['sent65Of','sent65Html','v65OpenBtn','v65OpenBind','fdAuto65','fdcAiGet65','fdcAiSet65'].forEach(n=>ok(!/spPut|graphMail|dvWrite|chainUpdate|oblRun|aiPost/.test(B['doc-app:'+n]),n+' = SharePoint · COMPASS · 메일 · AI 쓰기 0'));
  ok(/spPut\(DOC\.V21\.COST_DIR\+/.test(B['doc-app:fdcAiCost65'])&&(B['doc-app:fdcAiCost65'].match(/spPut\(/g)||[]).length===1,'fdcAiCost65 = ai_cost 1 곳만 (保険証 · TO BANK 와 같은 곳)'); }
ok(!HG.test(JSON.stringify(D.V49665)),'화면 글자 (V49665) 한글 0');
{ const M=require('./r96g').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(M);   /* v0.49.6.66: m54 → m53 */
  ok(M.version==='m53'&&M.tool==='v0.49.6.65','使い方 m53 · tool v0.49.6.65',{v:M.version,t:M.tool});
  ok(/送付済みの Invoice を開いて確かめる/.test(t)&&/FD を開くと AI が自動で読む/.test(t)&&/送付済みも表示/.test(t)&&/送付後の再確認/.test(t),'使い方 = 2-3 送付済み · 8-4 自動 AI');
  ok(!HG.test(t),'使い方 한글 0'); ok(!/自動では動きません · 押した時だけ）/.test(t),'使い方 8 「FD チェック = 押した時だけ」 文 없앰');
  ok(R.manual(M).version==='m52','r96s.manual → m52'); }

console.log('(a) sentRows65');
{ const T='2699-03-31', sh={'TST2699-01':{fd_date:'2699-03-30'},'TST2699-02':{fd_date:'2699-01-29'},'TST2699-03':{fd_date:'2699-02-01'},'TST2699-04':{fd_date:'2699-04-02'},'TST2699-05':{fd_date:'30/03'},'TST2699-06':{fd_date:''},'LTST2699-07':{fd_date:'2699-03-30'},'TST2699-08':{}};
  const L=['TST2699-01','TST2699-01','TST2699-02','TST2699-03','TST2699-04','TST2699-05','TST2699-06','LTST2699-07','TST2699-08','TST2699-09'].map(iv=>({cr49f_invoice_no:iv}));
  eq(D.sentRows65(L, sh, T).map(x=>x.iv+'|'+x.fd),['TST2699-01|2699-03-30','TST2699-03|2699-02-01'],'60 日 안 · 같은 IV 1 · 60 日 밖 · 미래 · 형 틀림 · 빈칸 · 국내 (L) · FD送付日 없음 = 빠짐');
  eq(D.sentRows65(L, sh, T, 90).map(x=>x.iv),['TST2699-01','TST2699-02','TST2699-03'],'days 바꿈 (90)'); eq(D.sentRows65([{cr49f_invoice_no:'TST2699-02'}], {'TST2699-02':{fd_date:'2699-01-30'}}, T).length,1,'60 日 째 = 넣음 (경계)'); eq(D.sentRows65(null, null, T),[],'빈 입력'); eq(D.V49665.SENT_DAYS,60,'기본 60 日 (지시서)'); }
{ const k1=D.aiKey65('M\nQ1'), k2=D.aiKey65('M\nQ1'), k3=D.aiKey65('M\nQ2'); ok(k1===k2&&k1!==k3&&/^[0-9a-f]{16}_\d+$/.test(k1),'aiKey65 = 같은 물음 같은 열쇠 · 다른 물음 다른 열쇠',[k1,k3]); }

/* 작은 상자 — doc-app 함수를 떼어 가짜 S · DOC 로 돌림 */
const box=(names, env)=>{ const src=names.map(n=>B['doc-app:'+n]).join('\n'); const keys=Object.keys(env); return new Function(...keys, src+';return {'+names.join(',')+'};')(...keys.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');

console.log('(b) v8Compute 送付済み');
{ const mk=iv=>({cr49f_invoice_no:iv, cr49f_bookingid:'id-'+iv}), bk=[mk('TST2699-11'),mk('TST2699-12'),mk('TST2699-13')], sh={'TST2699-12':{fd_date:'2699-03-20'},'TST2699-13':{fd_date:'2699-03-21'}};
  const S={bk, pbk:[], today:'2699-03-31', sent65:false};
  const env={S, DOC:D, PTSAVE:{keep:{}}, v8Vis:()=>()=>true, todoRows:()=>[], v8Dom:()=>false, v29ZoneOf:b=>sh[b.cr49f_invoice_no]?'':'near', v29Sh:()=>sh, oblOf:()=>false,
    ptRowsShown:()=>bk, v29PastPt:()=>[], ptRowOf:b=>({iv:b.cr49f_invoice_no, ivRaw:b.cr49f_invoice_no}), v8Key:(x,p)=>({etd:'',cut:'',due:null,rank:p?1:5})};
  const F=box(['v8Compute'], env), F0=(()=>{ const src=A['doc-app:v8Compute'], k=Object.keys(env); return new Function(...k, src+';return v8Compute;')(...k.map(x=>env[x])); })();
  const r0=F.v8Compute(), o0=F0();
  eq(r0.all.map(o=>o.id), o0.all.map(o=>o.id),'끔 = 옛 판과 같은 행'); eq(r0.all.map(o=>o.id),['TST2699-11'],'끔 = FD送付日 있는 행 없음');
  S.sent65=true; const r1=F.v8Compute();
  eq(r1.all.map(o=>o.id+'|'+(o.sent||'')),['TST2699-11|','TST2699-12|2699-03-20','TST2699-13|2699-03-21'],'켬 = 送付済 행 (FD送付日)');
  ok(r1.all.filter(o=>o.sent).every(o=>o.t.length===0&&o.prim===null)&&r1.req.length===0&&r1.farReq.length===0,'送付済 행 = 要対応 · 催促 0 (#17)');
  const r2=(S.sent65=true, F.v8Compute()); eq(r2.all.length,3,'두 번 = 같은 수 (중복 0)'); S.sent65=false; }
{ ok(/o\.sent\?'<span class="dt-tag" data-sent65="'\+esc\(o\.sent\)\+'">'\+esc\(DOC\.V49665\.SENT_TAG/.test(B['doc-app:v8IvRowH']),'v8IvRowH = Invoice 칸에 「送付済 m/d」');
  eq(D.V49665.SENT_TAG.replace('{d}',D.ptDateS('2699-03-20','2699-03-31')),'送付済 03/20','표시 「送付済 03/20」');
  ok(/<button id="dtSent65" class="v8-all" aria-pressed="false">送付済みも表示<\/button>/.test(HTML)&&D.V49665.SENT_CHIP==='送付済みも表示','칩 「送付済みも表示」 (기본 꺼짐)');
  ok(/S\.sent65=false;/.test(B['doc-app:v8Start'])&&!/lsSet\([^)]*sent65/.test(HTML),'기본 끔 · 기억 안 함'); ok(/sb\.style\.display=ct\?'none':''/.test(B['doc-app:renderMain']),'契約 화면 = 칩 안 보임'); }

console.log('(c) 검색 · 送付後の再確認');
{ const calls=[], opened=[], st={textContent:''}; const S={bk:[{cr49f_invoice_no:'TST2699-21', cr49f_booking_no:'BKGTEST01', cr49f_bl_number:''}], pbk:[], extraBk:[], ct:{}};
  const env={S, DOC:D, $:id=>id==='dtQ'?{value:S._q}:st, openIv:async iv=>{ opened.push(iv); }, openCt:async id=>{ opened.push('ct:'+id); }, CT_SEL:'x',
    dvAll:async u=>{ calls.push(u); if(/cr49f_bookings/.test(u)&&/BKGTEST02/.test(u)) return [{cr49f_invoice_no:'TST2699-22'}]; if(/cr49f_bookings/.test(u)&&/BLTEST03/.test(u)) return [{cr49f_invoice_no:'TST2699-23'},{cr49f_invoice_no:'TST2699-24'}]; if(/cr49f_s_is/.test(u)) return [{_cr49f_sale_contract_id_value:'CT-1'}]; return []; }};
  const F=box(['runSearch'], env);
  S._q='bkgtest01'; await F.runSearch(); eq(opened.pop(),'TST2699-21','표에 있는 브킹 번호 → 그 Invoice (GET 0)'); eq(calls.length,0,'GET 0');
  S._q='BKGTEST02'; await F.runSearch(); eq(opened.pop(),'TST2699-22','표에 없는 브킹 번호 → COMPASS GET → 그 Invoice (送付済 · 옛 船積)'); ok(/cr49f_booking_no eq 'BKGTEST02' or cr49f_bl_number eq 'BKGTEST02'/.test(calls[0]),'GET = 브킹 · B/L 번호',calls[0]);
  S._q='BLTEST03'; await F.runSearch(); eq(opened.pop(),'TST2699-23','B/L 번호 2 건 → 첫 1 건'); ok(/2 件/.test(st.textContent),'2 건 알림',st.textContent);
  calls.length=0; S._q='LCTEST0001'; await F.runSearch(); eq(opened.pop(),'ct:CT-1','브킹 없음 = 옛 L/C 길 (S/I → 契約)'); eq(calls.length,2,'GET = 브킹 1 + S/I 1');
  S._q='TST2699-25'; await F.runSearch(); eq(opened.pop(),'TST2699-25','Invoice 번호 = 옛 판처럼 openIv (기간 제한 없음 · COMPASS)');
  ok(/if\(!b\)\{ const r=await dvAll\(`cr49f_bookings\?\$filter=cr49f_invoice_no eq/.test(B['doc-app:openIv']||''),'openIv = 표에 없으면 COMPASS 에서 (ETD · FD送付日 조건 없음)'); }
{ const F=box(['v65OpenBtn','v65OpenBind','sent65Of','sent65Html'], {DOC:D, esc, v29Sh:()=>({'TST2699-31':{fd_date:'2699-03-02'},'TST2699-32':{fd_date:''}}), runSearch:async()=>{}});
  ok(/data-open65="1"/.test(F.v65OpenBtn('TST2699-31'))&&/「TST2699-31」を開く/.test(F.v65OpenBtn('tst2699-31')),'표에 행 없음 = 「「IV」を開く」 단추'); eq(F.v65OpenBtn('ab'),'','짧은 글자 = 단추 없음');
  ok(/v65OpenBtn\(flt\)/.test(B['doc-app:renderIvTable'])&&/v65OpenBind\(box\)/.test(B['doc-app:renderIvTable'])&&/v65OpenBtn\(S\.q28\)/.test(B['doc-app:renderCtTable']),'Invoice · 契約 표 빈 화면에 단추');
  eq(F.sent65Of('tst2699-31'),'2699-03-02','sent65Of 대소문자'); eq(F.sent65Of('TST2699-32'),'','빈 FD送付日 = 아님');
  const h=F.sent65Html({iv:'TST2699-31'}); ok(/送付後の再確認（参考 · 銀行に出した後）/.test(h)&&/FD送付日 2699\/03\/02|FD送付日 /.test(h),'送付済 = 「送付後の再確認（参考 · 銀行に出した後）」',h); eq(F.sent65Html({iv:'TST2699-99'}),'','送付前 = 머리 없음');
  ok(/innerHTML=sent65Html\(r\)\+dvWrap\(S\.curTab/.test(B['doc-app:renderIv']),'renderIv = 모든 탭 위에 (S/I 는 契約 · Invoice 탭 전부)'); }

console.log('(d) fdAuto65 · fdcRun auto');
{ const log=[], S={fdRes:{}, fdBusy:{}, fdc:{}};
  const F=box(['fdAuto65'], {S, DOC:D, fdcRun:(iv,o)=>{ log.push('fdc:'+iv+':'+!!(o&&o.auto)); S.fdc[iv].busy=true; }, fdcAi51:(iv,o)=>{ log.push('ai:'+iv+':'+!!(o&&o.auto)); }});
  F.fdAuto65('tst2699-41'); eq(log,[],'fdRun 결과 없음 = 기다림');
  S.fdRes['TST2699-41']={}; S.fdBusy['TST2699-41']=true; F.fdAuto65('TST2699-41'); eq(log,[],'fdRun 중 = 기다림');
  S.fdBusy['TST2699-41']=false; F.fdAuto65('TST2699-41'); eq(log,['fdc:TST2699-41:true'],'fdRun 끝 → fdcRun(auto)');
  F.fdAuto65('TST2699-41'); eq(log.length,1,'fdcRun 중 = 다시 안 부름');
  S.fdc['TST2699-41'].busy=false; S.fdc['TST2699-41'].res={}; S.fdc['TST2699-41'].l51={}; F.fdAuto65('TST2699-41'); eq(log[1],'ai:TST2699-41:true','fdcRun 끝 → fdcAi51(auto)');
  F.fdAuto65('TST2699-41'); F.fdAuto65('TST2699-41'); eq(log.length,2,'한 번씩만 (이 화면 동안)');
  S.fdRes['TST2699-42']={}; S.fdc['TST2699-42']={res:{}, l51:{}}; F.fdAuto65('TST2699-42'); eq(log[2],'ai:TST2699-42:true','이미 FD チェック 누름 = fdcRun 다시 0 · AI 만');
  S.fdRes['TST2699-43']={}; S.fdc['TST2699-43']={res:{}, l51:null}; F.fdAuto65('TST2699-43'); eq(log.length,3,'원장 없음 = AI 0'); }
{ const f=B['doc-app:fdcRun'], f0=A['doc-app:fdcRun'];
  ok(/if\(!ob&&!opt\.auto&&lsGet\(LS\.apikey,''\)\)\{ await oblRun\(iv\);/.test(f),'auto = oblRun 부르지 않음 (쓰기 함수 부르는 조건 = 버튼만)');
  ok(/if\(opt\.auto\) X\.note=.*\n    else try\{ await chainUpdate\(iv, 'fd'/.test(f),'auto = chainUpdate 0 (버튼 = 옛 판 그대로)');
  ok(R.html(HTML).indexOf(f0)>=0&&/async function fdcRun\(iv\)\{/.test(f0),'옛 fdcRun (인자 1 개) = 버튼 길 그대로');
  ok(/fdcRun\(b\.dataset\.fdc\)/.test(B['doc-app:renderIv']),'「FD チェック」 버튼 = opt 없음 (= 옛 판 동작)');
  ok(/fdAuto65\(r\.iv\);/.test(B['doc-app:fdTabAfter'])&&/if\(!S\.fdRes\[r\.iv\]&&!S\.fdBusy\[r\.iv\]\) fdRun\(r\.iv\);/.test(B['doc-app:fdTabAfter']),'fdTabAfter = 옛 fdRun 자동 + fdAuto65'); }

console.log('(e) fdcAi51 자동 · 이 PC 의 답 · ai_cost · 실패');
{ const mem={}; const localStorage={get length(){ return Object.keys(mem).length; }, key:i=>Object.keys(mem)[i], getItem:k=>k in mem?mem[k]:null, setItem:(k,v)=>{ mem[k]=String(v); }, removeItem:k=>{ delete mem[k]; }};
  const puts=[], ai=[]; let failAi=false, key='k-test';
  const U=[{id:'u1'},{id:'u2'}], Q=[{doc:'IV', text:'Q-IV'},{doc:'PL', text:'Q-PL'}];
  const DD=Object.assign({}, D, {aiUnits51:()=>U, aiCalls61:()=>Q, aiParse61:t=>JSON.parse(t), aiMerge61:(u,parts)=>Object.assign({},...parts.map(p=>p.map)), aiPrompt61:()=>({}), aiCost61:()=>0.05, fdcLed51:()=>[{grp:'LED', id:'l1'}], fdcSummary:()=>({})});
  const S={fdc:{}, cur:{iv:'TST2699-51'}, me:{code:'T1', admin:false}};
  const env={S, DOC:DD, esc, localStorage, lsGet:(k,d)=>k==='apikey'?key:d, LS:{apikey:'apikey'}, renderIv:()=>{}, BLCHK_AI:{model:'m-test', price:{}}, aiText:j=>j.t,
    mapLimit:async(a,n,fn)=>{ for(let i=0;i<a.length;i++) await fn(a[i],i); }, aiPost:async(k,b)=>{ if(failAi) throw new Error('AI 529'); ai.push(b.messages[0].content); return {t:JSON.stringify({[b.messages[0].content==='Q-IV'?'u1':'u2']:{q:'X'}}), usage:{}}; },
    spPut:async(p,b)=>{ puts.push({p, b:JSON.parse(b)}); }};
  const F=box(['fdcAi51','fdcAiGet65','fdcAiSet65','fdcAiCost65','fdcLedFoot51'], env);
  const mkX=()=>({res:{items:[]}, l51:{L:{}, X:{}}});
  S.fdc['TST2699-51']=mkX(); await F.fdcAi51('TST2699-51',{auto:true}); const X=S.fdc['TST2699-51'];
  eq(ai,['Q-IV','Q-PL'],'처음 = 서류마다 AI 1 회 (2 회)'); ok(/^AI:? |AI/.test(X.aiMsg)&&!X.aiErr,'처음 = 끝 알림',X.aiMsg); eq(Object.keys(X.l51.X.ai).sort(),['u1','u2'],'답 = 원장에 씀 (화면)');
  eq(puts.length,1,'ai_cost 1 건'); ok(/^古紙\/-\. AI 活用\/D-00\/doc_tool\/ai_cost\/\d{8}\/TST2699-51_fdcreq_\d{8}-\d{6}\.json$/.test(puts[0].p),'ai_cost 이름 = 保険証 · TO BANK 와 같은 꼴',puts[0].p);
  ok(D.guardOut(puts[0].p)===true,'ai_cost 이름 = guardOut 통과 (true)',puts[0].p);
  eq([puts[0].b.kind, puts[0].b.calls, puts[0].b.usd, puts[0].b.iv],['fdc_req',2,0.1,'TST2699-51'],'ai_cost 내용 (kind · calls · usd)');
  eq(Object.keys(mem).filter(k=>k.indexOf('doc_tool_fdcai65:')===0).length,2,'이 PC 에 답 2 개 (물음 열쇠)');
  S.fdc['TST2699-51']=mkX(); await F.fdcAi51('TST2699-51',{auto:true}); const X2=S.fdc['TST2699-51'];
  eq(ai.length,2,'두 번째 (같은 물음) = AI 0'); eq(puts.length,1,'두 번째 = ai_cost 0'); ok(/前に読んだ答えを使いました（2 件 · 待ち時間なし）/.test(X2.aiMsg),'「前に読んだ答え」',X2.aiMsg); eq(Object.keys(X2.l51.X.ai).sort(),['u1','u2'],'두 번째 = 같은 답');
  failAi=true; Object.keys(mem).forEach(k=>delete mem[k]); S.fdc['TST2699-52']=mkX(); S.cur.iv='TST2699-52'; await F.fdcAi51('TST2699-52',{auto:true}); const X3=S.fdc['TST2699-52'];
  ok(/^△ AI で読めませんでした（AI 529）/.test(X3.aiMsg)&&X3.aiErr==='AI 529'&&!X3.aiBusy,'실패 = △ · 멈추지 않음',X3.aiMsg);
  X3.l51={L:{}, X:{}, na:0}; const foot=F.fdcLedFoot51('TST2699-52', X3); ok(/>もう一度 \(2\)<\/button>/.test(foot),'실패 뒤 단추 = 「もう一度」',foot);
  failAi=false; await F.fdcAi51('TST2699-52'); ok(!S.fdc['TST2699-52'].aiErr&&ai.length===4,'「もう一度」 = AI 다시 (성공)');
  key=''; S.fdc['TST2699-53']=mkX(); S.cur.iv='TST2699-53'; await F.fdcAi51('TST2699-53',{auto:true}); eq(S.fdc['TST2699-53'].aiMsg,D.V49665.AUTO_NOKEY,'키 없음 = AI 0 · 알림'); eq(ai.length,4,'키 없음 AI 0');
  key='k'; for(let i=0;i<D.V49665.CACHE_MAX+5;i++) F.fdcAiSet65('x'+i,{a:1}); ok(Object.keys(mem).filter(k=>k.indexOf('doc_tool_fdcai65:')===0).length<=D.V49665.CACHE_MAX,'이 PC 의 답 = 최대 '+D.V49665.CACHE_MAX);
  F.fdcAiSet65('empty',{}); eq(F.fdcAiGet65('empty'),null,'빈 답 = 저장 0 (다음에 AI)'); mem['doc_tool_fdcai65:bad']='{x'; eq(F.fdcAiGet65('bad'),null,'깨진 답 = null (AI 다시)'); }

console.log(pass+' PASS · '+fail+' FAIL'); if(fail) process.exit(1);
})().catch(e=>{ console.log('FAIL (예외)', e&&e.stack); process.exit(1); });
