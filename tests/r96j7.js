/* v0.49.6.84 (R96J7 · ミツナリ M-160 · REQ-49 · REQ-50) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.83 9171250 과 바이트 같음)
   mailHtml 공백 보존 (새 mailSp) · 판 · 날짜 · 使い方 m65 → m64 (9171250 의 manual.json 그대로)
   node r96j7.js = 이번 라운드 시험 (지시서 「새 시험 tests/r96j7.js」 · require 할 때는 되돌림만)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.84</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.83</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n"
 ],
 [
  "  /* 本文 → HTML (C-01 bodyHtml と同じ) */\n  /* v0.49.6.84 (R96J7 · ミツナリ M-160 · REQ-49 · REQ-50 · #20): 本文の半角の空白を 書いたとおりに — HTML は続いた空白を 1 つにまとめ 行の頭の空白を消すので\n     行の頭の半角空白 · タブ = すべて &nbsp; (タブ = 4 つ) · 行の中の 続いた半角空白 (2 つ以上) = 最後の 1 つだけ半角 (折り返せる) · 前は &nbsp; · 行の中のタブ = &nbsp; 4 つ · 空白 1 つ (ふつうの語の間) = そのまま (前と同じバイト) · 全角空白 · 文字 = そのまま */\n  const mailSp = s => String(s).split('\\n').map(l=>l.replace(/^[ \\t]+/,h=>h.replace(/\\t/g,'    ').replace(/ /g,'&nbsp;')).replace(/\\t/g,'&nbsp;&nbsp;&nbsp;&nbsp;').replace(/ {2,}/g,r=>'&nbsp;'.repeat(r.length-1)+' ')).join('\\n');\n  const mailHtml = text => MAIL30.FONT+mailSp(escM(text)).replace(/⟦([^⟧]*)⟧/g,'<span style=\"color:red\">$1</span>').replace(/\\n/g,'<br>')+'</div>';   // v0.40 (N81): ⟦…⟧ = 赤 · v0.49.6.84 (R96J7): 空白 = mailSp\n  /* 返信の下書きの HTML の <body> の直後に 自分の HTML (C-01 customsSend と同じ) · <body> がなければ前に */\n",
  "  /* 本文 → HTML (C-01 bodyHtml と同じ) */\n  const mailHtml = text => MAIL30.FONT+escM(text).replace(/⟦([^⟧]*)⟧/g,'<span style=\"color:red\">$1</span>').replace(/\\n/g,'<br>')+'</div>';   // v0.40 (N81): ⟦…⟧ = 赤\n  /* 返信の下書きの HTML の <body> の直後に 自分の HTML (C-01 customsSend と同じ) · <body> がなければ前に */\n"
 ],
 [
  "    /* v0.28 */ V28, mark, staffColor, polStaffOrder, bandOf, reqSort, sort28, hay28, hit28, hashOf, hashParse, lgPersonNeed, lgHead28,\n    /* v0.27 */ MAIL30, mailGreeting, mailSigCompany, mailCleanName, mailGuess, mailCompose, greetOk, mailHtml, mailSp, mailInsert, htmlText, mailVerify, replyAllTo, ctRowOpt, ctIvsLabel,\n    /* v0.26 */ V26, aclBlFixed, aclLater, wordDiff, wordMarkHtml, wordDiffTable, aclWordFix, ptMergeTs, ptByC01, ptRowsPre, rowLastChangers, adminSet, signState, lgSignTarget, signFit, lgPerson,\n",
  "    /* v0.28 */ V28, mark, staffColor, polStaffOrder, bandOf, reqSort, sort28, hay28, hit28, hashOf, hashParse, lgPersonNeed, lgHead28,\n    /* v0.27 */ MAIL30, mailGreeting, mailSigCompany, mailCleanName, mailGuess, mailCompose, greetOk, mailHtml, mailInsert, htmlText, mailVerify, replyAllTo, ctRowOpt, ctIvsLabel,\n    /* v0.26 */ V26, aclBlFixed, aclLater, wordDiff, wordMarkHtml, wordDiffTable, aclWordFix, ptMergeTs, ptByC01, ptRowsPre, rowLastChangers, adminSet, signState, lgSignTarget, signFit, lgPerson,\n"
 ],
 [
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.84', date:'2026-12-22',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n",
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.83', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n"
 ]
];
const html = h => { let s=require('./r99a1').html(String(h));   /* v0.49.6.85 (R99A1): R99A1 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m65 (tool v0.49.6.84) → m64 (v0.49.6.83 9171250 의 manual.json 그대로) */
const manual = m => { m=require('./r99a1').manual(m);   /* v0.49.6.85 (R99A1): m66 → m65 먼저 */ if(!m||m.version!=='m65') return m; const cp=require('child_process'), path=require('path'); return JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','9171250:manual/manual.json'],{maxBuffer:1<<26}).toString()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r96j7_test');
