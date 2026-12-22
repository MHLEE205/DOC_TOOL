/* v0.49.6.83 (R96J6 · ミツナリ M-157) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.82 03f033f 와 바이트 같음)
   A1_ENGINE = a1_bench v0.18 (CONTRACT_SEND 38f0209 · 46B · 47B 반영 못 한 Amend 원문 블록) · 판 · 함수 바뀜 0 · 使い方 바뀜 0 (m64 그대로)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.83</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.82</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n"
 ],
 [
  "   COMPASS 書き込み = compass_write_test v0.3 の手順 (書く前に控え → 変わる欄を見せて確認 → 書く → 読み直して確かめる → 履歴) · 門番 DOC.guardDv */\nconst A1_ENGINE = {commit:'38f0209bcc9e212d3f3a3bdc0a957e7b33898ca6', sha256:'909923a0261c96a97aa6de2760521cd2eb15d5392143395980e545ca0186d875', ver:'0.18'};   // v0.49.6.83 (R96J6 · ミツナリ M-157 · #20 · #52): a1 v0.18 (46B · 47B の変更を規則で読めない (unk) = その原文の欄をそのまま 「(Amend 反映できず · 原文)」 で 46A · 47A のすぐ後に · unk 0 · 46B なし = v0.17 とバイト同じ)   // v0.49.6.82 (R96J5 · ミツナリ M-152 · M-154 · #20 · #52): a1 v0.17 (L/C 原文の欄 = Amend 46B · 47B を反映した 46A · 47A (lc_req_lib lcSecAmended と同じ) を原文の前に · 反映なし = v0.16 とバイト同じ)   // v0.49.6.80 (R96X5 · ミツナリ M-135 · 決定 #119): a1 v0.16 (L/C 原文の欄 = MT700 + 701 を :27 で 1 つに つなぐ · Amend ラベルなし · MT707 = (Amend n) そのまま)   // v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가)): a1 v0.15 (電文の保管 _MT799_n = 本 L/C · Amend に数えない · lcOrigOf と同じ規則)   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)\nA1_ENGINE.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+A1_ENGINE.commit+'/a1_bench.html';\n",
  "   COMPASS 書き込み = compass_write_test v0.3 の手順 (書く前に控え → 変わる欄を見せて確認 → 書く → 読み直して確かめる → 履歴) · 門番 DOC.guardDv */\nconst A1_ENGINE = {commit:'e4ae38a563457765a5ac5780e466e12658c4cd87', sha256:'bd7c5a383af3013542d172c700a8d25d5221e57f2b27a6e9ad4fc2c748312b63', ver:'0.17'};   // v0.49.6.82 (R96J5 · ミツナリ M-152 · M-154 · #20 · #52): a1 v0.17 (L/C 原文の欄 = Amend 46B · 47B を反映した 46A · 47A (lc_req_lib lcSecAmended と同じ) を原文の前に · 反映なし = v0.16 とバイト同じ)   // v0.49.6.80 (R96X5 · ミツナリ M-135 · 決定 #119): a1 v0.16 (L/C 原文の欄 = MT700 + 701 を :27 で 1 つに つなぐ · Amend ラベルなし · MT707 = (Amend n) そのまま)   // v0.49.6.54 (R96D · 決定 #78 D-57 ③ (가)): a1 v0.15 (電文の保管 _MT799_n = 本 L/C · Amend に数えない · lcOrigOf と同じ規則)   // v0.38: a1 v0.14 (Notify = 46A N76 · 受益者証明 N78 · 45A の置き場所 37-Q1 · 番号 37-Q3 · 過去の修正 L4 · 画像 L/C の書き写し 37-Q6)\nA1_ENGINE.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+A1_ENGINE.commit+'/a1_bench.html';\n"
 ],
 [
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.83', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n",
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.82', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n"
 ]
];
const html = h => { let s=require('./r96j7').html(String(h));   /* v0.49.6.84 (R96J7): R96J7 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const manual = m => require('./r96j7').manual(m);   /* v0.49.6.84 (R96J7): m65 → m64 먼저 (R96J6 자체는 使い方 바뀜 0) */
module.exports = {PAIRS, html, manual};
