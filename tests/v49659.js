/* v0.49.6.59 시험 (지시서 D-00 R96U · 미츠나리 M-56 · #111 · #110) — 가짜 값만 (LRS-2699TST1 · TST2699-01 · ILC0000TEST · example.test) · 네트워크 없음 · AI 0
   (0) 판 0.49.6.59 · 푸터 ✦ · r96u 로 되돌리면 v0.49.6.58 (5465ba2) 와 바이트 같음 · 바뀐 함수 = siTabHtml · siTabAfter · siWrite0 (허용 줄: 확인 창 표시 1 곳) · 새 함수 = sc* 만 · 다른 쓰기 함수 글자 그대로 · sc* 의 쓰기 = scRequest 의 askPut 하나
   (a) doc-core: scText (sino 순 · 欄 見出し · 明細) · scSig · scChunks (1,500 × 8 · si_more) · scMake (kind si_check · iv = 계약 · 門番 guardAsk 통과 · card 20 欄 안) · scPick · scState (待ち · 動いていません · 未依頼 · S/I 変わった · OK · NG · 要目視 · 失敗)
   (b) 앱 (가짜 상자): L/C 推薦 만 · T/T · 仮 = 없음 · 자동 의뢰 1 번 (같은 S/I 15 분 안 0) · 단추 = 바로 · card = 계약 · L/C 번호 · 本船 · 積地 · 揚地 · S/I 글 · 결과 읽기 → 카드 NG 줄 · 확인 창 줄
   (c) 使い方 m48 (4-2 · 한글 0 · 결정 번호 0)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96v').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.60 (R96V): R96V 바뀜 되돌림 (새 시험 = v49660.js) */
const R=require('./r96u');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,900));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('5465ba2','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML);
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=fnMap(OLD), B=fnMap(HTML);
const CT='LRS-2699TST1', IV='TST2699-01';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.59<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.59'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.59 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96u 로 되돌리면 v0.49.6.58 (5465ba2) 와 바이트 같음');
eq(R.PAIRS.length,7,'바뀐 곳 7 (title · CFG · doc-core 블록 + 내보내기 · 앱 블록 · siTabHtml · siTabAfter · siWrite0)');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)).sort(), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-app:siTabAfter','doc-app:siTabHtml','doc-app:siWrite0'],'바뀐 함수 = siTabHtml · siTabAfter · siWrite0 만');
  eq(add,['doc-app:scAfter','doc-app:scCard','doc-app:scCtx','doc-app:scHtml','doc-app:scLoad','doc-app:scModalHtml','doc-app:scPaint','doc-app:scRequest','doc-app:scRow','doc-app:scView','doc-app:scWait','doc-core:scChunks','doc-core:scMake','doc-core:scPick','doc-core:scSig','doc-core:scState','doc-core:scText'],'새 함수 = sc* 만');
  eq(gone,[],'없어진 함수 0');
  const W=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','blAiPut49','askPut'];
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return (W.indexOf(n)>=0||/^guard/.test(n))&&n!=='siWrite0'; }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · askPut · siWrite0 밖) 글자 그대로',keys.length);
  const w0=B['doc-app:siWrite0'].split("+scModalHtml(id)+   /* v0.49.6.59 (R96U · M-56): ミツナリ S/I 確認の結果 (表示だけ · 止めない) */\n").join("+\n");
  ok(w0===A['doc-app:siWrite0'],'siWrite0 = 확인 창에 scModalHtml(id) 1 곳만 (쓰기 동작 · 저장 경로 바뀜 0 · 허용 줄 M-56)');
  ok(B['doc-app:siTabAfter'].split('\n').filter(l=>!A['doc-app:siTabAfter'].split('\n').includes(l)).every(l=>/^\s*scAfter\(id\);/.test(l)),'siTabAfter = scAfter(id) 1 줄만');
  const scs=Object.keys(B).filter(k=>/:sc[A-Z]/.test(k)).map(k=>B[k]).join('\n');
  ok(!/spPut|dvWrite|graphMail|siExecute|\.put\(|fetch\(|urgentPut|improvePut/.test(scs)&&(scs.match(/askPut\(/g)||[]).length===1&&/askPut\(/.test(B['doc-app:scRequest']),'sc* 의 쓰기 = scRequest 의 askPut 하나 (문지기 guardAsk 그대로 · COMPASS 0)');
  ok(!/confirm\(|alert\(|prompt\(/.test(scs),'confirm · alert · prompt 0'); }
ok(!HG.test(JSON.stringify(D.V49659,(k,v)=>v instanceof RegExp?String(v):v)),'화면 글자 (V49659) 한글 0');

console.log('(a) doc-core');
const V=D.V49659;
{ const fin={sinos:{'2':{crcf9_consignee:'TO ORDER OF TEST BANK', crcf9_all:''}, '1':{crcf9_notify_party:'TEST BUYER#TEL: 0900000000', crcf9_lc_no:'ILC0000TEST'}}, details:[{crcf9_productname:'WASTE PAPER', crcf9_hs_code:'4707.10'}]};
  const t=D.scText(fin, D.SI_LABEL);
  eq(t.split('\n').filter(l=>/^===/.test(l)),['=== S/I sino 1 · Notify (crcf9_notify_party) ===','=== S/I sino 1 · '+(D.SI_LABEL.crcf9_lc_no||'crcf9_lc_no')+' (crcf9_lc_no) ===','=== S/I sino 2 · Consignee (crcf9_consignee) ===','=== S/I 明細 1 ==='],'scText = sino 순 · 欄 見出し · 빈 欄 뺌 · 明細');
  ok(/TEST BUYER#TEL: 0900000000/.test(t)&&/WASTE PAPER · 4707\.10/.test(t),'글 = 그대로 (#  · 줄 그대로)');
  ok(D.scSig(t)===D.scSig(t)&&D.scSig(t)!==D.scSig(t+' ')&&/^[0-9a-f]{8}-\d+$/.test(D.scSig(t)),'scSig = 같은 글 같은 값 · 한 자 다르면 다름');
  const big='X'.repeat(1500*8+10), c=D.scChunks(big); eq(Object.keys(c),['si_0','si_1','si_2','si_3','si_4','si_5','si_6','si_7','si_more'],'scChunks = 1,500 × 8 + si_more'); ok(c.si_7.length===1500,'조각 1,500 자');
  eq(Object.keys(D.scChunks('abc')),['si_0'],'짧은 글 = 1 조각');
  const card=Object.assign({contract:CT, lc_no:'ILC0000TEST', ivs:[IV], buyer:'TEST BUYER', vessel:'TEST VESSEL', bkg:'TESTBKG1', pol:'TESTPORT', pod:'TESTPOD', etd:'2026-12-20', rec:'a1 · 2026-12-17', sig:D.scSig(big)}, c);
  ok(Object.keys(card).length<=20,'card 欄 ≤ 20 (askCardClean)');
  const ms=Date.UTC(2026,11,17,9,0,0), a=D.scMake({ct:CT, code:'T01', who:'staff1@example.test', card, ver:'0.49.6.59', ms, rnd:'ab12'});
  ok(a.kind==='si_check'&&a.scope==='iv'&&a.iv===CT&&a.tab==='si'&&a.text===V.TEXT&&a.card.si_7.length===1500&&a.card.si_more===1&&a.card.contract===CT,'scMake = kind si_check · iv = 계약 · S/I 탭 · card 그대로',a);
  let g=''; try{ g=D.guardAsk(D.askPath(D.askDay(ms), a.ask_id), JSON.stringify(a)); }catch(e){ g='x:'+e.message; } eq(g,'ask','門番 guardAsk 통과 (그대로)');
  eq(D.scPick(['LRS-2699TST1_20261217-100000.json','LRS-2699TST1_20261217-120000.json','LRS-2699TST2_20261217-130000.json','TST2699-01_20261217-140000.json','x.json'], CT),'LRS-2699TST1_20261217-120000.json','scPick = 그 계약의 가장 새 것');
  eq(D.scPick([], CT),null,'없음 = null');
  const now=Date.UTC(2026,11,17,9,0,0), sig='abcd0123-10', res=(v,c2,x)=>Object.assign({si_sig:sig, verdict:v, counts:c2, at:'2026-12-17T17:45:00+09:00', items:[{status:'ok'}]}, x||{});
  eq(D.scState(null, sig, {t0:now-60e3, hm:'17:59'}, now),{st:'wait', line:'ミツナリ S/I 確認: 待ち（依頼 17:59 · 数分）'},'待ち');
  eq(D.scState(null, sig, {t0:now-13*60e3, hm:'17:47'}, now).st,'stop','12 분 넘음 = 動いていません');
  eq(D.scState(null, sig, null, now).st,'none','未依頼');
  eq(D.scState(res('ok',{ok:3}), 'zzzz0000-1', null, now),{st:'old', line:V.OLD},'S/I 바뀜 = 確認し直し待ち');
  eq(D.scState(res('ok',{ok:3}), sig, null, now),{st:'ok', line:'ミツナリ S/I 確認: OK（12/17 17:45）'},'OK');
  eq(D.scState(res('ng',{ok:3, ng:2, review:1, cannot:1}), sig, null, now).line,'ミツナリ S/I 確認: NG 2 件 · 要目視 2 件（12/17 17:45）','NG n · 要目視 (review + cannot)');
  eq(D.scState(res('review',{ok:3, review:4, na:9}), sig, null, now).line,'ミツナリ S/I 確認: 要目視 4 件（12/17 17:45）','要目視 (na 는 안 셈)');
  eq(D.scState(res('review',{}, {error:'no_lc', items:[], cannot:[{what:'L/C 原文', why:'L/C 保管所（_READ）に原文がありません'}]}), sig, null, now).st,'err','失敗 = 이유'); }

console.log('(b) 앱 (가짜 상자 · 네트워크 0)');
{ const NAMES=['scCtx','scCard','scLoad','scRequest','scWait','scView','scRow','scHtml','scPaint','scAfter','scModalHtml'];
  const mk=o=>{ const puts=[], toasts=[], store={}, files={}, els={};
    const res={no:CT, kind:o.kind||'lc', engine:'a1_bench v0.15', at:'2026-12-17T08:00:00.000Z', rec:{sinos:{'1':{crcf9_notify_party:'TEST BUYER#TEL: 0900000000'}}}};
    const env={ DOC:D, S:{bk:[{cr49f_invoice_no:IV, _cr49f_sale_contract_id_value:'c1', cr49f_main_ship_name:'TEST VESSEL', cr49f_booking_no:'TESTBKG1', _cr49f_region_id_value:'r1', _cr49f_region_japan_id_value:'j1', cr49f_etd:'2026-12-20'}], extraBk:[],
        ct:{c1:{cr49f_sale_contract_no:CT, _cr49f_buyer_id_value:'b1'}}, sis:{c1:[{crcf9_sino:1, cr49f_lc_no:'ILC0000TEST'}]}, buyers:{b1:{cr49f_buyer:'TEST BUYER'}}, regions:{r1:{pod:'TESTPOD'}}, pols:{j1:'TESTPORT'}, polRec:{},
        siRec:{c1:o.noRec?undefined:res}, me:{code:'T01'}, cur:{type:'ct', id:'c1'}, curTab:'si'},
      isLcCt:()=>o.pay!=='TT', siFinal:()=>({sinos:{'1':{crcf9_notify_party:o.edit||'TEST BUYER#TEL: 0900000000'}}, details:[]}),
      askPut:async(p,b)=>{ D.guardAsk(p,b); puts.push({p, j:JSON.parse(b)}); }, spChildren:async()=>Object.keys(files).map(n=>({name:n, file:{}})), spText:async p=>{ const n=p.split('/').pop(); return files[n]?JSON.stringify(files[n]):null; },
      toast:m=>toasts.push(m), jstHM:()=>'12/17 17:59', sleep:()=>new Promise(r=>setTimeout(r,0)), askReplyGet:async()=>({}), $:id=>els[id]||null, esc:x=>String(x).replace(/</g,'&lt;'), document:{querySelectorAll:()=>[]},
      LEENAI:{user:{email:'staff1@example.test'}}, CFG:{version:'0.49.6.59'}, setTimeout, clearTimeout, localStorage:{getItem:k=>store[k]||null, setItem:(k,v)=>{ store[k]=v; }} };
    const src='const SCX = {names:null, at:0, res:{}, req:{}, busy:false}; const scDir = () => DOC.V48.ROOT+DOC.V49659.DIR; const scHere = id => !!(S.cur&&S.cur.type===\'ct\'&&S.cur.id===id&&S.curTab===\'si\');\n'+NAMES.map(n=>B['doc-app:'+n]).join('\n')+'\nreturn {scCtx, scRequest, scLoad, scHtml, scModalHtml, scView, scAfter, scCard, SCX};';
    const f=new Function(...Object.keys(env), src)(...Object.values(env)); return Object.assign(f, {puts, toasts, store, files}); };
  (async()=>{
    let m=mk({}); const x=m.scCtx('c1'); ok(!!x&&x.ct===CT&&/=== S\/I sino 1 · Notify/.test(x.text),'L/C 推薦 = 대상 (계약 · S/I 글)');
    ok(mk({pay:'TT'}).scCtx('c1')===null&&mk({kind:'tt'}).scCtx('c1')===null&&mk({kind:'tent'}).scCtx('c1')===null&&mk({noRec:true}).scCtx('c1')===null,'T/T · 仮 S/I · 推薦 없음 = 대상 아님 (카드 0 · 의뢰 0)');
    eq(mk({pay:'TT'}).scHtml('c1'),'','T/T = 카드 없음');
    await m.scRequest('c1', true); const j=m.puts[0]&&m.puts[0].j;
    ok(m.puts.length===1&&j.kind==='si_check'&&j.iv===CT&&j.card.contract===CT&&j.card.lc_no==='ILC0000TEST'&&j.card.vessel==='TEST VESSEL'&&j.card.pol==='TESTPORT'&&j.card.pod==='TESTPOD'&&j.card.ivs[0]===IV&&/TEL: 0900000000/.test(j.card.si_0)&&j.card.sig===x.sig&&/_actions\/ask\//.test(m.puts[0].p),'자동 의뢰 1 건 (_actions/ask · 계약 · L/C 번호 · 本船 · 積地 · 揚地 · S/I 글 · 印)',j&&j.card);
    ok(/待ち/.test(m.scHtml('c1')),'의뢰 뒤 = 待ち');
    delete m.SCX.req[CT]; await m.scRequest('c1', true); ok(m.puts.length===1,'같은 S/I = 15 분 안 자동 의뢰 다시 0');
    delete m.SCX.req[CT]; await m.scRequest('c1', false); ok(m.puts.length===2,'단추 = 바로 의뢰');
    m=mk({}); m.files[CT+'_20261217-180000.json']={si_sig:x.sig, verdict:'ng', counts:{ok:3, ng:1, review:1, na:2}, at:'2026-12-17T18:00:00+09:00',
      items:[{status:'ng', tag:'46A-3', doc:'S/I sino 1 · Notify', req:'TEL: 0900000001', quote:'TELL: 0900000001', fix_ja:'sino 1 の Notify の TELL を TEL に直す'},{status:'review', tag:'46A-5', doc:'S/I', req:'DEPOSIT NUMBER', quote:'XX', why:'番号待ち'},{status:'na', tag:'46A-6', req:'INSURANCE POLICY', why:'保険証の要件'},{status:'ok', tag:'47A-1'}]};
    await m.scLoad('c1', true); const h=m.scHtml('c1');
    ok(/ミツナリ S\/I 確認: NG 1 件 · 要目視 1 件（12\/17 18:00）/.test(h)&&/TELL を TEL に直す/.test(h)&&/番号待ち/.test(h)&&/S\/I に関係ない要件（AI の判断）1 件/.test(h)&&/sc96Req/.test(h),'카드 = NG 줄 (직할 곳 · 根拠) · 要目視 · 関係ない (접힘) · 단추',h.slice(0,300));
    const mh=m.scModalHtml('c1'); ok(/sc96Modal/.test(mh)&&/NG 1 件/.test(mh)&&/TELL を TEL に直す/.test(mh)&&!/button/.test(mh),'확인 창 줄 = 같은 결과 · NG 줄 (단추 0 · 막지 않음)');
    const m2=mk({edit:'TEST BUYER#TEL: 0900000002'}); m2.files[CT+'_20261217-180000.json']={si_sig:x.sig, verdict:'ok', counts:{ok:3}, at:'2026-12-17T18:00:00+09:00', items:[{status:'ok'}]};
    await m2.scLoad('c1', true); ok(/S\/I が変わりました/.test(m2.scHtml('c1'))&&/S\/I が変わりました/.test(m2.scModalHtml('c1')),'S/I 를 고침 = 確認し直し待ち (옛 OK 를 OK 로 보이지 않음)');
    m2.scAfter('c1'); await new Promise(r=>setTimeout(r,5)); ok(m2.puts.length===0,'欄を直しただけ (同じ推薦) = 自動の依頼 0 (ボタン = 依頼)');
    const m3=mk({edit:'TEST BUYER#TEL: 0900000002'}); m3.files[CT+'_20261217-180000.json']={si_sig:x.sig, verdict:'ok', counts:{ok:3}, at:'2026-12-17T18:00:00+09:00', items:[{status:'ok'}], rec:'a1_bench v0.14 · 2026-12-16T08:00:00.000Z'};
    await m3.scLoad('c1', true); m3.scAfter('c1'); await new Promise(r=>setTimeout(r,5)); ok(m3.puts.length===1&&m3.puts[0].j.card.rec===m3.scCard(m3.scCtx('c1')).rec,'推薦が新しくなった (rec 違う) = 自動で 1 回 依頼',m3.puts.length);
    const m4=mk({}); m4.scAfter('c1'); await new Promise(r=>setTimeout(r,5)); ok(m4.puts.length===1,'結果なし = 自動で 1 回 依頼');
    console.log('(c) 使い方 m48');
    { const M=require('./r96v').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), s=(M.sections||[]).find(z=>z.id==='4-2')||{};
      ok(M.version==='m48'&&M.tool==='v0.49.6.59','manual.json m48 · tool v0.49.6.59',[M.version,M.tool]);
      ok(/ミツナリ S\/I 確認/.test(s.title||'')&&/COMPASS に書き込む/.test(s.md||'')&&/関係ない/.test(s.md||'')&&/確認し直し待ち/.test(s.md||''),'4-2 절 (자동 · 結果 · 関係ない · 고치면 다시 · 확인 창)');
      ok(!HG.test(JSON.stringify(M)),'manual.json 한글 0'); ok(!/#\d{2,3}\b|\bN\d{2,3}\b|M-\d{2}\b/.test(s.md||''),'결정 · N · M 번호 0');
      eq(JSON.stringify(R.manual(M)),JSON.stringify(JSON.parse(git('5465ba2','manual/manual.json'))),'r96u.manual (m48 → m47) = 5465ba2 의 manual.json'); }
    console.log(`v49659 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
  })().catch(e=>{ console.log('FAIL 예외',e.stack); process.exitCode=1; }); }
