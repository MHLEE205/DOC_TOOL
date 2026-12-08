/* v0.49.0 시험 (지시서 D-00 R24C · REQ-7 · 결정 #28 · #29 · #33) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v490.js [html]
   ④ 理由 칸: .v490-t (table-layout:fixed) · td.v490-why (pre-wrap · overflow-wrap:anywhere) · 「AI相談」 = 理由 아래 자기 줄 (.v490-ab display:block) · FD チェック · 催促 一覧 도 같은 클래스
   ⑤ Draft 의 B/L date ↔ COMPASS: (a) Draft + 다름 = △ · 次にやること 빨강 0 (b) OBL + 다름 = ✗ · 빨강 1 (c) 44C (obdate) 판정 그대로 (d) 같은 날 = ✓ · FD = ✗ 그대로
   ⑥ 표: .v8-wrap max-height (--v490-top · v490Fit) · thead sticky · 인쇄 static · 상세 분할 화면 제외
   ⑦ 保存の入口: 0 건 = 닫힘 · 회색 / 1 건 = 자동 열림 · 주황 / 닫은 뒤 같은 건수 = 닫힘 · 늘면 열림 / 「メールを確認中」 0 / やること 1 줄 / K1 ~ K6 (jsdom)
   함수 비교 (v0.48.9 520d66d ↔ 지금) · 쓰기 함수 문자 그대로 · r24c 로 되돌리면 v0.48.9 와 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24c1').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.0.1 (R24C1): R24C1 바뀜 되돌린 꼴 */
{ const _pg=require('./fake').page; require('./fake').page=(W,o)=>_pg(W,Object.assign({html:require('./r24c1').tmp()},o||{})); }   /* v0.49.0.1 (R24C1): 화면 시험도 되돌린 꼴 */
const X=require('./fake'), R24C=require('./r24c');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','520d66d:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const HANGUL=/[ᄀ-ᇿ㄰-㆏가-힯]/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.0<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.0'/g)||[]).length===1,'버전 0.49.0 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R24C.html(HTML)===OLD,'index.html 전체 = v0.48.9 + R24C 허용 바뀜뿐 (되돌리면 바이트 같음)');

/* ── 함수 비교 (v0.48.9 ↔ 지금) — v489.js 와 같은 방법 ── */
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
{ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  const ALLOW=['blChkTbl','blkList','blkV47','fdcHtml','longModal','renderInbox','startPage','todoExtraOf','v8Bind'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0),'바뀐 함수 = 허용 목록 안 (理由 칸 · Draft 日付 · 表 · 保存の入口)',changed);
  eq(added,['v490Fit','v490SvOpen'],'새 함수 = v490Fit · v490SvOpen');
  eq(gone,[],'없어진 함수 0');
  const WR=Object.keys(A).filter(k=>/^(siWrite|dvWrite|spPut|guard|chainUpdate|chainApply|stateWrite|ptSave|ptSaveTs|saveDo|saveLog|autoSave|autoRecord|draft|mailDraft|createDraft|aclAutoDraft|ptAuto|askPut|urgentPut|improvePut|blChkSave|manDoneWrite)/.test(k));
  ok(WR.length>=10&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · ptSave · 下書き · 자동 저장 · askPut …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  ok(['todoSignals','autoPay','autoDep','blkRun','blkV46','blkV44','fdcBlDateCompass','fdcItem','blChkAi','blCheckIv','chainStagesFromRec','todoExtra'].every(k=>A[k]===undefined||A[k]===B[k]),'판정 (blkRun · FD bldate · 44C · 鎖 · 今日やること 문구) 문자 그대로'); }

console.log('④ 理由 칸 · AI相談 버튼 자기 줄');
{ const css=HTML.match(/\.v490-t\{[^\n]*\n/)[0];
  ok(/\.v490-t\{table-layout:fixed;width:100%\}/.test(css)&&/\.dt-t td\.v490-why\{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word\}/.test(css)&&/\.dt-t td\.v490-why \.v490-ab\{display:block;margin-top:4px\}/.test(css),'CSS 1 곳: table-layout:fixed · pre-wrap · overflow-wrap:anywhere · 버튼 display:block',css);
  ok((HTML.match(/\.v490-why\{/g)||[]).length===1,'새 CSS = 1 곳 (.v490-why)'); }

/* 화면 (jsdom) — blChkTbl · fdcHtml · longModal 의 HTML */
const W=X.world(); const w=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
await X.until(()=>ev("!!S.doneMsg&&SAVE.mailSt==='ok'"),20000); await X.sleep(80);
{ const LONG='X'.repeat(80);
  w.__I=[{id:'c1', cls:'C1', label:'Consignee', src:'L/C 46A', want:'TO THE ORDER OF TEST BANK', near:'TO ORDER OF TEST BANK', ok:false, minor:false, why:'L/C は '+LONG+' です'},
         {id:'bldate', cls:'C2', label:'B/L date（COMPASS）', want:'2026-10-14', near:'2026-10-15', ok:false, minor:true, why:'Draft の日付は予定'}];
  const box=d.createElement('div'); box.innerHTML=ev('blChkTbl(window.__I)'); d.body.appendChild(box);
  const t=box.querySelector('table'), tds=[...box.querySelectorAll('tbody tr')].map(tr=>tr.lastElementChild);
  ok(t&&t.classList.contains('v490-t')&&t.classList.contains('dt-t'),'B/L チェック 표 = .dt-t.v490-t');
  ok(tds.length===2&&tds.every(td=>td.classList.contains('v490-why')),'理由 칸 = td.v490-why (2 줄 모두)');
  const b=tds[0].querySelector('button[data-ask="bl"]');
  ok(b&&b.classList.contains('v490-ab')&&w.getComputedStyle(b).display==='block'&&w.getComputedStyle(b).marginTop==='4px','「AI相談」 = 理由 아래 자기 줄 (display:block · margin-top 4px · jsdom computed)',b&&b.outerHTML);
  ok(tds[0].textContent.indexOf(LONG)>=0&&w.getComputedStyle(tds[0]).whiteSpace==='pre-wrap'&&w.getComputedStyle(tds[0]).overflowWrap==='anywhere','공백 없는 80 자 = 칸 안에서 꺾임 (pre-wrap · overflow-wrap:anywhere · 표 fixed) — 실폭 = Chromium 실측 (relay staged\\R24C)');
  ok(!tds[1].querySelector('button'),'△ 줄 = 버튼 없음 (전과 같음)');
  ok(/'<\/td><td class="v490-why">'\+esc\(x\.why\|\|''\)/.test(HTML),'FD チェック 理由 칸 = 같은 클래스');
  ok(/'<\/td><td class="v490-why">'\+esc\(o\.r\.why\)/.test(HTML),'催促 一覧 (longModal) 理由 칸 = 같은 클래스');
  box.remove(); }

console.log('⑤ Draft 의 B/L date ↔ COMPASS = △ (결정 #29)');
const HEAD='BILL OF LADING  B/L NO. TEST0001\nSHIPPER\nTEST SHIPPER CO\nCONSIGNEE\nTO ORDER\nNOTIFY PARTY\nTEST NOTIFY CO\n';
const BL=b=>DOC.blkDocText(HEAD+b), it=k=>({id:'bldate', cls:'C2', label:'B/L date（COMPASS）', want:'2026-10-14', bldate:true, bdDraft:k==='draft'});
const run=(k,txt)=>DOC.blkRun([it(k)], BL(txt));
{ const L=k=>DOC.blkList({lc:{}, si:{}, cp:{booking:{crcf9_bl_etd:'2026-10-14T00:00:00Z'}, containers:[]}, kind:k}).find(x=>x.id==='bldate');
  let a=null,o=null; try{ a=L('draft'); o=L('orig'); }catch(e){ a={err:e.message}; }
  ok(a&&a.bdDraft===true&&o&&o.bdDraft===false,'blkList: Draft = bdDraft true · 原本 (OBL · SWB) = false',[a,o]);
  const r=run('draft','SHIPPED ON BOARD 15 OCT 2026'), x=r.items[0];
  ok(x.ok===false&&x.minor===true&&x.why==='Draft の日付は予定（ETD）— OBL で確かめます（COMPASS 10/14 · Draft 10/15）'&&x.near==='2026-10-15','(a) Draft + 날짜 다름 = △ · 理由 「Draft の日付は予定（ETD）— OBL で確かめます（COMPASS 10/14 · Draft 10/15）」',x);
  ok(r.ng===0&&r.minor===1,'(a) 세기 = ✗ 0 · △ 1',r);
  const g=run('orig','SHIPPED ON BOARD 15 OCT 2026'), y=g.items[0];
  ok(y.ok===false&&!y.minor&&y.why===DOC.V47.BLDATE.replace('{c}','10/14').replace('{b}','10/15')&&g.ng===1,'(b) OBL · SWB (原本) + 다름 = ✗ 그대로 (V47.BLDATE)',y);
  ok(run('draft','SHIPPED ON BOARD 14 OCT 2026').items[0].ok===true&&run('orig','SHIPPED ON BOARD 14 OCT 2026').items[0].ok===true,'(d) 같은 날 = ✓ (Draft · 原本)');
  ok(run('draft','NO ON BOARD NOTATION').items[0].ok===null,'On Board 없음 = 판정 없음 (그대로)');
  const f=DOC.fdcBlDateCompass('2026-10-15','2026-10-14T00:00:00Z')[0]; ok(f&&f.ok===false&&!f.minor,'FD チェック (bldate) = ✗ 그대로',f);
  /* (c) 44C 선적기한 (obdate) — 이번 판 변경 0 · Draft 에서도 같은 판정 */
  const ob={id:'obdate', cls:'C2', label:'44C', want:'2026-10-20', date:true}, D1=BL('SHIPPED ON BOARD 15 OCT 2026\nLATEST 20 OCT 2026');
  const o1=DOC.blkRun([Object.assign({},ob)], D1).items[0], o2=require('./r24c').html(HTML)===OLD;
  ok(o2&&!/obdate/.test(R24C.PAIRS.map(p=>p[0]).join('\n')),'(c) 44C · ON BOARD 표시 판정 = 바뀜 0 (R24C 바뀜 목록에 없음)');
  ok(o1&&o1.ok!==undefined,'(c) 44C 항목 그대로 돌아감',o1); }
{ /* 次にやること (todoExtraOf → todoExtra) — 鎖의 가장 나중 단계가 Draft = 빨강 0 · OBL = 빨강 1 */
  const b=ev("JSON.stringify(S.bk[0])"), B=JSON.parse(b), iv=DOC.up(B.cr49f_invoice_no);
  const red=cells=>{ w.__C={iv, cells}; ev("S.chain=S.chain||{}; S.chain[window.__C.iv]={rows:{bldate:{cells:window.__C.cells}}}; window.__B=Object.assign({}, S.bk[0], {crcf9_bl_etd:'2026-10-14T00:00:00Z'})");
    const rows=JSON.parse(ev("JSON.stringify(todoExtraOf(window.__B, new Set()).map(o=>({what:o.what, red:!!o.red})))")), hit=rows.filter(o=>/^COMPASS の B\/L date を直す/.test(o.what)); return {fix:hit[0]?{b:(hit[0].what.match(/B\/L: (\d{2}\/\d{2})/)||[])[1]}:null, red:hit.filter(o=>o.red).length}; };   /* todoExtraOf = todoExtra 의 줄 (blDateFix → 「COMPASS の B/L date を直す（B/L: MM/DD）」) */
  const a=red({'draft@1':{st:'minor', near:'2026-10-15'}}), a2=red({'draft@2':{st:'ng', near:'2026-10-15'}});
  ok(!a.fix&&a.red===0&&!a2.fix&&a2.red===0,'(a) Draft 근거 = blDateFix 없음 · 次にやること 빨강 0 (옛 저장 鎖의 ✗ 칸도)',[a,a2]);
  const o=red({'draft@1':{st:'minor', near:'2026-10-15'}, 'obl':{st:'ng', near:'2026-10-15'}});
  ok(o.fix&&o.fix.b==='10/15'&&o.red===1,'(b) OBL 근거 = 빨강 1 「COMPASS の B/L date を直す」',o);
  const fd=red({'draft@1':{st:'minor', near:'2026-10-15'}, 'fd':{st:'ng', near:'2026-10-15'}});
  ok(fd.fix&&fd.red===1,'FD 근거 = 빨강 1 (그대로)',fd);
  ok(red({'obl':{st:'ok', near:'2026-10-14'}}).red===0,'(d) 같은 날 = 빨강 0');
  ev("S.chain={}"); }
{ const man=fs.readFileSync('C:\\LEENAI_D00\\ask\\manual_ja.md','utf8').split('\n'); const i=man.findIndex(l=>/Draft の B\/L date が COMPASS と違う = △/.test(l));
  ok(i>0&&/OBL · SWB · FD で違う = ✗/.test(man[i])&&man.slice(0,i).some(l=>/^## 6/.test(l))&&!man.slice(0,i).some(l=>/^## 7/.test(l)),'매뉴얼 6 장 1 줄 「Draft の B/L date が COMPASS と違う = △ …（OBL · SWB · FD で違う = ✗）」 (ask/manual_ja.md · 같은 원본)',man[i]); }

console.log('⑥ 표 가로 스크롤바 늘 보이게');
{ ok(/\.dt-main:not\(\.v8-split\) \.dt-tablewrap\.v8-wrap:not\(\.pt-wide\)\{max-height:max\(320px, calc\(100vh - var\(--v490-top, 260px\)\)\);overflow:auto\}/.test(HTML),'.v8-wrap max-height = 화면 높이 − 표 위쪽 (--v490-top) · 최소 320px · overflow:auto · 상세 분할 화면 · PORTAL 넓은 표 제외');
  ok(/\.v8-t thead th\{position:sticky;top:0;/.test(HTML),'thead th sticky top:0 (표 안에서 고정)');
  ok(/@media print\{\.dt-tablewrap\.v8-wrap\{max-height:none!important;overflow:visible!important\}\.v8-t thead th\{position:static!important\}\}/.test(HTML),'인쇄 = 높이 제한 없음 · static');
  ok(/@media print\{\.dt-main\.v8-split \.v8-ph,/.test(HTML)&&/\.dt-main\.v8-split \.v8-side\{top:var\(--v20-top\);max-height:calc\(100vh - var\(--v20-top\) - 16px\)\}/.test(HTML),'상세 분할 화면 (v8-split) CSS 그대로');
  const t=d.getElementById('dtTable'); ok(t&&t.classList.contains('v8-wrap')&&/^\d+px$/.test(t.style.getPropertyValue('--v490-top')||''),'v490Fit → #dtTable --v490-top (px)',t&&t.style.getPropertyValue('--v490-top'));
  ok(/ptFit\(\); v20Fit\(\); v490Fit\(\);/.test(HTML),'창 크기 바뀜 → v490Fit'); }

console.log('⑦ 保存の入口 띠 (결정 #33)');
const SV=()=>({fold:d.getElementById('dtSvFold'), body:d.getElementById('dtSvBody'), box:d.getElementById('dtInbox')});
const addRow=n=>{ ev("SAVE.rows.push({id:++SAVE.seq+9000, src:'メール', res:'新規', iv:S.bk[0]?DOC.up(S.bk[0].cr49f_invoice_no):'', name:'TEST_"+n+".pdf', attName:'TEST_"+n+".pdf', msg:'Invoice フォルダに保存', at:new Date().toISOString()}); renderInbox();"); };
{ ev("SAVE.rows=[]; SAVE.v490Shut=null; renderInbox();"); let s=SV();
  ok(s.body.hidden===true&&s.fold.getAttribute('aria-expanded')==='false','0 건 = 닫힘');
  ok(/^▸ 保存の入口 — 確認が必要な書類はありません（今日の自動保存 \d+ 件）$/.test(s.fold.textContent)&&!!s.fold.querySelector('.dt-note')&&!s.fold.querySelector('.dt-c-todo'),'0 건 = 회색 「保存の入口 — 確認が必要な書類はありません（今日の自動保存 n 件）」',s.fold.textContent);
  ok(s.fold.title.indexOf('メールで届いた ACL · B/L Draft などを Invoice フォルダに保存します · L/C 正本は銀行サイトの PDF をここに置く')===0,'마우스 = 「メールで届いた ACL · B/L Draft などを … ここに置く」',s.fold.title);
  ok(!/新しい書類 \d+ 件/.test(s.box.textContent),'카드 쪽 「新しい書類 n 件」 = 뺌 (같은 말 1 곳 · K5)');
  addRow(1); s=SV();
  ok(s.body.hidden===false&&s.fold.getAttribute('aria-expanded')==='true','1 건 = 자동 열림');
  const n=s.fold.querySelector('b.dt-c-todo'); ok(n&&n.textContent==='確認が必要な書類 1 件（開いて「保存する」）'&&/^▾ 保存の入口 — /.test(s.fold.textContent),'1 건 = 주황 굵게 「保存の入口 — 確認が必要な書類 1 件（開いて「保存する」）」',s.fold.textContent);
  const doL=s.body.querySelector('.v490-do'); ok(doL&&doL===s.body.firstElementChild&&doL.textContent==='やること: ① 下の書類を確かめて「保存する」 ② L/C 正本は 銀行サイトの PDF をここへドラッグ','연 상태 맨 위 1 줄 「やること: ① … ② …」',doL&&doL.textContent);
  ok((s.box.textContent.match(/確認が必要な書類/g)||[]).length===1&&(s.box.textContent.match(/保存の入口/g)||[]).length===1,'K5 「確認が必要な書類」 · 「保存の入口」 = 1 곳');
  s.fold.click(); await X.sleep(20); s=SV();
  ok(s.body.hidden===true&&ev('SAVE.v490Shut')===1,'닫으면 = 닫힘 (그 건수 기억 · 메모리)');
  ev("renderInbox()"); ok(SV().body.hidden===true,'닫은 뒤 같은 건수 (다시 그림) = 닫힌 채');
  addRow(2); s=SV(); ok(s.body.hidden===false&&/確認が必要な書類 2 件/.test(s.fold.textContent),'건수가 늘면 = 다시 열림');
  s.fold.click(); await X.sleep(20); ev("SAVE.rows.pop(); renderInbox();"); ok(SV().body.hidden===true&&ev('SAVE.v490Shut')===1,'닫은 뒤 줄면 = 닫힌 채 (그 수를 다시 기억)');
  addRow(3); ok(SV().body.hidden===false,'다시 늘면 = 열림');
  ok(ev("localStorage.getItem(DOC.V28.FOLD_KEY)")==='' || ev("localStorage.getItem(DOC.V28.FOLD_KEY)")==='1','기억 키 = 같은 doc_tool_fold_v28 (새 저장 키 0)');
  const hid=[...s.box.querySelectorAll('[hidden]')]; ok(hid.every(e=>w.getComputedStyle(e).display==='none'),'hidden = 보이지 않음 (#dtInbox [hidden])');
  ev("SAVE.mailSt='load'; renderInbox();"); ok(!/メールを確認中/.test(SV().box.textContent),'「メールを確認中」 = 保存の入口 에 0 (머리 줄만)'); ev("SAVE.mailSt='ok'; renderInbox();");
  ev("SAVE.rows=[]; renderInbox();"); s=SV(); ok(/確認が必要な書類はありません/.test(s.fold.textContent),'다시 0 건 = 회색 문구'); }

console.log('K1 ~ K6 (jsdom)');
{ const txt=d.getElementById('dtInbox').textContent, titles=[...d.querySelectorAll('#dtInbox [title]')].map(e=>e.title).join(' ');
  ok(!/\{"|\["|\bnull\b|\bundefined\b|\[object|crcf9_|cr49f_|v490|bdDraft/.test(txt+titles),'K3 내부 글자 0');
  ok(!HANGUL.test(txt+titles),'K4 화면 · title 한글 0');
  ok([...d.querySelectorAll('#dtInbox #dtSvFold, #dtInbox #dtSvFold *')].every(e=>parseFloat(w.getComputedStyle(e).fontSize||'12')>=12||!e.textContent.trim()),'K6 띠 글자 12px 이상');
  const vals=Object.values(DOC.V490).join('\n'); ok(!HANGUL.test(vals)&&!/形さん/.test(vals),'V490 문구 한글 0');
  const added=HTML.split('\n').filter(l=>/v0\.49\.0|v490|V490/.test(l)).map(l=>l.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/,'')).join('\n'); ok(!HANGUL.test(added),'새 줄 한글 0 (주석 밖)'); }

console.log(fail?'FAIL v490 — pass '+pass+' fail '+fail:'PASS v490 — pass '+pass+' fail 0'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL v490 — 예외', e&&e.stack||e); process.exit(1); });
