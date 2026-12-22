/* v0.49.6.95 (R99N · 형님 #128 · 미츠나리 M-202) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.94 47be111 와 바이트 같음)
   엔진 고정 판 올림 = ACL_ENGINE acl_bench v0.31 · FD_ENGINE fd_bench v0.11 (CONTRACT_SEND 6b59dab · L/C 「… LICENCE NO. A … OR … NO. B」 = OR 묶음 어느 하나) · 판 · 使い方 그대로 (m72 · 화면 글 바뀜 0)
   node r99n.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99n.js = 옛 판 (47be111) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.95</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.94</title>"
 ],
 [
  "const ACL_ENGINE = {commit:'6b59dabb40a424da8d1166a8fb7ad5333d5e3ee9', sha256:'45119dfdc3c31b7cabe9d6aa55dcfaf6cd9496fa053cd4948a5b50db3aac44c6', ver:'0.31'};   /* v0.49.6.95 (R99N · M-202 · #128): エンジン v0.31 (L/C 「… LICENCE NO. A … OR … NO. B」 = 番号の OR の束 · acl:id_il · bl:id_hsil = どれか 1 つ · 束でない = v0.30 と同じ) */   ",
  "const ACL_ENGINE = {commit:'b4ae718c74a6669dfe0af9378f0d699f44fc9d9b', sha256:'824cfbe9cdb172b0340a47e104178e79bf2717213851e5fd717d3dc2b861d544', ver:'0.30'};   "
 ],
 [
  "const FD_ENGINE = {commit:'6b59dabb40a424da8d1166a8fb7ad5333d5e3ee9', sha256:'bf8a8a8998c074fdd66b743419bfd702e4cb780570be95ad690eb33ef44dd547', ver:'0.11'};   // v0.49.6.95 (R99N · M-202 · #128): fd_bench v0.11 (fd:iv:47a = L/C の OR の束 どれか 1 つ · 束でない = v0.10 と同じ)   ",
  "const FD_ENGINE = {commit:'b18b66a256246a0ccb64af28c1663ff254b39f47', sha256:'33536bafb675d47e9587e2f9f5972a5571cdcf8aca757920e9bc84485f513649', ver:'0.10'};   "
 ],
 [
  "sys:'D-00', name:'書類ツール', version:'0.49.6.95', date:'2026-12-23',",
  "sys:'D-00', name:'書類ツール', version:'0.49.6.94', date:'2026-12-23',"
 ]
];
const html = h => { let s=require('./r99o').html(String(h));   /* v0.49.6.96 (R99O): R99O 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 = 이번 라운드 그대로 (m72) */
const manual = m => require('./r99o').manual(m);   /* v0.49.6.96 (R99O): m73 → m72 */
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99n_test');
