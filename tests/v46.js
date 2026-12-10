/* v0.46 시험 (지시서 THOR_46 · N121 · N122 + 리나이) — 가짜 거래처 (example.test · TEST) · 네트워크 없음 · 쓰기 0. node v46.js [html]
   P1 순서 다름 = ✗ (구두점 · 띄어쓰기 = 그대로) · P2 라벨 빠짐 = ✗ · N111 = L/C 가 요구 안 한 S/I 줄만 · P3 번호 자리 · P4 COMPASS 값 = △ · ACL 訂正依頼 下書き (빈 줄 · 같은 줄 · 기호 줄) · v0.45 ↔ v0.46 바뀐 함수 */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r58').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.15 (R58 · 決定 #56 D-37 ①): v0.46 の 決まり文句 ✓ は なくなった → R58 を戻して v0.46 の規則を見る (新しい規則 = v49615.js) */
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const BL=b=>DOC.blkDocText('BILL OF LADING  B/L NO. TEST0001\nSHIPPER\nTEST SHIPPER CO\nCONSIGNEE\nTO ORDER\nNOTIFY PARTY\n'+b+'\nPORT OF LOADING TOKYO');
const one=(txt,it)=>DOC.blkRun([it], BL(txt)).items[0], N=w=>({id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:w});

console.log('버전 · 푸터');
ok(/<title>LEENAI D-00 書類ツール v0\.4[6-9](?:\.\d+){0,2}<\/title>/.test(HTML)&&(HTML.match(/version:'0\.4[6-9](?:\.\d+){0,2}'/g)||[]).length===1&&/✦ Powered by LEENAI Automation System/.test(HTML),'버전 0.46 · 푸터');

console.log('P1 (N121) 순서 다름 = ✗');
{ const W='PT. TEST KIMIA, TBK., GEDUNG TEST PLAZA, KOTA ADM. JAKARTA PUSAT DKI JAKARTA INDONESIA 10350.';
  const a=one('PT. TEST KIMIA, TBK., GEDUNG TEST PLAZA, KOTA ADM. JAKARTA PUSAT, DKI JAKARTA 10350, INDONESIA', N(W));
  ok(a.ok===false&&!a.minor&&/^順番が L\/C と違う/.test(a.why),'같은 낱말 · 다른 순서 (… INDONESIA 10350 ↔ … 10350, INDONESIA) = ✗ 「順番が L/C と違う」',a);
  const b=one('PT TEST KIMIA TBK GEDUNG TEST PLAZA KOTA ADM JAKARTA PUSAT, DKI JAKARTA, INDONESIA 10350', N(W));
  ok(b.ok===true,'쉼표 · 마침표만 다름 = 그대로 (✗ 아님)',b);
  const W2='TEST CO LTD, 1 TEST ROAD, HANOI, TEL: 84-1234-5678';
  const c=one('TEST CO LTD\nTEL: 84-1234-5678\n1 TEST ROAD, HANOI', N(W2));
  ok(c.ok===false&&!c.minor&&c.why===DOC.V46.ORDER.replace('{p}',DOC.V46.ORDER_BOX),'부분 (주소 · TEL) 의 순서가 다름 = ✗ (예전 = ✓ + 注 「順は L/C と違う」)',c);
  const d=one('TEST CO LTD, 1 TEST ROAD, HANOI, MST 0101010101 ATTN MR TEST PERSON NAME HERE AND MORE, TEL: 84-1234-5678', N(W2));
  ok(d.ok===true,'순서는 같고 사이에 다른 말만 = ✓',d);
  const e=DOC.blkAiCheck(null, N(W2), 'TEST CO LTD TEL: 84-1234-5678 1 TEST ROAD, HANOI');
  ok(e.ok===false&&/^順番が L\/C と違う/.test(e.why),'AI 인용 (스캔) 도 순서 다름 = ✗',e);
  ok(DOC.blkAiCheck(null, N(W2), 'TEST CO LTD, 1 TEST ROAD, HANOI, TEL: 84-1234-5678').ok===true,'AI 인용 같은 순서 = ✓');
  const f=DOC.blkAiMinor(N(W), 'PT. TEST KIMIA, TBK., GEDUNG TEST PLAZA, KOTA ADM. JAKARTA PUSAT, DKI JAKARTA 10350, INDONESIA');
  ok(f==='','순서 다름은 △ (表現だけ) 로 내려가지 않음',f);
  ok(DOC.sameWordsOrder('JAKARTA INDONESIA 10350','JAKARTA 10350, INDONESIA')&&!DOC.sameWordsOrder('JAKARTA INDONESIA 10350','JAKARTA 10350'),'sameWordsOrder = 낱말 모두 있고 순서만 다름'); }

console.log('P2 (N122) 라벨 빠짐 = ✗ · N111 구분');
{ const W='TEST PAPER JSC, ADD: 1 TEST ST, HA NOI CITY, VIETNAM, TAX ID:0500000001';
  const a=one('0500000001#TEST PAPER JSC #ADD: 1 TEST ST, HA NOI CITY, VIETNAM', N(W));
  ok(a.ok===false&&!a.minor&&a.why==='ラベルがない（TAX ID:）','번호만 있고 「TAX ID:」 없음 = ✗ 「ラベルがない（TAX ID:）」',a);
  ok(one('TEST PAPER JSC, ADD: 1 TEST ST, HA NOI CITY, VIETNAM, TAX ID: 0500000001', N(W)).ok===true,'라벨 + 번호 = ✓');
  const b=DOC.blkAiCheck(null, N(W), '0500000001#TEST PAPER JSC #ADD: 1 TEST ST, HA NOI CITY, VIETNAM');
  ok(b.ok===false&&/^ラベルがない（TAX ID:）/.test(b.why),'AI 인용 (스캔) 도 라벨 빠짐 = ✗',b);
  ok(DOC.labelMiss('TEL: 84-1234-5678','84-1234-5678 TEST')==='TEL:'&&DOC.labelMiss('TEL: 84-1234-5678','TEST')==='','labelMiss = 값은 있고 라벨이 없을 때만')
  ok(DOC.labelMiss('FAX +84 254 0000001','#FAX +84 254 0000001')==='','라벨 + 값이 같이 있으면 라벨 빠짐 아님 (구분 기호만 다름)');
  ok(!DOC.sameWordsOrder('HA NOI CITY','COMMUNE, HA NOI CITY, VIETNAM')&&!DOC.sameWordsOrder('TEST PAPER JOINT STOCK COMPANY','TEST PAPER JOINT STOCK ** ** COMPANY'),'순서가 같으면 (사이에 ** · 다른 말) 順番 아님');
  const L={lc_no:'TESTLC0046', bl:{consignee_text:'TO ORDER', notify_text:'TEST', freight:'PREPAID'}, docs_46A:[{doc_type:'B/L', loc:'46A-1', quote:'FULL SET OF CLEAN ON BOARD BILLS OF LADING NOTIFY TEST'}], conditions_47A:[{no:'47A-1', quote:'ALL DOCUMENTS MUST MENTION TAX ID NUMBER 0001 0002 0003 0004'}]};
  const t=DOC.blkList({lc:L, lcText:'', goods:'OMG', kind:'draft', cp:{}}).find(x=>x.id==='taxid');
  ok(t&&DOC.bkAN(t.want)==='TAXIDNUMBER0001000200030004','47A 「TAX ID NUMBER …」 항목 = 라벨까지 (번호만 아님)',t);
  ok(/if\(nv&&RQ\.indexOf\(a\)<0\)\{ nv\.forEach\(/.test(HTML),'N111 「번호만」 = L/C 가 B/L 에 요구 안 한 S/I 줄에만 (요구한 줄 = 원문대로)');
  const mw=DOC.missWhy(['TAX ID:0500000001'],'0500000001 TEST'); ok(mw&&mw.k==='label','FD チェック 書類 의 わけ = 같은 missWhy (ラベル · 順番)'); }

console.log('P3 번호 자리 (SECURITY DEPOSIT NUMBER) = 실제 번호 ✓');
{ const W='3500000001#156/GPMT-BTNMT#SECURITY DEPOSIT NUMBER#TEST PAPER CORPORATION#1 TEST PARK, VIETNAM';
  ok(one('3500000001#156/GPMT-BTNMT#319000816 - 863#TEST PAPER CORPORATION #1 TEST PARK, VIETNAM', N(W)).ok===true,'자리에 번호 (숫자 · 「-」) = ✓');
  const b=one('3500000001#156/GPMT-BTNMT#DEPOSIT #TEST PAPER CORPORATION #1 TEST PARK, VIETNAM', N(W));
  ok(b.ok===false&&!b.minor&&b.why==='番号の所（SECURITY DEPOSIT NUMBER）に番号がない','자리에 번호 없음 = ✗',b);
  const bd=one('3500000001#156/GPMT-BTNMT#DEPOSIT #TEST PAPER CORPORATION #1 TEST PARK, VIETNAM', Object.assign(N(W),{draft:true}));
  ok(bd.ok===false&&bd.minor===true&&/^番号待ち/.test(bd.why),'Draft 에서 번호 없음 = △ 「番号待ち」 (Deposit 번호는 Draft 뒤 · 원본은 ✗)',bd);
  ok(DOC.blkList({lc:{lc_no:'X', bl:{consignee_text:'TO ORDER', notify_text:'TEST CO'}, docs_46A:[{doc_type:'B/L',quote:'B/L'}]}, kind:'draft', cp:{}}).find(x=>x.id==='notify').draft===true,'blkList — Draft 의 칸 항목에 draft 표시');
  ok(DOC.blkAiCheck(null, N(W), '3500000001#156/GPMT-BTNMT#319000816 - 863#TEST PAPER CORPORATION #1 TEST PARK, VIETNAM').ok===true,'AI 인용 — 번호 = ✓');
  ok(DOC.blkAiCheck(null, N(W), '3500000001#156/GPMT-BTNMT#DEPOSIT#TEST PAPER CORPORATION #1 TEST PARK, VIETNAM').ok===false,'AI 인용 — 번호 없음 = ✗'); }

console.log('「###」 = 欄の続き の終わり (Consignee ** 뒤 Notify ###)');
{ const Lr=[['CONSIGNEE',10],['TO THE ORDER OF TEST BANK FOR INVESTMENT AND DEVELOPMENT OF VIETNAM - **',20],['NOTIFY PARTY',40],['#TEST KRAFT JSC',50],['#LOT 1, ROAD 3, HAI SON',60],['INDUSTRIAL ZONE, DUC HOA WARD, TAY',70],['###',80,300],['PLACE OF RECEIPT',100],['DESCRIPTION OF GOODS',300],['** EAST TEST BRANCH',400],['#',410],['TEL:+81-3-0000-0000',420],['###',430],['NINH PROVINCE, VIET NAM',440],['#TEL:840000000000',450]].map(([t,y,x])=>({p:1,y:1000-y,x:x||30,t}));
  const r=DOC.blkRun([{id:'notify', cls:'C1', label:'Notify', pos:'ntf', want:'TEST KRAFT JSC, LOT 1, ROAD 3, HAI SON, INDUSTRIAL ZONE, DUC HOA WARD, TAY, NINH PROVINCE, VIET NAM'}], DOC.blkDoc(Lr)).items[0];
  ok(r.ok===true,'Consignee 의 「**」 이어짐 다음 줄의 「###」 = 그 이어짐의 끝 → Notify 의 이어짐을 찾음 (v0.45 = 「途中で切れて」 ✗)',r); }

console.log('P4 COMPASS 값 = △');
{ const s=one('SEAL JP362031', {id:'seal0', cls:'C2', label:'シール', want:'MLJP362031', strict:true});
  ok(s.ok===true&&s.note===DOC.V46.PREFIX.replace('{x}','ML'),'봉인 앞 선사 접두어 (ML) = 같은 것',s);
  const e=one('SEAL JPF000001', {id:'seal0', cls:'C2', label:'シール', want:'JPE000001', strict:true});
  ok(e.ok===false&&e.minor===true,'접두어 규칙은 남은 쪽도 글자로 시작할 때만 (JPE000001 ↔ JPF000001 = △ 확인 · ✓ 아님)',e);
  const v=one('VESSEL OTHER SHIP', {id:'vessel', cls:'C2', label:'本船', want:'TEST BAY'});
  ok(v.ok===false&&(DOC.V47?(v.minor===false&&v.why.indexOf('本船が違う')===0):(v.minor===true&&v.why.indexOf(DOC.V46.COMPASS)===0)),'본선 다름 = △ 「確認（COMPASS と違う）」 (v0.47 V1: ✗ 「本船が違う」)',v);
  const h=one('HS CODE 4707 30', {id:'hsno', cls:'C1', label:'HS CODE 番号', want:'4707 30 00', strict:true});
  ok(h.ok===false&&!h.minor,'L/C 원칙 항목 (HS) = ✗ 그대로',h);
  const it=[{id:'seal1', cls:'C2', label:'シール', want:'S0001', ok:false, why:'B/L にない'}]; DOC.blkV46(it, null);
  ok(it[0].minor===true,'AI 뒤 (blChkAi → blkV46) 에도 C2 = △'); }

console.log('Part ② ACL 訂正依頼 下書き');
{ const c={verdict:'相違あり', format:'OTHER', items:[
    {group:'コンテナ', key:'set:TSTU1234567', label:'コンテナ TSTU1234567', status:'DIFF', actual:'', expected:''},
    {group:'S/I 文面', key:'description', label:'Description of Goods', status:'DIFF', actual:'"SHIPPER\'S LOAD & COUNT"\n"SAID TO CONTAIN"\nWASTE PAPER TEST\nL/C NO.: TESTLC0046\nDATED ON AUG 05, 2026', expected:'WASTE PAPER TEST\nL/C NO.: TESTLC0046 DATED ON AUG 05, 2026'},
    {group:'S/I 文面', key:'marks', label:'Marks & No.', status:'ADD', actual:'NO MARK\nAS PER ATTACHED SHEET', expected:'NO MARK'},
    {group:'L/C', key:'lc:originals', label:'原本の通数', status:'DIFF', actual:'(3ORIGINALSwithNON-NEGOTIABLECOPY)', expected:'3'},
    {group:'L/C', key:'blform', label:'B/L の形', status:'DIFF', actual:'Surrendered', expected:'OBL'}]};
  DOC.aclTidy(c);
  ok(c.items[0].status==='READ_CHECK','両方 空 の行 = 読めず (相違 아님)');
  ok(c.items[1].status==='MATCH','船社の決まり文句 (SHIPPER\'S LOAD & COUNT · SAID TO CONTAIN) 만 다름 = 같음');
  ok(c.items[3].status==='MATCH','原本 「(3 ORIGINALS …)」 = 3');
  ok(c.items[4].status==='DIFF'&&c.verdict==='相違あり','진짜 相違 (B/L の形) 는 그대로');
  const m=DOC.aclMailDraft(c,{iv:'NTE2699-01'});
  ok(m.type==='fix'&&/B\/L TYPE欄へ OBL/.test(m.body)&&!/コンテナ|Description|Marks|"' &|⟦\(空欄\)⟧/.test(m.body),'下書き = B/L TYPE 줄만 (빈 줄 · 기호 줄 없음)',m.body);
  ok(JSON.stringify(m.unknown)==='["Marks & No."]','AI 판독 様式 · 지우라는 줄 = 不明 — 目で確認 (下書きに入れない)',m.unknown);
  const w=DOC.mailDraft19('fix',{aclRes:c, iv:'NTE2699-01'}).warn; ok(w.some(x=>x.indexOf(DOC.V46.UNK)===0),'下書き 경고 = 不明 — 目で確認',w);
  ok(DOC.fixRowOk({cur:'A B', fix:'A B'})==='skip'&&DOC.fixRowOk({cur:'(空欄)', fix:'⟦(空欄)⟧'})==='skip'&&DOC.fixRowOk({cur:'"SHIPPER\'S LOAD"', fix:'"\'"'})==='unk'&&DOC.fixRowOk({cur:'TEST 1', fix:'TEST ⟦2⟧'})==='ok','fixRowOk = 같음 · 둘 다 빈칸 → 뺌 · 기호만 → 不明 · 진짜 → 넣음');
  const n={verdict:'相違あり', format:'NACCS', items:[{group:'S/I 文面', key:'marks', label:'Marks & No.', status:'ADD', actual:'NO MARK\nEXTRA LINE', expected:'NO MARK'}]};
  ok(/Marks & No\./.test(DOC.aclMailDraft(n,{iv:'NTE2699-01'}).body),'NACCS 様式의 지우기 訂正 = 그대로 (AI 판독만 不明)');
  const only={verdict:'相違あり', format:'SCAN', items:[{group:'S/I 文面', key:'marks', label:'Marks & No.', status:'ADD', actual:'NO MARK\nEXTRA', expected:'NO MARK'}]};
  const mo=DOC.aclMailDraft(only,{iv:'NTE2699-01'}); ok(mo.type==='check'&&mo.body==='','訂正する行이 없음 (不明만) = 下書き 없음 (type check)',mo);
  const lc={verdict:'相違あり', format:'NACCS', items:[{group:'L/C', key:'lc:shipment', label:'船積期限', status:'DIFF', actual:'2026-10-17', expected:'2026-10-15'}]};
  const ml=DOC.aclMailDraft(lc,{iv:'NTE2699-01'}); ok(ml.type==='check'&&ml.body==='','S/I ↔ L/C 차이만 = 下書き 없음 (v0.45 = 인사만 있는 빈 下書き)',ml);
  ok(DOC.mailDraft19('fix',{aclRes:lc, iv:'NTE2699-01'}).warn.indexOf('訂正する行がありません（乙仲への訂正なし）')>=0,'경고 = 乙仲への訂正なし');
  ok(/DOC\.aclTidy\(c\);/.test(HTML),'aclCompareOne 이 aclTidy 를 부름'); }

console.log('v0.45 ↔ v0.46 — 바뀐 함수');
let old=''; try{ old=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','b4b3f89:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
if(old){ const acorn=require('acorn'); const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
    const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=m[2].slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
  const a=fns(old), b=fns((()=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5a3a4c5:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){ return HTML; } })()),   /* v0.47: この版の commit と比べる */ changed=Object.keys(b).filter(k=>a[k]!==undefined&&a[k]!==b[k]), gone=Object.keys(a).filter(k=>b[k]===undefined);
  const ALLOW=['doc-core:blkBox','doc-core:blkOutside','doc-core:blkBoxCheck','doc-core:blkRun','doc-core:blkQuoteOk','doc-core:blkAiCheck','doc-core:blkList','doc-core:fdcDocReq','doc-core:aclMailDraft','doc-core:mailDraft19','doc-app:aclCompareOne','doc-app:blChkAi'];
  ok(changed.every(k=>ALLOW.indexOf(k)>=0)&&!gone.length,'바뀐 함수 = P1 ~ P4 · Part ② 만 ('+changed.length+')',{changed:changed.filter(k=>ALLOW.indexOf(k)<0),gone});
  ok(b['doc-app:blChkAi'].replace("  DOC.blkV46(o.res.items, D);   /* v0.46 (P1 ~ P4) */\n",'')===a['doc-app:blChkAi'],'blChkAi = blkV46 한 줄만 더함 (AI 부르기 · 쓰기 그대로)');
  ['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave'].forEach(n=>ok(!a['doc-app:'+n]||b['doc-app:'+n]===a['doc-app:'+n],'같음 = '+n));
  ['guardDv','guardMail','guardSave','guardPortal','guardChain','guardLc','guardReq','guardOut','guardLearn','judgeIv','todoRow','insPlan'].forEach(n=>ok(!a['doc-core:'+n]||b['doc-core:'+n]===a['doc-core:'+n],'같음 = '+n)); }
else console.log('  (git 기록 없음 — 비교 생략)');
console.log((fail?'FAIL':'PASS')+' v46 — pass '+pass+' fail '+fail); process.exit(fail?1:0); })();
