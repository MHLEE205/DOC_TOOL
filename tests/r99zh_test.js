/* v0.49.6.109 시험 (지시서 D-00 R99ZH · REQ-68 · 미츠나리 M-250 · 결정 #52 · #20 · #47) — 가짜 값만 (TESTLC2699ZH · TESTIV · EXAMPLE) · 네트워크 없음 · AI 0 · 쓰기 0
   (0) 판 0.49.6.109 · 푸터 ✦ · r99zh 로 되돌리면 v0.49.6.108 (46a23c5) 와 바이트 같음 · 바뀐 함수 = genCheck 만 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m84
   (가) 실제 꼴 (DC1 꼴) 45A 「COMMODITY: … SPECIFICATION: … HS CODE … PACKING …」 → IV 품명 줄 생김 (✓ · 공백만 다름 warn · 다름 warn) · 옛 판 = 줄 없음 (재현)
   (나) 머리 꼴 여럿 (「1.COMMODITY:」 · 「+ COMMODITY :」 · 「. COMMODITY: … .」 · NAME OF COMMODITY · COMMODITY DESCRIPTION · 첫 절 DESCRIPTION OF GOODS: (옛 판 = 머리 낱말로 비교한 거짓 △) · UNIT PRICE / QUANTITY 앞에서 끊음)
   (다) 45A 가 있는데 품명을 못 뽑음 (「. 300 MT OF …」 · 45A 가 TERMS OF PRICE 만) → △ 1 줄 「L/C 45A の品名を読めません — Invoice と目で確認」 · 옛 판 = 줄 없음 · 45A 없음 = 줄 없음 (옛 판과 같음)
   (라) 옛 꼴 (머리 없음 · 숫자 · QUANTITY 앞에서 끊음 · gd 길 = 첫 절이 아닌 DESCRIPTION OF GOODS:) = 옛 판과 같은 결과 (줄 · 판정 · want) · src:'pdf' (FD_DATA) 도 같음
   OLDCODE=1 node r99zh_test.js = 옛 판 (46a23c5) 으로 → FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('46a23c5','index.html');
const OLDCODE=!!process.env.OLDCODE, HTML=OLDCODE?OLD:require('./r99zi').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.110 (R99ZI): R99ZI 바뀜 먼저 되돌림 */
const R=require('./r99zh'), V=require('./ver');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const D=core(HTML), D0=core(OLD);
const A=fnMap(OLD), B=fnMap(HTML);
const UNK='L/C 45A の品名を読めません — Invoice と目で確認';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.109<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.109'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.109 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zh 로 되돌리면 v0.49.6.108 (46a23c5) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n)),'바뀐 줄 한글 0');
ok(HTML.indexOf("UNK:'"+UNK+"'")>=0,'△ 문구 = 지시서 그대로');
{ const ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]).sort(), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq(ch,['doc-core:genCheck'],'바뀐 함수 = genCheck 만'); eq(add.concat(gone),[],'새 · 없어진 함수 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length);
  ['gcPhrase','gcIvParse','gcPlParse','gcCertFor','gcCertBody','gcCertTitle','gcHs99H','imgCheckBad','genCheckPath'].forEach(n=>ok(A['doc-core:'+n]&&A['doc-core:'+n]===B['doc-core:'+n],n+' 글자 그대로 (비교 · 판정 바뀜 0)'));
  const b=B['doc-core:genCheck']; ok(!/spPut|graphFetch|graphMail|fetch\(|localStorage|aiPost/.test(b),'genCheck = 쓰기 · 네트워크 · AI 0'); }
{ const MJ=require('./r99zi').manual(JSON.parse(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))), J=JSON.stringify(MJ);
  ok(MJ.version==='m84'&&MJ.tool==='v0.49.6.109','使い方 m84 (tool v0.49.6.109)',{v:MJ.version,t:MJ.tool});
  ok(J.indexOf('45A が「COMMODITY: …」で始まる L/C も')>=0&&J.indexOf(UNK)>=0,'使い方 8-2 = COMMODITY 품명 · △ 1 문장');
  ok(J.indexOf('L/C 45A の文が Invoice にありません')>=0&&J.indexOf('D-03 v4.33')>=0,'使い方 8-2 = D-03 v4.33 Invoice 45A 노랑 1 문장');
  ok(!HG.test(J),'使い方 한글 0'); eq(R.manual(MJ).version,'m83','r99zh.manual = m83 로 되돌림'); }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['r99zh\.js',/.test(t)&&V.ge(V.runAll(t),'0.49.6.109'),'run_all = r99zh · check.js 판 0.49.6.109'); }

/* 가짜 L/C (_READ 꼴) · D-03 Invoice 글자 */
const REC=q=>({lc_no:'TESTLC2699ZH', goods:[], doc_requirements:{clauses:[].concat(q).map((x,i)=>typeof x==='string'?{key:'45A-'+i, sec:'45A', quote:x}:x), rows:[]}});
const LINES=desc=>['Invoice No','TESTIV2699-01','Amount','(US$)',desc,'10','20.000','200.00','4000.00','TOTAL','10','20.000','4000.00'];
const GL=/^品名|品名を読めません/;
const goods=(DD,q,desc,src)=>DD.genCheck([{key:'IV',lines:LINES(desc)}],{iv:'TESTIV2699-01',rec:REC(q),src:src||'dom',what:'tsukan'}).items.filter(x=>x.group==='IV'&&GL.test(x.label)).map(x=>({sev:x.sev,label:x.label,want:x.want,lcSrc:x.lcSrc,lcText:x.lcText}));
const DC='COMMODITY: WASTE PAPER - OLD CORRUGATED CONTAINERS (OCC 98.2) SPECIFICATION: OUT-THROW (INCLUDED PROHIBITIVE MATERIALS) 2% MAX; PROHIBITIVE MATERIALS: 1% MAX (WITHOUT WAX); MOISTURE 12% MAX HS CODE: 4707.10.00 COUNTRY OF ORIGIN: JAPAN PACKING: STANDARD EXPORT PACKING, IN BALES BEING TIGHTLY WIRED TO BE UNBREAKABLES DURING UN/LOADING AND TRANSPORTATION & SHIPPED BY 40FT HC CONTAINERS. QUANTITY: 1000 MTS (+/-10%) UNIT PRICE: USD 1.00/MT';
const NM='WASTE PAPER - OLD CORRUGATED CONTAINERS (OCC 98.2)';

console.log('(가) DC1 꼴 「COMMODITY: …」');
{ const g=goods(D,DC,NM), g0=goods(D0,DC,NM);
  eq(g.map(x=>[x.sev,x.label,x.want]),[['ok','品名 = L/C 45A',NM]],'IV 품명 줄 = ✓ · want = SPECIFICATION 앞까지의 품명');
  ok(g[0]&&g[0].lcSrc==='45A-0'&&g[0].lcText===DC,'근거 = 45A-0 원문 그대로',g[0]);
  eq(g0,[],'옛 판 = 줄 없음 (head = 「COMMODITY」 · 조용히 건너뜀 · 재현)');
  const s=goods(D,DC,'WASTE PAPER - OLD CORRUGATED CONTAINERS (OCC98.2)'); ok(s.length===1&&s[0].sev==='warn'&&/^品名 — 空白だけ違う/.test(s[0].label),'공백만 다름 = △ 空白だけ違う (그대로)',s);
  const n=goods(D,DC,'WASTE PAPER - SORTED OFFICE PAPER'); eq(n.map(x=>[x.sev,x.label]),[['warn','品名が L/C 45A と違う']],'다른 품명 = △ 品名が L/C 45A と違う (판정 = 옛 규칙 그대로 warn)'); }

console.log('(나) 머리 꼴 여럿');
[['1.COMMODITY:WASTE PAPER-JAPANESE OLD CORRUGATED CONTAINERS (JOCC95/5)','WASTE PAPER-JAPANESE OLD CORRUGATED CONTAINERS (JOCC95/5)'],
 ['+ COMMODITY : WASTE PAPER-OLD CORRUGATED CONTAINERS','WASTE PAPER-OLD CORRUGATED CONTAINERS'],
 ['. COMMODITY: WASTE PAPER - OLD CORRUGATED CONTAINERS (OCC95/5) . HS CODE: 4707.10.00','WASTE PAPER - OLD CORRUGATED CONTAINERS (OCC95/5)'],
 ['COMMODITY: WASTE PAPER - JSOP (SHREDDED) UNIT PRICE: USD 1.00 / MT','WASTE PAPER - JSOP (SHREDDED)'],
 ['COMMODITY: WASTE PAPER QUANTITY: 500.00 MTS (+/-10PCT)','WASTE PAPER'],
 ['1. COMMODITY: WASTE PAPER CORE HS CODE: 4707 1000','WASTE PAPER CORE'],
 ['NAME OF COMMODITY: WASTE PAPER OCC 95/5','WASTE PAPER OCC 95/5','NAME OF COMMODITY'],
 ['COMMODITY DESCRIPTION: WASTE PAPER JOCC 300 MT','WASTE PAPER JOCC','COMMODITY DESCRIPTION'],
 ['DESCRIPTION OF GOODS: WASTE PAPER OCC QUANTITY 100 MT','WASTE PAPER OCC','DESCRIPTION OF GOODS']].forEach(([q,w,lab])=>{
  const g=goods(D,q,w), g0=goods(D0,q,w); eq(g.map(x=>[x.sev,x.want]),[['ok',w]],'「'+q.slice(0,28)+'…」 → 품명 「'+w+'」 ✓');
  if(lab) eq(g0.map(x=>[x.sev,x.want]),[['warn',lab]],'  옛 판 = 머리 낱말 「'+lab+'」 을 품명으로 비교 (거짓 △ · 재현)'); else eq(g0,[],'  옛 판 = 줄 없음'); });

console.log('(다) 45A 가 있는데 품명을 못 뽑음');
{ const q='. 300 MT OF WASTE PAPER JONP AT USD1.00 PER MT (AS PER ORDER NO. 2699)', g=goods(D,q,'WASTE PAPER JONP'), g0=goods(D0,q,'WASTE PAPER JONP');
  eq(g.map(x=>[x.sev,x.label,x.want,x.lcSrc,x.lcText]),[['warn',UNK,'','45A-0',q]],'「. 300 MT OF …」 = △ 1 줄 (want 빈칸 · 근거 = 45A 원문)'); eq(g0,[],'옛 판 = 줄 없음 (head 「.」 · 조용히 건너뜀 · 재현)');
  const q2=['TERMS OF PRICE : CIF EXAMPLE PORT','COUNTRY OF ORIGIN: JAPAN'], h=goods(D,q2,'WASTE PAPER');
  eq(h.map(x=>[x.sev,x.label,x.lcSrc,x.lcText]),[['warn',UNK,'45A',q2.join(' / ')]],'45A 가 TERMS OF PRICE · ORIGIN 뿐 = △ 1 줄 (근거 = 45A 원문 전부)'); eq(goods(D0,q2,'WASTE PAPER'),[],'옛 판 = 줄 없음');
  const none=[{key:'46A-1', sec:'46A', quote:'1. SIGNED COMMERCIAL INVOICE'}]; eq(goods(D,none,'WASTE PAPER'),[],'45A 없음 = 줄 없음'); eq(goods(D,none,'WASTE PAPER'),goods(D0,none,'WASTE PAPER'),'  옛 판과 같음'); }

console.log('(라) 옛 꼴 = 옛 판과 같은 결과');
[['WASTE PAPER JONP 300 MT AT USD 1.00 PER MT','WASTE PAPER JONP'],
 ['+ WASTE PAPER - OLD CORRUGATED CONTAINERS JOCC (CLEAN & DRY)','WASTE PAPER - OLD CORRUGATED CONTAINERS JOCC (CLEAN & DRY)'],
 ['300 MT WASTE PAPER - SOP (200MT OF SOP ON BIG BALES, 100MT LOOSE)','300 MT WASTE PAPER - SOP'],
 [['QUANTITY: 100 MT','PRICE: USD 1.00','HS CODE: 4707.10.00 DESCRIPTION OF GOODS: WASTE PAPER OCC QUANTITY 100 MT'],'WASTE PAPER OCC'],
 ['WASTE PAPER FOR NEWSPRINT MANUFACTURING','WASTE PAPER']].forEach(([q,w])=>{
  const a=goods(D,q,w), b=goods(D0,q,w); eq(a,b,'「'+String(q).slice(0,30)+'…」 = 옛 판과 같음 ('+(a[0]?a[0].sev+' · '+a[0].want:'줄 없음')+')');
  eq(goods(D,q,w,'pdf'),goods(D0,q,w,'pdf'),'  src pdf (FD_DATA) 도 같음'); });
ok(goods(D,'WASTE PAPER JONP 300 MT AT USD 1.00 PER MT','WASTE PAPER JONP').length===1,'옛 꼴 줄은 그대로 있음 (빈 비교 아님)');

console.log(`\nr99zh pass ${pass} fail ${fail}`); process.exitCode=fail?1:0;
