/* v0.49.6.80 (R96X5 · ミツナリ M-135 · 決定 #119) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.79 2d4fb00 와 바이트 같음)
   엔진 고정 A1_ENGINE = CONTRACT_SEND cf20d7c (a1_bench v0.16 · L/C 原文の欄 MT700 + 701 이음) · 판 · 使い方 바뀜 0 (m63 그대로 · 화면 문구 바뀜 0)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.80</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.79</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n"
 ],
 [
  "   COMPASS 書き込み = compass_write_test v0.3 の手順 (書く前に控え → 変わる欄を見せて確認 → 書く → 読み直して確かめる → 履歴) · 門番 DOC.guardDv */\nconst A1_ENGINE = {commit:'cf20d7c06422292f928e5de4f093a9c272e72d63', sha256:'7983afb808ff571d80c707824ebe6fbee95c7d6af2fd58af4a9cb5d58b92ce57', ver:'0.16'};   // v0.49.6.80 (R96X5 · ミツナリ M-135 · 決定 #119): a1 v0.16 (L/C 原文の欄 = MT700 + 701 を :27 で 1 つに つなぐ · Amend ラベルなし · MT707 = (Amend n) そのまま)   // v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가)): a1 v0.15 (電文の保管 _MT799_n = 本 L/C · Amend に数えない · lcOrigOf と同じ規則)   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)\nA1_ENGINE.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+A1_ENGINE.commit+'/a1_bench.html';\n",
  "   COMPASS 書き込み = compass_write_test v0.3 の手順 (書く前に控え → 変わる欄を見せて確認 → 書く → 読み直して確かめる → 履歴) · 門番 DOC.guardDv */\nconst A1_ENGINE = {commit:'b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'eb5f41f709ce40b0db5e13091fcc48aa3879dbeab0d5891f322982896701fa14', ver:'0.15'};   // v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가)): a1 v0.15 (電文の保管 _MT799_n = 本 L/C · Amend に数えない · lcOrigOf と同じ規則)   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)\nA1_ENGINE.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+A1_ENGINE.commit+'/a1_bench.html';\n"
 ],
 [
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.80', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n",
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.79', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n"
 ]
];
const html = h => { let s=require('./r96l1').html(String(h));   /* v0.49.6.81 (R96L1): R96L1 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 = 바뀜 0 (m63 그대로 · 화면 문구 바뀜 0) */
const manual = m => require('./r96l1').manual(m);   /* v0.49.6.81 (R96L1): m64 → m63 */
module.exports = {PAIRS, html, manual};
