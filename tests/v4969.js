/* v0.49.6.9 시험 (지시서 D-00 R49 · 결정 #53 D-22 A · REQ-14) — 生成直後チェック MEGA SURYA ESL 3 行
   가짜 거래처 example.test · 가짜 번호 TEST… · 네트워크 없음 · 쓰기 0. node v4969.js [html]
   (0) 판 0.49.6.9 · 푸터 ✦ · r49 로 되돌리면 v0.49.6.8 (465e285) 와 바이트 같음 · 바뀐 함수 = genCheck · gcRun (ctx 에 si1 1 칸) · 새 함수 3 · 쓰기 함수 = gcRun 의 ctx 만 · manual m8
   (a) D-03 v4.20 의 실제 글자 (가짜 NMGTEST-81 · r49_esl_fx.json) — L/C NO. · PO NUMBER = COMPASS S/I① 와 같음 ✓ · HS CODE 값 ✓
   (b) 빈 값 (노랑 줄) = ✗ 3 · (c) COMPASS 와 다름 = ✗ · COMPASS 없음 = — · (d) ESL 없음 = ✗ · (e) MEGA SURYA 밖 · tsukan = 바뀜 0 (옛 genCheck 와 같은 결과)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r52').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.10 (R52): R52 바뀜을 되돌려 v0.49.6.9 로 봄 (새 줄 = v49610.js) */
const R49=require('./r49'), acorn=require('acorn');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','465e285:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}
const DOC0=OLD?core(OLD):null;
const FX=JSON.parse(fs.readFileSync(path.join(__dirname,'r49_esl_fx.json'),'utf8'));
const SI1={cr49f_lc_no:'TESTLC0001 DATED ON DEC 01, 2026', crcf9_sino:1, crcf9_all:'GOODS SHIPPED AS PER ORDER NO. PURCHASE ORDER POTEST0001\nHS CODE : 470710'};
const esl=R=>R.items.filter(x=>x.doc==='ESL').map(x=>[x.sev,x.label]);
const strip=R=>JSON.stringify(Object.assign({},R,{at:0}));

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.9<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.9'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.9 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R49.html(HTML)===OLD,'r49 로 되돌리면 v0.49.6.8 (465e285) 와 바이트 같음');
const fns=h=>{ const o={},src={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id){ const k=(m[1]||'x')+':'+n.id.name; src[k]=m[2].slice(n.start,n.end); o[k]=crypto.createHash('sha256').update(src[k]).digest('hex'); }
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return {o,src}; };
if(OLD){ const {o:A,src:SA}=fns(OLD), {o:B,src:SB}=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).sort();
  eq(changed,['doc-app:gcRun','doc-core:genCheck'],'바뀐 함수 = genCheck (ESL 3 行 1 줄) · gcRun (ctx 에 si1)');
  eq(gone,[],'없어진 함수 0'); eq(added,['doc-app:gcSi1','doc-core:gcEsl49','doc-core:gcEslVal'],'새 함수 3');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|\w*[Dd]raft\w*Run|\w*[Aa]uto\w*Save\w*|siPlan|siVerify|siEditField|siFixDeadline)$/, ks=Object.keys(A).filter(k=>W.test(k));
  eq(ks.filter(k=>A[k]!==B[k]),['doc-app:gcRun'],'쓰기 함수 바뀜 = gcRun 만 ('+ks.length+' 개 대조)');
  ok(SB['doc-app:gcRun'].replace(", si1:gcSi1(ctId)",'')===SA['doc-app:gcRun'],'gcRun = ctx 의 「si1:gcSi1(ctId)」 1 칸만 다름 (spPut · 기록 줄 문자 그대로)');
  ok(/^function gcSi1\(ctId\)\{ const sis=\(ctId&&S\.sis&&S\.sis\[ctId\]\)\|\|\[\]; return sis\.length\?\(sis\.find\(x=>\+x\.crcf9_sino===1\)\|\|null\):null; \}$/.test(SB['doc-app:gcSi1']),'gcSi1 = S.sis 읽기만 (쓰기 0)');
  ok(SB['doc-core:genCheck'].replace("    if(what==='fd'&&imp==='MEGA SURYA') gcEsl49(certs, c.si1||null).forEach(add);   /* v0.49.6.9 (R49 · REQ-14): MEGA SURYA の ESL = L/C NO. · PO NUMBER · HS CODE の 3 行 */\n",'')===SA['doc-core:genCheck'],'genCheck = MEGA SURYA · fd 의 1 줄만 더함');
} else ok(false,'465e285 를 읽지 못함');
{ const MJ=JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'))); ok((MJ.version==='m8'&&MJ.tool==='v0.49.6.9')||(MJ.version==='m9'&&MJ.tool==='v0.49.6.12')||(MJ.version==='m10'&&MJ.tool==='v0.49.6.13')||(MJ.version==='m11'&&MJ.tool==='v0.49.6.15')||(MJ.version==='m12'&&MJ.tool==='v0.49.6.16')||(MJ.version==='m13'&&MJ.tool==='v0.49.6.17')||(MJ.version==='m14'&&MJ.tool==='v0.49.6.20')||(MJ.version==='m15'&&MJ.tool==='v0.49.6.21')||(MJ.version==='m16'&&MJ.tool==='v0.49.6.22')||(MJ.version==='m17'&&MJ.tool==='v0.49.6.23')||(MJ.version==='m18'&&MJ.tool==='v0.49.6.24')||(MJ.version==='m19'&&MJ.tool==='v0.49.6.25')||(MJ.version==='m20'&&MJ.tool==='v0.49.6.26')||(MJ.version==='m21'&&MJ.tool==='v0.49.6.27')||(MJ.version==='m22'&&MJ.tool==='v0.49.6.28')||(MJ.version==='m23'&&MJ.tool==='v0.49.6.31')||(MJ.version==='m24'&&MJ.tool==='v0.49.6.33')||(MJ.version==='m25'&&MJ.tool==='v0.49.6.35')||(MJ.version==='m26'&&MJ.tool==='v0.49.6.36')||(MJ.version==='m27'&&MJ.tool==='v0.49.6.37')||(MJ.version==='m28'&&MJ.tool==='v0.49.6.38')||(MJ.version==='m29'&&MJ.tool==='v0.49.6.39')||(MJ.version==='m30'&&MJ.tool==='v0.49.6.40')||(MJ.version==='m31'&&MJ.tool==='v0.49.6.41')||(MJ.version==='m32'&&MJ.tool==='v0.49.6.42')||(MJ.version==='m33'&&MJ.tool==='v0.49.6.43')||(MJ.version==='m34'&&MJ.tool==='v0.49.6.44')||(MJ.version==='m35'&&MJ.tool==='v0.49.6.45')||(MJ.version==='m36'&&MJ.tool==='v0.49.6.46')||((MJ.version==='m37'&&MJ.tool==='v0.49.6.48'||MJ.version==='m38'&&MJ.tool==='v0.49.6.49'||(MJ.version==='m39'&&MJ.tool==='v0.49.6.50'||MJ.version==='m40'&&MJ.tool==='v0.49.6.51'||MJ.version==='m41'&&MJ.tool==='v0.49.6.52'||MJ.version==='m42'&&MJ.tool==='v0.49.6.53'||MJ.version==='m43'&&MJ.tool==='v0.49.6.54'||MJ.version==='m44'&&MJ.tool==='v0.49.6.55'||MJ.version==='m45'&&MJ.tool==='v0.49.6.56'||MJ.version==='m46'&&MJ.tool==='v0.49.6.57'||MJ.version==='m47'&&MJ.tool==='v0.49.6.58'||MJ.version==='m48'&&MJ.tool==='v0.49.6.59'||MJ.version==='m49'&&MJ.tool==='v0.49.6.60')||(MJ.version==='m50'&&MJ.tool==='v0.49.6.62')||(MJ.version==='m51'&&MJ.tool==='v0.49.6.63'||MJ.version==='m52'&&MJ.tool==='v0.49.6.64'||MJ.version==='m53'&&MJ.tool==='v0.49.6.65'||MJ.version==='m54'&&MJ.tool==='v0.49.6.66'||MJ.version==='m55'&&MJ.tool==='v0.49.6.67'||MJ.version==='m56'&&MJ.tool==='v0.49.6.68'||MJ.version==='m57'&&MJ.tool==='v0.49.6.69'||MJ.version==='m58'&&MJ.tool==='v0.49.6.70'||MJ.version==='m59'&&MJ.tool==='v0.49.6.71'||MJ.version==='m60'&&MJ.tool==='v0.49.6.75'||MJ.tool==='v0.49.6.76'||MJ.version==='m61'&&MJ.tool==='v0.49.6.76'||MJ.version==='m62'&&MJ.tool==='v0.49.6.77'||MJ.version==='m63'&&MJ.tool==='v0.49.6.78'||MJ.version==='m64'&&MJ.tool==='v0.49.6.81'||MJ.version==='m65'&&MJ.tool==='v0.49.6.84'||MJ.version==='m66'&&MJ.tool==='v0.49.6.85'||MJ.version==='m67'&&MJ.tool==='v0.49.6.86'||MJ.version==='m68'&&MJ.tool==='v0.49.6.87'||MJ.version==='m69'&&MJ.tool==='v0.49.6.88'||MJ.version==='m70'&&MJ.tool==='v0.49.6.89'||MJ.version==='m71'&&MJ.tool==='v0.49.6.90'||MJ.version==='m72'&&MJ.tool==='v0.49.6.91'))),'manual.json m8 · tool v0.49.6.9 (R55 = m9 · v0.49.6.12)',[MJ.version,MJ.tool]);
  const s=MJ.sections.find(x=>x.id==='8-2'); ok(s&&/MEGA SURYA の ESL/.test(s.md)&&/PO NUMBER/.test(s.md)&&/黄色/.test(s.md)&&s.keys.indexOf('ESL')>=0,'manual 8-2 = MEGA SURYA ESL 3 行',s&&s.id); }
ok(!/[가-힣]/.test(JSON.stringify(DOC.V4969)),'V4969 화면 글자 한글 0'); ok(!/D-(?!0[1-4]\b)\d\d|#\d\d|\bN\d{2,3}\b/.test(JSON.stringify(DOC.V4969)),'V4969 결정 · N 번호 0');

console.log('(a) D-03 v4.20 실제 글자 · 값 있음');
{ eq(FX.full.importer,'MEGA_SURYA','(a)-0 고정 자료 = D-03 importer MEGA_SURYA');
  const R=DOC.genCheck(FX.full.docs,{iv:'NMGTEST-81', importer:FX.full.importer, what:'fd', si1:SI1, now:'2026-12-10T00:00:00Z'});
  eq(esl(R),[['ok','ESL L/C NO. = COMPASS S/I①（TESTLC0001 DATED ON DEC 01, 2026）'],['ok','ESL PO NUMBER = COMPASS S/I①（GOODS SHIPPED AS PER ORDER NO. PURCHASE ORDER POTEST0001）'],['ok','ESL HS CODE 470710（S/I の明細）']],'(a)-1 3 行 ✓');
  eq(DOC.gcEslVal(FX.full.docs.find(d=>d.tab==='esl').lines,'L/C NO.'),'TESTLC0001 DATED ON DEC 01, 2026','(a)-2 「L/C NO.」 다음 줄 값 (「: 」 뗌)');
  if(DOC0){ const R0=DOC0.genCheck(FX.full.docs,{iv:'NMGTEST-81', importer:FX.full.importer, what:'fd', si1:SI1, now:'2026-12-10T00:00:00Z'});
    eq(R.items.filter(x=>x.doc!=='ESL').map(x=>[x.sev,x.label]),R0.items.map(x=>[x.sev,x.label]),'(a)-3 ESL 밖 판정 = 옛 판과 같음');
    eq(R.n.ok-R0.n.ok,3,'(a)-4 ✓ 3 늘어남 (ESL 3 行)'); } }

console.log('(b) 빈 값 (노랑) · (c) 다름 · COMPASS 없음 · (d) ESL 없음');
{ const R=DOC.genCheck(FX.empty.docs,{iv:'NMGTEST-81', importer:'MEGA_SURYA', what:'fd', si1:{crcf9_sino:1, cr49f_lc_no:null, crcf9_all:'SOME OTHER LINE'}});
  eq(esl(R).map(x=>x[0]),['ng','ng','ng'],'(b)-1 빈 3 行 = ✗ 3'); ok(esl(R).every(x=>/が空（黄色の行）/.test(x[1])),'(b)-2 문구 「… が空（黄色の行）」');
  const R2=DOC.genCheck(FX.full.docs,{importer:'MEGA_SURYA', what:'fd', si1:{cr49f_lc_no:'TESTLC0002 DATED ON DEC 01, 2026', crcf9_all:'GOODS SHIPPED AS PER ORDER NO. PURCHASE ORDER POTEST0009'}});
  eq(esl(R2).map(x=>x[0]),['ng','ng','ok'],'(c)-1 L/C NO. · PO 다름 = ✗ (엄격 #20)');
  const R2b=DOC.genCheck(FX.full.docs,{importer:'MEGA_SURYA', what:'fd', si1:{cr49f_lc_no:'testlc0001 dated on dec 01, 2026', crcf9_all:'GOODS SHIPPED AS PER ORDER NO. PURCHASE ORDER POTEST0001'}});
  eq(esl(R2b).map(x=>x[0]),['ok','ok','ok'],'(c)-2 대소문자 · 공백만 다름 = ✓ (genCheck 의 다른 비교와 같은 gcA)');
  const R3=DOC.genCheck(FX.full.docs,{importer:'MEGA_SURYA', what:'fd', si1:null});
  eq(esl(R3).map(x=>x[0]),['na','na','ok'],'(c)-3 COMPASS S/I① 없음 = — (比べていない) · HS 는 값만');
  const R4=DOC.genCheck(FX.full.docs.filter(d=>d.tab!=='esl'),{importer:'MEGA_SURYA', what:'fd', si1:SI1});
  eq(esl(R4),[['ng','ESL — 作られていない（L/C NO. · PO NUMBER · HS CODE の 3 行を確認できない）']],'(d)-1 ESL 없음 = ✗ 1'); }

console.log('(e) MEGA SURYA 밖 · tsukan = 옛 genCheck 와 같은 결과');
if(DOC0){ [['SAIGON','fd'],['GENERIC','fd'],['ASPEX','fd'],['TJIWI_KIMIA','fd'],['INDAH_KIAT','fd'],['MEGA_SURYA','tsukan']].forEach(([imp,what])=>{
    const c={iv:'NMGTEST-81', importer:imp, what, si1:SI1, now:'2026-12-10T00:00:00Z'}; eq(strip(DOC.genCheck(FX.full.docs,c)),strip(DOC0.genCheck(FX.full.docs,c)),'(e) '+imp+' · '+what+' = 바뀜 0'); }); }

console.log((fail?'❌ FAIL':'✅ ALL PASS')+' '+pass+'/'+(pass+fail));
process.exit(fail?1:0);
