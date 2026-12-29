/* v0.49.6.117 시험 (지시서 D-00 R99ZP · 미츠나리 M-281 · #52) — 가짜 값만 · 네트워크 없음 · AI 0 · 쓰기 0
   v30 E3 「B/L date 가 뒤 = B/L date 표시」 가 날짜에 따라 터지던 것 (시험 기대 = DOC.fmtMD (M/DD) · 화면 = DOC.ptDateS (같은 해 MM/DD · 다른 해 YYYY/MM/DD)) 을 고친 것의 시험.
   (0) 판 0.49.6.117 · 푸터 · r99zp 로 되돌리면 v0.49.6.116 (7668c64f) 와 바이트 같음 · 함수 바뀜 0 · 쓰기 함수 글자 그대로 · 使い方 그대로
   (1) 날짜 꼴 — 오늘 2026-12-29 (해 바뀜) · 2027-01-02 (1 자리 달) 에서 화면 함수 = 기대 · 옛 기대 (fmtMD) 는 둘 다 어긋남 (원인 재현)
   (2) 화면 ETD 칸 = DOC.ptDateS(x.etd, S.today) · S.today = 이 PC 의 날 (fake.todayIso 와 같은 꼴)
   (3) v30.js E3 2 줄 = ptDateS(X.addDays(T,n),T) · indexOf(...)===0 (맨 앞) 그대로 · tests/*.js 에 「오늘 기준 날짜 + fmtMD」 0
   (4) v30.js 를 오늘 = 2026-12-29 · 2027-01-02 · 2026-11-15 로 실제로 돌림 (r99zp_clock.js) = PASS · 옛 v30 (7668c64f) = 2026-12-29 · 2027-01-02 FAIL (재현)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html');
const git=(c,f)=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show',c+':'+f],{maxBuffer:1<<28}).toString(); }catch(e){ return ''; } };
const OLD=git('7668c64f','index.html'), HTML=fs.readFileSync(HFILE,'utf8');
const R=require('./r99zp'), X=require('./fake');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if((n.type==='FunctionDeclaration')&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.117<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.117'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.117 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r99zp 로 되돌리면 v0.49.6.116 (7668c64f) 와 바이트 같음 (index.html 바뀜 = 판 2 줄뿐)');
ok(R.PAIRS.length===2&&R.PAIRS.every(([n])=>!HG.test(n)),'되돌림 쌍 2 · 바뀐 줄 한글 0');
{ const A=fnMap(OLD), B=fnMap(HTML), ch=Object.keys(B).filter(k=>k in A&&A[k]!==B[k]), add=Object.keys(B).filter(k=>!(k in A)), gone=Object.keys(A).filter(k=>!(k in B));
  eq([ch,add,gone],[[],[],[]],'함수 바뀜 · 더함 · 없어짐 0');
  const keys=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); }); ok(keys.length>=20&&keys.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',keys.length); }
{ const MJ=fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'); ok(MJ===git('7668c64f','manual/manual.json')&&JSON.parse(MJ).version==='m91','使い方 그대로 (m91 · 7668c64f 와 같음)'); }

console.log('(1) 날짜 꼴 — 해 바뀜 · 1 자리 달');
const cell=(T,n)=>DOC.ptDateS(X.addDays(T,n),T);
eq([cell('2026-12-29',3),cell('2026-12-29',13),cell('2026-12-29',-1)],['2027/01/01','2027/01/11','12/28'],'오늘 2026-12-29: T+3 · T+13 = 다른 해 YYYY/MM/DD · T−1 = MM/DD');
eq([cell('2027-01-02',3),cell('2027-01-02',13),cell('2027-01-02',-3)],['01/05','01/15','2026/12/30'],'오늘 2027-01-02: 같은 해 = 0 붙은 MM/DD · 지난해 = YYYY/MM/DD');
eq([cell('2026-11-15',3),cell('2026-11-15',13)],['11/18','11/28'],'오늘 2026-11-15: MM/DD');
ok(cell('2026-12-29',3).indexOf(DOC.fmtMD(X.addDays('2026-12-29',3)))!==0&&cell('2027-01-02',3).indexOf(DOC.fmtMD(X.addDays('2027-01-02',3)))!==0,'옛 기대 (fmtMD 「1/01」 · 「1/05」) 는 화면 칸 맨 앞이 아님 = 원인 재현 (해 바뀜 · 1 ~ 9 월)');
ok(cell('2026-11-15',3).indexOf(DOC.fmtMD(X.addDays('2026-11-15',3)))===0,'10 ~ 12 월 같은 해 = 옛 기대도 우연히 맞음 (그래서 지금까지 통과)');

console.log('(2) 화면 ETD 칸 함수 (index.html 그대로)');
ok(/function v8IvRowH\(o\)\{[^\n]*dS=v=>DOC\.ptDateS\(v,S\.today\)/.test(HTML)&&/'<td class="m" data-c="etd">'\+v8D\(x\.etd,dS\(x\.etd\)\)/.test(HTML),'표 ETD 칸 = v8D(x.etd, DOC.ptDateS(x.etd, S.today))');
ok(/S\.today=d\.getFullYear\(\)\+'-'\+p\(d\.getMonth\(\)\+1\)\+'-'\+p\(d\.getDate\(\)\)/.test(HTML),'S.today = 이 PC 의 날 (fake.todayIso 와 같은 꼴)');
ok(HTML.indexOf("const ptDateS = (iso, today) => { if(!iso) return '—'; const p=String(iso).slice(0,10).split('-'); return p[0]===String(today||'').slice(0,4)?p[1]+'/'+p[2]:p[0]+'/'+p[1]+'/'+p[2]; };")>=0,'ptDateS 글자 그대로 (v0.34 N56-9)');

console.log('(3) 시험 글 — v30 E3 · 같은 꼴 0');
const V30=fs.readFileSync(path.join(__dirname,'v30.js'),'utf8');
ok(V30.indexOf("e31.querySelector('[data-c=etd]').textContent.indexOf(DOC.ptDateS(X.addDays(T,13),T))===0")>=0,'E3 e31 = ptDateS(T+13, T) 맨 앞 (옛 = fmtMD 포함 정규식 → 엄격해짐)');
ok(V30.indexOf("e32.querySelector('[data-c=etd]').textContent.indexOf(DOC.ptDateS(X.addDays(T,3),T))===0")>=0,'E3 e32 = ptDateS(T+3, T) 맨 앞 (indexOf ===0 그대로)');
{ const bad=fs.readdirSync(__dirname).filter(f=>/\.js$/.test(f)&&f!=='r99zp_test.js').filter(f=>/fmtMD\((?:X\.addDays\(|D\(|T\b)/.test(fs.readFileSync(path.join(__dirname,f),'utf8')));
  eq(bad,[],'tests/*.js 에 「오늘 기준 날짜 + fmtMD 화면 대조」 0 (재발 방지)'); }

console.log('(4) v30 을 다른 「오늘」 로 실제로 돌림');
const run=(day,src)=>{ const env=Object.assign({},process.env,{R99ZP_TODAY:day}); const a=['-r',path.join(__dirname,'r99zp_clock.js')].concat(src?['-e',src]:[path.join(__dirname,'v30.js')]);
  try{ return {ok:true,out:cp.execFileSync(process.execPath,a,{cwd:__dirname,env,encoding:'utf8',timeout:300000,maxBuffer:1<<26})}; }catch(e){ return {ok:false,out:String(e.stdout||'')+String(e.stderr||'')}; } };
['2026-12-29','2027-01-02','2026-11-15'].forEach(d=>{ const r=run(d); ok(r.ok&&/PASS v30 — pass \d+ fail 0/.test(r.out),'v30 PASS (오늘 = '+d+')',r.out.split('\n').filter(l=>/FAIL|PASS/.test(l)).slice(0,3)); });
{ const oldV30=git('7668c64f','tests/v30.js');
  ok(!!oldV30,'옛 v30 (7668c64f) 읽음');
  if(oldV30){ ['2026-12-29','2027-01-02'].forEach(d=>{ const r=run(d,oldV30); ok(!r.ok&&/FAIL E3 B\/L date 가 뒤/.test(r.out),'옛 v30 = FAIL E3 (오늘 = '+d+' · 재현)',r.out.split('\n').filter(l=>/FAIL|PASS/.test(l)).slice(0,3)); }); } }

console.log((fail?'FAIL':'PASS')+' r99zp — pass '+pass+' fail '+fail); process.exit(fail?1:0);
