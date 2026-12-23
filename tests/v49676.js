/* v0.49.6.76 시험 (지시서 D-00 R96J1 · 미츠나리 M-102 · 결정 #98 · #104 ③ · #20 · #47) — 가짜 값만 (TST-2699ZZ1 · example.test) · 네트워크 없음 · AI 0 · 쓰기 0 (가짜 함수)
   (0) 판 0.49.6.76 · 푸터 ✦ · r96j1 로 되돌리면 v0.49.6.75 (c8726ff) 와 바이트 같음 · 바뀐 함수 = lcTextOf (마지막 return 만) · reqHtml (요점 줄 1 곳) · 새 함수 lcText76b · srcPts76 · 쓰기 함수 (WRITE_FNS · guard*) 글자 그대로 · 使い方 m61
   (a) doc-core — lcEmpty76 (R96E1 lcBody55 · an71 같은 규칙) · lcText76 (계약 칸 → 경로 · 같은 곳 = '')
   (b) lcTextOf 두 번째 자리 — (a) json 빈 글 + _text 있음 = _text (b) json 빈 글 + _text 읽기 실패 = 読めません (빈 글 아님 · 빨강 1 줄 · err_log) (c) json 읽기 실패 = 지금 그대로 (두 번째 자리 안 봄) (d) json 글 있음 = 두 번째 자리 안 봄 (요청 수 같음) + 404 · 둘 다 빔 · 같은 경로
   (c) 요점 「L/C 原文」 1 줄 (srcPts76) · 같은 원인 전부 (lc_text 를 따로 읽는 곳 0 · lcTextOf 부르는 곳 수 그대로)
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto'),acorn=require('acorn');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r96j2').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.77 (R96J2): R96J2 바뀜 되돌림 (새 판은 v49677) */
const R=require('./r96j1');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const HG=/[ᄀ-ᇿ㄰-㆏가-힯]/;
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','c8726ff:index.html'],{maxBuffer:1<<28}).toString(); }catch(e){}
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script'});
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }catch(e){} }); return m; };
const appFns=(h, names, env)=>{ const M=fnMap(h), K=Object.keys(env); const miss=names.filter(n=>!M['doc-app:'+n]); if(miss.length) throw new Error('없는 함수 '+miss.join(','));
  return new Function(...K, names.map(n=>M['doc-app:'+n]).join('\n')+'\nreturn {'+names.join(',')+'};')(...K.map(k=>env[k])); };
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const V=DOC.V49676, V69=DOC.V49669;
const MA=OLD?fnMap(OLD):{}, MB=fnMap(HTML);
const WRITE_FNS=['siWrite','siWrite0','dvWrite','siExecute','saveDo','ptSave','graphMail','mail30Create','chainUpdate','blChkRun','oblRun','aclAutoDraftRun','reqNoteSave','fdRun','fdInsAi','lcReadNow','spPut','blChkAtt','certAdd','dropSave','mailDraftBuild','mailDraftLog','errLog','lk71Put','idxPut98'];
const CT='TST-2699ZZ1', OWN='古紙/LC/_READ/_text/'+CT+'.txt', BENCH='古紙/-. AI 活用/D-00/A1_bench/A1_TEST_full/lc_text/'+CT+'.txt';
const EMPTY='﻿HEAD (test)\nLC: -\n\n'+'='.repeat(60)+'\n=== '+CT+'_TEST.pdf ===\n--- Page 1 ---\n\n--- Page 2 ---\n  \n';
const BODY='﻿HEAD (test)\n\n'+'='.repeat(60)+'\n:20:TST0001\n:45A:TEST GOODS\n:46A:1/ SIGNED COMMERCIAL INVOICE IN 3 ORIGINALS\n';

(async()=>{
console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.76<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.76'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.76 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R.html(HTML)===OLD,'r96j1 로 되돌리면 v0.49.6.75 (c8726ff) 와 바이트 같음');
ok(R.PAIRS.every(([n])=>!HG.test(n.split('\n').filter(l=>!/^\s*\/\*|\/\*.*\*\/\s*$/.test(l)).join('\n').replace(/\/\*[\s\S]*?\*\//g,''))),'바뀐 줄 (주석 뺌) 한글 0');
const hashes=M=>{ const o={}; Object.keys(M).forEach(k=>{ o[k]=crypto.createHash('sha256').update(M[k]).digest('hex'); }); return o; };
if(OLD){ const A=hashes(MA), B=hashes(MB), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]).map(k=>k.split(':')[1]).sort(), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A)).map(k=>k.split(':')[1]).sort();
  eq(changed,['lcTextOf','reqHtml'],'바뀐 함수 = lcTextOf · reqHtml 만'); eq(gone,[],'없어진 함수 0'); eq(added,['lcText76b','srcPts76'],'새 함수 = lcText76b · srcPts76');
  const wf=Object.keys(A).filter(k=>{ const n=k.split(':')[1]; return WRITE_FNS.indexOf(n)>=0||/^guard/.test(n); });
  ok(wf.length>=25&&wf.every(k=>A[k]===B[k]),'쓰기 함수 (WRITE_FNS · guard*) 글자 그대로',wf.filter(k=>A[k]!==B[k]));
  ok(MB['doc-app:lcTextOf'].split('return lcText76b(lc, p); }').join('return S.lcText[p]; }')===MA['doc-app:lcTextOf'],'lcTextOf = 마지막 return 만 (json 읽기 · 실패 처리 · 기억 = 그대로)');
  ok(MB['doc-app:reqHtml'].split("'+srcPts76(imgPts(").join("'+imgPts(").split('), R), R), R), R), R).map(').join('), R), R), R), R).map(')===MA['doc-app:reqHtml'],'reqHtml = 요점 줄에 srcPts76 만');
  ok(MA['doc-app:lcTextNg38']===MB['doc-app:lcTextNg38']&&MA['doc-app:lcNg75']===MB['doc-app:lcNg75'],'lcTextNg38 · lcNg75 뜻 그대로 (글자 같음)'); }
else ok(false,'c8726ff 를 읽지 못함');

console.log('(a) doc-core');
eq([V.SRC_K, V.SRC_V],['L/C 原文','_READ/_text の本文を使っています（読み取りの記録が指す原文が空のため）'],'문구');
ok(!HG.test(JSON.stringify(V)),'문구 한글 0');
eq([DOC.lcEmpty76(''), DOC.lcEmpty76(null), DOC.lcEmpty76('   \n'), DOC.lcEmpty76(EMPTY), DOC.lcEmpty76(BODY), DOC.lcEmpty76(':20:X')],[true,true,true,true,false,false],'lcEmpty76 — 빈 글 · 공백 · 판독 머리 + 쪽 표시뿐 = 빔 · 본문 있음 = 아님');
ok(DOC.lcEmpty76(EMPTY)===!DOC.an71(DOC.lcBody55(EMPTY)),'lcEmpty76 = R96E1 의 규칙 (an71 · lcBody55) 그대로');
eq([DOC.lcText76({contract:CT, source:{lc_text:BENCH}}), DOC.lcText76({contract:CT.toLowerCase(), source:{lc_text:BENCH}}), DOC.lcText76({source:{lc_text:BENCH}}), DOC.lcText76({contract:CT, source:{lc_text:OWN}}),
    DOC.lcText76({source:{lc_text:'x/y/none.txt'}}), DOC.lcText76({contract:CT}), DOC.lcText76(null)],[OWN, OWN, OWN, '', '', '', ''],'lcText76 — 계약 칸 → 경로에서 · 이미 _READ/_text = \'\' · 계약 없음 · lc_text 없음 = \'\'');

console.log('(b) lcTextOf 두 번째 자리');
const errEnv=()=>{ const puts=[]; return {puts, env:{ERRL:{seen:{}, n:0, W:60e3}, LEENAI:{user:{email:'staff@example.test'}}, CFG:{version:'0.49.6.76'}, navigator:{onLine:true}, spPut:async(p,t)=>{ puts.push({p, j:JSON.parse(t)}); return {}; }}}; };
const mk=(files)=>{ const E=errEnv(), S={lcText:{}, lcTextErr75:{}, lcTextSrc76:{}}, got=[]; const env=Object.assign({S, DOC, esc, spText:async p=>{ got.push(p); const v=files[p]; if(v instanceof Error) throw v; return v===undefined?null:v; }}, E.env);
  const X=appFns(HTML,['lcTextOf','lcText76b','lcTextNg38','lcNg75','readNg75','errLog','errMsg71','srcPts76'],env); return {X, S, E, got}; };
const LC={contract:CT, lc_no:'TST0001', source:{lc_text:BENCH}};
{ const T=mk({[BENCH]:EMPTY, [OWN]:BODY}); const t=await T.X.lcTextOf(LC);
  ok(t===BODY&&T.S.lcTextSrc76[BENCH]===OWN&&T.X.lcNg75(LC)==='','(a) json 빈 글 + _text 있음 = _text 의 글 · 쓴 자리 기억 · 빨강 0');
  eq(T.got,[BENCH,OWN],'(a) 요청 = json 이 가리키는 곳 → _READ/_text 순서 2 번');
  ok(await T.X.lcTextOf(LC)===BODY&&T.got.length===2,'(a) 두 번째 부름 = 기억 (요청 늘지 않음)'); ok(T.E.puts.length===0,'(a) err_log 0'); }
{ const T=mk({[BENCH]:EMPTY, [OWN]:new Error('SP 503')}); const t=await T.X.lcTextOf(LC);
  ok(t===''&&T.S.lcText[BENCH]===undefined&&T.X.lcTextNg38(LC)===true,'(b) json 빈 글 + _text 읽기 실패 = 빈 글로 굳히지 않음 (lcTextNg38 = 読めません)');
  ok(T.X.lcNg75(LC)===DOC.ng69('LC_NG','SP 503')&&T.X.lcNg75(LC).indexOf(V69.LC_NG)===0,'(b) 빨강 1 줄 = R96H1 과 같은 문구',T.X.lcNg75(LC));
  ok(T.E.puts.length===1&&T.E.puts[0].j.kind==='read_ng'&&T.E.puts[0].j.step==='lcTextOf'&&T.E.puts[0].j.contract===CT,'(b) err_log read_ng 1 건 (계약 = _text 의 계약)',T.E.puts.map(x=>x.j));
  ok(!T.S.lcTextSrc76[BENCH],'(b) 쓴 자리 기억 0');
  await T.X.lcTextOf(LC); ok(T.got.length===4,'(b) 다음 부름 = 다시 읽음 (실패 기억 0 · R92)'); }
{ const T=mk({[BENCH]:new Error('SP 429'), [OWN]:BODY}); const t=await T.X.lcTextOf(LC);
  ok(t===''&&T.X.lcTextNg38(LC)===true&&/429/.test(T.X.lcNg75(LC)),'(c) json 읽기 실패 = 지금 그대로 (빨강 1 줄)'); eq(T.got,[BENCH],'(c) 두 번째 자리 안 봄 (실패를 감추지 않음)'); }
{ const T=mk({[BENCH]:BODY.replace('TST0001','TST0002'), [OWN]:BODY}); const t=await T.X.lcTextOf(LC);
  ok(/TST0002/.test(t)&&!T.S.lcTextSrc76[BENCH],'(d) json 글 있음 = 그 글 (두 번째 자리 안 봄)'); eq(T.got,[BENCH],'(d) 요청 수 1 (바뀜 0)'); }
{ const T=mk({[OWN]:BODY}); ok(await T.X.lcTextOf(LC)===BODY&&T.got.length===2,'404 (json 이 가리키는 파일 없음) = 읽힌 빈 글과 같음 → _text'); }
{ const T=mk({[BENCH]:EMPTY, [OWN]:EMPTY}); ok(await T.X.lcTextOf(LC)===EMPTY&&!T.S.lcTextSrc76[BENCH]&&T.X.lcTextNg38(LC)===false&&T.got.length===2,'둘 다 빔 = 지금 그대로 (json 의 글 · 빨강 0)'); }
{ const T=mk({[OWN]:EMPTY}); const L2={contract:CT, source:{lc_text:OWN}}; ok(await T.X.lcTextOf(L2)===EMPTY&&T.got.length===1,'json 이 이미 _READ/_text = 두 번째 자리 없음 (요청 1)'); }
{ const T=mk({[BENCH]:''}); const L3={source:{lc_text:'x/y/none.txt'}}; T.S.lcText={}; const T2=mk({'x/y/none.txt':''}); ok(await T2.X.lcTextOf(L3)===''&&T2.got.length===1,'계약 번호 없음 = 지금대로 \'\''); }
{ const T=mk({}); ok(await T.X.lcTextOf(null)===''&&await T.X.lcTextOf({})===''&&T.got.length===0,'L/C 없음 · lc_text 없음 = 그대로'); }

console.log('(c) 요점 · 같은 원인 전부');
{ const T=mk({[BENCH]:EMPTY, [OWN]:BODY}); await T.X.lcTextOf(LC); const pts=[{k:'a',v:'1'}], Rr={rec:LC};
  eq(T.X.srcPts76(pts, Rr),[{k:'a',v:'1'},{k:V.SRC_K, v:V.SRC_V}],'_text 를 읽은 L/C = 요점 끝에 「L/C 原文」 1 줄');
  const T2=mk({[BENCH]:BODY}); await T2.X.lcTextOf(LC); eq(T2.X.srcPts76(pts, Rr),pts,'json 글을 쓴 L/C = 줄 0'); eq(T2.X.srcPts76(pts, null),pts,'기록 없음 = 줄 0'); }
{ const calls=h=>{ const M=fnMap(h); return Object.keys(M).filter(k=>/^doc-app:/.test(k)&&M[k].indexOf('lcTextOf(')>=0&&k!=='doc-app:lcTextOf').map(k=>k.split(':')[1]).sort(); };
  if(OLD) eq(calls(HTML),calls(OLD),'lcTextOf 부르는 곳 = 그대로 (함수 하나만 고침 → 모두 따라옴)');
  const rd=Object.keys(MB).filter(k=>/^doc-app:/.test(k)&&/spText\([^)]*lc_text|lc_text[^;]*spText\(/.test(MB[k])).map(k=>k.split(':')[1]);
  eq(rd,[],'source.lc_text 를 직접 spText 하는 곳 0 (lcTextOf 한 곳)');
  ok(MB['doc-app:lcText76b'].indexOf('spPut')<0&&MB['doc-app:lcText76b'].indexOf('graphFetch')<0&&MB['doc-app:srcPts76'].indexOf('spPut')<0,'새 함수 쓰기 0 (읽기 spText 만)'); }
{ const MJ=require('./r96j2').manual(JSON.parse(require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')))), t=JSON.stringify(MJ);   /* v0.49.6.77 (R96J2): m62 → m61 */
  ok(MJ.version==='m61'&&MJ.tool==='v0.49.6.76','使い方 m61 · tool v0.49.6.76',{v:MJ.version,t:MJ.tool});
  ok(t.indexOf(V.SRC_V)>=0&&t.indexOf(V69.LC_NG)>=0&&!HG.test(t),'使い方 4-1 = 「L/C 原文」 줄 문구 · 한글 0');
  if(OLD){ const M0=JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','c8726ff:manual/manual.json'],{maxBuffer:1<<26}).toString()); eq(JSON.stringify(R.manual(MJ)),JSON.stringify(M0),'r96j1.manual (m61 → m60) = c8726ff 의 manual.json'); } }
{ const t=fs.readFileSync(path.join(__dirname,'run_all.js'),'utf8'); ok(/\['v49676\.js',/.test(t)&&/\[html,'0\.49\.6\.(7[6789]|8[0-9]|9[0-9]|100|101|102|103|104|105)'\]/.test(t),'run_all = v49676 · check.js 판 0.49.6.76 (v0.49.6.77 = v49677 · v0.49.6.78 = v49678)'); }

console.log((fail?'❌ FAIL '+fail:'✅ ALL PASS')+' ('+pass+' / '+(pass+fail)+')');
process.exitCode=fail?1:0;
})().catch(e=>{ console.log('FAIL 예외',e&&e.stack); process.exitCode=1; });
