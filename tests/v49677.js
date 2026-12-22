/* v0.49.6.77 시험 (지시서 D-00 R96J2 · 미츠나리 M-103 · 결정 #104 ③ · #20 · #47 · #52) — 가짜 값만 (TST2699-01 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.77 · 푸터 ✦ · r96j2 로 되돌리면 v0.49.6.76 (7042bef) 와 바이트 같음 · 바뀐 함수 = chainApply (갱신 1 곳) + chainSig (want) · 새 함수 chainWant77 · 쓰기 함수 (WRITE_FNS · guard* · chainUpdate) 글자 그대로 · 使い方 m62
   (a) chainFam77 — S/I · Draft · OBL = B/L チェック 한 묶음 · 그 밖 = 段階 이름
   (b) chainApply — ① 옛 want 행 + 새 items (다른 want) → want = 새 값 · wantPrev = 옛 값 · chainSig 바뀜 ② it.want 빈 값 → 옛 want 그대로 ③ 같은 want → 바뀜 0 ④ 다른 段階 셀 그대로 + 다른 묶음 (ACL ↔ B/L) 이 같이 쓰는 행 = want 그대로 (번갈아 쓰기 0) · 판정 칸 (cells) 바뀜 0
   (c) chainUpdate (가짜 SharePoint) — 같은 want = 저장 0 · want 만 다름 = 저장 1 (같은 문지기 · 같은 경로 · _old 1)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j3').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.78 (R96J3): R96J3 바뀜 되돌림 (새 판은 v49678) */
const R=require('./r96j2');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','7042bef:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const clone=o=>JSON.parse(JSON.stringify(o));
const AT0='2026-12-01T00:00:00.000Z', AT1='2026-12-21T00:00:00.000Z';

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.77<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.77'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.77 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j2 로 되돌리면 v0.49.6.76 (7042bef) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.split('\n').filter(l=>!/^\s*\/\*|\/\*.*\*\/\s*$/.test(l)).join('\n').replace(/\/\*[\s\S]*?\*\//g,''))),'바뀐 줄 (주석 뺌) 한글 0');
const hashes=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(MA), B=hashes(MB), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort();
  eq(changed,['chainApply'],'바뀐 함수 (선언) = chainApply 만'); eq(gone,[],'없어진 함수 0'); eq(added,['chainWant77'],'새 함수 = chainWant77');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard* · chainUpdate) 글자 그대로',wf.filter(k=>A[k]!==B[k]));
  ok(MA['doc-app:chainUpdate']===MB['doc-app:chainUpdate']&&MA['doc-core:guardChain']===MB['doc-core:guardChain'],'chainUpdate · guardChain (저장 경로 · 문지기) 글자 그대로');
  ok(MB['doc-core:chainApply'].split(' else chainWant77(row, stage, it);   /* v0.49.6.77 (R96J2) */').join('')===MA['doc-core:chainApply'],'chainApply = 있는 행일 때 chainWant77 1 줄만');
  ok(MA['doc-core:chainFlow']===MB['doc-core:chainFlow']&&MA['doc-core:chainCell']===MB['doc-core:chainCell']&&MA['doc-core:chainCount']===MB['doc-core:chainCount']&&MA['doc-core:chainKey']===MB['doc-core:chainKey'],'chainFlow · chainCell · chainCount · chainKey (판정 · 셈) 글자 그대로');
  ok(MA['doc-app:flowTabHtml']===MB['doc-app:flowTabHtml'],'流れ 탭 표시 (flowTabHtml) 글자 그대로 (wantPrev 표시 0)');
  const sig=h=>(h.match(/const chainSig = [^\n]*/)||[''])[0];
  ok(sig(HTML).split(", String(r.want||'')]").join(']').split('   /* v0.49.6.77 (R96J2): want だけ変わっても保存 */').join('')===sig(OLD),'chainSig = want 1 칸만 더함'); }
else ok(false,'7042bef 를 읽지 못함');
{ const MJ=require('./r96j3').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(MJ);   /* v0.49.6.78 (R96J3): m63 → m62 */
  ok(MJ.version==='m62'&&MJ.tool==='v0.49.6.77','使い方 m62 · tool v0.49.6.77',{v:MJ.version,t:MJ.tool});
  ok(t.indexOf('「チェックの流れ」の行を押した時の 基準の文')>=0&&!HG.test(t),'使い方 3 장 1 줄 · 한글 0'); }

console.log('(a) chainFam77');
eq(['si','si@lc','draft@1','draft@3','obl','acl','ins','fd','req'].map(DOC.chainFam77),['bl','bl','bl','bl','bl','acl','ins','fd','req'],'S/I · Draft · OBL = bl · 그 밖 = 段階 이름');

console.log('(b) chainApply');
const mk=()=>{ const c=DOC.chainNew('TST2699-01',{at:AT0}); DOC.chainApply(c,'ins',[{key:'ins:goods',cls:'INS',label:'Goods',want:'OLD GOODS LINE',ok:true},{key:'ins:cond',cls:'INS',label:'Conditions',want:'ICC (A)',ok:true}],{at:AT0}); return c; };
{ const c=mk(), sig0=DOC.chainSig?null:null; const before=JSON.stringify(c);
  ok(c.rows['ins:goods'].want==='OLD GOODS LINE'&&!('wantPrev' in c.rows['ins:goods']),'처음 = 옛 판과 같은 행 (wantPrev 없음)');
  const ch=DOC.chainApply(c,'ins',[{key:'ins:goods',cls:'INS',label:'Goods',want:'NEW GOODS LINE (ICC 2009)',ok:true},{key:'ins:cond',cls:'INS',label:'Conditions',want:'ICC (A)',ok:true}],{at:AT1});
  ok(ch===true,'① want 만 바뀜 = 변경 있음 (chainSig 바뀜 → 저장)');
  eq([c.rows['ins:goods'].want,c.rows['ins:goods'].wantPrev],['NEW GOODS LINE (ICC 2009)','OLD GOODS LINE'],'① want = 새 값 · wantPrev = 옛 값');
  ok(!('wantPrev' in c.rows['ins:cond'])&&c.rows['ins:cond'].want==='ICC (A)','① 같은 want 행 = 그대로');
  eq([c.rows['ins:goods'].label,c.rows['ins:goods'].src,c.rows['ins:goods'].cls],['Goods','','INS'],'label · src · cls 그대로');
  eq(c.rows['ins:goods'].cells.ins.st,'ok','판정 칸 그대로 (ok)');
  ok(c.updated===AT1,'updated = 이번 시각');
  DOC.chainApply(c,'ins',[{key:'ins:goods',cls:'INS',label:'Goods',want:'THIRD',ok:true}],{at:AT1});
  eq([c.rows['ins:goods'].want,c.rows['ins:goods'].wantPrev],['THIRD','NEW GOODS LINE (ICC 2009)'],'wantPrev = 바로 앞 값 1 개만');
  ok(typeof JSON.parse(JSON.stringify(c)).rows['ins:goods'].wantPrev==='string','저장 꼴 = 글자 1 개'); }
{ const c=mk(), s=JSON.stringify(c);
  const ch=DOC.chainApply(c,'ins',[{key:'ins:goods',cls:'INS',label:'Goods',want:'',ok:true},{key:'ins:cond',cls:'INS',label:'Conditions',ok:true}],{at:AT1});
  eq([ch,c.rows['ins:goods'].want,'wantPrev' in c.rows['ins:goods'],c.updated],[false,'OLD GOODS LINE',false,AT0],'② 빈 want (읽기 실패 등) = 옛 want 그대로 · 바뀜 0 (updated 그대로)'); }
{ const c=mk(), s=JSON.stringify(c);
  const ch=DOC.chainApply(c,'ins',[{key:'ins:goods',cls:'INS',label:'Goods',want:'OLD GOODS LINE',ok:true},{key:'ins:cond',cls:'INS',label:'Conditions',want:'ICC (A)',ok:true}],{at:AT1});
  eq([ch,c.updated,'wantPrev' in c.rows['ins:goods']],[false,AT0,false],'③ 같은 want = 바뀜 0 (저장 0 · updated 그대로)'); }
{ const long='X'.repeat(400), c=mk(); DOC.chainApply(c,'ins',[{key:'ins:goods',want:long,ok:true}],{at:AT1});
  eq(c.rows['ins:goods'].want.length,300,'want = 300 자까지 (새 행과 같음)');
  const ch=DOC.chainApply(c,'ins',[{key:'ins:goods',want:long+'Y',ok:true}],{at:AT1}); eq(ch,false,'300 자 뒤만 다름 = 같음'); }
/* ④ 다른 段階 셀 · 다른 묶음 */
{ const c=DOC.chainNew('TST2699-01',{at:AT0});
  DOC.chainApply(c,'si',[{id:'notify',cls:'C4',label:'Notify',want:'NOTIFY OLD',ok:true}],{at:AT0});
  DOC.chainApply(c,'draft@1',[{id:'notify',cls:'C4',label:'Notify',want:'NOTIFY OLD',ok:false,why:'missing'}],{at:AT0});
  const cells0=clone(c.rows.notify.cells);
  const ch=DOC.chainApply(c,'draft@2',[{id:'notify',cls:'C4',label:'Notify',want:'NOTIFY NEW',ok:true}],{at:AT1});
  eq([ch,c.rows.notify.want,c.rows.notify.wantPrev],[true,'NOTIFY NEW','NOTIFY OLD'],'④ 같은 묶음 (S/I · Draft) 의 다른 段階 = want 새 값');
  eq([c.rows.notify.cells.si,c.rows.notify.cells['draft@1']],[cells0.si,cells0['draft@1']],'④ 다른 段階 셀 그대로');
  eq(DOC.chainFlow(c.rows.notify,c.stages),{'draft@1':'broke','draft@2':'fixed'},'④ 흐름 (直った · また違う) 판정 그대로'); }
{ const c=DOC.chainNew('TST2699-01',{at:AT0});
  DOC.chainApply(c,'acl',[{key:'cn:TSTU0000001',cls:'ACL',label:'TSTU0000001',want:'シール MLJP0000000 · 20 BL',ok:true}],{at:AT0});
  DOC.chainApply(c,'draft@1',[{id:'cn1',cls:'C2',label:'コンテナ',want:'TSTU0000001',ok:true}],{at:AT0});
  const s=JSON.stringify(c.rows['cn:TSTU0000001']);
  ok(c.rows['cn:TSTU0000001'].want==='シール MLJP0000000 · 20 BL'&&!('wantPrev' in c.rows['cn:TSTU0000001']),'④ ACL 이 만든 행에 B/L 이 들어옴 = want 그대로 (묶음 다름)');
  const ch=DOC.chainApply(c,'acl',[{key:'cn:TSTU0000001',cls:'ACL',label:'TSTU0000001',want:'シール MLJP0000009 · 20 BL',ok:false}],{at:AT1});
  ok(c.rows['cn:TSTU0000001'].want==='シール MLJP0000000 · 20 BL'&&!('wantPrev' in c.rows['cn:TSTU0000001'])&&c.rows['cn:TSTU0000001'].cells.acl.st==='ng'&&ch===true,'④ ACL + B/L 같은 행 = ACL 다시 돌아도 want 그대로 (번갈아 쓰기 0) · 판정 칸만 새로');
  const c2=DOC.chainNew('TST2699-01',{at:AT0}); DOC.chainApply(c2,'acl',[{key:'cn:TSTU0000001',cls:'ACL',want:'A',ok:true}],{at:AT0});
  DOC.chainApply(c2,'acl',[{key:'cn:TSTU0000001',cls:'ACL',want:'B',ok:true}],{at:AT1});
  eq([c2.rows['cn:TSTU0000001'].want,c2.rows['cn:TSTU0000001'].wantPrev],['B','A'],'④ ACL 만 쓰는 행 = 갱신'); }
{ const c=mk(); const cnt0=DOC.chainCount(c,'ins'); DOC.chainApply(c,'ins',[{key:'ins:goods',want:'Z',ok:true},{key:'ins:cond',want:'ICC (A)',ok:true}],{at:AT1}); eq(DOC.chainCount(c,'ins'),cnt0,'段階の数 (✓ ✗ △) 그대로'); }
/* 옛 판 chainApply 와 cells · order · stages 같음 (want 칸만 다름) */
if(OLD){ const D0=core(OLD), seq=[['si',[{id:'a',want:'1',ok:true},{id:'b',want:'2',ok:false}]],['acl',[{key:'a',want:'X',ok:true},{key:'c',want:'3',ok:null}]],['draft@1',[{id:'a',want:'1b',ok:false},{id:'b',want:'2b',ok:true}]],['draft@2',[{id:'b',want:'2c',ok:true}]],['ins',[{key:'ins:g',want:'g1',ok:true}]],['ins',[{key:'ins:g',want:'g2',ok:true}]]];
  const a=D0.chainNew('TST2699-01',{at:AT0}), b=DOC.chainNew('TST2699-01',{at:AT0}); const ra=[], rb=[];
  seq.forEach(([s,it],i)=>{ ra.push(D0.chainApply(a,s,clone(it),{at:'T'+i})); rb.push(DOC.chainApply(b,s,clone(it),{at:'T'+i})); });
  const strip=c=>{ const o=clone(c); delete o.updated; Object.values(o.rows).forEach(r=>{ delete r.want; delete r.wantPrev; }); return o; };
  eq(strip(b),strip(a),'옛 판과 cells · order · stages · label 같음 (want 칸 · updated 만 다름)'); eq([a.updated,b.updated],['T4','T5'],'want 만 바뀐 마지막 ins = 새 판만 updated (저장 1 번 늘어남)');
  eq([b.rows.a.want,b.rows.b.want,b.rows['ins:g'].want],['1','2c','g2'],'a = S/I+ACL 섞인 행 = 그대로 · b = B/L 묶음 = 2c · ins = g2');
  eq(rb.map((x,i)=>x||ra[i]),rb,'변경 판단 = 옛 판이 변경이면 새 판도 변경'); }

console.log('(c) chainUpdate (가짜 SharePoint)');
{ const store={}, puts=[]; let n=0;
  const env={ DOC, S:{chain:{}},
    chainLoad: async iv=>{ const p=DOC.chainPath(iv), t=store[p]; return t?{chain:JSON.parse(t), eTag:'"e'+n+'"', text:t}:{chain:null,eTag:null,text:null}; },
    spPut: async (p,body,type,save)=>{ if(save&&save.chain) DOC.guardChain(p,save); puts.push({p,save:Object.keys(save||{}).sort().join(',')}); store[p]=body; n++; return {}; } };
  const F=appFns(HTML,['chainUpdate'],env);
  const it=w=>[{key:'ins:goods',cls:'INS',label:'Goods',want:w,ok:true}];
  let r=await F.chainUpdate('TST2699-01','ins',it('OLD'),{}); eq([r.saved,puts.length],[true,1],'처음 = 새 파일 1');
  r=await F.chainUpdate('TST2699-01','ins',it('OLD'),{}); eq([r.saved,puts.length],[false,1],'③ 같은 want = 저장 0');
  r=await F.chainUpdate('TST2699-01','ins',it(''),{}); eq([r.saved,puts.length],[false,1],'② 빈 want = 저장 0');
  r=await F.chainUpdate('TST2699-01','ins',it('NEW'),{}); eq([r.saved,puts.length],[true,3],'① want 만 다름 = _old 1 + 본 1 (같은 경로 · 문지기)');
  ok(/\/chain\/_old\/TST2699-01_\d{8}T\d{6}Z\.json$/.test(puts[1].p)&&/\/chain\/TST2699-01\.json$/.test(puts[2].p)&&puts[2].save==='chain,ifMatch','저장 경로 = chain/{IV}.json (If-Match) · 옛 판 = chain/_old/');
  const saved=JSON.parse(store[DOC.chainPath('TST2699-01')]); eq([saved.rows['ins:goods'].want,saved.rows['ins:goods'].wantPrev],['NEW','OLD'],'저장된 鎖 = 새 want · wantPrev'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')'); process.exit(fail?1:0);
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack||e); process.exit(1); });
