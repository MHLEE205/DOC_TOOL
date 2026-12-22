/* v0.49.6.12 시험 (지시서 D-00 R55 · 결정 #55 · D-32 · D-35 ② · D-34 ③ · D-31 ⑧ · REQ-18 · REQ-19) — 가짜 값만 (example.test · EXMU… · TST…) · 네트워크 없음 · 쓰기 0. node v49612.js [html]
   (0) 판 0.49.6.12 · 푸터 ✦ · r55 로 되돌리면 v0.49.6.11 (6dcbd1b) 와 바이트 같음 · 바뀐 함수 = blkFindAll · aclTidy · siPay48 · ACL 고정 줄 (+ 새 blkAmpOk · aclBoilerOnly · V49612) · 쓰기 함수 바뀜 0 · manual m9
   (a) ACL_ENGINE = cf5dd31 · v0.27 — NET 같음 ✓ / 다름 ✗ / MT 소수 2 자리 반올림 차이 ✗ / NET > GROSS ✗ / GROSS 못 읽음 不明
   (b) B/L 「&」 ≠ 「AND」 두 방향 · 「&」 없음 ✗ · 뒤의 다른 AND · & 로 거짓 ✓ 0 · 「&」 없는 보통 문 = 옛 판과 같음 · 이유 = 「&」 と 「AND」 が違う · FD 証明 이유 그대로
   (c) ACL 決まり文句 (글자 읽기 ACL) 字のとおり = △ · 한 글자 다름 = ✗ · AI 判読 ACL = 옛 판과 같음
   (d) S/I 支払期限 前回 없음 = L/C 割合 붙임 (根拠 「L/C の文のまま」) · 前回 있음 = 옛 판과 같음 · L/C 에 割合 없음 = 그대로
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r56').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.13 (R56): R56 바뀜을 되돌려 v0.49.6.12 로 봄 (새 줄 = v49613.js) */
const R55=require('./r55'), ENG=require('./engine'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','6dcbd1b:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const E=ENG.engine(HTML), DOC=core(HTML); if(DOC.useAclEngine) DOC.useAclEngine(E);
const DOC0=OLD?core(OLD):null; if(DOC0&&DOC0.useAclEngine) DOC0.useAclEngine(ENG.engine(OLD));

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.12<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.12'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.12 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R55.html(HTML)===OLD,'r55 로 되돌리면 v0.49.6.11 (6dcbd1b) 와 바이트 같음');
/* 함수 단위 — 바뀐 함수 · 새 함수 · 쓰기 함수 */
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-core:aclTidy','doc-core:blkFindAll','doc-core:blkRun','doc-core:fdcDocReq','doc-core:siPay48'],'바뀐 함수 = aclTidy · blkFindAll · blkRun (이유 문구) · fdcDocReq (FD 証明 이유) · siPay48 만');
  eq(added,['doc-core:aclBoilerOnly','doc-core:blkAmpOk'],'새 함수 2'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0',W.filter(k=>A[k]!==B[k])); }
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.12[^*]*\*\//g)||[]).join('')+(HTML.match(/V49612 = \{[^\n]*/)||[''])[0]),'v0.49.6.12 주석 · 문구 한글 0');
const M=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok(((M.version==='m9'&&M.tool==='v0.49.6.12')||(M.version==='m10'&&M.tool==='v0.49.6.13')||(M.version==='m11'&&M.tool==='v0.49.6.15')||(M.version==='m12'&&M.tool==='v0.49.6.16')||(M.version==='m13'&&M.tool==='v0.49.6.17')||(M.version==='m14'&&M.tool==='v0.49.6.20')||(M.version==='m15'&&M.tool==='v0.49.6.21')||(M.version==='m16'&&M.tool==='v0.49.6.22')||(M.version==='m17'&&M.tool==='v0.49.6.23')||(M.version==='m18'&&M.tool==='v0.49.6.24')||(M.version==='m19'&&M.tool==='v0.49.6.25')||(M.version==='m20'&&M.tool==='v0.49.6.26')||(M.version==='m21'&&M.tool==='v0.49.6.27')||(M.version==='m22'&&M.tool==='v0.49.6.28')||(M.version==='m23'&&M.tool==='v0.49.6.31')||(M.version==='m24'&&M.tool==='v0.49.6.33')||(M.version==='m25'&&M.tool==='v0.49.6.35')||(M.version==='m26'&&M.tool==='v0.49.6.36')||(M.version==='m27'&&M.tool==='v0.49.6.37')||(M.version==='m28'&&M.tool==='v0.49.6.38')||(M.version==='m29'&&M.tool==='v0.49.6.39')||(M.version==='m30'&&M.tool==='v0.49.6.40')||(M.version==='m31'&&M.tool==='v0.49.6.41')||(M.version==='m32'&&M.tool==='v0.49.6.42')||(M.version==='m33'&&M.tool==='v0.49.6.43')||(M.version==='m34'&&M.tool==='v0.49.6.44')||(M.version==='m35'&&M.tool==='v0.49.6.45')||(M.version==='m36'&&M.tool==='v0.49.6.46')||((M.version==='m37'&&M.tool==='v0.49.6.48'||M.version==='m38'&&M.tool==='v0.49.6.49'||(M.version==='m39'&&M.tool==='v0.49.6.50'||M.version==='m40'&&M.tool==='v0.49.6.51'||M.version==='m41'&&M.tool==='v0.49.6.52'||M.version==='m42'&&M.tool==='v0.49.6.53'||M.version==='m43'&&M.tool==='v0.49.6.54'||M.version==='m44'&&M.tool==='v0.49.6.55'||M.version==='m45'&&M.tool==='v0.49.6.56'||M.version==='m46'&&M.tool==='v0.49.6.57'||M.version==='m47'&&M.tool==='v0.49.6.58'||M.version==='m48'&&M.tool==='v0.49.6.59'||M.version==='m49'&&M.tool==='v0.49.6.60')||(M.version==='m50'&&M.tool==='v0.49.6.62')||(M.version==='m51'&&M.tool==='v0.49.6.63'||M.version==='m52'&&M.tool==='v0.49.6.64'||M.version==='m53'&&M.tool==='v0.49.6.65'||M.version==='m54'&&M.tool==='v0.49.6.66'||M.version==='m55'&&M.tool==='v0.49.6.67'||M.version==='m56'&&M.tool==='v0.49.6.68'||M.version==='m57'&&M.tool==='v0.49.6.69'||M.version==='m58'&&M.tool==='v0.49.6.70'||M.version==='m59'&&M.tool==='v0.49.6.71'||M.version==='m60'&&M.tool==='v0.49.6.75'||M.version==='m61'&&M.tool==='v0.49.6.76'||M.version==='m62'&&M.tool==='v0.49.6.77'||M.version==='m63'&&M.tool==='v0.49.6.78'||M.version==='m64'&&M.tool==='v0.49.6.81'||M.version==='m65'&&M.tool==='v0.49.6.84'||M.version==='m66'&&M.tool==='v0.49.6.85'||M.version==='m67'&&M.tool==='v0.49.6.86'||M.version==='m68'&&M.tool==='v0.49.6.87'||M.version==='m69'&&M.tool==='v0.49.6.88'||M.version==='m70'&&M.tool==='v0.49.6.89'||M.version==='m71'&&M.tool==='v0.49.6.90'||M.version==='m72'&&M.tool==='v0.49.6.91'))))&&/NET 重量/.test(JSON.stringify(M))&&/「&」と「AND」/.test(JSON.stringify(M))&&/L\/C の文のまま割合/.test(JSON.stringify(M)),'manual m9 · tool v0.49.6.12 · NET · & · 割合 줄');

console.log('(a) ACL 엔진 v0.27 고정 — NET');
const P=ENG.pin(HTML); eq([P.commit,P.sha256,P.ver],['cf5dd313d1728706ca55b6168b0231c00b5cf4c6','0a59deb06ec5122e79488fc461891fb35e19db794cef27c70bb33b3f84025191','0.27'],'ACL_ENGINE = cf5dd31 · sha256 0a59deb… · v0.27');
{ const C=[]; for(let n=1;C.length<3;n++){ const s='EXMU'+String(n).padStart(7,'0'); if(E.cntrOk(s)) C.push(s); }
  const FK=['shipper','consignee','notify','alsoNotify','booking','masterBl','vessel','voy','receipt','pol','pod','delivery','finalDest','hsMain','description','marks','originals','wayBill','received','freight','agentSign','shipperMail','totalWeight'];
  const run=(desc,nws,gross)=>{ const f=FK.reduce((o,k)=>(o[k]={text:'',conf:'SURE'},o),{}); f.description={text:desc,conf:'SURE'}; const g=gross===undefined?nws.reduce((s,x)=>s+x,0):gross; f.totalWeight={text:g==null?'':g+' KGS',conf:g==null?'MISSING':'SURE'};
    const acl={fields:f, rows:nws.map((w,i)=>({container:C[i], seal:'EX-SL'+i, type:'GP', size:'45', bales:20, cargo:w, tare:3700, measure:40, conf:'SURE'})), totals:{containers:nws.length, bales:20*nws.length, weight:g}};
    const r=E.compareOne(acl,{containers:nws.map((w,i)=>({crcf9_container_no:C[i], crcf9_seal_no:'EX-SL'+i, crcf9_quantity:20, crcf9_n_w:w, crcf9_g_w:w, crcf9_t_w:3700, crcf9_type:'45GP'})), sis:[], booking:{}},{}); const st=k=>(r.items.find(i=>i.key===k)||{}).status; return {r, st}; };
  const a=run('WASTE PAPER\nTOTAL NET WEIGHT: 66.10 MT',[33000,33100]); ok(a.st('total:net')==='MATCH'&&a.st('acl:netgross')==='MATCH','NET 같음 = ✓ · NET ≦ GROSS ✓');
  const b=run('WASTE PAPER\nTOTAL NET WEIGHT: 65.00 MT',[33000,33100]); ok(b.st('total:net')==='DIFF','NET 다름 = ✗');
  const c=run('WASTE PAPER\nTOTAL NET WEIGHT: 99.12 MT',[33000,33000,33115]); ok(c.st('total:net')==='DIFF'&&c.st('acl:netgross')==='DIFF'&&c.r.verdict==='相違あり','MT 소수 2 자리 반올림 차이 (99.12 ↔ 99,115) = ✗ · NET > GROSS = ✗ 「NET が GROSS より大きい」',c.r.items.filter(i=>i.group==='合計'));
  ok((c.r.items.find(i=>i.key==='acl:netgross')||{}).detail==='NET が GROSS より大きい (ACL の中)','이유 문구');
  const d=run('WASTE PAPER\nTOTAL NET WEIGHT: 66.10 MT',[33000,33100],null); ok(d.st('acl:netgross')==='READ_CHECK','GROSS 못 읽음 = 読取確認 (不明)');
  const e=run('WASTE PAPER\n40 BALES',[33000,33100]); ok(!e.st('total:net')&&!e.st('acl:netgross'),'NET 글자 없음 = 줄 없음');
  const vw=E.viewOf(c.r); ok(vw.rows.some(x=>x.name==='NET 重量 (KG)'&&x.mark==='✗')&&vw.rows.some(x=>x.name==='ACL の中の NET と GROSS'&&x.mark==='✗'),'화면 줄 이름 (일본어) · ✗',vw.rows.filter(x=>x.group==='合計').map(x=>[x.name,x.mark]));
  const ch=DOC.chainAclItems(c.r).filter(x=>/net/.test(x.key)); ok(ch.length===2&&ch.every(x=>x.ok===false),'이어진 체크리스트 ACL 줄 2 (✗)',ch); }

console.log('(b) B/L 「&」 ≠ 「AND」');
{ const f=(D0,w,t)=>D0.blkFindAll(D0.blkDocText(t), w).all.length>0;
  const cases=[['EXAMPLE PULP & PAPER TBK','NOTIFY: EXAMPLE PULP AND PAPER TBK, EXAMPLE.TEST',false,true],['EXAMPLE BANK FOR INVESTMENT AND DEVELOPMENT','CONSIGNEE: TO ORDER OF EXAMPLE BANK FOR INVESTMENT & DEVELOPMENT',false,false],
    ['EXAMPLE PULP & PAPER TBK','NOTIFY: EXAMPLE PULP PAPER TBK',false,true],['EXAMPLE PULP & PAPER TBK','NOTIFY: EXAMPLE PULP & PAPER TBK',true,true],['EXAMPLE BANK FOR INVESTMENT AND DEVELOPMENT','TO ORDER OF EXAMPLE BANK FOR INVESTMENT AND DEVELOPMENT',true,true],
    ['EXAMPLE BANK FOR INVESTMENT AND DEVELOPMENT','TO ORDER OF EXAMPLE BANK FOR INVESTMENT & DEVELOPMENT\nNOTIFY: FULL NAME AND ADDRESS DEVELOPMENT',false,true],['EXAMPLE PULP & PAPER TBK','NOTIFY: EXAMPLE PULP AND PAPER TBK\nK3 & K4 PAPER TBK',false,true],
    ['EXAMPLE PAPER CO LTD','CONSIGNEE: EXAMPLE PAPER CO LTD',true,true],['EXAMPLE PAPER CO LTD','CONSIGNEE: EXAMPLE PAPER & CO LTD',true,true]];
  cases.forEach(([w,t,want,old],i)=>{ ok(f(DOC,w,t)===want,'(b-'+(i+1)+') 「'+w+'」 ↔ 「'+t.split('\n')[0]+'」 = '+(want?'✓':'✗'),{got:f(DOC,w,t)}); if(DOC0) ok(f(DOC0,w,t)===old,'(b-'+(i+1)+') 옛 판 = '+(old?'✓':'✗')); });
  ok(DOC.blkFindAll(DOC.blkDocText('NOTIFY: EXAMPLE PULP AND PAPER TBK'),'EXAMPLE PULP & PAPER TBK').ampNg===true,'「&」 때문에 못 찾음 = ampNg (이유 「&」 と 「AND」 が違う)');
  ok(DOC.blkFindAll(DOC.blkDocText('NOTIFY: EXAMPLE PULP PAPERS TBK'),'EXAMPLE PULP & PAPER TBK').ampNg!==true,'낱말이 다르면 ampNg 아님 (이유 그대로)'); }

console.log('(c) ACL 決まり文句');
{ const mk=(extra,ai)=>({verdict:'相違あり', kinds:{'相違:Description:ACLだけ':1}, ai:ai?{other:true}:undefined, items:[{group:'S/I 文面',key:'description',label:'Description of Goods',status:'DIFF',expected:'WASTE PAPER\nHS CODE 4707.10',actual:extra+'\nHS CODE 4707.10\nWASTE PAPER',detail:'',kind:'相違:Description:ACLだけ',desc:{n:2,missing:[],extra:[extra]}},{group:'合計',key:'total:bales',label:'総 Bales',status:'MATCH',expected:'40',actual:'40'}]});
  const a=DOC.aclTidy(mk('"SHIPPER\'S LOAD & COUNT" "SAID TO CONTAIN"')); ok(a.items[0].status==='NOTATION'&&a.items[0].kind==='表記差:船社の決まり文句'&&a.verdict==='表記差のみ'&&a.kinds['表記差:船社の決まり文句']===1&&!a.kinds['相違:Description:ACLだけ'],'字のとおり 2 문구 (한 줄) = △ 表記差 · 판정 表記差のみ',a);
  const b=DOC.aclTidy(mk('SAID TO CONTAIN')); ok(b.items[0].status==='NOTATION','「SAID TO CONTAIN」 하나 (나머지 줄 순서 다름 = v0.46 규칙 밖) = △');
  const c=DOC.aclTidy(mk('"SHIPPERS LOAD & COUNT" "SAID TO CONTAIN"')); ok(c.items[0].status==='DIFF'&&c.verdict==='相違あり','한 글자 다름 (SHIPPERS) = ✗ 그대로');
  const d=DOC.aclTidy(mk('"SHIPPER\'S LOAD AND COUNT" "SAID TO CONTAIN"')); ok(d.items[0].status==='DIFF','「AND」 꼴 (& 아님) = ✗ 그대로');
  const e=DOC.aclTidy(mk('"SHIPPER\'S LOAD & COUNT" EXTRA WORD')); ok(e.items[0].status==='DIFF','다른 낱말이 섞임 = ✗ 그대로');
  const x=mk('"SHIPPER\'S LOAD & COUNT" "SAID TO CONTAIN"'); x.items[0].desc.missing=[{text:'HS'}]; ok(DOC.aclTidy(x).items[0].status==='DIFF','S/I 항목이 빠짐 = ✗ 그대로');
  if(DOC0){ const f=mk('"SHIPPER\'S LOAD & COUNT" "SAID TO CONTAIN"',true); eq(JSON.stringify(DOC.aclTidy(JSON.parse(JSON.stringify(f)))),JSON.stringify(DOC0.aclTidy(JSON.parse(JSON.stringify(f)))),'AI 判読 ACL = 옛 판과 같음');
    const g={verdict:'相違あり', items:[{key:'description',status:'DIFF',expected:'WASTE PAPER',actual:'"SHIPPER\'S LOAD AND COUNT"\n"SAID TO CONTAIN"\nWASTE PAPER',desc:{n:1,missing:[],extra:['x']}}]}; eq(JSON.stringify(DOC.aclTidy(JSON.parse(JSON.stringify(g)))),JSON.stringify(DOC0.aclTidy(JSON.parse(JSON.stringify(g)))),'v0.46 규칙 (줄마다 決まり文句 · 나머지 같음 = ✓) = 옛 판과 같음'); } }

console.log('(d) S/I 支払期限 割合 — 前回 없음');
{ const T='90 DAYS FROM B/L DATE FOR 100PCT VALUE OF INVOICE';
  const mk=prev=>({rec:{sinos:{1:{crcf9_payment_deadline:'90 DAYS FROM B/L DATE'}}, basis:{}}, prevSi:prev===undefined?undefined:{no:'LRS-TST01', sinos:{1:{crcf9_payment_deadline:prev}}}});
  const a=mk(undefined); DOC.siPay48(a,{tenor:T, tag:'42P'}); eq(a.rec.sinos[1].crcf9_payment_deadline,'90 DAYS FROM B/L DATE FOR 100PCT VALUE OF INVOICE','前回 없음 = L/C 割合 붙임');
  ok(/L\/C の文のまま/.test(a.rec.basis[1].crcf9_payment_deadline.basis)&&/前回 S\/I なし/.test(a.rec.basis[1].crcf9_payment_deadline.basis),'根拠 「L/C の文のまま … （前回 S/I なし）」',a.rec.basis[1]);
  eq(a.pay48,[{sino:'1', col:'crcf9_payment_deadline', from:'90 DAYS FROM B/L DATE', to:'90 DAYS FROM B/L DATE FOR 100PCT VALUE OF INVOICE'}],'바뀐 칸 = 支払期限 1 칸 (값만 · 쓰기는 「COMPASS に書き込む」 때)');
  if(DOC0){ [['90 DAYS AFTER B/L DATE FOR 100PCT OF INVOICE VALUE',T],['90 DAYS FROM B/L DATE',T],[undefined,'90 DAYS FROM B/L DATE']].forEach(([p,t],i)=>{ const x=mk(p), y=mk(p); DOC.siPay48(x,{tenor:t, tag:'42P'}); DOC0.siPay48(y,{tenor:t, tag:'42P'}); eq(x,y,'(d-'+(i+1)+') 前回 있음 · L/C 割合 없음 = 옛 판과 같음'); }); } }

console.log(`v49612 pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
