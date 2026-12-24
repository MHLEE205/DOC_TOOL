/* v0.49.6.108 (R99ZG · ミツナリ M-245 · #52) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.107 cbe2718 과 바이트 같음)
   B/L チェックの S/I の行 — lcChk (「？ L/C 原文を確認」) 줄도 要目視 n 에 셈 (✓ 수에서 뺌) · 판 · 使い方 m83 → m82 (cbe2718 의 manual.json 그대로)
   node r99zg.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99zg_test.js = 옛 판 (cbe2718) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.108</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.107</title>"
 ],
 [
  "    const ng=res.filter(r=>r.ok===false), rv=res.filter(r=>r.rv99ZF||r.lcChk).length, o={items:res, n:res.length, ok:res.length-ng.length-rv, ng:ng.length}; if(rv) o.rv=rv; return o; }   /* v0.49.6.107 (R99ZF): 要目視 = ✓ にも ✗ にも数えない · v0.49.6.108 (R99ZG · M-245): L/C 原文を確認 (lcChk) の「？」行も 要目視 (B/L の blkRun と同じく ✓ に数えない) */",
  "    const ng=res.filter(r=>r.ok===false), rv=res.filter(r=>r.rv99ZF).length, o={items:res, n:res.length, ok:res.length-ng.length-rv, ng:ng.length}; if(rv) o.rv=rv; return o; }   /* v0.49.6.107 (R99ZF): 要目視 = ✓ にも ✗ にも数えない */"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.108', date:'2026-12-24',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.107', date:'2026-12-24',"
 ]
];
const html = h => { let s=require('./r99zh').html(String(h));   /* v0.49.6.109 (R99ZH): R99ZH 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m83 (tool v0.49.6.108) → m82 (v0.49.6.107 cbe2718 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99zh').manual(m0);   /* v0.49.6.109 (R99ZH): m84 → m83 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','cbe2718:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m83'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m83') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99zg_test');
