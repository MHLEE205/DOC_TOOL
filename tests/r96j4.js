/* v0.49.6.79 (R96J4 · ミツナリ M-147 · M-148) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.78 1561d12 와 바이트 같음)
   要件表 「直す」 確認 = L/C 本文だけ (reqNoteCheck) · 字の形合わせ = 本文だけ (lcExpect → lcSpan) · IMG0 = err_log 0 (siDeadlineApply) · 使い方 바뀜 0 (m63 그대로)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.79</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n",
  "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\">\n<title>LEENAI D-00 書類ツール v0.49.6.78</title>\n<link id=\"leenaiFavicon\" rel=\"icon\">\n"
 ],
 [
  "    if(SI_LC_TEXT.indexOf(col)<0||!ctx.lcText||!v) return null;\n    const lt79=lcBody55(ctx.lcText);   /* v0.49.6.79 (R96J4 · M-147): 字の形を合わせる相手 = L/C の本文だけ (判読の頭 · ファイル名 · 頁の印 は L/C 原文ではない) */\n    let ch=false; const out=v.split(/(#|\\n)/).map(seg=>{ if(seg==='#'||seg==='\\n') return seg; const lead=seg.match(/^\\s*/)[0], tail=seg.match(/\\s*$/)[0], core=seg.trim(); const sp=lcSpan(core, lt79); if(sp&&sp!==core){ ch=true; return lead+sp+tail; } return seg; }).join('');\n    return ch?out:v; }\n",
  "    if(SI_LC_TEXT.indexOf(col)<0||!ctx.lcText||!v) return null;\n    let ch=false; const out=v.split(/(#|\\n)/).map(seg=>{ if(seg==='#'||seg==='\\n') return seg; const lead=seg.match(/^\\s*/)[0], tail=seg.match(/\\s*$/)[0], core=seg.trim(); const sp=lcSpan(core, ctx.lcText); if(sp&&sp!==core){ ch=true; return lead+sp+tail; } return seg; }).join('');\n    return ch?out:v; }\n"
 ],
 [
  "    const v=String(note.value||'').trim(); if(!v) return {ok:true, apply:false};\n    const lt=lcEmpty76(lcText)?'':lcBody55(lcText);   /* v0.49.6.79 (R96J4 · ミツナリ M-147 · #20): L/C 原文 = 本文だけ (判読の頭 · ファイル名 (契約番号 · L/C 番号) · 頁の印 に合っても L/C 原文ではない) · 本文なし = 空 (行の引用との照合はそのまま) */\n    const c=reqCompact(v), inLc=(c&&reqCompact(lt).indexOf(c)>=0)||(c&&reqCompact(row.quote).indexOf(c)>=0);\n    return inLc?{ok:true, apply:true}:{ok:false, apply:false, why:V41.NOT_LC}; }\n",
  "    const v=String(note.value||'').trim(); if(!v) return {ok:true, apply:false};\n    const c=reqCompact(v), inLc=(c&&reqCompact(lcText).indexOf(c)>=0)||(c&&reqCompact(row.quote).indexOf(c)>=0);\n    return inLc?{ok:true, apply:true}:{ok:false, apply:false, why:V41.NOT_LC}; }\n"
 ],
 [
  "async function siDeadlineApply(id, res){ const ng={e:''}; await siDeadlineApply0(id, res, ng); try{ await siLineApply71(id, res, ng); }catch(e){} try{ await siBl96Run(id, res, ng); }catch(e){}   /* v0.49.6.46 (R96M): L/C の B/L 要件 (原帳) を sino 1 に */   /* v0.49.6.38 (R93): L/C を読めなかった = 推薦の上に 赤 1 行 (値は 前と同じ · 覚えない) */\n  if(ng.e&&res){ S.siLcNg[id]={e:ng.e, at:res.at}; if(ng.e!==DOC.V49670.IMG0) readNg75('siDeadlineApply', ng.e, {contract:(S.ct[id]||{}).cr49f_sale_contract_no||''}); } else delete S.siLcNg[id]; }   /* v0.49.6.79 (R96J4 · ミツナリ M-148): 画像 L/C の判読に本文なし (IMG0) = 判読の結果で 読み失敗ではない → err_log 0 (赤 1 行は そのまま) */   /* v0.49.6.75 (R96H1 · M-122): 読めなかった = err_log にも */\n/* v0.49.6.46 (R96M · 決定 #105): S/I 推薦 = L/C の要件原帳 (46A の B/L の項目) — 推薦の後 (保存した推薦も) に sino 1 へ L/C の字のまま · L/C 原文 = 推薦が読んだもの (なければ L/C 保管所の原文) */\n",
  "async function siDeadlineApply(id, res){ const ng={e:''}; await siDeadlineApply0(id, res, ng); try{ await siLineApply71(id, res, ng); }catch(e){} try{ await siBl96Run(id, res, ng); }catch(e){}   /* v0.49.6.46 (R96M): L/C の B/L 要件 (原帳) を sino 1 に */   /* v0.49.6.38 (R93): L/C を読めなかった = 推薦の上に 赤 1 行 (値は 前と同じ · 覚えない) */\n  if(ng.e&&res){ S.siLcNg[id]={e:ng.e, at:res.at}; readNg75('siDeadlineApply', ng.e, {contract:(S.ct[id]||{}).cr49f_sale_contract_no||''}); } else delete S.siLcNg[id]; }   /* v0.49.6.75 (R96H1 · M-122): 読めなかった = err_log にも */\n/* v0.49.6.46 (R96M · 決定 #105): S/I 推薦 = L/C の要件原帳 (46A の B/L の項目) — 推薦の後 (保存した推薦も) に sino 1 へ L/C の字のまま · L/C 原文 = 推薦が読んだもの (なければ L/C 保管所の原文) */\n"
 ],
 [
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.79', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n",
  "const CFG = {\n  sys:'D-00', name:'書類ツール', version:'0.49.6.78', date:'2026-12-21',\n  desc:'書類担当の今日の仕事と、ACL・B/L Draft・S/I の確認をまとめたツールです（試験運用中）',   // v0.17 (D1)\n"
 ]
];
const html = h => { let s=require('./r96x5').html(String(h));   /* v0.49.6.80 (R96X5): R96X5 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 = 바뀜 0 (m63 · tool v0.49.6.78 그대로 · 화면 문구 바뀜 0) */
const manual = m => require('./r96x5').manual(m);   /* v0.49.6.81 (R96L1): m64 → m63 먼저 */
module.exports = {PAIRS, html, manual};
