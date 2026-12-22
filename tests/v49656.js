/* v0.49.6.56 시험 (지시서 D-00 R96T · 결정 #110 · #111) — MITSUNARI 送付前確認 · 가짜 값만 (TST2699-01 · LRS-2699TST1 · example.test) · 네트워크 없음 · 쓰기 0 · AI 0
   (0) 판 0.49.6.56 · 푸터 ✦ · r96t 로 되돌리면 v0.49.6.55 (af56e29) 와 바이트 같음 · 바뀐 함수 = fdTabHtml · fdTabAfter · mailDraftBuild (허용 줄 · 형님 승인 #110) · 새 함수 = ps* · 그 밖 쓰기 함수 · guard* 바뀜 0 · 바뀐 줄 한글 0 · 使い方 m45
   (a) psMake = AI 相談의 꼴 + kind (pre_send · pre_send_ack · pre_send_over) · 門番 guardAsk 그대로 통과 (_actions/ask/{日}/{id}.json)
   (b) psPick · psFd · psHmIso (결과 · 기록 이름 · FD 본체 = TO BANK 뺌)
   (c) psState (FD 없음 · 待ち · 動いていません · 未依頼 · FD 바뀜 · OK · NG · 要目視 · 失敗) · psGateNeed
   (d) 앱 (가짜 상자): psGate = OK 면 묻지 않음 · OK 아니면 이유 · 빈 이유 = 下書き 0 · 이유 = kind pre_send_over 기록 1 건 · psRequest 자동 = FD 마다 15 분에 1 번 · T/T = 아무것도 안 함
   (e) 화면 (가짜 세계): L/C 결과 없음 = 理由の窓 · やめる = 下書き 0 · 이유 = pre_send_over 1 건 · 今の FD OK = 묻지 않음
   (f) mailDraftBuild = 'ship' 일 때만 psGate (한 줄 · 그 밖 글자 그대로) · ps* 는 askPut 만 씀 (spPut · 다른 쓰기 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96y').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.57 (R96Y): R96Y 바뀜 되돌림 (새 시험 = v49657.js) */
const R=require('./r96t');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('af56e29','index.html'), OLDM=git('af56e29','manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.56<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.56'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.56 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96t 로 되돌리면 v0.49.6.55 (af56e29) 와 바이트 같음');
ok(!HG.test(R.PAIRS.map(p=>p[0]).join('')),'바뀐 줄 한글 0 (주석 · 화면 글 = 일본어)');
{ const M=require('./r96y').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))); ok(M.version==='m45'&&M.tool==='v0.49.6.56','manual.json m45 · tool v0.49.6.56');
  ok(!!OLDM&&JSON.stringify(R.manual(M))===JSON.stringify(JSON.parse(OLDM)),'使い方 m45 → m44 = af56e29 manual.json 과 같음');
  const s=M.sections.find(x=>x.id==='8-3'); ok(!!s&&/ミツナリ確認/.test(s.title)&&!HG.test(JSON.stringify(s))&&s.keys.indexOf('確認しました')>=0&&/TO BANK は見ません/.test(s.md)&&/理由/.test(s.md),'使い方 8-3 ミツナリ確認 (keys · TO BANK 안 봄 · 이유 · 한글 0)'); }
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:fdTabAfter','doc-app:fdTabHtml','doc-app:mailDraftBuild'],'바뀐 함수 = fdTabHtml · fdTabAfter · mailDraftBuild');
  eq(added,['doc-app:psAck','doc-app:psAfter','doc-app:psAsk','doc-app:psCard','doc-app:psCtx','doc-app:psFdHtml','doc-app:psGate','doc-app:psLoad','doc-app:psRequest','doc-app:psSend','doc-app:psWait','doc-core:psFd','doc-core:psMake','doc-core:psPick','doc-core:psState'],'새 함수 = ps* 만'); eq(gone,[],'없어진 함수 0');
  const WF=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','askPut','blAiPut49'];   /* verify_round.py WRITE_FNS + askPut · blAiPut49 */
  const K=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WF.indexOf(n)>=0||/^guard/.test(n); }); ok(K.length>=20,'쓰기 함수 목록 '+K.length);
  eq(K.filter(k=>A[k]!==B[k]),['doc-app:mailDraftBuild'],'쓰기 함수 · guard* 중 바뀐 것 = mailDraftBuild 하나 (지시서 허용 줄)');
  const md0=A['doc-app:mailDraftBuild'].split('\n'), md1=B['doc-app:mailDraftBuild'].split('\n'), add=md1.filter(l=>md0.indexOf(l)<0);
  ok(md1.length===md0.length+1&&add.length===1&&/^  if\(kind==='ship'&&!\(await psGate\(iv\)\)\) throw new Error\(DOC\.V49656\.GATE_NO\);/.test(add[0])&&md0.every(l=>md1.indexOf(l)>=0),'mailDraftBuild = psGate 한 줄 더함 · 그 밖 글자 그대로',add);
  ok(md1.indexOf(add[0])===md1.findIndex(l=>/swbDraft\(iv, b, ctx\)/.test(l))+1,'psGate = swb 다음 · 宛先 · 本文 만들기 전');
  const PS=Object.keys(B).filter(k=>/:ps[A-Z]/.test(k)).map(k=>B[k]).join('\n');
  ok(!/spPut|dvWrite|graphMail|mail30Create|siWrite|chainUpdate/.test(PS)&&/askPut\(DOC\.askPath\(/.test(B['doc-app:psSend']),'ps* 의 쓰기 = psSend 의 askPut 하나 (門番 guardAsk)'); }
else ok(false,'af56e29 을 읽지 못함');

const D=core(HTML), V=D.V49656, IV='TST2699-01';
console.log('(a) psMake · 門番');
{ const ms=Date.UTC(2026,11,17,8,30,0);
  const a=D.psMake({kind:'pre_send', code:'T01', who:'staff1@example.test', iv:IV, card:{iv:IV, contract:'LRS-2699TST1', fd_name:IV+'_FD.pdf'}, ver:'0.49.6.56', ms, rnd:'ab12'});
  ok(a.kind==='pre_send'&&a.scope==='iv'&&a.iv===IV&&a.tab==='fd'&&a.text===V.TEXT.pre_send&&a.card.contract==='LRS-2699TST1'&&a.at==='2026-12-17T17:30:00+09:00','pre_send 의 꼴',a);
  eq(D.guardAsk(D.askPath(D.askDay(ms), a.ask_id), JSON.stringify(a)),'ask','門番 guardAsk 그대로 통과 (_actions/ask/)');
  const b=D.psMake({kind:'pre_send_over', code:'T01', iv:IV, text:'18 時に銀行へ出すため', card:{result:IV+'_20261217-173501.json', reason:'18 時に銀行へ出すため'}, ms, rnd:'cd34'});
  ok(b.kind==='pre_send_over'&&b.text==='18 時に銀行へ出すため'&&D.guardAsk(D.askPath(D.askDay(ms), b.ask_id), JSON.stringify(b))==='ask','pre_send_over = 이유 글 · 門番 통과');
  ok(D.psMake({kind:'send_mail', iv:IV, ms, rnd:'x'}).kind==='pre_send','모르는 kind = pre_send (메일 보내기 등 0)');
  let thrown=false; try{ D.guardAsk(D.askPath(D.askDay(ms), a.ask_id), JSON.stringify(Object.assign({}, a, {text:''}))); }catch(e){ thrown=true; } ok(thrown,'빈 글 = 門番이 막음 (그대로)'); }

console.log('(b) psPick · psFd · psHmIso');
{ const n=[IV+'_20261217-173501.json', IV+'_20261217-180000.json', IV+'_20261217-180100_ack_ab12.json', IV+'_20261217-175900_over_cd34.json', 'TST2699-02_20261217-190000.json', 'x.json', IV+'_2026121-1.json'];
  eq(D.psPick(n, IV.toLowerCase()),{result:IV+'_20261217-180000.json', marks:[IV+'_20261217-175900_over_cd34.json', IV+'_20261217-180100_ack_ab12.json']},'결과 = 가장 새 것 · 기록 따로 · 다른 IV · 틀린 이름 뺌');
  eq(D.psPick([], IV),{result:null, marks:[]},'없음');
  const f=[{name:IV+'_FD.pdf', lastModified:'2026-12-17T08:00:00Z', size:100}, {name:IV+'_FD_REV.pdf', lastModified:'2026-12-17T09:00:00Z', size:120}, {name:IV+'_TO BANK.pdf', lastModified:'2026-12-17T10:00:00Z'}, {name:IV+'_FD.pdf', sub:'通関', lastModified:'2026-12-17T11:00:00Z'}, {name:IV+'_FD_DATA.pdf', lastModified:'2026-12-17T12:00:00Z'}];
  eq((D.psFd(f)||{}).name, IV+'_FD_REV.pdf','FD 본체 = 새 것 (TO BANK · 아래 폴더 · FD_DATA 뺌)'); eq(D.psFd([{name:IV+'_TO BANK.pdf'}]),null,'TO BANK 만 = 없음');
  eq(D.psHmIso('2026-12-17T08:05:00+09:00'),'12/17 08:05','시각 표시'); }

console.log('(c) psState · psGateNeed');
{ const fd={name:IV+'_FD.pdf', size:100}, now=Date.UTC(2026,11,17,9,0,0);
  const res=(v,c,extra)=>Object.assign({fd:{name:IV+'_FD.pdf', size:100}, verdict:v, counts:c, at:'2026-12-17T17:45:00+09:00', prompt_version:'ps_v1', items:[{status:'ok'}]}, extra||{});
  eq(D.psState(res('ok',{ok:3}), null, null, now).st,'nofd','FD 없음');
  eq(D.psState(null, fd, {t0:now-60e3, hm:'17:59'}, now),{st:'wait', line:'ミツナリ確認: 待ち（依頼 17:59 · 10 分ほど）'},'待ち');
  eq(D.psState(null, fd, {t0:now-13*60e3, hm:'17:47'}, now),{st:'stop', line:'ミツナリ確認が動いていません（依頼から 13 分）— 管理者に連絡してください'},'12 분 넘음 = 動いていません');
  eq(D.psState(null, fd, null, now).st,'none','未依頼');
  eq(D.psState(res('ok',{ok:3}), {name:IV+'_FD.pdf', size:101}, null, now).st,'old','FD 크기 바뀜 = 確認し直し待ち');
  eq(D.psState(res('ok',{ok:3}), {name:IV+'_FD_REV.pdf', size:100}, null, now).st,'old','FD 이름 바뀜 = 確認し直し待ち');
  eq(D.psState(res('ok',{ok:3}), fd, null, now),{st:'ok', line:'ミツナリ確認: OK（12/17 17:45 · ps_v1）'},'OK (시각 · 프롬프트 판)');
  eq(D.psState(res('ng',{ok:3, ng:2, review:1, cannot:1}), fd, null, now),{st:'ng', line:'ミツナリ確認: NG 2 件 · 要目視 2 件（12/17 17:45）'},'NG n · 要目視 (review + cannot)');
  eq(D.psState(res('review',{ok:3, review:4}), fd, null, now).line,'ミツナリ確認: 要目視 4 件（12/17 17:45）','要目視');
  eq(D.psState(res('review',{ok:0}, {error:'no_lc', items:[], cannot:[{what:'L/C 原文', why:'L/C 保管所（_READ）に原文がありません'}]}), fd, null, now),{st:'err', line:'ミツナリ確認ができませんでした（L/C 保管所（_READ）に原文がありません）— もう一度依頼してください'},'失敗 = 이유');
  ok(D.psGateNeed({st:'ok'})===false&&['ng','review','none','old','wait','stop','err','nofd'].every(s=>D.psGateNeed({st:s}))&&D.psGateNeed(null),'psGateNeed = OK 일 때만 묻지 않음');
  ok(!HG.test(JSON.stringify(V)),'화면 글 (V49656) 한글 0'); }

console.log('(d) 앱 (가짜 상자 · 네트워크 0)');
{ const NAMES=['psCtx','psCard','psLoad','psSend','psRequest','psAsk','psGate','psWait'];
  const mk=(o)=>{ const puts=[], prompts=[], toasts=[], store={}; const files={}; const els={}, el=id=>els[id]||(els[id]={value:'', focus(){}});
    const env={ DOC:D, S:{bk:[{cr49f_invoice_no:IV, _cr49f_sale_contract_id_value:'c1', cr49f_main_ship_name:'TEST VESSEL', cr49f_bl_number:'TESTBL1', cr49f_etd:'2026-12-15'}], extraBk:[], ct:{c1:{cr49f_sale_contract_no:'LRS-2699TST1', cr49f_pay_cls:o.pay||'LC', _cr49f_buyer_id_value:'b1'}}, sis:{c1:[{crcf9_sino:1, cr49f_lc_no:'ILC0000TEST'}]}, buyers:{b1:{cr49f_buyer:'TEST BUYER'}},
        folders:{[IV]:{files:o.fd===null?[]:[{name:IV+'_FD.pdf', size:100, lastModified:'2026-12-17T08:00:00Z'}]}}, me:{code:'T01'}, cur:null, curTab:'' },
      isLcPay:c=>String((c||{}).cr49f_pay_cls||'').toUpperCase()==='LC', askPut:async(p,b)=>{ D.guardAsk(p,b); puts.push({p, j:JSON.parse(b)}); }, spChildren:async()=>Object.keys(files).map(n=>({name:n, file:{}})), spText:async p=>{ const n=p.split('/').pop(); return files[n]?JSON.stringify(files[n]):null; },
      toast:(m)=>toasts.push(m), jstHM:()=>'12/17 17:59', renderIv:()=>{}, sleep:()=>new Promise(r=>setTimeout(r,0)), askReplyGet:async()=>({}), $:el, esc:x=>String(x), closeModal:()=>{},
      modal:(html)=>{ prompts.push(html); setTimeout(()=>{ el('ps96Why').value=''; el('ps96Go').onclick(); el('ps96Why').value=o.reason||''; if(String(o.reason||'').trim()) el('ps96Go').onclick(); else el('ps96No').onclick(); },0); }, LEENAI:{user:{email:'staff1@example.test'}}, CFG:{version:'0.49.6.56'},
      localStorage:{getItem:k=>store[k]||null, setItem:(k,v)=>{ store[k]=v; }} };
    if(o.res) files[IV+'_20261217-174500.json']=o.res;
    const src='const PSX = {names:null, at:0, res:{}, marks:{}, req:{}, busy:false, err:""}; const psDir = () => DOC.V48.ROOT+DOC.V49656.DIR;\n'+NAMES.map(n=>B['doc-app:'+n]).join('\n')+'\nreturn {psGate, psRequest, PSX};';
    const f=new Function(...Object.keys(env), src)(...Object.values(env)); return Object.assign(f, {puts, prompts, toasts, store}); };
  (async()=>{
    const okRes={fd:{name:IV+'_FD.pdf', size:100}, verdict:'ok', counts:{ok:5}, at:'2026-12-17T17:45:00+09:00', items:[{status:'ok'}]};
    let m=mk({res:okRes}); ok(await m.psGate(IV)===true&&m.prompts.length===0&&m.puts.length===0,'OK = 묻지 않음 · 기록 0 · 下書き 진행');
    m=mk({res:Object.assign({}, okRes, {verdict:'ng', counts:{ng:1}}), reason:''}); ok(await m.psGate(IV)===false&&m.prompts.length===1&&m.puts.length===0&&/OK ではありません/.test(m.prompts[0])&&/ps96Why/.test(m.prompts[0])&&!/prompt\(/.test(B['doc-app:psGate']+B['doc-app:psAsk']),'NG + 빈 이유 = 下書き 0 · 기록 0 (화면 안 창 · prompt 0 · 빈 이유로 「下書きへ」 = 진행 0)');
    m=mk({res:Object.assign({}, okRes, {verdict:'ng', counts:{ng:1}}), reason:'  18 時に銀行へ出すため  '}); ok(await m.psGate(IV)===true&&m.puts.length===1&&m.puts[0].j.kind==='pre_send_over'&&m.puts[0].j.card.reason==='18 時に銀行へ出すため'&&m.puts[0].j.card.result===IV+'_20261217-174500.json'&&m.puts[0].j.who==='staff1@example.test','NG + 이유 = 진행 · pre_send_over 기록 1 건 (이유 · 결과 이름 · 누가)',m.puts[0]&&m.puts[0].j);
    m=mk({res:null, reason:'x'}); ok(await m.psGate(IV)===true&&m.prompts.length===1&&m.puts[0].j.kind==='pre_send_over','결과 없음 = 이유 묻기');
    m=mk({res:Object.assign({}, okRes, {fd:{name:IV+'_FD.pdf', size:99}}), reason:''}); ok(await m.psGate(IV)===false&&m.prompts.length===1,'FD 바뀜 (옛 OK) = 다시 묻기');
    m=mk({pay:'TT', res:null}); ok(await m.psGate(IV)===true&&m.prompts.length===0&&m.puts.length===0,'T/T = 묻지 않음');
    m=mk({res:null}); await m.psRequest(IV, true); ok(m.puts.length===1&&m.puts[0].j.kind==='pre_send'&&m.puts[0].j.card.fd_name===IV+'_FD.pdf'&&m.puts[0].j.card.contract==='LRS-2699TST1'&&m.puts[0].j.card.lc_no==='ILC0000TEST'&&!!m.PSX.req[IV],'자동 의뢰 1 건 (FD · 계약 · L/C 번호 · COMPASS 값)',m.puts[0]&&m.puts[0].j.card);
    delete m.PSX.req[IV]; await m.psRequest(IV, true); ok(m.puts.length===1,'같은 FD = 15 분 안에 자동 의뢰 다시 0');
    delete m.PSX.req[IV]; await m.psRequest(IV, false); ok(m.puts.length===2,'단추 = 바로 의뢰');
    m=mk({res:null, fd:null}); await m.psRequest(IV, true); ok(m.puts.length===0,'FD 없음 = 의뢰 0');
    m=mk({pay:'TT', res:null}); await m.psRequest(IV, true); ok(m.puts.length===0,'T/T = 의뢰 0');
    console.log('(e) 화면 (가짜 세계 · 船積書類送付 下書き 앞 理由の窓)');
    { const X=require('./fake'), WIP='古紙/-. 古紙書類/▲ 書類作成中', IVF=X.world().bookings[0].cr49f_invoice_no;   /* 仮の世界の 1 件目 (L/C 契約) */
      const W1=()=>{ const W=X.world(); W.sp[WIP+'/'+IVF].push({id:'fd96',name:IVF+'_FD.pdf',file:{},size:2000,lastModifiedDateTime:'2026-11-20T00:00:00Z',webUrl:'https://example.test/sp/fd96'}); W.psAuto=false; return W; };
      const askW=W=>(W.__askJ||[]); const tapAsk=w=>{ const f=w.fetch; w.fetch=async(u,i)=>{ if(i&&String(i.method||'').toUpperCase()==='PUT'&&/_actions\/ask\//.test(decodeURIComponent(String(u)))){ const b=i.body, t=typeof b==='string'?b:(b&&b.text?await b.text():''); try{ (w.__W.__askJ=w.__W.__askJ||[]).push(JSON.parse(t)); }catch(e){} } return f(u,i); }; };
      let W=W1(); W.psReason=false; let w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}});
      tapAsk(w); w.eval("mailDraftModal('"+IVF+"','ship')"); await X.until(()=>!!w.document.getElementById('ps96Why'),8000);
      ok(/OK ではありません/.test(w.document.getElementById('dtModalBox').textContent)&&/ミツナリ確認/.test(w.document.getElementById('dtModalBox').textContent),'L/C · 결과 없음 = 理由の窓 (화면 안 · prompt 0)');
      w.document.getElementById('ps96Go').click(); await X.sleep(30); ok(!!w.document.getElementById('ps96Why'),'빈 이유로 「下書きへ」 = 그대로 (진행 0)');
      w.document.getElementById('ps96No').click(); await X.sleep(200);
      ok(!w.document.getElementById('dtMdMake')&&askW(W).filter(j=>j.kind==='pre_send_over').length===0&&(W.drafts?Object.keys(W.drafts).length:0)===0,'やめる = 下書き 0 · 기록 0');
      W=W1(); W.psReason='18 時に出すため（試験）'; w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}});
      tapAsk(w); w.eval("mailDraftModal('"+IVF+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdMake'),8000);
      const ov=askW(W).filter(j=>j.kind==='pre_send_over'); ok(ov.length===1&&ov[0].card.reason==='18 時に出すため（試験）'&&ov[0].iv===IVF,'이유 = 下書き 창으로 · pre_send_over 기록 1 건 (_actions/ask · 門番 통과)',ov);
      W=X.world(); W.sp[WIP+'/'+IVF].push({id:'fd96',name:IVF+'_FD.pdf',file:{},size:2000,lastModifiedDateTime:'2026-11-20T00:00:00Z'}); W.psReason=false; w=await X.page(W,{html:HFILE, ls:{doc_tool_who:'all'}});
      tapAsk(w); w.eval("mailDraftModal('"+IVF+"','ship')"); await X.until(()=>!!w.document.getElementById('dtMdMake'),8000);
      ok(!w.document.getElementById('ps96Why')&&askW(W).filter(j=>j.kind==='pre_send_over').length===0,'今の FD で OK = 묻지 않고 下書き 창');
      ok(askW(W).every(j=>/^pre_send/.test(j.kind||'pre_send')||!j.kind),'ps 쓰기 = _actions/ask 만'); }
    console.log(`v49656 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
  })().catch(e=>{ console.log('FAIL 예외',e.stack); process.exitCode=1; }); }
