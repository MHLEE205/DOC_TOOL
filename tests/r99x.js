/* v0.49.6.102 (R99X · ミツナリ M-223 · M-221) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (되돌리면 v0.49.6.101 5386284 와 바이트 같음)
   ミツナリ確認 · S/I 確認 の error no_reqs (L/C の要件 0) = 未確認 「…目で確認（もう一度依頼しても同じです）」 (psState · scState 1 行ずつ · V99X) · 판 · 使い方 m79 → m78 (5386284 의 manual.json 그대로)
   node r99x.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99x_test.js = 옛 판 (5386284) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.102</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.101</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.102', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.101', date:'2026-12-23',"
 ],
 [
  "  /* v0.49.6.102 (R99X · ミツナリ M-223 · M-221 · #20): L/C の要件 (45A · 46A · 47A) が 0 (エンジン error no_reqs · AI に出さない) = 未確認 (OK にしない · 赤のまま) — もう一度依頼しても同じなので 「もう一度依頼してください」 は付けない · 目で確認 (表示だけ) */\n  const V99X = { NO_REQS:'{h}: 未確認 — L/C の要件（45A · 46A · 47A）を読み取れませんでした — L/C 原文と書類を目で確認（もう一度依頼しても同じです）' };\n  /* 状態 — res = 結果 JSON · fd = 今の FD ファイル · req = この画面の待っている依頼 {t0, hm} · now (ms) → {st, line} */\n  function psState(",
  "  /* 状態 — res = 結果 JSON · fd = 今の FD ファイル · req = この画面の待っている依頼 {t0, hm} · now (ms) → {st, line} */\n  function psState("
 ],
 [
  "    if(res.error==='no_lc'&&!(res.items||[]).length) return {st:'err', line:V49681.PS_LINE.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.81 (R96L1 · ミツナリ M-151 · M-109 · #20 · R93): L/C の原文 (_READ/_text) が無い = 未確認 (OK にしない · 「もう一度」 だけにしない) */\n    if(res.error==='no_reqs'&&!(res.items||[]).length) return {st:'err', line:V99X.NO_REQS.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.102 (R99X · M-223) */\n",
  "    if(res.error==='no_lc'&&!(res.items||[]).length) return {st:'err', line:V49681.PS_LINE.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.81 (R96L1 · ミツナリ M-151 · M-109 · #20 · R93): L/C の原文 (_READ/_text) が無い = 未確認 (OK にしない · 「もう一度」 だけにしない) */\n"
 ],
 [
  "    if(res.error==='no_lc'&&!(res.items||[]).length) return {st:'err', line:V49681.PS_LINE.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.81 (R96L1 · ミツナリ M-151 · M-109 · #20 · R93) */\n    if(res.error==='no_reqs'&&!(res.items||[]).length) return {st:'err', line:V99X.NO_REQS.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.102 (R99X · M-223) */\n",
  "    if(res.error==='no_lc'&&!(res.items||[]).length) return {st:'err', line:V49681.PS_LINE.replace('{h}', V.NONE.split(':')[0])};   /* v0.49.6.81 (R96L1 · ミツナリ M-151 · M-109 · #20 · R93) */\n"
 ],
 [
  "  return {/* v0.49.6.102 */ V99X, /* v0.49.6.101 */ V99U,",
  "  return {/* v0.49.6.101 */ V99U,"
 ]
];
const html = h => { let s=require('./r99z').html(String(h));   /* v0.49.6.103 (R99Z): R99Z 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m79 (tool v0.49.6.102) → m78 (v0.49.6.101 5386284 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99z').manual(m0);   /* v0.49.6.103 (R99Z): m80 → m79 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','5386284:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m79'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m79') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99x_test');
