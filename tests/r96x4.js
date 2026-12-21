/* v0.49.6.74 (R96X4 · ミツナリ M-94) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.73 9c6b417 와 바이트 같음)
   L/C 読み取りの部品 LC_LIB 固定 = lc_read 1.5 (7f78045 · 1.4 の後ろに足しただけ) · 版の文字
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.74</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.73</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n"
 ],
 [
  "/* ══════════ v0.36 (N67 · N67-a): L/C · Amend — 契約 → 古紙/LC/2026 → 読む (lc_read_one と同じ) → S/I ══════════ */\nconst LC_LIB = {commit:'7f78045aa7a05c74bae62d1adf83867439b19164', path:'tools/lc_read_lib.mjs', sha256:'41c2aeafe8bd887521a5d5ffeb44b2198b8b3120622c3fabf615f0ae80f82245', ver:'1.5'};   /* v0.49.6.74 (R96X4 · ミツナリ M-94): lc_read 1.5 に固定 (1.4 のファイルの後ろに 足しただけ · この TOOL が使う関数 · LC_READ_VER 1.4 = バイト同じ · 判定 変化 0) */   /* v0.49.6.8 (R48 · D-28 4): lc_read 1.4 — 日付 DD.MM.YYYY (日が先) · redate */   /* v0.49.5.5 (R32W2): lc_read 1.3 — 合わせ直しで 直した欄の 要件の行 · 条項 も一緒 · remergeCheck (書類ツールの判読 mergeRecords は 1.2 と同じ) */   /* v0.49.5.4 (R32): lc_read 1.2 — Amend の元のタグ (:31D: REPLACE …) も反映 · 反映できない欄 amend_unapplied */   // CONTRACT_SEND の lc_read (L/C 保管所の整理) をそのまま\nLC_LIB.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+LC_LIB.commit+'/'+LC_LIB.path;\n",
  "/* ══════════ v0.36 (N67 · N67-a): L/C · Amend — 契約 → 古紙/LC/2026 → 読む (lc_read_one と同じ) → S/I ══════════ */\nconst LC_LIB = {commit:'24c66b627ccd7a776dc75c7990ebb9ed989437fc', path:'tools/lc_read_lib.mjs', sha256:'9ab2322df37e88dfdade17fbfbffef453241578200b3f7c30609f03ae4108c26', ver:'1.4'};   /* v0.49.6.8 (R48 · D-28 4): lc_read 1.4 — 日付 DD.MM.YYYY (日が先) · redate */   /* v0.49.5.5 (R32W2): lc_read 1.3 — 合わせ直しで 直した欄の 要件の行 · 条項 も一緒 · remergeCheck (書類ツールの判読 mergeRecords は 1.2 と同じ) */   /* v0.49.5.4 (R32): lc_read 1.2 — Amend の元のタグ (:31D: REPLACE …) も反映 · 反映できない欄 amend_unapplied */   // CONTRACT_SEND の lc_read (L/C 保管所の整理) をそのまま\nLC_LIB.url='https://raw.githubusercontent.com/MHLEE205/CONTRACT_SEND/'+LC_LIB.commit+'/'+LC_LIB.path;\n"
 ],
 [
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.74', date:'2026-12-18',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n",
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.73', date:'2026-12-18',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n"
 ]
];
const html = h => { let s=require('./r96h1').html(String(h));   /* v0.49.6.75 (R96H1): R96H1 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 = 그대로 (직원 화면 바뀜 0) */
const manual = m => require('./r96h1').manual(m);   /* v0.49.6.75 (R96H1): m60 → m59 */
module.exports = {PAIRS, html, manual};
