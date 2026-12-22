/* v0.49.6.57 시험 (지시서 D-00 R96Y · 미츠나리 M-57 고칠 것 6) — ACL ✓ の根拠 · 가짜 값만 (TST2699-01 · TESTBK99 · example.test) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.57 · 푸터 ✦ · r96y 로 되돌리면 v0.49.6.56 (8bf3d86) 와 바이트 같음 · 바뀐 함수 = judgeIv · loadHon · buildHon · loadTodoMail · ivRow40 · aclTabHtml · 새 함수 = aclBasis57 · hit57 · fold57Need · 쓰기 함수 · guard* 바뀜 0 · 바뀐 줄 한글 0 · 使い方 m46
   (a) aclBasis57 — 네 길 (① 本登録メール · ② 乙仲 「本登録済」 · ③ 後の段階 · ④ B/L Draft 訂正) · 메일 = 일시 · 보낸 사람 · 제목 · 폴더 · 下書き · rcp@ CC 유무 (この画面だけ) · 묶은 번호 · 본문 낱말 · CSV = 공용 기록
   (b) 판정은 그대로 — s 바뀜 0 · why 앞부분 그대로 (근거는 뒤에) · 済 아님 = 근거 없음
   (c) 화면 (가짜 세계): 本登録 메일 (rcp@ CC 없음) → 목록 칸 title 끝 + ACL 탭 맨 위 「✓ の根拠: ① 本登録メール … この画面だけ」 · 메일 읽기 = GET 만 · 폴더 이름 = GET me/mailFolders 만
   (d) 메일 읽는 칸 = parentFolderId · isDraft (loadHon · loadTodoMail) — 거르기 · 판정에는 안 씀 (원인 확정 뒤 = 고칠 것 0 · 7)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96x').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.58 (R96X): R96X 바뀜 되돌림 (새 시험 = v49658.js) */
const R=require('./r96y');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<27}).toString(); }catch(e){ return ''; } };
const OLD=git('8bf3d86','index.html'), OLDM=git('8bf3d86','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.57<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.57'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.57 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96y 로 되돌리면 v0.49.6.56 (8bf3d86) 와 바이트 같음');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 · 화면 글 = 일본어)');
{ const M=require('./r96x').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(M.version==='m46'&&M.tool==='v0.49.6.57','manual.json m46 · tool v0.49.6.57');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m46 → m45 = 8bf3d86 manual.json 과 같음');
  const s=M.sections.find(x=>x.id==='5'); ok(!!s&&/✓ の根拠/.test(s.md)&&/この画面だけ/.test(s.md)&&!HG.test(JSON.stringify(s))&&s.keys.indexOf('根拠')>=0,'使い方 5 장 ✓ の根拠 (한글 0)'); }
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:aclTabHtml','doc-app:buildHon','doc-app:ivRow40','doc-app:loadHon','doc-app:loadTodoMail','doc-core:judgeIv'],'바뀐 함수 = judgeIv · loadHon · buildHon · loadTodoMail · ivRow40 · aclTabHtml');
  eq(added,['doc-app:fold57Need','doc-core:aclBasis57','doc-core:hit57'],'새 함수 = aclBasis57 · hit57 · fold57Need'); eq(gone,[],'없어진 함수 0');
  const WF=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','askPut','blAiPut49'];   /* verify_round.py WRITE_FNS + askPut · blAiPut49 */
  const K=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WF.indexOf(n)>=0||/^guard/.test(n); }); ok(K.length>=20,'쓰기 함수 목록 '+K.length);
  eq(K.filter(k=>A[k]!==B[k]),[],'쓰기 함수 · guard* 바뀜 0');
  const j0=A['doc-core:judgeIv'].split('\n'), j1=B['doc-core:judgeIv'].split('\n'), add=j1.filter(l=>j0.indexOf(l)<0);
  ok(j1.length===j0.length+1&&add.length===1&&/^    aclBasis57\(out, x\);/.test(add[0])&&j0.every(l=>j1.indexOf(l)>=0),'judgeIv = aclBasis57 한 줄 더함 (aclLater 다음) · 그 밖 글자 그대로',add);
  ok(j1.indexOf(add[0])===j1.findIndex(l=>/^    aclLater\(out, x\);/.test(l))+1,'aclBasis57 = aclLater 바로 다음 (판정이 다 정해진 뒤)');
  const fn57=B['doc-app:fold57Need']; ok(/graphFetch\(GRAPH\+'me\/mailFolders\/'/.test(fn57)&&!/method|POST|PATCH|DELETE|spPut|graphMail/.test(fn57),'fold57Need = GET me/mailFolders 만 (쓰기 0)');
  ok(!/method|spPut|graphMail|stateWrite/.test(B['doc-core:aclBasis57']),'aclBasis57 = 순수 (쓰기 · 통신 0)'); }

console.log('(a) aclBasis57 — 네 길');
const DOC=core(HTML), V=DOC.V49657, IV='TST2699-01';
const mk=(s,why,extra)=>({acl:Object.assign({s, why, files:[]}, extra||{})});
const hon1={at:'2026-12-17T00:15:00Z', name:'試験 太郎', text:'[本登録依頼] '+IV+'\nD/R を確認しました。本登録をお願いいたします。', subj:'[本登録依頼] '+IV, body:'D/R を確認しました。本登録をお願いいたします。', folder:'f-sent', draft:false, src:'mail', noRcp:true, mine:true};
{ const o=mk('done','本登録済 (12/17 試験 太郎) · 照合 相違あり',{hon:hon1}); DOC.aclBasis57(o,{iv:IV, hon:[hon1], foldName:{'f-sent':'送信済みアイテム'}});
  const b=o.acl.basis; ok(b&&b.path==='hon'&&b.label===V.P1,'① 本登録メール',b);
  ok(/^本登録済 \(12\/17 試験 太郎\) · 照合 相違あり · ✓ の根拠: ① 本登録メール — 12\/17 09:15 試験 太郎 「\[本登録依頼\] TST2699-01」 · 送信済みアイテム · この画面だけ（自分のメールボックス · rcp@ CC なし） · Invoice 番号で結んだ · 「.*本登録をお願い.*」$/.test(o.acl.why),'why = 앞 그대로 + 근거 (일시 JST · 보낸 사람 · 제목 · 폴더 · この画面だけ · Invoice 번호)',o.acl.why);
  ok(b.only===true&&o.acl.s==='done','rcp@ CC 없음 = only (ACL 탭 빨강) · s 그대로'); }
{ const h=Object.assign({}, hon1, {noRcp:false, folder:'f-in'}); const o=mk('done','本登録済',{hon:h}); DOC.aclBasis57(o,{iv:IV, hon:[h, hon1], foldName:{'f-in':'受信トレイ'}});
  ok(/受信トレイ · rcp@ CC あり · Invoice 番号で結んだ/.test(o.acl.why)&&/ほか 1 通/.test(o.acl.why)&&o.acl.basis.only===false,'rcp@ CC 있음 · 폴더 이름 · ほか n 通',o.acl.why); }
{ const h=Object.assign({}, hon1, {draft:true, folder:'f-dr', noRcp:false}); const o=mk('done','本登録済',{hon:h}); DOC.aclBasis57(o,{iv:IV, hon:[h]});
  ok(/下書き（未送信） · フォルダ不明 · rcp@ CC あり/.test(o.acl.why)&&o.acl.basis.only===true,'下書き = 표시 + only (폴더 이름 못 읽음 = フォルダ不明)',o.acl.why); }
{ const h={at:'2026-12-16T01:00:00Z', name:'試験 花子', text:'[本登録依頼] Re: BKG TESTBK99 D/R', invoices:[], src:'mail', noRcp:true}; const o=mk('done','本登録済',{hon:h}); DOC.aclBasis57(o,{iv:IV, bookingNo:'TESTBK99', hon:[h]});
  ok(/番号 TESTBK99 で結んだ/.test(o.acl.why)&&/「\[本登録依頼\] Re: BKG TESTBK99 D\/R」/.test(o.acl.why),'Invoice 번호 없음 = 묶은 번호 (ブッキング) 표시 · 제목 = text 첫 줄',o.acl.why); }
{ const h={at:'2026-12-15T01:00:00Z', name:'試験', text:'TEST '+IV, invoices:[IV], src:'csv'}; const o=mk('done','本登録済',{hon:h}); DOC.aclBasis57(o,{iv:IV, hon:[h]});
  ok(/メール一覧 CSV（共有の記録）/.test(o.acl.why)&&!/この画面だけ/.test(o.acl.why)&&o.acl.basis.only===false,'CSV = 공용 기록 (この画面だけ 아님)',o.acl.why); }
{ const ot={at:'2026-12-17T06:29:00Z', subj:'Re: 仮ACL '+IV, body:'お世話になります。本登録致しました。よろしくお願いします。', from:'乙仲 試験', folder:'f-in', draft:false, rcp:false};
  const o=mk('done','乙仲 本登録済み (12/17) · 照合 相違あり'); DOC.aclBasis57(o,{iv:IV, honOtsu:ot, foldName:{'f-in':'受信トレイ'}});
  ok(o.acl.basis.path==='otsu'&&/✓ の根拠: ② 乙仲の「本登録済」メール — 12\/17 15:29 乙仲 試験 「Re: 仮ACL TST2699-01」 · 受信トレイ · この画面だけ/.test(o.acl.why)&&/「.*本登録致しました.*」/.test(o.acl.why),'② 乙仲 (보낸 사람 · 제목 · 맞은 낱말)',o.acl.why);
  const ot2=Object.assign({}, ot, {subj:'Re: 仮ACL', body:'本登録しましたらご連絡ください', rcp:true}); const o2=mk('done','乙仲 本登録済み'); DOC.aclBasis57(o2,{iv:IV, honOtsu:ot2});
  ok(/この船積に結んだメール/.test(o2.acl.why)&&/「[^」]*本登録しましたらご連絡ください」/.test(o2.acl.why)&&/rcp@ CC あり/.test(o2.acl.why),'번호 없는 메일 = 「この船積に結んだメール」 · 맞은 낱말 그대로 (오인 묶음 · 「しましたら」 이 화면 한 장으로 보임)',o2.acl.why); }
{ const o=mk('done','参考（B/L で訂正済み） — Consignee は B/L Draft で S/I と同じ',{ref:DOC.V26.BL_FIXED, refFields:['Consignee']}); DOC.aclBasis57(o,{iv:IV, blFix:{ok:true, fields:['Consignee'], file:IV+'_FRT MEMO.pdf'}});
  ok(o.acl.basis.path==='blfix'&&/✓ の根拠: ④ B\/L Draft で訂正済み — Consignee \(TST2699-01_FRT MEMO\.pdf\)$/.test(o.acl.why),'④ B/L Draft 訂正',o.acl.why); }
{ const o=mk('done','参考（後の段階で確認済み — FINAL DOCUMENT あり）',{ref:DOC.V26.LATER}); o.fd={s:'done', why:'FINAL DOCUMENT あり'}; DOC.aclBasis57(o,{iv:IV});
  ok(o.acl.basis.path==='later'&&/✓ の根拠: ③ 後の段階 — FINAL DOCUMENT あり$/.test(o.acl.why),'③ 後の段階',o.acl.why); }
console.log('(b) 판정 그대로');
['diff','todo','wait','not','unk','load'].forEach(s=>{ const o=mk(s,'W',{hon:hon1}); DOC.aclBasis57(o,{iv:IV, hon:[hon1], honOtsu:{at:'x'}}); ok(!o.acl.basis&&o.acl.why==='W'&&o.acl.s===s,'済 아님 ('+s+') = 근거 없음 · why 그대로'); });
{ const o=mk('done','X'); DOC.aclBasis57(o,{iv:IV}); ok(!o.acl.basis&&o.acl.why==='X','길을 모름 = 근거 붙이지 않음 (지어내지 않음)'); }
ok(DOC.hit57('a b\nc 本登録済 d',DOC.V40A.HON_DONE_RE)==='a b c 本登録済 d'&&DOC.hit57('x'.repeat(40)+'本登録'+'y'.repeat(40),/本登録/)==='…'+'x'.repeat(18)+'本登録'+'y'.repeat(18)+'…'&&DOC.hit57('なし',/本登録/)==='','hit57 (1 줄 · 앞뒤 18 자 · 없음 = 빈 글)');
eq([DOC.hm57('2026-12-17T09:38:39Z'),DOC.hm57('')],['12/17 18:38','?'],'hm57 = 일본 시각');

console.log('(d) 메일 읽는 칸');
{ const lh=B['doc-app:loadHon'], lt=B['doc-app:loadTodoMail'];
  ok(/\$select=id,subject,from,sentDateTime,bodyPreview,toRecipients,ccRecipients,parentFolderId,isDraft&/.test(lh)&&/folder:m\.parentFolderId\|\|'', draft:!!m\.isDraft/.test(lh),'loadHon = parentFolderId · isDraft 읽음 (표시만)');
  ok(/bodyPreview,parentFolderId,isDraft&\$expand/.test(lt)&&/m\.folder=g\.parentFolderId\|\|''; m\.draft=!!g\.isDraft; m\.rcp=DOC\.honRcp\(g,/.test(lt),'loadTodoMail = parentFolderId · isDraft · rcp@ (표시만)');
  ok(!/isDraft eq|\.draft\)? *return|if\(m\.draft\)|draft&&/.test(lh+lt+B['doc-app:buildHon']+B['doc-app:ivRow40']),'下書き 거르기 = 이번 판 0 (원인 확정 뒤 · 고칠 것 0)'); }

console.log('(c) 화면 (가짜 세계)');
if(require.main===module){ (async()=>{
  try{ const X=require('./fake'), W=X.world(); W.messages[0].parentFolderId='fold-test-1'; const IVB=W.bookings.map(b=>b.cr49f_invoice_no).find(v=>/^NBB/.test(v)), IVA=W.bookings.map(b=>b.cr49f_invoice_no).find(v=>/^NAA/.test(v));   /* 仮の世界の値 (fake.js) */
    const w=await X.page(W,{ls:{doc_tool_who:'all',doc_tool_hide_fd:'0'}});
    const bas=JSON.parse(w.eval("JSON.stringify((ivRow(S.bk.find(b=>DOC.up(b.cr49f_invoice_no)==='"+IVB+"')).cells.acl||{}).basis||null)"));
    ok(bas&&bas.path==='hon'&&bas.mail&&bas.mail.from==='佐藤'&&bas.mail.subj.indexOf(IVB)>=0&&bas.mail.rcp===false&&bas.only===true,'NBB = ① 本登録メール (佐藤 · 제목 · rcp@ 없음 = この画面だけ)',bas);
    const tip=w.eval("(ivRow(S.bk.find(b=>DOC.up(b.cr49f_invoice_no)==='"+IVB+"')).cells.acl||{}).why");
    ok(/^本登録済 \(\d+\/\d+ 佐藤\)/.test(tip)&&/ · ✓ の根拠: ① 本登録メール — /.test(tip),'목록 칸 말풍선 (why) = 앞 그대로 + 끝에 근거',tip);
    await X.sleep(300);
    ok(W.req.filter(r=>/mailFolders/.test(r)).length>=1&&W.req.filter(r=>/mailFolders/.test(r)).every(r=>/^GET /.test(r)&&/fold-test-1/.test(r)),'폴더 이름 = GET me/mailFolders/{id} 만',W.req.filter(r=>/mailFolders/.test(r)));
    ok(W.req.filter(r=>/\/me\/messages/.test(r)).every(r=>/^GET /.test(r))&&!W.writes.length,'메일 = 읽기만 · 쓰기 0');
    w.document.getElementById('dtQ').value=IVB; w.document.getElementById('dtGo').click();
    await X.until(()=>w.document.getElementById('dtIv').style.display==='flex'&&((w.document.getElementById('dtIvSum')||{}).textContent||'').indexOf(IVB)>=0);
    w.document.querySelector('#dtIvTabs button[data-tab="acl"]').click();
    const el=w.document.getElementById('dtAclBasis'), c2=w.document.querySelector('#dtIvBody .av-concl');
    ok(el&&/^✓ の根拠: ① 本登録メール — \d+\/\d+ \d\d:\d\d 佐藤 「\[本登録依頼\] Re: \S+ BKG TESTBK3」 · フォルダ不明 · この画面だけ（自分のメールボックス · rcp@ CC なし） · Invoice 番号で結んだ/.test(el.textContent)&&/dt-c-diff/.test(el.className),'ACL 탭 맨 위 「✓ の根拠」 (빨강 = この画面だけ)',el&&[el.textContent,el.className]);
    ok(c2&&/^問題なし/.test(c2.textContent),'결론 줄 (問題なし) 그대로',c2&&c2.textContent);
    w.document.querySelector('#dtIv [data-back]').click();
    w.document.getElementById('dtQ').value=IVA; w.document.getElementById('dtGo').click();
    await X.until(()=>w.document.getElementById('dtIv').style.display==='flex'&&((w.document.getElementById('dtIvSum')||{}).textContent||'').indexOf(IVA)>=0);
    w.document.querySelector('#dtIvTabs button[data-tab="acl"]').click();
    ok(!w.document.getElementById('dtAclBasis'),'相違 (本登録 없음) = 근거 줄 없음');
  }catch(e){ fail++; console.log('FAIL 예외',e.stack); }
  console.log(`v49657 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
})(); }
