/* v0.49.6.70 (R96E1) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   미츠나리 M-57 (R96E 결정 필요 1 (가)+(다)) · 결정 #52 · #20 · R93: S/I 推薦 前回 (같은 은행) 길도 L/C 본문 0 = 줄 대조 안 함 + 빨간 1 줄 (siLines71 · V49670 · siLineApply71) · 画像 L/C = lcImageText 본문 (siLcCtx imgNo)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.70</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.69</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.70', date:'2026-12-18',\n",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.69', date:'2026-12-18',\n"
 ],
 [
  "    if(!tt&&!an71(lcBody55(raw))){ r.skip='nolc'; r.body0=true; return r; }   /* v0.49.6.55 (R96E): 直前 S/I の道 = L/C の本文がある時だけ (画像 L/C を読めず 判読の頭 · 書類の名前 · 頁の印 だけ = 照合しない · 前と同じ) · v0.49.6.70 (R96E1 · M-57): 前回 (同じ銀行) の道も同じ (行を外さない · body0 = 推薦の上に 赤 1 行) */\n",
  "    if(alt&&!an71(lcBody55(raw))){ r.skip='nolc'; return r; }   /* v0.49.6.55 (R96E): 直前 S/I の道 = L/C の本文がある時だけ (画像 L/C を読めず 判読の頭 · 書類の名前 · 頁の印 だけ = 照合しない · 前と同じ) */\n"
 ],
 [
  "return s.replace(V71.PAGE,'').replace(/^[ \\t]*={3}[ \\t]*[^\\n]*?\\.pdf[ \\t]*={3}[ \\t]*$/gim,''); }\n  /* v0.49.6.70 (R96E1 · 미츠나리 M-57 · 決定 #52 · #20 · R93): 画像 L/C の判読に本文がない = 行の照合をしない理由 (推薦の上の 赤 1 行 = R93 の 「L/C を読めなかったので …」 の形) */\n  const V49670 = { IMG0:'画像の L/C の字を読み取れていません' };\n",
  "return s.replace(V71.PAGE,'').replace(/^[ \\t]*={3}[ \\t]*[^\\n]*?\\.pdf[ \\t]*={3}[ \\t]*$/gim,''); }\n"
 ],
 [
  "  return {/* v0.49.6.70 */ V49670, /* v0.49.6.69 */ V49669, ng69, ",
  "  return {/* v0.49.6.69 */ V49669, ng69, "
 ],
 [
  "const lcText=await lcTextOf(L.lc).catch(()=>''); if(ng&&lcTextNg38(L.lc)) ng.e='L/C 原文'; const x={lc:L.lc, lcText, lc42:DOC.lc42(L.lc)}; if(imgNo){ const t=await lcImageText(imgNo).catch(()=>''); x.lcImg=DOC.an71(DOC.lcBody55(t))?t:''; } return x; }catch(e){ if(ng) ng.e=String((e&&e.message)||e); return null; } }   /* v0.49.6.70 (R96E1 · M-57): imgNo (画像 L/C の契約番号 · 行の照合だけが渡す) = 判読の本文 (lcImageText · 通知書の形) があれば lcImg (なければ '' · ほかの呼び手 = 前と同じ) */",
  "const lcText=await lcTextOf(L.lc).catch(()=>''); if(ng&&lcTextNg38(L.lc)) ng.e='L/C 原文'; return {lc:L.lc, lcText, lc42:DOC.lc42(L.lc)}; }catch(e){ if(ng) ng.e=String((e&&e.message)||e); return null; } }"
 ],
 [
  "async function siLcCtx(id, ng, imgNo){",
  "async function siLcCtx(id, ng){"
 ],
 [
  "  if(!tt){ lcText=(res.learnCtx&&res.learnCtx.raw)||''; if(!lcText){ const x=await siLcCtx(id, ng, res.lc&&res.lc.image?res.no:''); lcText=(x&&(x.lcImg||x.lcText))||''; } if(/^\\s*\\{/.test(lcText)) lcText=''; }   /* v0.49.6.70 (R96E1 · M-57): 画像 L/C = 判読の本文 (あれば) で照合 */\n",
  "  if(!tt){ lcText=(res.learnCtx&&res.learnCtx.raw)||''; if(!lcText){ const x=await siLcCtx(id, ng); lcText=(x&&x.lcText)||''; } if(/^\\s*\\{/.test(lcText)) lcText=''; }\n"
 ],
 [
  "  await siMaxLoad(); const r=DOC.siLines71(res, {lcText}); if(r&&r.body0&&ng&&!ng.e) ng.e=DOC.V49670.IMG0; return r; }   /* v0.49.6.70 (R96E1 · M-57 · R93): L/C の本文なし = 行を外さない + 推薦の上に 赤 1 行 (値は 前と同じ) */\n",
  "  await siMaxLoad(); return DOC.siLines71(res, {lcText}); }\n"
 ]
];
const html = h => { let s=require('./r96n1b').html(String(h));   /* v0.49.6.71 (R96N1): R96N1 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m58 (tool v0.49.6.70) → m57 (v0.49.6.69 af673e7 の manual.json そのまま) */
const r96e1M = m => { m=require('./r96n1b').manual(m);   /* v0.49.6.71 (R96N1): m59 → m58 먼저 */ if(!m||m.version!=='m58') return m; const cp=require('child_process'), path=require('path'); return JSON.parse(cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','af673e7:manual/manual.json'],{maxBuffer:1<<26}).toString()); };
module.exports = {PAIRS, html, manual:r96e1M};
