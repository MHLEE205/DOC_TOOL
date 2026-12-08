/* v0.49.5.1 시험 (지시서 D-00 R28 · 결정 #20 엄격 유지) — 가짜 세계 (example.test · TEST) · 네트워크 없음 · 메일 · 下書き 0. node v4951.js [html]
   B/L チェック: 欄 (pos) のない · strict でない行が 全文で見つからない → Consignee · Notify の欄の文 (欄ごと) でもう一度 → あれば ✓ + note
   (a) 2 段の B/L (Notify 欄の住所の行の右に 約款の文) + 欄のない S/I の文 → ✓ + note (前の版 = 途中まで一致 ✗)
   (b) 同じ文が B/L のどこにもない → ✗ そのまま (c) 欄の判定の行 (Consignee の住所が欠ける) → ✗ そのまま (d) strict (番号) の行 → 変わらない (e) THE の抜け → #19 どおり ✗ そのまま
   K1 ~ K6 · 함수 비교 (v0.49.5 cc8fd56 ↔ 지금) · 쓰기 함수 바뀜 0
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r29').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.5.2 (R29): R29 바뀜 되돌린 꼴 */
const R=require('./r28');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','cc8fd56:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const HG=/[가-힯ᄀ-ᇿ㄰-㆏]/, K3=/undefined|null|\[object|\{"|NaN|crcf9_|cr49f_/;

console.log('버전 · 푸터 · 되돌림');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.5\.1<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.5\.1'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.5.1 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'index.html 전체 = v0.49.5 + R28 바뀜뿐 (되돌리면 바이트 같음)');

console.log('함수 비교 (v0.49.5 cc8fd56 ↔ 지금)');
const fnMap=h=>{ const m={}, L=h.split('\n'), re=/^( {0,2})(?:async )?function ([A-Za-z0-9_$]+)\(/; for(let i=0;i<L.length;i++){ const x=L[i].match(re); if(!x) continue; const ind=x[1].length; let j=i+1; for(;j<L.length;j++){ const t=L[j], k=t.length-t.trimStart().length; if(!t.trim()) continue; if(k<=ind&&/^\s*(?:(?:async )?function |const |let |var |\/\*|return |document\.|window\.|S\.|\}\)|<\/script)/.test(t)) break; } m[x[2]]=L.slice(i,j).join('\n'); } return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['blkRun'],'바뀐 함수 = blkRun 만');
  eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const WN=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','aclMailDraft','ptSaveTs','ptAutoRun','ptMergeTsAuto','saveLog','saveRemember','saveDupLog','autoUndo','askPut','urgentPut','improvePut','insHoldPut','aclRerun','aclCompareOne','todoRow','todoGroup','whenLabel','badd','lcSumLoad','readLcJson','lcTextOf','lcPoints'];
  const WR=Object.keys(A).filter(k=>WN.indexOf(k)>=0||/^guard/.test(k)||/^chain/.test(k)||/Put$/.test(k)||/Draft/.test(k)||/^(ptMerge|autoSave|autoRecord|mail30|stateWrite)/.test(k));
  ok(WR.length>=20&&WR.every(k=>A[k]===B[k]),'쓰기 함수 (siWrite · dvWrite · spPut · saveDo · guard* · chainUpdate · ptSave · 下書き · 자동 저장 …) 문자 그대로 ('+WR.length+' 개)',WR.filter(k=>A[k]!==B[k]));
  const a=A.blkRun.split('\n'), b=B.blkRun.split('\n'), add=b.filter(l=>a.indexOf(l)<0), del=a.filter(l=>b.indexOf(l)<0);
  ok(add.length===1&&del.length===0&&/^\s*if\(!it\.pos&&!it\.strict\)\{ for\(const p of \['con','ntf'\]\)/.test(add[0])&&/r\.ok=true;/.test(add[0])&&!/r\.ok=false/.test(add[0]),'blkRun = 1 줄 더함 (欄のない · strict でない行 · ✓ の方へだけ)',{add,del});
  ok(b.indexOf(add[0])===b.findIndex(l=>/const f=blkFindAll\(D, it\.want, \{gap:it\.strict\?0:V39\.K_GAP\}\); r\.ok=false;/.test(l))+1,'자리 = 「見つからない → いちばん近い」 의 f 다음 · theDiff · startOk 앞'); }
else ok(false,'git 기록 없음 (cc8fd56)');

/* 가짜 B/L — 左の列 (x 30 · 欄) と 右の列 (x 343 · 約款) が 同じ高さに並ぶ (bl-core linesOf の後の形) */
const CL=['received by the carrier in apparent good order and condition unless otherwise stated herein the total number of containers or other packages or units indicated in the box entitled carrier receipt to be carried subject to all the terms','duly endorsed must be surrendered by the merchant to the carrier together with any outstanding freight in exchange for the goods or a delivery order or the pin codes for any applicable electronic release system in the port','if this is a non negotiable bill of lading or where issued as a sea waybill the carrier shall deliver the goods to the named consignee upon reasonable proof of identity without the need to surrender an original'];
const mk=(con, ntf)=>{ const L=[{p:1,y:60,x:32,t:'SHIPPER/EXPORTER'},{p:1,y:70,x:30,t:'TEST SHIPPER CO., LTD.'},{p:1,y:80,x:30,t:'1-1 SAMPLE STREET, TEST CITY, JAPAN'},{p:1,y:133,x:32,t:'CONSIGNEE'}];
  con.forEach((t,i)=>L.push({p:1,y:140+i*11,x:30,t}));
  L.push({p:1,y:200,x:32,t:'NOTIFY PARTY (It is agreed that no responsibility shall be attached to the Carrier)'});
  ntf.forEach((t,i)=>{ L.push({p:1,y:207+i*11,x:30,t}); L.push({p:1,y:208+i*11,x:343,t:CL[i%CL.length]}); });
  L.push({p:1,y:330,x:32,t:'PORT OF LOADING'}); L.push({p:1,y:340,x:30,t:'TOKYO, JAPAN'});
  L.push({p:1,y:400,x:30,t:'WASTE PAPER HS CODE 4707 30 L/C NO.: TESTLC001 FREIGHT PREPAID'});
  L.sort((a,b)=>a.y-b.y||a.x-b.x); return L; };
const NTF=['EXAMPLE TEST TRADING CO., LTD','#1-2-3 SAMPLE AVENUE, TEST','TOWN WARD, EXAMPLE CITY, TESTLAND','#TEL +00 000 0000000','#EMAIL OPS@EXAMPLE.TEST'];
const D=()=>DOC.blkDoc(mk(['TO ORDER OF EXAMPLE BANK'], NTF)), D0=()=>DOC0.blkDoc(mk(['TO ORDER OF EXAMPLE BANK'], NTF));
const run=(d, it, x)=>x.blkRun([Object.assign({cls:'C1', label:'S/I bl_text2', src:'S/I bl_text2 (L/C にある)'}, it)], d, {}).items[0];
const ADDR='1-2-3 SAMPLE AVENUE, TEST TOWN WARD, EXAMPLE CITY, TESTLAND';

console.log('(a) 2 段の B/L · 欄のない S/I の文');
{ const o=run(D0(), {id:'si_test_bl_text2', want:ADDR}, DOC0), n=run(D(), {id:'si_test_bl_text2', want:ADDR}, DOC);
  ok(o.ok===false&&/^途中まで一致/.test(o.why),'前の版 (v0.49.5) = 途中まで一致 ✗ (約款の文が間に入る · R27 と同じ形)',o);
  ok(n.ok===true&&n.why===''&&n.note==='Notify の欄の中で一致（右の文と並んで読めたため）','今の版 = ✓ + note (Notify の欄)',n);
  const c=run(DOC.blkDoc(mk(['EXAMPLE TEST TRADING CO., LTD','#1-2-3 SAMPLE AVENUE, TEST','TOWN WARD, EXAMPLE CITY, TESTLAND'], ['SAME AS CONSIGNEE'])), {id:'si_test_bl_text2', want:ADDR}, DOC);
  ok(c.ok===true&&(c.note===undefined||/^Consignee/.test(c.note)),'Consignee の欄にある (右に約款なし) = ✓',c);
  const t=run(D(), {id:'si_test_bl_text1', want:'WASTE PAPER'}, DOC); ok(t.ok===true&&!t.note,'全文で見つかる行 = 今までどおり ✓ (note なし)',t); }

console.log('(b) どこにもない文');
{ const it={id:'si_test_bl_text2', want:'99 NOWHERE BOULEVARD, NOPLACE DISTRICT, TESTLAND'}, o=run(D0(), it, DOC0), n=run(D(), it, DOC);
  ok(n.ok===false&&!n.note,'✗ そのまま',n); eq([n.ok,n.why,n.near,!!n.minor],[o.ok,o.why,o.near,!!o.minor],'前の版と同じ'); }

console.log('(c) 欄の判定の行 (Consignee の住所が欠ける)');
{ const W='EXAMPLE TEST TRADING CO., LTD#1-2-3 SAMPLE AVENUE, TEST TOWN WARD, EXAMPLE CITY, TESTLAND#TEL +00 000 0000000', it={id:'consignee', label:'Consignee', src:'L/C 46A', want:W, pos:'con', draft:true};
  const dd=()=>mk(['EXAMPLE TEST TRADING CO., LTD'], NTF), o=run(DOC0.blkDoc(dd()), it, DOC0), n=run(DOC.blkDoc(dd()), it, DOC);
  ok(n.ok===false&&!n.minor&&!n.note,'✗ そのまま (欄の中に住所 · TEL がない)',n); eq([n.ok,n.why,n.near,n.miss],[o.ok,o.why,o.near,o.miss],'前の版と同じ'); }

console.log('(d) strict (番号) の行');
{ const it={id:'hsno', label:'HS', src:'L/C 45A', want:'4707 30 00', strict:true}, o=run(D0(), it, DOC0), n=run(D(), it, DOC);
  ok(n.ok===false&&/^途中まで一致/.test(n.why),'strict = ✗ そのまま',n); eq([n.ok,n.why,n.near],[o.ok,o.why,o.near],'前の版と同じ');
  const d2=mk(['TO ORDER OF EXAMPLE BANK'], NTF.concat(['HS 4707 30 00'])); const n2=run(DOC.blkDoc(d2), it, DOC); ok(n2.ok===true&&!n2.note,'strict が全文にある = ✓ (欄の探しは通らない)',n2); }

console.log('(e) THE の抜け (#19)');
{ const it={id:'consignee', label:'Consignee', src:'L/C 46A', want:'TO THE ORDER OF EXAMPLE BANK', pos:'con', draft:true}, o=run(D0(), it, DOC0), n=run(D(), it, DOC);
  ok(n.ok===false&&n.the===true,'THE 抜け = ✗ (#19)',n); eq([n.ok,n.why,!!n.the],[o.ok,o.why,!!o.the],'前の版と同じ');
  const it2={id:'si_test_bl_text1', want:'TO THE ORDER OF EXAMPLE BANK'}, o2=run(D0(), it2, DOC0), n2=run(D(), it2, DOC); eq([n2.ok,n2.why,!!n2.minor],[o2.ok,o2.why,!!o2.minor],'欄のない行の THE = 前の版と同じ (欄の文にも THE なし)'); }

console.log('全体 — 同じ B/L の全項目 (blkRun) · 変わるのは (a) の行だけ');
{ const items=[{id:'prepaid', cls:'C1', want:'FREIGHT PREPAID'},{id:'consignee', cls:'C1', label:'Consignee', want:'TO ORDER OF EXAMPLE BANK', pos:'con', draft:true},{id:'si_test_bl_text2', cls:'C1', want:ADDR},{id:'si_test_bl_text2', cls:'C1', want:'TEL +00 000 0000000'},{id:'hsno', cls:'C1', want:'4707 30 00', strict:true},{id:'pol', cls:'C2', want:'TOKYO'}];
  const o=DOC0.blkRun(items, D0(), {}), n=DOC.blkRun(items, D(), {});
  const diff=n.items.map((r,i)=>[r.ok,r.why].join('|')!==[o.items[i].ok,o.items[i].why].join('|')?i:-1).filter(i=>i>=0);
  eq(diff,[2],'바뀐 줄 = (a) 1 줄'); ok(n.ng===o.ng-1&&n.ok===o.ok+1&&n.minor===o.minor,'ng −1 · ok +1 · △ 같음',{o:[o.ok,o.ng,o.minor],n:[n.ok,n.ng,n.minor]});
  ok(o.items.every((r,i)=>r.ok!==true||n.items[i].ok===true),'✓ → ✗ 0'); }

console.log('K1 ~ K6');
{ const n=run(D(), {id:'si_test_bl_text2', want:ADDR}, DOC);
  ok(/^(Consignee|Notify) の欄の中で一致（右の文と並んで読めたため）$/.test(n.note),'K1 note = 日本語 1 行 (欄の名前 + 理由)');
  ok(!HG.test(JSON.stringify(DOC.V4951))&&!HG.test(n.note),'K2 한글 0 (V4951 · note)');
  ok(!K3.test(n.note)&&!K3.test(JSON.stringify([n.why,n.near])),'K3 undefined · null · 内部名 0');
  ok(n.why===''&&n.near==='','K4 ✓ の行は why · near 空 (画面は ✓ + note)');
  ok(/^[^\n]{1,60}$/.test(n.note),'K5 note 60 字以内 · 1 行');
  const sv=DOC.blkRun([{id:'si_test_bl_text2', cls:'C1', want:ADDR}], D(), {}); ok(sv.ng===0&&sv.ok===1&&sv.n===1,'K6 数 (必須 1 中 1 ✓ · ✗ 0)',sv); }

console.log((fail?'❌':'✅')+' v4951 '+pass+' / '+fail);
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exitCode=1; });
