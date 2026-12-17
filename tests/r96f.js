/* v0.49.6.48 (R96F) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   결정 #83 D-66 (가) · #85 D-68 (가) · REQ-26: 訂正電文 (MT799) 読み失敗の後の 読み直し (lc799Retry48 · AI 0) · L/C タブ 「L/C を読み取る」 (lcReadNow を呼ぶ所 · lcReadClick48) · V87.NONE · lcAfterSave の文 · 판 0.49.6.47 → 0.49.6.48 (쓰기 함수 바뀜 0)
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.48</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.47</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.48', date:'2026-12-17',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.47', date:'2026-12-16',"
 ],
 [
  "NONE:'L/C がまだ読み取られていません — 契約の L/C タブで「L/C を読み取る」を押してください（L/C の PDF がまだ無い時は 保存の入口へ）',",
  "NONE:'L/C がまだ読み取られていません — 保存の入口から L/C を入れてください',"
 ],
 [
  "  /* v0.49.6.48 (R96F · 決定 #83 D-66 (ア) · #85 D-68 (ア) · REQ-26): 訂正電文 (MT799) を読めなかった警告 (_READ の correction_warn · 「電文を読めない（…）」) = もう一度 反映する (AI 0 · 反映 = lc799Apply の :59 · :50 の名前の綴りだけ · #78)\n     同じ契約 1 分に 1 回 (RETRY_MS) · また読めない = 警告そのまま + 赤 1 行 (作った値 0) · 「L/C を読み取る」 = 保管した L/C · _READ なし (lcReadNow · 保存の入口と同じ道 · 押した時だけ AI) */\n  const V49648 = { RETRY_MS:60000, FAIL:'訂正電文を読めませんでした — もう一度', AGAIN:'もう一度読む', BUSY:'訂正電文（MT799）を読み直しています…',\n    READ_BTN:'L/C を読み取る', READ_NOTE:'L/C がまだ読み取られていません — 「L/C を読み取る」を押してください（AI が L/C を読みます · 1 回）', READ_BUSY:'L/C を読み取っています…',\n    READ_NG:'L/C を読めませんでした（{e}）— もう一度「L/C を読み取る」を押してください', READ_OK:'L/C を読み取りました（v{v}）', NOKEY:'Anthropic API キーが未保存です — ⚙ 設定でキーを保存してから「L/C を読み取る」を押してください' };\n  /* _READ の判 → 読めなかった訂正電文の ファイル名 [] (V4928.W_ERR の頭 「電文を読めない（」 で始まる警告だけ · 形が違う等の警告は入れない) */\n  function lc799ReadFail(r){ const head=V4928.W_ERR.split('{e}')[0], W=(r&&Array.isArray(r.correction_warn))?r.correction_warn:[]; return W.filter(w=>w&&typeof w.why==='string'&&w.why.indexOf(head)===0).map(w=>String(w.file||'')); }\n  /* 古紙/LC/{年} の名前 → その契約の 訂正電文 (MT799) の名前 [] */\n  function lc799Files48(names, ct){ const C=up(ct); return (names||[]).filter(n=>(String(n).match(V4928.FILE_RE)||[])[1]===C); }\n  /* 前に試した時刻 (ms) → もう一度試してよいか (1 分あける) */\n  function lc799Due48(last, now){ return !last||(+now)-(+last)>=V49648.RETRY_MS; }\n  return {/* v0.49.6.48 */ V49648, lc799ReadFail, lc799Files48, lc799Due48, /* v0.49.6.47 */ V49647, ivSiCo47, pickIvSi,",
  "  return {/* v0.49.6.47 */ V49647, ivSiCo47, pickIvSi,"
 ],
 [
  "say('L/C を読めません: '+e.message+' — 保存はしました（もう一度: 契約の L/C タブ 「L/C を読み取る」）'); } }   /* v0.49.6.48 (R96F · #85): 「推薦を作る」 は _READ を作らない */",
  "say('L/C を読めません: '+e.message+' — 保存はしました（もう一度: 契約の S/I 「推薦を作る」）'); } }"
 ],
 [
  "/* v0.49.6.48 (R96F · 決定 #83 D-66 (ア) · REQ-26): 訂正電文 (MT799) を読めなかった後に もう一度 反映する — 契約を開いた時 · L/C タブ (同じ契約 1 分に 1 回 · 「もう一度読む」 = すぐ)\n   条件 = 古紙/LC/{年} にその契約の _MT799_n.pdf がある + _READ がある + _READ の correction_warn に 「電文を読めない」 → lcCorrectNow (AI 0 · lcCorrectNow · spPut は そのまま)\n   読めた = 反映 + 警告を消す (lc799Apply) · また読めない = 警告そのまま + 赤 1 行 · _READ を読めない = 何も言わない (次に開いた時) */\nS.lc799={}; S.lcRd={};\nfunction lc799NamesOf48(no){ const c=Object.values(S.ct).find(x=>DOC.up(x.cr49f_sale_contract_no)===DOC.up(no)), y=c?ctLcYear(c):DOC.lcYear(no), L=S.lcOrigY&&S.lcOrigY[y]; return L===undefined?undefined:DOC.lc799Files48(L, no); }\nfunction lc799Paint48(c, end){ if(S.view!=='ct'||!S.cur||S.cur.type!=='ct') return; const ct=S.ct[S.cur.id]; if(!ct||DOC.up(ct.cr49f_sale_contract_no)!==c) return;\n  if(S.curTab==='lc') renderCt(); else if(end&&S.curTab==='si'&&$('dtReqBox')) reqAfter(S.cur.id); }\nasync function lc799Retry48(no, force){ const c=DOC.up(no), st=S.lc799[c]=S.lc799[c]||{}; if(st.busy) return st; if(!force&&!DOC.lc799Due48(st.at, Date.now())) return st;\n  const names=lc799NamesOf48(c); if(!names||!names.length||!(lcReadOf81(c)||[]).length) return st;\n  st.busy=true; st.at=Date.now(); lc799Paint48(c, false); let bad=null;\n  try{ const t=await spText(DOC.V36.READ_DIR+'/'+c+'.json'); bad=t?DOC.lc799ReadFail(JSON.parse(String(t).replace(/^\\uFEFF/,''))):[];\n    if(!bad.length){ st.fail=false; st.err=''; return st; }\n    const R=await lcCorrectNow(c), still=DOC.lc799ReadFail({correction_warn:R.warn||[]});\n    st.fail=still.length>0; st.err=st.fail?(((R.warn||[]).find(w=>still.indexOf(String(w.file||''))>=0)||{}).why||''):'';\n    st.warn=(R.warn||[]).filter(w=>still.indexOf(String(w.file||''))<0).map(w=>w.why); if(!st.fail){ st.done=R.applied||[]; Object.keys(S.ct).forEach(id=>{ if(DOC.up(S.ct[id].cr49f_sale_contract_no)===c) S.lcJ[id]=undefined; }); } }\n  catch(e){ if(bad&&bad.length){ st.fail=true; st.err=String(e.message||e).replace(/\\s+/g,' ').slice(0,80); } }\n  finally{ st.busy=false; lc799Paint48(c, true); }\n  return st; }\nfunction lc799Html48(r){ const st=S.lc799[DOC.up(r.ct)], V=DOC.V49648, W=DOC.V4928; if(!st) return '';\n  if(st.busy) return '<div class=\"dt-note\" id=\"dtLc79948\">'+esc(V.BUSY)+'</div>';\n  if(st.fail) return '<div class=\"av-concl av-ng\" id=\"dtLc79948\">'+esc(V.FAIL)+(st.err?' <span class=\"dt-note\">（'+esc(st.err)+'）</span>':'')+' <button class=\"dt-btn ghost sm\" data-lc79948=\"'+esc(DOC.up(r.ct))+'\">'+esc(V.AGAIN)+'</button></div>';\n  if(st.done&&st.done.length) return '<div class=\"dt-note\" id=\"dtLc79948\">'+esc(W.DONE.replace('{t}',st.done.map(x=>':'+x.tag+' '+x.from+' → '+x.to).join(' · ')))+'</div>';\n  if(st.done&&st.warn&&st.warn.length) return '<div class=\"av-note v495-w\" id=\"dtLc79948\">'+esc(W.WARN+'（'+st.warn.join(' · ')+'）')+'</div>';   /* 読めたが 形が違う等 = 黄 (lc799After と同じ) */\n  if(st.done) return '<div class=\"dt-note\" id=\"dtLc79948\">'+esc(W.SAME)+'</div>';\n  return ''; }\n/* v0.49.6.48 (R96F · 決定 #85 D-68 (ア)): L/C タブ 「L/C を読み取る」 — 古紙/LC/{年} に本 L/C の PDF があり _READ がない契約 → lcReadNow (保存の入口 lcAfterSave と同じ道 · 同じ門番 · 押した時だけ AI) · 押している間 = 押せない */\nfunction lcReadNeed48(r){ const c=DOC.up(r.ct), rd=lcReadOf81(c), o=lcOrigFor(c); return r.cells.lc.s!=='na'&&rd!==undefined&&!rd.length&&!!(o&&o.length); }\nfunction lcReadHtml48(r){ const c=DOC.up(r.ct), st=S.lcRd[c]||{}, V=DOC.V49648;\n  if(!lcReadNeed48(r)) return st.ok?'<div class=\"dt-note\" id=\"dtLcRead48\">'+esc(V.READ_OK.replace('{v}',st.ok))+'</div>':'';\n  const msg=st.busy?V.READ_BUSY+(st.msg?' — '+st.msg:''):st.err?V.READ_NG.replace('{e}',st.err):st.nokey?V.NOKEY:V.READ_NOTE;\n  return '<div class=\"'+(st.busy?'dt-note':'av-concl av-ng')+'\" id=\"dtLcRead48\">'+esc(msg)+'</div><div class=\"dt-actions\"><button class=\"dt-btn\" data-lcread48=\"'+esc(r.id)+'\"'+(st.busy?' disabled':'')+'>'+esc(V.READ_BTN)+'</button></div>'; }\nasync function lcReadClick48(id, btn){ const ct=S.ct[id]; if(!ct) return; const c=DOC.up(ct.cr49f_sale_contract_no), st=S.lcRd[c]=S.lcRd[c]||{}; if(st.busy) return; if(btn) btn.disabled=true;\n  const paint=()=>{ if(S.view==='ct'&&S.cur&&S.cur.id===id&&S.curTab==='lc') renderCt(); };\n  if(!lsGet(LS.apikey,'')){ st.nokey=true; paint(); return; } st.nokey=false; st.busy=true; st.err=''; st.msg=''; paint();\n  try{ const R=await lcReadNow(c, m=>{ st.msg=String(m||''); const el=$('dtLcRead48'); if(el) el.textContent=DOC.V49648.READ_BUSY+(st.msg?' — '+st.msg:''); });\n    st.ok=String(R.rec&&R.rec.version||''); S.lcFiles=null; await loadLcFiles().catch(()=>{}); S.lcJ[id]=undefined; S.req[c]=undefined; S.reqList=null; S.siRec[id]=undefined; }\n  catch(e){ st.err=String(e.message||e).replace(/\\s+/g,' ').slice(0,120); }\n  finally{ st.busy=false; paint(); } }\nfunction lcTabBind48(r){ const b=$('dtCtBody'); if(!b) return;\n  b.querySelectorAll('[data-lcread48]').forEach(x=>{ x.onclick=()=>lcReadClick48(x.dataset.lcread48, x); });\n  b.querySelectorAll('[data-lc79948]').forEach(x=>{ x.onclick=()=>{ x.disabled=true; lc799Retry48(x.dataset.lc79948, true).catch(()=>{}); }; }); }\nasync function lcCtId(no){",
  "async function lcCtId(no){"
 ],
 [
  "if(S.curTab==='lc') h=box('<div class=\"dt-h\">L/C</div>'+statusLine(r.cells.lc)+lc799Html48(r)+lcReadHtml48(r)+",
  "if(S.curTab==='lc') h=box('<div class=\"dt-h\">L/C</div>'+statusLine(r.cells.lc)+"
 ],
 [
  "  if(S.curTab==='lc'&&r.cells.lc.s==='done'&&S.lcJ[r.id]===undefined) lcSumLoad(r.id);   // v0.17 (F6)\n  if(S.curTab==='lc'){ lcTabBind48(r); lc799Retry48(r.ct).catch(()=>{}); }   /* v0.49.6.48 (R96F · #83 · #85): 「L/C を読み取る」 · 訂正電文の読み直し */\n",
  "  if(S.curTab==='lc'&&r.cells.lc.s==='done'&&S.lcJ[r.id]===undefined) lcSumLoad(r.id);   // v0.17 (F6)\n"
 ],
 [
  "  const t1=perfNow(); renderCt(); S.perf={ct:id, render:Math.round(perfNow()-t1), total:Math.round(perfNow()-t0)};\n  lc799Retry48(r.ct).catch(()=>{});   /* v0.49.6.48 (R96F · 決定 #83): 読めなかった訂正電文 (MT799) を もう一度 (1 分に 1 回 · AI 0) */\n",
  "  const t1=perfNow(); renderCt(); S.perf={ct:id, render:Math.round(perfNow()-t1), total:Math.round(perfNow()-t0)};\n"
 ],
 [
  "const buf=await r.arrayBuffer(), pages=await readPdfBytes(buf), plain=pages.map(p=>(p.items||[]).map(i=>i.s).join(' ')).join('\\n'), ex=await lcExactText({bytes:buf, name:f.name}); out.push({file:f.name, text:ex||plain}); }   /* v0.49.6.48 (R96F · 決定 #103 既定の規則): 「0」 が画像の銀行の様式 (SMBC の通知) = a1_bench の 0 復元の文字 (保存の入口 lcExactText と同じ) · 復元できない = 前と同じ文字 */",
  "const pages=await readPdfBytes(await r.arrayBuffer()); out.push({file:f.name, text:pages.map(p=>(p.items||[]).map(i=>i.s).join(' ')).join('\\n')}); }"
 ]
];
/* v0.49.6.48 (R96F): m37 の 4-1 (訂正電文の読み直し · 「L/C を読み取る」 2 行 · 題 · keys 4) · 6 章 (まだ読み取られていません の文) を m36 の形に戻す */
const r96fM=m=>{ const j=JSON.parse(JSON.stringify(require('./r96n').manual(m)));   /* v0.49.6.49 (R96N): m38 → m37 먼저 */ if(j.version!=='m37') return j; j.version='m36'; j.tool='v0.49.6.46'; j.date='2026-12-16';
  j.sections.forEach(x=>{ if(String(x.id)==='4-1'){ x.title=x.title.replace(' · L/C を読み取る',''); const t=['L','Cを読み取る','まだ読み取られていません','もう一度読む']; if(JSON.stringify(x.keys.slice(-4))===JSON.stringify(t)) x.keys=x.keys.slice(0,-4);
      x.md=x.md.split('\n').filter(l=>!/^- 黄色「訂正電文あり — 原文を確認（電文を読めない（…））」/.test(l)&&!/^- L\/C タブの 赤「L\/C がまだ読み取られていません」と「L\/C を読み取る」ボタン/.test(l)).join('\n'); }
    if(String(x.id)==='6') x.md=x.md.split('「L/C がまだ読み取られていません — 契約の L/C タブで「L/C を読み取る」を押してください（L/C の PDF がまだ無い時は 保存の入口へ）」（赤）').join('「L/C がまだ読み取られていません — 保存の入口から L/C を入れてください」（赤）').split('検査はしていません。L/C が保管されていれば 契約の L/C タブの「L/C を読み取る」を押してください（4-1）。').join('検査はしていません。').split('（少し待ってもう一度 · または L/C を読み取ってから）').join('（少し待ってもう一度 · または L/C を入れてから）'); });
  return j; };
const html = h => { let s=require('./r96n').html(String(h));   /* v0.49.6.49 (R96N): R96N 바뀜 먼저 되돌림 */ PAIRS.forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const fn = src => typeof src!=='string'?src:html(src);
module.exports = {PAIRS, html, fn, manual:r96fM};
