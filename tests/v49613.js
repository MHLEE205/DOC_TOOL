/* v0.49.6.13 시험 (지시서 D-00 R56 · 결정 #54 · #32) — 채팅방 이름 「D-00　書類」 → 「MITSUNARI_LEENAI · D-00」 (화면 글자만) · 가짜 값 없음 (manual.json · index.html 만) · 네트워크 없음 · 쓰기 0. node v49613.js [html]
   (0) 판 0.49.6.13 · 푸터 ✦ · r56 로 되돌리면 v0.49.6.12 (1d45bf9) 와 바이트 같음 · 바뀐 함수 0 · 쓰기 함수 바뀜 0
   (a) 화면 글자 (index.html · manual.json) 에 옛 이름 「D-00　書類」 0 · FIX_FOOT = 새 이름
   (b) manual m10 · tool v0.49.6.13 · 절 수 = v0.49.6.12 와 같음 · lead = 새 이름 · 「使い方」 검색 「D-00 書類」 · 「MITSUNARI」 둘 다 12-1
   ✦ Powered by LEENAI Automation System */
const fs=require('fs'),path=require('path'),cp=require('child_process');
const HFILE=process.argv[2]||path.join(__dirname,'../index.html'), HTML=require('./r57').html(fs.readFileSync(HFILE,'utf8'));   /* v0.49.6.14 (R57): R57 바뀜을 되돌려 v0.49.6.13 으로 봄 (새 줄 = v49614.js) */
const R56=require('./r56'), acorn=require('acorn');
let pass=0,fail=0; const ok=(c,m,info)=>{ if(c){pass++;} else {fail++;console.log('FAIL',m,info===undefined?'':JSON.stringify(info).slice(0,700));} };
const eq=(a,b,m)=>ok(JSON.stringify(a)===JSON.stringify(b),m,{got:a,want:b});
const git=f=>{ try{ return cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','1d45bf9:'+f],{maxBuffer:1<<26}).toString(); }catch(e){ return ''; } };
const OLD=git('index.html'), OLDM=git('manual/manual.json');
const core=h=>new Function('module',h.match(/<script id="doc-core">([\s\S]*?)<\/script>/)[1]+';return DOC;')(undefined);
const DOC=core(HTML);
const NEW='MITSUNARI_LEENAI · D-00', OLDN='D-00　書類';

console.log('(0) 판 · 바뀐 곳');
ok(/<title>LEENAI D-00 書類ツール v0\.49\.6\.13<\/title>/.test(HTML)&&(HTML.match(/version:'0\.49\.6\.13'/g)||[]).length===1&&(HTML.match(/version:'[\d.]+'/g)||[]).length===1,'버전 0.49.6.13 (title · CFG 1 곳)');
ok(/✦ Powered by LEENAI Automation System/.test(HTML),'푸터 ✦');
ok(!!OLD&&R56.html(HTML)===OLD,'r56 로 되돌리면 v0.49.6.12 (1d45bf9) 와 바이트 같음');
eq(R56.PAIRS.length,3,'되돌림 쌍 3 (title · FIX_FOOT · CFG version)');
const fnMap=h=>{ const m={}; (h.match(/<script[^>]*>[\s\S]*?<\/script>/g)||[]).forEach((sc,si)=>{ const id=(sc.match(/<script id="([^"]+)"/)||[])[1]||('s'+si), body=sc.replace(/^<script[^>]*>/,'').replace(/<\/script>$/,''); let ast; try{ ast=acorn.parse(body,{ecmaVersion:2022,sourceType:'script'}); }catch(e){ return; }
    (function walk(n){ if(!n||typeof n!=='object') return; if(n.type==='FunctionDeclaration'&&n.id) m[id+':'+n.id.name]=body.slice(n.start,n.end); for(const k in n){ const v=n[k]; if(Array.isArray(v)) v.forEach(walk); else if(v&&typeof v.type==='string') walk(v); } })(ast); }); return m; };
if(OLD){ const A=fnMap(OLD), B=fnMap(HTML), changed=Object.keys(B).filter(k=>A[k]!==undefined&&A[k]!==B[k]).sort(), added=Object.keys(B).filter(k=>A[k]===undefined), gone=Object.keys(A).filter(k=>B[k]===undefined);
  eq(changed,[],'바뀐 함수 0'); eq(added,[],'새 함수 0'); eq(gone,[],'없어진 함수 0');
  const W=Object.keys(B).filter(k=>/(?:^|:)(?:siWrite\w*|dvWrite\w*|spPut\w*|guard\w*|chainUpdate\w*|mailDraft\w*|lcReadNow\w*|autoSave\w*)$/.test(k)); ok(W.length>5&&W.every(k=>A[k]===B[k]),'쓰기 함수 ('+W.length+') 바뀜 0',W.filter(k=>A[k]!==B[k])); }

console.log('(a) 화면 글자');
ok(!HTML.includes(OLDN),'index.html 에 옛 이름 0');
eq(DOC.V491M.FIX_FOOT,'新しい依頼は Teams 「'+NEW+'」 へ','直している所 아래 글 = 새 이름');
ok(!/[가-힣]/.test(DOC.V491M.FIX_FOOT),'FIX_FOOT 한글 0');

console.log('(b) 使い方 (manual.json)');
const MJ=fs.readFileSync(path.join(__dirname,'../manual/manual.json'),'utf8'), M=JSON.parse(MJ), M0=OLDM?JSON.parse(OLDM):null;
ok((M.version==='m10'&&M.tool==='v0.49.6.13')||(M.version==='m11'&&M.tool==='v0.49.6.15')||(M.version==='m12'&&M.tool==='v0.49.6.16')||(M.version==='m13'&&M.tool==='v0.49.6.17')||(M.version==='m14'&&M.tool==='v0.49.6.20')||(M.version==='m15'&&M.tool==='v0.49.6.21')||(M.version==='m16'&&M.tool==='v0.49.6.22')||(M.version==='m17'&&M.tool==='v0.49.6.23')||(M.version==='m18'&&M.tool==='v0.49.6.24')||(M.version==='m19'&&M.tool==='v0.49.6.25')||(M.version==='m20'&&M.tool==='v0.49.6.26')||(M.version==='m21'&&M.tool==='v0.49.6.27')||(M.version==='m22'&&M.tool==='v0.49.6.28')||(M.version==='m23'&&M.tool==='v0.49.6.31'),'manual m10 · tool v0.49.6.13 (R58 = m11 · v0.49.6.15)',[M.version,M.tool]);
ok(!!M0&&M.sections.length===M0.sections.length&&M.sections.map(s=>s.id).join()===M0.sections.map(s=>s.id).join(),'절 수 · 절 번호 그대로',[M.sections.length,M0&&M0.sections.length]);
ok(M.lead.includes('「'+NEW+'」')&&!M.lead.includes(OLDN),'lead = 새 이름');
ok(!MJ.includes(OLDN),'manual.json 본문에 옛 이름 「D-00　書類」 0');
eq(M.sections.filter(s=>s.md.includes('「'+NEW+'」')).map(s=>s.id),['12','12-1'],'새 이름 = 12 장 (AI相談 停止) · 12-1 절');
eq(DOC.manSearch(M,'D-00 書類'),['12-1'],'검색 「D-00 書類」 → 12-1 (옛 이름 keys)');
ok(DOC.manSearch(M,'MITSUNARI').includes('12-1'),'검색 「MITSUNARI」 → 12-1',DOC.manSearch(M,'MITSUNARI'));
ok(DOC.manSearch(M,'MITSUNARI_LEENAI').includes('12-1'),'검색 「MITSUNARI_LEENAI」 → 12-1');
ok(!/[가-힣]/.test(MJ)&&!/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/.test(MJ)&&!/\bN\d{2,3}\b|決定\s*#/.test(MJ),'manual.json = 한글 · 메일 · 결정 번호 0');
/* v0.49.6.31 (R86): 使い方 m23 の 6 章 1 行 · keys */ const R86L="- L/C の申請人（:50）の住所が「ADDRESS: PLS SEE FIELD 47A」（住所は 47A を見て）の時、Notify · Consignee は「会社名 + 47A の「APPLICANT'S ADDRESS:」の住所」で見ます（住所まで · 1 字違っても ✗）。47A にその行が無い · 2 つある · 形が違う時は ✓ にせず 黄「L/C の住所は 47A を参照 — 原文を確認」= L/C 原文の 47A と B/L · S/I を目で比べてください。\\n", R86K=',"47A","を参照","SEE","FIELD","47A","住所"';
if(M0){ const strip=j=>JSON.stringify(j).split(OLDN).join(NEW).replace(/,"MITSUNARI_LEENAI","MITSUNARI"/,''); const a=JSON.parse(JSON.stringify(M).split(R86L).join('').split(R86K).join('').split("訂正電文 · ").join('').split(",\"訂正電文\",\"MT799\",\"受益者名\"").join('').split("\"訂正電文\",\"MT799\",").join('').split("訂正電文」の行: 「MT799（12/8）· :59 受益者名 … → …」= 銀行の訂正の電文（MT799 · Amend ではない）で 受益者名などを直して 確認しています（L/C の原文はそのまま · 直す前の名前も残します）。黄色「訂正電文あり — 原文を確認（…）」= 電文の形が違う · 直す欄が分からないので 直していません。電文の原文を見て確かめてください。\\n- 「").join('').split("銀行の訂正の電文（MT799 ·「DO NOT TREAT … AS AN AMENDMENT」）も 保存の入口に「置く」と「訂正電文（MT799）」として L/C の所に保存します（名前は「{契約}_{L/C番号}_MT799_1.pdf」· Amend の番号は付けません · ファイル名に AMEND を付けなくてよい）。保存の後 その訂正を L/C の読み取りに入れます（AI は使いません）。\\n- ").join('').split('「AND」の形（SHIPPER\'S LOAD AND COUNT）や 略語（S.T.C. など）も ✗ です。AI で読む ACL（スキャン）も 同じ決まりです。').join('').split('\\n- Open Policy No. は 会社の設定から読みます。設定を読めない時は ✗「設定を読めません」と出ます — 空欄のまま申請せず 管理者に連絡してください。').join('').split(',"Open","Policy","設定を読めません"').join('').split('\\n- COMPASS の欄には 文字数の上限があります（例: ALL は 200 文字）。推薦の値が上限を超えると 不明（黄色）「COMPASS の上限 … 文字を超えています」になり、短くするまで「COMPASS に書き込む」は止まります（sino 1 だけ書けて sino 2 が無い、を作らないため）。').join('').split('\\n- T/T の契約の S/I 推薦にも Shipper · Shipper 住所 · TEL · FAX が出ます: 今の S/I の値 → 空なら 前回の S/I の値 → 空なら 会社マスター（根拠の欄に「前回 S/I（契約）の値」などと出ます）。仮 S/I では推薦しません（今の値のまま）。').join('').split('\\n- 推薦の文の欄（ALL · Invoice 文言 · B/L の文 · 受益者証明）は、書類ツールが 1 行ずつ L/C の原文と前回 S/I を見比べます。どちらにも無い行は推薦から外し、表の上に灰色で「L/C にも前回 S/I にも無い行を外しました」と出します（押すと外した行が見えます）。上限を超える欄は、まず前回 S/I の形（空白 · 「+」 · 空の行）に合わせて入るか確かめます。「✏ 直す」でも上限を超えると「書き込む」は押せません。').join('').split(',"上限","文字数","セット"').join('').split(',"外した行","照合"').join('').split('\\n- 照合 · B/L チェック · LG を作る時は、その Invoice フォルダを読み直してから見ます（画面を開いた後に置いた Draft も見ます）。「Draft を読めません（n 件）— 開いて目で確認」= Draft はあるが PDF を読めなかった時です。Draft を開いて目で確認し、もう一度「再照合」。「フォルダを読み直せませんでした」= 前の一覧で見ています。画面を新しく読み込んで、もう一度。').join('').split(',"Draftなし","読めません","読み直し","フォルダ"').join('').split('\\n- 照合の前にフォルダを読み直します（ACL 照合 · FD 確認 · FD チェックも）。「最新の Draft を読めません — 開いて目で確認（ファイル名）」= いちばん新しい Draft を読めなかった時です。古い Draft では判定しません。その Draft を開いて目で確認してください。古い Draft だけ読めなかった時は、結論の下に「読めなかった古い Draft n 件」と出ます。').join('').split('\\n- B/L チェックの「L/C を読めませんでした（理由）」= L/C の保管所をその時読めなかった（混雑など）という意味です。「対象外」ではありません。少し待って「再チェック」を押してください。「L/C の契約ではない — 対象外」は、L/C の読み取りが本当にない時だけです。').join('').split('\\n- 「L/C の保管所を読めませんでした（理由）」（契約の表 · L/C タブ · 呈示期間 · S/I タブ）= L/C の保管所を その時 読めなかった（混雑など）という意味です。「L/C 未着」ではありません（L/C を置き直したり 取引先に催促したりする必要はありません）。少し待って 契約を開き直してください。読めない間は 呈示期間の日付も S/I の推薦も出しません。').join('').split(',"L","C","を読めませんでした","対象外"').join('').split(',"最新の","Draft","ACL","FD"').join('').split('（B/L の Consignee · Notify の欄の中で 部分の順だけ違う時は △ · 6 章）').join('').split('\\n- Consignee · Notify の欄で、L/C の部分（会社名 · 住所 · TEL · FAX · TAX ID など）が全部あり 欄の中の順だけ違う = △「L/C と順番が違う（中身は全部ある）— 確認」。抜け · 切れ · ラベル · THE · 番号の違い · 別の欄に移った物は ✗ のままです。').join('').split('（Consignee · Notify の欄の中の 部分の順だけ = △）').join('').split(',"順番","中身は全部ある"').join('').split('\\n- 船積書類送付（英語）の下書きの本文は、自分がそのバイヤーに送った いちばん新しい「Shipping docs」メール（最近 35 日に読み込んだメールの中）の形で作ります（Dear の行 · 番号の種類（契約番号 / PO / なし）· 結び · 名前の行）。確認の窓の「本文」の横に「前回のメール（日付）の形 · 番号: 契約番号」のように出ます。').join('').split('\\n- 自分の前のメールが見つからない · 形を読めない時は いつもの形で作り、黄色で「本文を確認してください（前回のメールが見つかりません）」などと出ます。本文を確かめてから 下書きを作ってください。この形は仮です（後で変わることがあります）。').join('').split(',"船積書類送付","本文","前回のメール","Dear","結び","本文を確認"').join('')   /* v0.49.6.27 (R84): m21 の 9 の 2 行 · keys 6 */   /* v0.49.6.26 (R82): m20 の 6 の 1 行 · 3 · 13 の括弧 · keys 2 */   /* v0.49.6.24 (R80): m18 の 6 の 1 行 · keys 4 */);   /* v0.49.6.23 (R77): m17 の 6 の 1 行 · keys 4 */   /* v0.49.6.22 (R75): m16 の 6 の 1 行 · keys 4 */   /* v0.49.6.21 (R71): m15 の 4 の 1 行 · keys 2 */   /* v0.49.6.17 (R64): m13 の 4 の 1 行 · keys 3 */   /* v0.49.6.15 (R58): m11 の 5-1 の 1 文を戻して見る · v0.49.6.16 (R60): m12 の 7 の 1 行 · keys 3 */ a.version=M0.version; a.tool=M0.tool; a.date=M0.date; ok(strip(a)===strip(M0),'manual.json 바뀜 = 이름 · keys 2 낱말 · 판 만'); }

console.log(`v0.49.6.13 시험: ${pass} PASS · ${fail} FAIL`); process.exit(fail?1:0);
