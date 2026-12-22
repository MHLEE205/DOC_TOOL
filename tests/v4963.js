/* v0.49.6.3 시험 (지시서 D-00 R33M) — 「使い方」 매뉴얼 m4 (v0.49.2 〜 v0.49.6.2 의 화면) · 탭 「？」 연결
   가짜 세계 · 네트워크 없음 · AI 0 · 메일 · 下書き 0. node v4963.js [html]
   (0) 판 0.49.6.3 · 푸터 ✦ · r33m 로 되돌리면 v0.49.6.2 (dfab5cc) 와 바이트 같음 · 바뀐 함수 0 · 새 함수 0 · 쓰기 함수 바뀜 0
   (a) V491M.TABS = 通関 2-2 · L/C 4-1 (그 밖 그대로) · 모든 연결 = manual.json 에 있는 절  (b) manual.json m4 (새 절 7 · 한글 · 메일 · 결정 번호 0)
   (c) 매뉴얼이 가리키는 버튼 · 화면 글 = index.html 에 있음 (지어낸 버튼 0)  (d) manTabQ · manSearch
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process'),crypto=require('crypto');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r38').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.4 (R38): R38 바뀜 되돌린 꼴 (새 줄 = v4964.js) */
const R33M=require('./r33m'), acorn=require('acorn');
const DOC=new Function('module',HTML.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
let OLD=''; try{ OLD=cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','dfab5cc:index.html'],{maxBuffer:1<<26}).toString(); }catch(e){}

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.3<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.3'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.3 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R33M.html(HTML)===OLD,'r33m 로 되돌리면 v0.49.6.2 (dfab5cc) 와 바이트 같음');
eq(R33M.PAIRS.length,3,'바뀐 곳 3 곳 (title · V491M.TABS · CFG.version)');
const fns=h=>{ const o={}; [...h.matchAll(/<script(?: id="([^"]+)")?>([\s\S]*?)<\/script>/g)].forEach(m=>{ let ast; try{ ast=acorn.parse(m[2],{ecmaVersion:'latest',allowReturnOutsideFunction:true}); }catch(e){ return; }
  const walk=n=>{ if(!n||typeof n.type!=='string') return; if(n.type==='FunctionDeclaration'&&n.id) o[(m[1]||'x')+':'+n.id.name]=crypto.createHash('sha256').update(m[2].slice(n.start,n.end)).digest('hex');
    for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } }; walk(ast); }); return o; };
if(OLD){ const A=fns(OLD), B=fns(HTML), changed=Object.keys(A).filter(k=>k in B&&A[k]!==B[k]), gone=Object.keys(A).filter(k=>!(k in B)), added=Object.keys(B).filter(k=>!(k in A));
  eq(changed,[],'바뀐 함수 0'); eq(gone,[],'없어진 함수 0'); eq(added,[],'새 함수 0');
  const W=/^(doc-app|doc-core):(spPut|siWrite|siWrite0|siExecute|dvWrite|guard\w*|chainUpdate|saveDo|lcSaveDo|autoRecord|stateWrite|graphMail|reqNoteSave|insHoldPut|askPut|urgentPut|improvePut|ptSave\w*|spMoveOld|lcReadNow|gcRun|genCheck)$/, ks=Object.keys(A).filter(k=>W.test(k));
  ok(ks.length>=12&&ks.every(k=>A[k]===B[k]),'쓰기 함수 (spPut · siWrite · dvWrite · guard* · chainUpdate · saveDo · lcReadNow …) 문자 그대로 ('+ks.length+')',ks.filter(k=>A[k]!==B[k])); }
else ok(false,'dfab5cc 를 읽지 못함');

console.log('(a) 탭 「？」');
const MANJ=require('./r99o').manual(fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8')), MD=JSON.parse(MANJ), IDS=MD.sections.map(s=>s.id);
eq(DOC.V491M.TABS,{customs:'2-2', acl:'5', bl:'6', ins:'7', rr:'2-1', fd:'8', si:'4', lc:'4-1'},'TABS = 通関 2-2 · L/C 4-1 · 그 밖 그대로');
ok(Object.values(DOC.V491M.TABS).every(i=>IDS.includes(i)),'「？」 연결 = 모두 manual.json 의 절');

console.log('(b) manual.json m4');
ok(/^m\d+$/.test(MD.version)&&+MD.version.slice(1)>=4&&/^v0\.49\.6\.\d+$/.test(MD.tool)&&+MD.tool.split('.').pop()>=3&&MD.schema==='d00_manual/1','m4 이상 · tool v0.49.6.3 이상 (v0.49.6.6 (R40) = m5)',[MD.version,MD.tool]);
ok(['2-2','3-1','4-1','5-1','8-1','8-2','9-1'].every(i=>IDS.includes(i))&&IDS.filter(i=>i!=='8-3'&&i!=='4-2'&&i!=='9-2'&&i!=='2-3'&&i!=='8-4'&&i!=='9-3').length===22,   /* v0.49.6.56 (R96T): 새 절 8-3 · v0.49.6.59 (R96U): 4-2 · v0.49.6.65 (R96S): 2-3 · 8-4 · v0.49.6.85 (R99A1): 9-3 */'새 절 7 (2-2 · 3-1 · 4-1 · 5-1 · 8-1 · 8-2 · 9-1) · 전부 22',IDS);
eq(MD.sections.filter(s=>s.level===2).map(s=>s.id),Array.from({length:13},(_,i)=>String(i)),'장 번호 0 〜 12 그대로 (옛 「参考: マニュアル n」 살림)');
ok(!/[가-힣]/.test(MANJ)&&!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(MANJ)&&!/\bN\d{2,3}\b|決定\s*#/.test(MANJ),'한글 · 메일 · 결정 번호 0');
ok(/✦ Powered by LEENAI Automation System/.test(MD.powered),'powered ✦');

console.log('(c) 매뉴얼의 버튼 · 화면 글 = index.html 에 있음');
const LABELS=['L/C を開く','S/I を開く','ACL を開く','L/C 違い（S/I）','L/C 違い（ACL）','D-03 をここで開く','全体プレビュー','全書類を生成','生成直後チェック','✗ {n} — 確認してから','手配が必要',
  '通関フォルダを読み込み中…','IV · PL · S/I の PDF がフォルダにありません','自動（輸出許可）','乙仲の打ち間違いかも。乙仲に確認','コンテナが 1 本も合わない — 別の船積みの ACL？','ACL が L/C と違う — 確認',
  'の欄の中で一致（右の文と並んで読めたため）','画像の L/C — 文字は AI 読み取り','反映できない欄あり','船積後 21 日（48 なし · UCP）','土日を除いて数えています（祝日は数えません）· 原文を確認',
  '呈示期限を過ぎています — 銀行に確認','· 31D まで','原文の読み取りを確認','今は違いがありません','③ 違う所（赤）','① L/C の原文','書類どうしだけ','保存する','再確認'];
const miss=LABELS.filter(x=>!HTML.includes(x)); eq(miss,[],'매뉴얼이 쓴 버튼 · 글 '+LABELS.length+' 개 = 화면에 있음');
{ const md=MD.sections.map(s=>s.md).join('\n'); ok(LABELS.slice(0,11).every(x=>md.includes(x.replace('{n}','n'))),'그 버튼 · 글이 매뉴얼에도 있음'); }

console.log('(d) manTabQ · manSearch');
{ const src=HTML.match(/\nfunction manTabQ\(t\)\{[^\n]*\n/)[0]; const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const q=new Function('DOC','esc',src+';return manTabQ;')(DOC,esc);
  ok(/data-man="4-1"/.test(q(['lc','L/C']))&&/data-man="2-2"/.test(q(['customs','通関']))&&q(['flow','チェックの流れ'])==='','L/C 탭 「？」 = 4-1 · 通関 = 2-2 · チェックの流れ = 없음'); }
ok(DOC.manSearch(MD,'呈示期限')[0]==='8-1'&&DOC.manSearch(MD,'再確認')[0]==='9-1'&&DOC.manSearch(MD,'生成直後チェック')[0]==='8-2','「使い方」 검색 = 呈示期限 → 8-1 · 再確認 → 9-1 · 生成直後チェック → 8-2');

console.log(fail?'❌ FAIL '+fail+' / '+(pass+fail):'✅ ALL PASS '+pass+'/'+pass);
process.exit(fail?1:0);
