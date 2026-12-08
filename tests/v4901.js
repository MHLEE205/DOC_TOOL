/* v0.49.0.1 시험 (지시서 D-00 R24C1 · REQ-9 · REQ-10 · 결정 #19 · #20) — 가짜 세계 (example.test) · 네트워크 없음 · 메일 · 下書き 0. node v4901.js [html]
   Part 1: Consignee 의 기준 문구 = L/C 46A 원문 그대로 (TOOL 이 「TO THE ORDER OF」 를 만들지 않음 · lcOrderWant)
     (a) L/C TO ORDER OF + B/L TO ORDER OF = ✓ (b) L/C TO THE ORDER OF + B/L TO ORDER OF = ✗ (c) L/C TO ORDER OF + B/L TO THE ORDER OF = ✗
     (d) S/I 추천 (a) = THE 넣지 않음 (e) 원문 못 찾음 = 노랑 「L/C 原文を確認」 · 판정 0
   Part 2: 保険 Voyage at and from / to = 国名まで (insPort) — OSAKA → OSAKA, JAPAN · L/C 44E 원문 우선 · POD 국가 · ANY PORT
   함수 비교 (v0.49.0 13e5e44 ↔ 지금) · 쓰기 함수 문자 그대로 · r24c1 로 되돌리면 v0.49.0 와 바이트 같음
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r24d').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.1 (R24D): R24D 바뀜 되돌린 꼴 */
{ const _pg=require('./fake').page; require('./fake').page=(W,o)=>_pg(W,Object.assign({html:require('./r24d').tmp()},o||{})); }   /* v0.49.1 (R24D): 화면 시험도 되돌린 꼴 */
const X=require('./fake'), R=require('./r24c1');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','13e5e44:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.0\.1<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.0\.1'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.0.1 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.0 + R24C1 허용 바뀜뿐 (되돌리면 바이트 같음)');

const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<ind||(k===ind&&!/^\}/.test(t.trim()))) break; } m[x[2]]=(m[x[2]]||'')+L.slice(i,j).join('\n'); } return m; };
{ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  const ALLOW=['blChkTbl','blkList','blkRun','blkRunSi','insPlan','insTabAfter'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0),'바뀐 함수 = 허용 목록 안 (Consignee 기준 문구 · 노랑 줄 · 保険 港)',changed);
  eq(added,['insPort','lcOrderWant'],'새 함수 = insPort · lcOrderWant');
  eq(gone,[],'없어진 함수 0');
  const WR=Object.keys(A).filter(k=>/^(siWrite|dvWrite|spPut|guard|chainUpdate|chainApply|stateWrite|ptSave|ptSaveTs|saveDo|saveLog|autoSave|autoRecord|draft|mailDraft|createDraft|aclAutoDraft|ptAuto|askPut|urgentPut|improvePut|blChkSave|manDoneWrite|siConsignee39|siExecute)/.test(k));
  ok(WR.length>=10&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · guard* · chainUpdate · 下書き · 자동 저장 · siConsignee39 …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  ok(['theDiff','lcConsignee46','lcNameSub','lcDirective','blkAiCheck','blkAiMinor','insPodPick','insCountry'].every(k=>A[k]===B[k]),'판정 부품 (theDiff · lcConsignee46 · AI 인용 · POD 후보 · 国) 문자 그대로');
  ok(!/'TO THE ORDER OF '\s*\+/.test(HTML),'「TO THE ORDER OF 」 + 은행 을 만들어 붙이는 곳 0'); }

/* 가짜 L/C (example.test) — 46A 의 B/L 조항 */
const BANK='SAMPLE TEST BANK HANOI BRANCH';
const RAW=c=>'DOCUMENTARY CREDIT NUMBER :20 TEST-LC-0001\nAPPLICANT :50 SAMPLE BUYER CO., LTD.\n1 TEST STREET, TEST CITY\nDOCUMENTS REQUIRED :46A 1. SIGNED COMMERCIAL INVOICE IN 3 COPIES\n2. FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT '+c+' MARKED FREIGHT PREPAID AND NOTIFY APPLICANT\nADDITIONAL CONDITIONS :47A ALL DOCUMENTS MUST BE IN ENGLISH\n';
const LC=(c,ct)=>({lc_no:'TEST-LC-0001', bl:{consignee_bank:BANK, consignee_text:ct===undefined?'MADE OUT '+c:ct}, docs_46A:[{doc_type:'B/L', loc:'46A', quote:'FULL SET OF CLEAN ON BOARD OCEAN BILLS OF LADING MADE OUT '+c}]});
const NO='TO ORDER OF '+BANK, YES='TO THE ORDER OF '+BANK;
const con=(c,raw,ct)=>DOC.blkList({lc:LC(c,ct), lcText:raw===undefined?RAW(c):raw, kind:'draft'}).find(x=>x.id==='consignee');
const BL=box=>DOC.blkDocText('BILL OF LADING\nSHIPPER\nSAMPLE SHIPPER CO.\nCONSIGNEE\n'+box+'\nNOTIFY PARTY\nSAMPLE BUYER CO., LTD.\n');
const run=(it,box)=>DOC.blkRun([it], BL(box), {}).items[0];

console.log('Part 1 — 기준 문구 = L/C 46A 원문');
{ const a=con(NO); eq(a&&a.want, NO, '(a) L/C 「TO ORDER OF」 → 기준 = 「TO ORDER OF …」 (THE 를 만들지 않음 · 전 = TO THE ORDER OF)'); ok(a&&a.src==='L/C 46A','출처 = L/C 46A');
  const r=run(a, NO); ok(r.ok===true&&!r.the,'(a) B/L 「TO ORDER OF」 = ✓',r);
  const r2=DOC.blkAiCheck(null,{id:'consignee',pos:'con',want:a.want},NO); ok(r2.ok===true,'(a) AI 인용 「TO ORDER OF」 = ✓',r2); }
{ const b=con(YES); eq(b&&b.want, YES, '(b) L/C 「TO THE ORDER OF」 → 기준 = 「TO THE ORDER OF …」 (원문)');
  const r=run(b, NO); ok(r.ok===false&&r.the===true&&!r.minor&&/THE が抜けています/.test(r.why),'(b) B/L 「TO ORDER OF」 = ✗ (THE 빠짐 · 기존)',r); }
{ const c=con(NO); const r=run(c, YES); ok(r.ok===false&&r.the===true&&!r.minor&&/THE が入っています/.test(r.why),'(c) L/C 「TO ORDER OF」 + B/L 「TO THE ORDER OF」 = ✗ (THE 더함)',r);
  const q=DOC.blkAiCheck(null,{id:'consignee',pos:'con',want:c.want},YES); ok(q.ok===false&&q.the===true,'(c) AI 인용도 ✗',q); }
{ const w=con('TO ORDER OF SAMPLE TEST BANK\n  HANOI BRANCH'); eq(w&&w.want, NO, '46A 원문이 줄바꿈으로 나뉘어도 같은 문 (공백 1 개로)'); }
{ const w=con(NO, RAW(NO), 'MADE OUT TO THE ORDER OF '+BANK); eq(w&&w.want, NO, '판독 consignee_text 와 원문이 달라도 46A 원문이 이김'); }
{ const w=con(NO, '', 'MADE OUT TO ORDER OF '+BANK); eq(w&&w.want, NO, 'L/C 글이 없으면 consignee_text (MADE OUT 뗌)'); }
{ const w=con(YES, '', 'MADE OUT TO THE ORDER OF '+BANK); eq(w&&w.want, YES, 'consignee_text 에 THE = THE (원문 그대로)'); }
{ const L=LC(NO); delete L.bl.consignee_bank; L.bl.consignee_text='CONSIGNED TO SAMPLE BUYER CO., LTD.'; const w=DOC.blkList({lc:L, lcText:RAW('TO SAMPLE BUYER CO., LTD.'), kind:'draft'}).find(x=>x.id==='consignee'); eq(w&&w.want,'TO SAMPLE BUYER CO., LTD.','은행 없음 = 전과 같음 (consignee_text)'); }

console.log('(d) S/I 추천 · S/I 체크');
{ const res={rec:{sinos:{1:{crcf9_consignee:NO}}, basis:{}}}; const f=DOC.siConsignee39(res,{raw:RAW(NO)}); ok(!f.length&&res.rec.sinos[1].crcf9_consignee===NO&&res.rec.basis[1].crcf9_consignee.source==='LC 46A','(d) L/C 「TO ORDER OF」 + S/I 「TO ORDER OF」 = 그대로 (THE 넣지 않음)',{f,res}); }
{ const res={rec:{sinos:{1:{crcf9_consignee:NO}}, basis:{}}}; const f=DOC.siConsignee39(res,{raw:RAW(YES)}); ok(f.length===1&&res.rec.sinos[1].crcf9_consignee===YES,'L/C 「TO THE ORDER OF」 + S/I 「TO ORDER OF」 = THE 넣음 (N118 그대로)',f); }
{ const a=con(NO); const s=DOC.blkRunSi([a], {crcf9_consignee:NO}, []); ok(s.items[0].ok===true&&s.ng===0,'S/I 체크: L/C 「TO ORDER OF」 + S/I 「TO ORDER OF」 = ✓ (전 = 「TO THE ORDER OF … がない」 ✗)',s.items[0]);
  const s2=DOC.blkRunSi([a], {crcf9_consignee:YES}, []); ok(s2.items[0].ok===false&&s2.items[0].the===true,'S/I 체크: S/I 에 L/C 에 없는 THE = ✗',s2.items[0]); }

console.log('(e) 원문 못 찾음 = 노랑 · 판정 0');
{ const e=con(NO, 'DOCUMENTS REQUIRED :46A 1. COMMERCIAL INVOICE\n', ''); ok(e&&e.lcChk===true&&e.want===''&&/L\/C 原文を確認/.test(e.why)&&e.why.indexOf(BANK)>=0,'(e) 46A 에 문 없음 · consignee_text 없음 = lcChk (기준 문구 없음)',e);
  const R1=DOC.blkRun([e], BL(NO), {}); ok(R1.items[0].ok===null&&R1.n===0&&R1.ng===0&&R1.minor===0,'(e) blkRun = ok null · 세기 0 (✓ ✗ △ 아님)',R1);
  const S1=DOC.blkRunSi([e], {crcf9_consignee:NO}, []); ok(S1.items[0].ok===null&&S1.ng===0,'(e) S/I 체크도 판정 0',S1.items[0]);
  ok(DOC.chainCell(R1.items[0]).st==='na','(e) 鎖 칸 = — (na)'); }

console.log('Part 2 — 保険 港 = 国名まで');
const it=[{productname:'TEST GRADE A', mt:'10.00', containers:1, bales:10}];
const P=c=>{ const r=DOC.insPlan(Object.assign({items:it, iv:'TEST-IV-1', pol:'OSAKA', pod:'HAIPHONG', podCands:['HAIPHONG'], country:'VIETNAM'}, c||{})); const f=k=>r.s2.find(x=>x.key===k); return {at:f('at'), to:f('to')}; };
{ const x=P(); eq([x.at.value, x.at.src, x.at.st], ['OSAKA, JAPAN','COMPASS + 国名 (JAPAN)','確定'], 'L/C 없음: OSAKA → 「OSAKA, JAPAN」 · 確定 (COMPASS + 国名)');
  eq([x.to.value, x.to.src, x.to.st], ['HAIPHONG, VIETNAM','COMPASS + 国名 (VIETNAM)','確定'], 'L/C 없음: POD → 「HAIPHONG, VIETNAM」 (COMPASS 国)'); }
{ const x=P({lcPol:{text:'ANY PORT IN JAPAN', any_japan:true}, lcPod:{text:'HAIPHONG PORT, VIETNAM', list:['HAIPHONG']}});
  eq([x.at.value, x.at.why], ['OSAKA, JAPAN','L/C 44E は ANY PORT — 実際の港'], 'L/C 44E 「ANY PORT IN JAPAN」 = 「OSAKA, JAPAN」 + 출처 칸 안내');
  eq([x.to.value, x.to.src, x.to.st], ['HAIPHONG PORT, VIETNAM','L/C 44F','確定'], 'L/C 44F 원문 (1 港 · 실제 港과 같음) = 그 문구 · 確定 (L/C 원문)'); }
{ const x=P({lcPol:{text:'OSAKA, JAPAN'}}); eq([x.at.value, x.at.src], ['OSAKA, JAPAN','L/C 44E'], 'L/C 44E 원문 우선 (OSAKA, JAPAN)');
  const y=P({lcPol:{text:'OSAKA PORT, JAPAN'}}); eq([y.at.value, y.at.src], ['OSAKA PORT, JAPAN','L/C 44E'], 'L/C 44E 원문 (PORT 까지) 그대로'); }
{ const x=P({pol:'KOBE', lcPol:{text:'OSAKA, JAPAN'}}); eq([x.at.value, x.at.src], ['KOBE, JAPAN','COMPASS + 国名 (JAPAN)'], 'L/C 44E 항구와 실제 항구가 다름 = 실제 항구 + 国名'); ok(/実際の港と違う/.test(x.at.why),'이유 = 「実際の港と違う」'); }
{ const x=P({lcPod:{text:'ANY PORT IN VIETNAM'}}); eq([x.to.value, x.to.why], ['HAIPHONG, VIETNAM','L/C 44F は ANY PORT IN VIETNAM — 実際の港'], 'L/C 44F 막연 = POD + 国名');
  const y=P({pod:'BUSAN', podCands:['BUSAN, KOREA'], country:'KOREA'}); eq(y.to.value,'BUSAN, KOREA','POD 에 이미 国名 = 두 번 붙이지 않음');
  const z=P({pod:'BANGKOK', podCands:['BANGKOK'], country:''}); eq(z.to.value,'BANGKOK, THAILAND','COMPASS 国 없음 = POD 로 국가 (insCountry)'); }
{ const x=P({pol:''}); eq([x.at.value, x.at.st], ['','不明'], 'POL 없음 = 不明 (전과 같음)'); const y=P({podCands:[], pod:''}); eq([y.to.value, y.to.st], ['','不明'], 'POD 후보 없음 = 不明 (전과 같음)'); }

console.log('화면 (jsdom) — B/L チェック 표의 노랑 줄');
{ const W=X.world(); const w=await X.page(W,{first:true, ls:{doc_tool_who:'all'}}); const d=w.document, ev=s=>w.eval(s);
  await X.until(()=>ev("!!S.doneMsg"),20000); await X.sleep(60);
  w.__I=[{id:'consignee', cls:'C1', label:'Consignee', src:'L/C 46A（原文が見つかりません）', want:'', lcChk:true, ok:null, why:'L/C 原文を確認（46A に 「TO (THE) ORDER OF X」 の文が見つかりません — 判定しません）'},
         {id:'pol', cls:'C2', label:'POL', want:'OSAKA', ok:true}];
  const box=d.createElement('div'); box.innerHTML=ev('blChkTbl(window.__I)'); d.body.appendChild(box);
  const tr=[...box.querySelectorAll('tbody tr')]; ok(tr.length===1&&tr[0].classList.contains('v40-mrow'),'노랑 줄 1 개 (v40-mrow) · ✓ 줄은 안 나옴',box.innerHTML.slice(0,300));
  const td=tr[0]&&tr[0].lastElementChild; ok(td&&/^？ L\/C 原文を確認/.test(td.textContent)&&!td.querySelector('button'),'理由 = 「？ L/C 原文を確認…」 · AI相談 버튼 없음',td&&td.outerHTML);
  w.__I=[{id:'pol', cls:'C2', label:'POL', want:'OSAKA', ok:true}]; eq(ev('blChkTbl(window.__I)'),'','✓ 만 = 표 없음 (전과 같음)'); }

console.log('\n'+(fail?'❌':'✅')+' v4901 '+pass+' / '+fail); process.exit(fail?1:0);
})().catch(e=>{ console.log('ERR',e&&e.stack||e); process.exit(1); });
