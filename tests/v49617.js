/* v0.49.6.17 시험 (지시서 D-00 R64 · REQ-21 · 결정 #52) — S/I 推薦 (L/C) 2 세트인데 COMPASS 에 1 세트만: sino 2 의 ALL (crcf9_all) 이 COMPASS 上限 200 자를 넘어 POST 400 → 쓰기가 sino 2 에서 멈춤
   고침 = 上限을 넘는 칸은 推薦 표에서 不明 (黄) + 이유 · 「COMPASS に書き込む」 는 아무것도 쓰기 전에 멈춤 (siMust48) · 上限 = COMPASS 欄 定義 읽기 (GET) · 못 읽으면 아는 上限 (ALL 200)
   가짜 값만 (EXAMPLE TEST PAPER · example.test) · 네트워크 없음 · 쓰기 0. node v49617.js [index.html]
   (0) 판 0.49.6.17 · 푸터 ✦ · r64 로 되돌리면 v0.49.6.16 (241f1e0) 와 바이트 같음 · 바뀐 함수 = siMust48 · siState38 · siRecommend · siTtRecommend · siLoadSaved (앞 1 줄) · 새 함수 = siMaxSet · siOver64 · siMaxLoad · 쓰기 함수 바뀜 0 · manual m13
   (a) siOver64 · siMaxSet (200 = 그대로 · 201 = 넘음 · 다른 칸 = 上限 없음 · 이상한 값 무시)
   (b) 실제 꼴 (직원 요청 건과 같은 꼴 · 가짜 글): 前回 2 세트 · 推薦 2 세트 · sino 2 ALL 202 자 → 그 칸 不明 + 이유 · siMust48 = 멈춤 1 건 (sino 2 · ALL) · sino 1 = 바뀜 0
   (c) 200 자 이하 = 옛 판과 같은 상태 · 멈춤 0 · siPlan = sino 1 · 2 둘 다 POST (siPlan 바뀜 0)
   (d) T/T · 仮 S/I = 짧은 값이면 옛 판과 같음 (영향 0)
   (e) siMaxLoad = GET 만 (dvGet · EntityDefinitions) · 읽힘 → siMaxSet · 못 읽음 = null + 다음에 다시 · siWrite0 에서 siMust48 이 siPlan · 쓰기보다 앞
   ✦ Powered by LEENAI Automation System */
(async()=>{
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r66').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.18 (R66): R66 바뀜을 되돌려 v0.49.6.17 로 봄 (새 줄 = v49618.js) */
const R64=require('./r64'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('241f1e0','index.html');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML), DOC0=OLD?core(OLD):null;

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.17<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.17'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.17 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R64.html(HTML)===OLD,'r64 로 되돌리면 v0.49.6.16 (241f1e0) 와 바이트 같음');
ok(!/[가-힣]/.test((HTML.match(/\/\* v0\.49\.6\.17[^*]*\*\//g)||[]).join('')+(HTML.match(/const V49617 = \{[\s\S]*?\};/)||[''])[0]),'v0.49.6.17 주석 · 문구 한글 0');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const A=OLD?fnMap(OLD):{}, B=fnMap(HTML);
if(OLD){ const changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined).sort(), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,['doc-app:siLoadSaved','doc-app:siRecommend','doc-app:siTtRecommend','doc-core:siMust48','doc-core:siState38'],'바뀐 함수 = siMust48 · siState38 · siRecommend · siTtRecommend · siLoadSaved');
  const LINE='  await siMaxLoad();   /* v0.49.6.17 (R64) */\n';
  ['doc-app:siLoadSaved','doc-app:siRecommend','doc-app:siTtRecommend'].forEach(k=>ok(B[k].split(LINE).join('')===A[k]&&B[k].split(LINE).length===2,'앞에 siMaxLoad 1 줄만 '+k));
  eq(added,['doc-app:siMaxLoad','doc-core:siMaxSet','doc-core:siOver64'],'새 함수 = siMaxSet · siOver64 · siMaxLoad'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|siExecute|siPlan|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*|siEditField)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0 (siPlan · siExecute · siEditField 포함)',W.filter(k=>A[k]!==B[k])); }
else ok(false,'241f1e0 를 읽지 못함');
const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')));
ok((MJ.version==='m13'&&MJ.tool==='v0.49.6.17')||(MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'使い方 m13 · tool v0.49.6.17 (m14 · v0.49.6.20 허용)',[MJ.version,MJ.tool]);
{ const s4=MJ.sections.find(s=>s.id==='4'); ok(!!s4&&/文字数の上限/.test(s4.md)&&/ALL は 200 文字/.test(s4.md)&&/「COMPASS に書き込む」は止まります/.test(s4.md)&&s4.keys.includes('上限'),'使い方 4 (S/I) = 上限 1 줄 · keys'); }
ok(!/[가-힣]/.test(JSON.stringify(MJ)),'manual.json 한글 0');

console.log('(a) siOver64 · siMaxSet');
const S200='X'.repeat(200), S201='X'.repeat(201);
eq(DOC.V49617.MAX,{crcf9_all:200},'아는 上限 = ALL 200 (COMPASS 가 400 으로 断った 칸)');
eq(DOC.siOver64('crcf9_all',S200),null,'200 자 = 그대로');
eq(DOC.siOver64('crcf9_all',S201),{m:200,n:201},'201 자 = 넘음');
eq(DOC.siOver64('crcf9_all',null),null,'빈 값 = 그대로');
eq(DOC.siOver64('crcf9_bl_text1','X'.repeat(5000)),null,'上限 모르는 칸 = 판정 0 (지금과 같음)');
eq(DOC.siOver64('crcf9_bl_text1','X'.repeat(301),{crcf9_bl_text1:300}),{m:300,n:301},'표를 주면 그 표로');
{ const D=core(HTML); const r=D.siMaxSet({crcf9_all:'abc', crcf9_bl_text1:300, crcf9_tel:-1, crcf9_fax:0, cr49f_s_iid:36, foo_bar:10, crcf9_address:2.5});
  eq(r,{crcf9_all:200, crcf9_bl_text1:300},'siMaxSet = S/I 칸 · 양의 정수만 (이상한 값 · 다른 칸 무시)');
  eq(D.siOver64('crcf9_bl_text1','X'.repeat(301)),{m:300,n:301},'siMaxSet 뒤 = 새 上限');
  eq(D.siMaxSet({crcf9_all:2000}).crcf9_all,2000,'COMPASS 定義가 크면 그 값 (COMPASS 가 진짜)'); eq(D.siOver64('crcf9_all',S201),null,'2000 이면 201 자 = 그대로'); }

console.log('(b) 실제 꼴 (sino 2 ALL 202 자 · 가짜 글)');
const ALL2='EXAMPLE TEST PAPER - OLD CORRUGATED CONTAINERS (CLEAN & DRY)\n+ SPECIFICATION: MOISTURE 12 PCT MAX\n+ ORIGIN: JAPAN\n+ PACKING: STANDARD EXPORT PACKING\nSPECIFICATION DETAILS AS PER THE CONTRACT NO. 0000/00';
ok(ALL2.length>200,'가짜 ALL 길이 '+ALL2.length+' > 200');
const head1={crcf9_consignee:'TO THE ORDER OF EXAMPLE TEST BANK', crcf9_notify_party:'EXAMPLE TEST BUYER CO.,LTD.', crcf9_all:'', crcf9_bl_text1:'EXAMPLE TEST PAPER#00000000#XXKGS#XXBALES', cr49f_lc_no:'TST0001 DATED ON DEC 10, 2026'};
const head2=Object.assign({},head1,{crcf9_notify_party:'EXAMPLE TEST BUYER CO.,LTD.', crcf9_all:ALL2, crcf9_bl_text1:''});
const res={rec:{sinos:{1:head1,2:head2}, basis:{1:{},2:{}}}};
const fin={sinos:{1:Object.assign({},head1),2:Object.assign({},head2)}, details:[], edited:{}};
const st2=DOC.siState38({col:'crcf9_all', value:ALL2, prev:'EXAMPLE TEST PAPER (CLEAN AND DRY)', basis:{source:'LC(45A)'}, lc:true, tt:false});
eq(st2.s,'unk','sino 2 ALL (202 자) = 不明');
eq(st2.why,'COMPASS の上限 200 文字を超えています（今 '+ALL2.length+' 文字）— 短くしてください','이유 = 上限 · 지금 글자 수 (일본어)');
ok(!/[가-힣]/.test(st2.why+DOC.V49617.MUST),'화면 글 한글 0');
const m=DOC.siMust48(res,fin);
eq(m.map(x=>[x.sn,x.col,x.over]),[['2','crcf9_all',{m:200,n:ALL2.length}]],'siMust48 = 멈춤 1 건 (sino 2 · ALL)');
eq(m[0].label,'ALL (書類共通)（sino 2） — COMPASS の上限 200 文字を超えています（今 '+ALL2.length+' 文字 · 短くしてください）','멈춤 글 = 칸 · sino · 上限 · 글자 수');
ok(DOC.V4968.MUST_STOP.replace('{l}',m[0].label).indexOf('書き込みを止めました')===0,'siWrite0 의 글 = 「書き込みを止めました — …」 (옛 꼴 그대로)');
Object.keys(head1).forEach(c=>{ const a=DOC.siState38({col:c, value:head1[c], prev:head1[c], basis:{}, lc:true, tt:false}), b=DOC0.siState38({col:c, value:head1[c], prev:head1[c], basis:{}, lc:true, tt:false}); eq(a,b,'sino 1 '+c+' = 옛 판과 같음'); });
{ const f2=JSON.parse(JSON.stringify(fin)); f2.sinos[2].crcf9_all=ALL2.slice(0,200); eq(DOC.siMust48(res,f2),[],'담당이 200 자로 줄임 → 멈춤 0'); }
{ const r2={rec:{sinos:{1:head1,2:head2}, basis:{1:{},2:{crcf9_notify_party:{must:true}}}}}, f3=JSON.parse(JSON.stringify(fin)); f3.sinos[2].crcf9_notify_party='';
  eq(DOC.siMust48(r2,f3).map(x=>x.col),['crcf9_notify_party','crcf9_all'],'옛 멈춤 (must 빈칸) + 上限 = 둘 다'); eq(DOC0.siMust48(r2,f3).map(x=>x.col),['crcf9_notify_party'],'옛 판 = must 만'); }

console.log('(c) 200 자 이하 = 옛 판과 같음 · siPlan');
{ const f4=JSON.parse(JSON.stringify(fin)); f4.sinos[2].crcf9_all=ALL2.slice(0,200);
  eq(DOC.siMust48(res,f4),DOC0.siMust48(res,f4),'멈춤 = 옛 판과 같음 (0)');
  eq(DOC.siState38({col:'crcf9_all', value:f4.sinos[2].crcf9_all, prev:null, basis:{source:'LC(45A)'}, lc:true, tt:false}),DOC0.siState38({col:'crcf9_all', value:f4.sinos[2].crcf9_all, prev:null, basis:{source:'LC(45A)'}, lc:true, tt:false}),'상태 = 옛 판과 같음');
  const sale=[{cr49f_sale_detailid:'sd-1', _cr49f_item_id_value:'it-1', item:'EXAMPLE ITEM'}]; f4.details=[{crcf9_productname:'EXAMPLE ITEM', crcf9_hs_code:'0000.00'}];
  const ops=DOC.siPlan({sis:[],details:[]},f4,sale), ops0=DOC0.siPlan({sis:[],details:[]},f4,sale);
  eq(ops,ops0,'siPlan = 옛 판과 같음'); eq(ops.filter(o=>o.set==='cr49f_s_is').map(o=>[o.method,o.sino]),[['POST',1],['POST',2]],'쓰기 계획 = sino 1 · 2 둘 다 POST');
  const cur1={sis:[Object.assign({cr49f_s_iid:'si-1',crcf9_sino:1,_details:[{crcf9_s_i_detailid:'d-1',_crcf9_sale_detail_id_value:'sd-1',crcf9_productname:'EXAMPLE ITEM',crcf9_hs_code:'0000.00'}]},head1)],details:[]};
  const ops2=DOC.siPlan(cur1,f4,sale); eq(ops2.filter(o=>o.set==='cr49f_s_is').map(o=>[o.method,o.sino]),[['POST',2]],'직원 요청 건처럼 sino 1 만 있는 지금 = 다시 쓰면 sino 2 만 POST (sino 1 바뀜 0)'); }

console.log('(d) T/T · 仮 S/I');
[['crcf9_all','EXAMPLE TEST PAPER'],['crcf9_notify_party','EXAMPLE TEST BUYER'],['crcf9_bl_text1','X'.repeat(190)]].forEach(([c,v])=>[true,false].forEach(same=>{
  const o={col:c, value:v, prev:same?v:'OTHER', basis:{}, lc:false, tt:true}; eq(DOC.siState38(o),DOC0.siState38(o),'T/T '+c+(same?' 前回と同じ':' 前回と違う')+' = 옛 판과 같음'); }));
{ const o={col:'crcf9_all', value:S201, prev:S201, basis:{}, lc:false, tt:true}; eq(DOC.siState38(o).s,'unk','T/T 라도 201 자 = 不明 (COMPASS 가 断る 값)'); }

console.log('(e) siMaxLoad · siWrite0 순서');
{ const src=B['doc-app:siMaxLoad']||''; ok(/dvGet\("EntityDefinitions\(LogicalName='cr49f_s_i'\)\/Attributes\/Microsoft\.Dynamics\.CRM\."/.test(src)&&/StringAttributeMetadata/.test(src)&&/MemoAttributeMetadata/.test(src),'siMaxLoad = COMPASS 欄 定義 GET (String · Memo)');
  ok(!/dvWrite|spPut|method\s*:\s*'(?:POST|PATCH|DELETE|PUT)'|fetch\(/.test(src),'siMaxLoad 에 쓰기 · fetch 0');
  const run=async dv=>{ const calls=[]; let set=null; const f=new Function('dvGet','DOC','let SI_MAX_P=null;\n'+src+'\nreturn {siMaxLoad, get p(){ return SI_MAX_P; }};')(p=>{ calls.push(p); return dv(p); }, {siMaxSet:m=>{ set=m; return m; }}); const r=await f.siMaxLoad(); return {r, set, calls, p:f.p, again:f}; };
  const g=await run(async p=>({value:/String/.test(p)?[{LogicalName:'crcf9_all',MaxLength:200},{LogicalName:'crcf9_consignee',MaxLength:300}]:[{LogicalName:'crcf9_bl_text1',MaxLength:2000}]}));
  eq(g.set,{crcf9_all:200,crcf9_consignee:300,crcf9_bl_text1:2000},'읽힘 → siMaxSet (String + Memo)'); eq(g.calls.length,2,'GET 2 번'); ok(!!g.p,'읽힌 것 기억');
  await g.again.siMaxLoad(); eq(g.calls.length,2,'두 번째 = 다시 읽지 않음');
  const b=await run(async()=>{ throw new Error('COMPASS 403'); }); eq([b.r,b.set,b.p],[null,null,null],'못 읽음 = null · siMaxSet 0 · 기억 0 (아는 上限 ALL 200 그대로)');
  const h=await run(async p=>{ if(/Memo/.test(p)) throw new Error('x'); return {value:[{LogicalName:'crcf9_all',MaxLength:200}]}; }); eq(h.set,{crcf9_all:200},'하나만 읽혀도 그 값'); }
{ const w=B['doc-app:siWrite0']||''; const i1=w.indexOf('DOC.siMust48('), i2=w.indexOf('siReadNow('), i3=w.indexOf('DOC.siPlan('), i4=w.indexOf('siExecute(');
  ok(i1>0&&i1<i2&&i2<i3&&i3<i4&&(()=>{ const j=w.indexOf('if(must.length){'), r=w.indexOf('return; }',j); return j>i1&&r>j&&r<i2; })(),'siWrite0: siMust48 (멈춤) → 읽기 → siPlan → siExecute 순 (上限 넘음 = 아무것도 쓰지 않음)'); }

console.log(`v49617: ${pass}/${pass+fail}`); if(fail) process.exit(1);
})().catch(e=>{ console.log('ERROR',e&&e.stack||e); process.exit(1); });
