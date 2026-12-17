/* v0.49.6.52 (R96O1) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   M-39 · M-38 · #52: L/C 要点 옛 표시 3 개 — reqExpJa (32B 2 번 · DUPLICATE · TRIPLICATE · NON-NEGOTIABLE · 2/3) · tolJa (39A 許容 · [object Object] 0) · lcPoints 47A (日本語の要約 없음 = 原文 + 「（原文）」) · 판 0.49.6.51 → 0.49.6.52
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "    if(o.currency&&o.number!=null) out.push(o.currency+' '+Number(o.number).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2}));\n    if(o.text){ const tm=String(o.text).replace(/\\s+/g,' ').trim().match(/^([A-Z]{3}) ?([\\d,]+(?:\\.\\d*)?)$/);   /* v0.49.6.52 (R96O1 · M-39): 金額の原文が 通貨 + 数 と同じ = 2 回出さない (違う時だけ原文も) */\n      if(!(o.currency&&o.number!=null&&tm&&tm[1]===o.currency&&Number(tm[2].replace(/,/g,''))===Number(o.number))) out.push(String(o.text)); } else if(o.any_japan) out.push('日本の港（どこでも）');",
  "    if(o.currency&&o.number!=null) out.push(o.currency+' '+Number(o.number).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2}));\n    if(o.text) out.push(String(o.text)); else if(o.any_japan) out.push('日本の港（どこでも）');"
 ],
 [
  "    if(o.original!=null) out.push('原本 '+o.original+(o.set_of!=null&&!o.full_set?'/'+o.set_of:'')); V474.CNT_RAW.forEach(([k,w])=>{ if(o[k]!=null) out.push(w+' '+o[k]); });   /* v0.49.6.52 (R96O1 · M-39): 2/3 · DUPLICATE · TRIPLICATE · NON-NEGOTIABLE = L/C 原文の語のまま */\n    if(o.copy!=null) out.push('写し '+o.copy);",
  "    if(o.original!=null) out.push('原本 '+o.original); if(o.copy!=null) out.push('写し '+o.copy);"
 ],
 [
  "    PLACED:'置いた書類: {f} — {r}',\n    /* v0.49.6.52 (R96O1 · M-39): 通数の語 (L/C 原文のまま) · 47A に日本語の要約が無い行 = 原文 + 印 */\n    CNT_RAW:[['duplicate','DUPLICATE'],['triplicate','TRIPLICATE'],['quadruplicate','QUADRUPLICATE'],['non_negotiable','NON-NEGOTIABLE']], P_ORIG:'（原文）', P_ORIG_MAX:120 };",
  "    PLACED:'置いた書類: {f} — {r}' };"
 ],
 [
  "  /* v0.49.6.52 (R96O1 · M-39): 39A 許容 (文字 · {text, pct}) → 「±n%」 「+a% / −b%」 · 形が読めない = 39A 原文のまま (推測 0 · [object Object] 0) */\n  function tolJa(v){ let s=v&&typeof v==='object'?(v.text!=null&&String(v.text).trim()?String(v.text):(v.pct!=null?v.pct+'/'+v.pct:'')):String(v==null?'':v); s=s.replace(/\\s+/g,' ').trim();\n    const m=s.match(/^0*(\\d+(?:\\.\\d+)?) ?\\/ ?0*(\\d+(?:\\.\\d+)?)$/)||s.match(/^0*(\\d+(?:\\.\\d+)?) ?% ?MORE OR 0*(\\d+(?:\\.\\d+)?) ?% ?LESS$/i);\n    return m?(m[1]===m[2]?'±'+m[1]+'%':'+'+m[1]+'% / −'+m[2]+'%'):s; }\n  /* この L/C の要点 (10 行ほど) — 書類別の要件の行 (+ _READ) から · 読むだけ */\n  function lcPoints(req, rec){",
  "  /* この L/C の要点 (10 行ほど) — 書類別の要件の行 (+ _READ) から · 読むだけ */\n  function lcPoints(req, rec){"
 ],
 [
  "    const tj=tolJa((T('tag:39A')||{}).expect||rc.tolerance||'');   /* v0.49.6.52 (R96O1) */",
  "    const tol=String((T('tag:39A')||{}).expect||rc.tolerance||''), tm=tol.match(/^(\\d+)\\s*\\/\\s*(\\d+)$/), tj=tm?(tm[1]===tm[2]?'±'+tm[1]+'%':'+'+tm[1]+'% / -'+tm[2]+'%'):tol;"
 ],
 [
  "R.filter(r=>/^47A/.test(r.source||'')&&r.ja).forEach(r=>{ let j=String(r.ja).replace(/\\s*\\(情報\\)$/,'');\n      if(!/[\\u3040-\\u30ff\\u3400-\\u9fff]/.test(j)){ const q=String(r.quote||'').replace(/\\s+/g,' ').trim(); if(!q) return; j=(q.length>V.P_ORIG_MAX?q.slice(0,V.P_ORIG_MAX)+'…':q)+V.P_ORIG; }   /* v0.49.6.52 (R96O1 · M-39): 日本語の要約が無い (英語の説明) = L/C 原文の文 + 「（原文）」 · 原文も無い = 出さない */\n      if(!s47.has(j)){ s47.add(j); c47.push(j); } });",
  "R.filter(r=>/^47A/.test(r.source||'')&&r.ja).forEach(r=>{ const j=String(r.ja).replace(/\\s*\\(情報\\)$/,''); if(!s47.has(j)){ s47.add(j); c47.push(j); } });"
 ],
 [
  "return {/* v0.49.6.52 */ tolJa, /* v0.49.6.51 */ V49651,",
  "return {/* v0.49.6.51 */ V49651,"
 ],
 [
  "version:'0.49.6.52', date:'2026-12-17',",
  "version:'0.49.6.51', date:'2026-12-17',"
 ],
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.52</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.51</title>"
 ]
];
const html = h => { let s=require('./r96p').html(String(h));   /* v0.49.6.53 (R96P): R96P 바뀜 먼저 되돌림 */ PAIRS.forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m41 → m40 (4-1 장 1 행 · keys 4) */
const r96o1M=m=>{ const j=JSON.parse(JSON.stringify(require('./r96p').manual(m)));   /* v0.49.6.53 (R96P): m42 → m41 먼저 */ if(j.version!=='m41') return j; j.version='m40'; j.tool='v0.49.6.51';
  const K=['許容','DUPLICATE','NON-NEGOTIABLE','（原文）'], ADD=/^- 要点の「金額」の（許容 …）= L\/C 39A の過不足/;
  j.sections.forEach(x=>{ if(!(x.md||'').split('\n').some(l=>ADD.test(l))) return; x.md=x.md.split('\n').filter(l=>!ADD.test(l)).join('\n');
    const t=x.keys.slice(-K.length); if(JSON.stringify(t)===JSON.stringify(K)) x.keys=x.keys.slice(0,-K.length); });
  return j; };
module.exports = {PAIRS, html, manual:r96o1M};
