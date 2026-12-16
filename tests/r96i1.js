/* v0.49.6.45 (R96I1) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   FD_ENGINE fd_bench v0.9 → v0.10 · 판 0.49.6.44 → 0.49.6.45 (함수 바뀜 0)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
  ["<title>LEENAI D-00 書類ツール v0.49.6.45</title>", "<title>LEENAI D-00 書類ツール v0.49.6.44</title>"],
  ["const FD_ENGINE = {commit:'b18b66a256246a0ccb64af28c1663ff254b39f47', sha256:'33536bafb675d47e9587e2f9f5972a5571cdcf8aca757920e9bc84485f513649', ver:'0.10'};   // v0.49.6.45 (R96I1 · ミツナリ M-10 · M-13): fd_bench v0.10 (ICC の版 = 同じ年の別の書き方 = 相違 · insPicks / insAis = 保険のファイル (_IP) と TO BANK の両方 (試験画面) · insPick 1 つ = v0.9 と同じ = この TOOL の保険 AI の頁は今まで通り)   // v0.49.6.44",
   "const FD_ENGINE = {commit:'ff7b2102fbc8be108efb0960b1922478c46d5b4d', sha256:'62b7e60ced56a035db44a3f4944e66399a4e09e020b32c7efb8d0c35e4535d95', ver:'0.9'};   // v0.49.6.44"],
  ["  sys:'D-00', name:'書類ツール', version:'0.49.6.45', date:'2026-12-16',", "  sys:'D-00', name:'書類ツール', version:'0.49.6.44', date:'2026-12-16',"]];
const html = h => { let s=require('./r96m').html(String(h));   /* v0.49.6.46 (R96M): R96M 바뀜 먼저 되돌림 */ PAIRS.forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const fn = src => typeof src!=='string'?src:html(src);
module.exports = {PAIRS, html, fn};
