/* v0.49.6.35 (R87C) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   REQ-34 · 35 · FD タブ 書類の選択に FD 本体 (dvDocsFor) · 판 0.49.6.34 → 0.49.6.35
   ✦ Powered by LEENAI Automation System */
const PAIRS = [["<title>LEENAI D-00 書類ツール v0.49.6.35</title>","<title>LEENAI D-00 書類ツール v0.49.6.34</title>"],["  sys:'D-00', name:'書類ツール', version:'0.49.6.35', date:'2026-12-15',","  sys:'D-00', name:'書類ツール', version:'0.49.6.34', date:'2026-12-15',"],["/* そのタブの書類 — ACL = 照合に使った ACL · B/L = 照合した Draft · FD = 読んだ部品 PDF (+ FD 本体 + TO BANK) */","/* そのタブの書類 — ACL = 照合に使った ACL · B/L = 照合した Draft · FD = 読んだ部品 PDF (+ TO BANK) */"],["    DOC.fdFiles(files, r.iv).slice().sort((a,b)=>String(b.lastModified||'').localeCompare(String(a.lastModified||''))).forEach(x=>{ if(seen.has(x.id)) return; seen.add(x.id); const o=dvItemDoc(x); o.label=((FDX&&FDX.TYPES&&FDX.TYPES.FD)||'FD')+' · '+x.name; out.push(o); });   /* v0.49.6.35 (R87C · REQ-35): FD 本体 ({IV}_FD.pdf · FD の名前の規則 fdFiles · 仮は出さない) = 部品の後 · TO BANK の前 · 新しい順 · FD チェックの前も */\n    const tb=files.filter(x=>!x.sub&&/TO[ _]?BANK/i.test(x.name)","    const tb=files.filter(x=>!x.sub&&/TO[ _]?BANK/i.test(x.name)"]];
const html = h => { let s=String(h); PAIRS.forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
const fn = src => typeof src!=='string'?src:html(src);
module.exports = {PAIRS, html, fn};
