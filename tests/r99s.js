/* v0.49.6.100 (R99S · ミツナリ M-212 · M-210) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 바뀐 곳만 되돌린다 (자동 생성 · 되돌리면 v0.49.6.99 a0ad1b4 와 바이트 같음)
   読めない Amend の行 = S/I 推薦に入れない (siBl96Apply) · S/I 生成直後 △ (blChk96) · FD の B/L だけでない単位 △ (fdLed51 · fdcLed51) · blLedger96 (ctx.amd99S) · amdLed99Q → amdMark99S · 판 · 使い方 m77 → m76 (a0ad1b4 의 manual.json 그대로)
   node r99s.js = 이번 라운드 시험 (require 할 때는 되돌림만) · OLDCODE=1 node r99s_test.js = 옛 판 (a0ad1b4) 으로 돌려 FAIL 이 나와야 함
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.100</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.99</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.100', date:'2026-12-23',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.99', date:'2026-12-23',"
 ],
 [
  "    const C=lcConsignee46(raw); if(C&&C.text&&!/^APPLICANT\\s+AS\\s+FOLLOWING/i.test(C.text)){ const ns=lcNameSub(C.text, raw, c.lc); if(!/\\bAPPLICANT\\b/i.test(ns.text)) U.push({kind:'consignee', id:'46A:CONSIGNEE', text:C.text, want:ns.text}); }\n    if(c.amd99S) amdMark99S(U, raw, '46A', '46B', ()=>true, ()=>String(bl||''));   /* v0.49.6.100 (R99S · M-212): ctx.amd99S (S/I 推薦だけ) = 読めない Amend の /DELETE/ の行と同じ単位に印 · /ADD/ の行 = 新しい単位 (R99Q と同じ合わせ方) · 印なし = 前と同じ */\n    return out; }",
  "    const C=lcConsignee46(raw); if(C&&C.text&&!/^APPLICANT\\s+AS\\s+FOLLOWING/i.test(C.text)){ const ns=lcNameSub(C.text, raw, c.lc); if(!/\\bAPPLICANT\\b/i.test(ns.text)) U.push({kind:'consignee', id:'46A:CONSIGNEE', text:C.text, want:ns.text}); }\n    return out; }"
 ],
 [
  "    (units||[]).forEach(u=>{ const r={id:u.id, kind:u.kind, lc:u.text, want:u.want, st:'ok', why:'', near:''}; if(u.amd99Q){ amdSiChk99S(u, T, r); rows.push(r); return; }   /* v0.49.6.100 (R99S · M-212): 読めない Amend で変わった行 = いつも △ (✓ にも ✗ にもしない · ledChk49 と同じ字) */ const worse=",
  "    (units||[]).forEach(u=>{ const r={id:u.id, kind:u.kind, lc:u.text, want:u.want, st:'ok', why:'', near:''}; const worse="
 ],
 [
  "    const L=blLedger96(c.raw, {lcNo:c.lcNo, lc:c.lc, amd99S:true}); res.bl96={units:L.units};   /* v0.49.6.100 (R99S · M-212): 読めない Amend の印つき */",
  "    const L=blLedger96(c.raw, {lcNo:c.lcNo, lc:c.lc}); res.bl96={units:L.units};"
 ],
 [
  "    const amd=[];\n    L.units.forEach(u=>{\n      if(u.amd99Q){ amd.push(u); return; }   /* v0.49.6.100 (R99S · M-212): 読めない Amend で変わった · 加わった行 = 推薦に入れない (下で 不明 の印だけ) */\n      if(u.kind==='marked'){ if(V.STD.test(u.want)||in96(cur().all, u.want)) return;",
  "    L.units.forEach(u=>{\n      if(u.kind==='marked'){ if(V.STD.test(u.want)||in96(cur().all, u.want)) return;"
 ],
 [
  "        if(!done&&has('crcf9_bl_text1')) addLine('crcf9_bl_text1', u.text, 'show'); } });\n    amd.forEach(u=>amdSi99S(u, o, bs, sn, out));\n    if(out.fixes.length) res.lc96=(res.lc96||[]).concat(out.fixes); return out; }",
  "        if(!done&&has('crcf9_bl_text1')) addLine('crcf9_bl_text1', u.text, 'show'); } });\n    if(out.fixes.length) res.lc96=(res.lc96||[]).concat(out.fixes); return out; }"
 ],
 [
  "(a.length>=12&&an71(v.text).indexOf(a)>=0))); if(m.length) u.led=m; });\n    amdFd99S(out.units, raw);   /* v0.49.6.100 (R99S · M-212): B/L だけでない単位 (IV · PL · 証明 · ALL DOCUMENTS) の 読めない Amend で変わった行 = 印 (B/L の単位 = R99Q のまま) */\n    return out; }",
  "(a.length>=12&&an71(v.text).indexOf(a)>=0))); if(m.length) u.led=m; });\n    return out; }"
 ],
 [
  "      const hasKey=u.keys.quote.length||u.keys.vals.length||u.keys.lcno||u.keys.phrase;\n      if(u.amd99Q){ out.push(fdcItem('L'+id,'LED',lab,false,Object.assign(base,{minor:true, why:amdWhy99S(u.amd99Q)}))); return; }   /* v0.49.6.100 (R99S · M-212): 読めない Amend で変わった行 = いつも △ */\n",
  "      const hasKey=u.keys.quote.length||u.keys.vals.length||u.keys.lcno||u.keys.phrase;\n"
 ],
 [
  "  function amdLed99Q(U, raw){ [['46A','46B'],['47A','47B']].forEach(([ta,tb])=>amdMark99S(U, raw, ta, tb, u=>u.t===ta, ()=>String(blLedger96(raw, {}).item||'')));   /* v0.49.6.100 (R99S): 合わせ方 = amdMark99S (blLedger96 と 1 か所 · 結果は前と同じ) */\n    return U; }\n",
  "  function amdLed99Q(U, raw){ [['46A','46B'],['47A','47B']].forEach(([ta,tb])=>{ const A=amd99Q(raw, ta); if(!A.items.length) return;\n      const D=A.items.filter(x=>x.op==='del'), N=A.items.filter(x=>x.op==='add'), info={pre:D.map(x=>x.text).join(' / '), post:N.map(x=>x.text).join(' / '), tb};\n      const same=u=>{ const w=an71(u.want), tx=an71(String(u.text||'').replace(/^\\s*\\+{1,2}\\s*/,'')); if(w.length<V99Q.W_MIN) return false; return D.some(d=>{ const b=an71(d.body); return b===w||b===tx||(u.kind==='show'&&b.indexOf(w)>=0); }); };\n      let hit=0; U.forEach((u,i)=>{ if(u.t===ta&&same(u)){ U[i]=Object.assign({}, u, {amd99Q:Object.assign({op:'del'}, info)}); hit++; } });\n      const bn=ta==='46A'?+((String(blLedger96(raw, {}).item||'').match(/^\\s*(\\d{1,2})\\s*[.)\\/]/)||[])[1]||0):0;\n      N.forEach((x,k)=>{ const ok=ta==='46A'?(x.n!=null?x.n===bn:hit>0):(hit>0||(/BILLS?\\s+OF\\s+LADING|\\bB\\/L\\b|\\bBL\\b|ALL\\s+(?:THE\\s+)?DOCUMENTS/i.test(x.body)&&/\\b(?:SHOW|INDICAT|MENTION|BEAR|STAT|CONTAIN|QUOT)/i.test(x.body))); if(!ok) return;\n        const ci=x.body.indexOf(':'), lab=ci>0?x.body.slice(0,ci).trim():'', v=ci>0?x.body.slice(ci+1).trim():'';\n        U.push({kind:'show', id:tb+':ADD'+(k+1), t:tb, text:x.text, want:x.body, label:lab, vals:v&&an71(v).length>=2?[v]:[], ph:false, amd99Q:Object.assign({op:'add'}, info)}); }); });\n    return U; }\n"
 ],
 [
  "    r.near=lineOf(hay, (u.vals||[])[0]||u.label||u.want); r.note=''; return r; }\n  /* ══ v0.49.6.100 (R99S · ミツナリ M-212 · M-210 · #20 · #52 · #47): 表示だけ (書き込み 0 · エンジン 0) — 読めない Amend (46B · 47B) の行 = R99Q と同じ合わせ方を 残り 2 か所へ\n     S/I 推薦 (siBl96Apply) = 変わった · 加わった行は 推薦に入れない (欄に 不明 「Amend で変わった行 — 目で確認（…）」 だけ) · S/I 生成直後 (blChk96) = いつも △ · FD の B/L だけでない単位 (fdLed51 → fdcLed51) = △\n     読めた Amend · Amend なし · /DELETE/ · /ADD/ のない読めない文 = 何もしない (前と同じ) ══ */\n  const amdInfo99S = (A, tb) => { const D=A.items.filter(x=>x.op==='del'), N=A.items.filter(x=>x.op==='add'); return {D, N, info:{pre:D.map(x=>x.text).join(' / '), post:N.map(x=>x.text).join(' / '), tb}}; };\n  const amdWhy99S = a => (a.op==='add'?V99Q.ADD:V99Q.DEL).replace('{pre}',a.pre||V99Q.NONE).replace('{post}',a.post||V99Q.NONE);\n  /* 原帳 U に 印 — inT (その欄の単位か) · itemOf (46A の B/L 項目の字 · ITEM の番号を見る時だけ呼ぶ) · R99Q の amdLed99Q の中身そのまま */\n  function amdMark99S(U, raw, ta, tb, inT, itemOf){ const A=amd99Q(raw, ta); if(!A.items.length) return U;\n      const {D, N, info}=amdInfo99S(A, tb);\n      const same=u=>{ const w=an71(u.want), tx=an71(String(u.text||'').replace(/^\\s*\\+{1,2}\\s*/,'')); if(w.length<V99Q.W_MIN) return false; return D.some(d=>{ const b=an71(d.body); return b===w||b===tx||(u.kind==='show'&&b.indexOf(w)>=0); }); };\n      let hit=0; U.forEach((u,i)=>{ if(inT(u)&&same(u)){ U[i]=Object.assign({}, u, {amd99Q:Object.assign({op:'del'}, info)}); hit++; } });\n      const bn=ta==='46A'?+((itemOf().match(/^\\s*(\\d{1,2})\\s*[.)\\/]/)||[])[1]||0):0;\n      N.forEach((x,k)=>{ const ok=ta==='46A'?(x.n!=null?x.n===bn:hit>0):(hit>0||(/BILLS?\\s+OF\\s+LADING|\\bB\\/L\\b|\\bBL\\b|ALL\\s+(?:THE\\s+)?DOCUMENTS/i.test(x.body)&&/\\b(?:SHOW|INDICAT|MENTION|BEAR|STAT|CONTAIN|QUOT)/i.test(x.body))); if(!ok) return;\n        const ci=x.body.indexOf(':'), lab=ci>0?x.body.slice(0,ci).trim():'', v=ci>0?x.body.slice(ci+1).trim():'';\n        U.push({kind:'show', id:tb+':ADD'+(k+1), t:tb, text:x.text, want:x.body, label:lab, vals:v&&an71(v).length>=2?[v]:[], ph:false, amd99Q:Object.assign({op:'add'}, info)}); });\n    return U; }\n  /* S/I 生成直後 (blChk96) の 1 行 — いつも △ · 近い行 = S/I の その値 (か 項目名) の行 (ledChk49 と同じ字) */\n  function amdSiChk99S(u, T, r){ const hay=String(T.ntf||'')+'\\n'+String(T.all||''), k=an71((u.vals||[])[0]||u.label||u.want).slice(0,10);\n    r.st='tri'; r.why=amdWhy99S(u.amd99Q); r.near=(hay.split('\\n').find(l=>k&&an71(l).indexOf(k)>=0)||'').trim(); return r; }\n  /* S/I 推薦 (siBl96Apply) — 値は入れない · 欄 (その項目名の行がある B/L の欄 → crcf9_bl_text1 · Notify = Notify の欄) に 不明 の印 · out.near に 1 行 */\n  function amdSi99S(u, o, bs, sn, out){ const V=V49646, why=amdWhy99S(u.amd99Q), has=c=>c in o, lk=an71(u.label||'');\n    const col=u.kind==='notify'||(u.pieces&&u.pieces.length)?(V.NCOLS.find(has)||''):((lk&&V.BLCOLS.find(cn=>has(cn)&&String(o[cn]||'').split('\\n').some(l=>an71(l.replace(/^[\\s+#]+/,'')).indexOf(lk)===0)))||(has('crcf9_bl_text1')?'crcf9_bl_text1':''));\n    out.near.push({sn, col, k:'amd', id:u.id, why}); if(!col) return out;\n    const b=bs[col]||{}, add=(x)=>x&&String(x).indexOf(why)<0?x+' · '+why:(x||why);\n    bs[col]=Object.assign({}, b, {flag:add(b.flag), unk:true, ok:undefined, basis:add(b.basis)}); return out; }\n  /* FD (fdLed51) — B/L だけでない単位 (tag 46A / 47A · 書類 IV · PL · 証明 · ALL) で /DELETE/ の行と同じ字 (単位が その行を含む · 長い単位の一部) = 写しに印 */\n  function amdFd99S(units, raw){ [['46A','46B'],['47A','47B']].forEach(([ta,tb])=>{ const A=amd99Q(raw, ta); if(!A.items.length) return; const {D, info}=amdInfo99S(A, tb);\n      units.forEach((u,i)=>{ if(u.tag!==ta||(u.docs.length===1&&u.docs[0]==='BL')) return; const w=an71(u.text); if(w.length<V99Q.W_MIN) return;\n        if(D.some(d=>{ const b=an71(d.body.replace(V99Q.HEAD,'')); return b.length>=V99Q.W_MIN&&(b===w||w.indexOf(b)>=0||(w.length>=12&&b.indexOf(w)>=0)); })) units[i]=Object.assign({}, u, {amd99Q:Object.assign({op:'del'}, info)}); }); });\n    return units; }\n  /* ══ v0.49.6.99 (R99R",
  "    r.near=lineOf(hay, (u.vals||[])[0]||u.label||u.want); r.note=''; return r; }\n  /* ══ v0.49.6.99 (R99R"
 ],
 [
  "  return {/* v0.49.6.100 */ amdWhy99S, amdMark99S, amdSiChk99S, amdSi99S, amdFd99S, /* v0.49.6.99 */ V99R, eye99R,",
  "  return {/* v0.49.6.99 */ V99R, eye99R,"
 ]
];
const html = h => { let s=require('./r99u').html(String(h));   /* v0.49.6.101 (R99U): R99U 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m77 (tool v0.49.6.100) → m76 (v0.49.6.99 a0ad1b4 의 manual.json 그대로) */
const manual = m0 => { const m=require('./r99u').manual(m0);   /* v0.49.6.101 (R99U): m78 → m77 먼저 */ const cp=require('child_process'), path=require('path'), raw=()=>cp.execFileSync('git',['-C',path.join(__dirname,'..'),'show','a0ad1b4:manual/manual.json'],{maxBuffer:1<<26}).toString();
  if(typeof m==='string'){ let v=''; try{ v=JSON.parse(m).version; }catch(e){} return v==='m77'?raw():m; }   /* 옛 시험이 글 그대로 읽을 때 */
  if(!m||m.version!=='m77') return m; return JSON.parse(raw()); };
module.exports = {PAIRS, html, manual};
if(require.main===module) require('./r99s_test');
