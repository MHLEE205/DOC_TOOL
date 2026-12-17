/* v0.49.6.57 (R96Y) — 옛 판 시험의 「문자 그대로」 비교용: 이번에 허용된 바뀜만 되돌린다 (그 밖의 바뀜은 그대로 FAIL)
   미츠나리 M-57 고칠 것 6: ACL ✓ の根拠 (V49657 · hit57 · hm57 · aclBasis57 · FOLD57 · fold57Need) · judgeIv 1 줄 · loadHon · buildHon · loadTodoMail (읽는 칸 parentFolderId · isDraft) · ivRow40 · aclTabHtml · 판 · 使い方 m46
   ✦ Powered by LEENAI Automation System */
const PAIRS = [
 [
  "<title>LEENAI D-00 書類ツール v0.49.6.57</title>",
  "<title>LEENAI D-00 書類ツール v0.49.6.56</title>"
 ],
 [
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.57', date:'2026-12-17',",
  "  sys:'D-00', name:'書類ツール', version:'0.49.6.56', date:'2026-12-17',"
 ],
 [
  "    aclLater(out, x);   // v0.26 (N18) — 待ち / 未 を決めた後 (参考にした ACL で ほかの欄の 待ち / 未 を変えない)\n    aclBasis57(out, x);   // v0.49.6.57 (R96Y · M-57): ✓ の根拠 (どの道 · メールの日時 · 送り手 · 件名 · フォルダ · rcp@ CC) — 判定は前と同じ · 表示だけ\n",
  "    aclLater(out, x);   // v0.26 (N18) — 待ち / 未 を決めた後 (参考にした ACL で ほかの欄の 待ち / 未 を変えない)\n"
 ],
 [
  "  const psGateNeed = s => !s||s.st!=='ok';\n  /* v0.49.6.57 (R96Y · ミツナリ M-57): ACL ✓ の根拠を欄に残す — どの道 (① 本登録メール · ② 乙仲の「本登録済」 · ③ 後の段階 · ④ B/L Draft で訂正) · メールなら 日時 · 送り手 · 件名 · フォルダ · 下書き · rcp@ CC · 結んだ番号 · 本文の語 (表示だけ · 判定は前と同じ) */\n  const V49657 = { HEAD:'✓ の根拠', P1:'① 本登録メール', P2:'② 乙仲の「本登録済」メール', P3:'③ 後の段階', P4:'④ B/L Draft で訂正済み',\n    ONLY:'この画面だけ（自分のメールボックス · rcp@ CC なし）', RCP:'rcp@ CC あり', CSV:'メール一覧 CSV（共有の記録）', DRAFT:'下書き（未送信）', NOFOLD:'フォルダ不明',\n    BY_IV:'Invoice 番号で結んだ', BY_KEY:'番号 {k} で結んだ', BY_LINK:'この船積に結んだメール（Invoice · ブッキング · B/L 番号は先頭にない）', MORE:'ほか {n} 通', NOSUBJ:'（件名なし）' };\n  /* 本文の語のまわり (1 行 · 前後 18 字) */\n  function hit57(text, re){ const s=String(text||'').replace(/\\s+/g,' '), m=re.exec(s); if(!m) return ''; const a=Math.max(0,m.index-18), b=Math.min(s.length,m.index+m[0].length+18); return (a>0?'…':'')+s.slice(a,b)+(b<s.length?'…':''); }\n  const hm57 = at => { const t=Date.parse(at||''); if(isNaN(t)) return '?'; const d=new Date(t+9*3600e3).toISOString(); return (+d.slice(5,7))+'/'+(+d.slice(8,10))+' '+d.slice(11,16); };\n  /* ACL 欄が 済 のとき out.acl.basis = {path, label, text, mail|detail} · why の後ろに text (x.foldName = フォルダ id → 名前) */\n  function aclBasis57(out, x){ const a=out&&out.acl; if(!a||a.s!=='done') return out; const V=V49657, X=x||{}, fold=X.foldName||{};\n    const by=(txt, ivs)=>{ const I=up(X.iv), T=up(txt); if(I&&((ivs||[]).map(up).indexOf(I)>=0||T.indexOf(I)>=0)) return V.BY_IV; const k=[X.bookingNo, X.blNo].map(alnum).filter(v=>v.length>=6).find(v=>alnum(txt).indexOf(v)>=0); return k?V.BY_KEY.replace('{k}',k):V.BY_LINK; };\n    const where=m=>m.src==='csv'?V.CSV:[m.draft?V.DRAFT:'', m.folder?(fold[m.folder]||V.NOFOLD):'', m.rcp?V.RCP:V.ONLY].filter(Boolean).join(' · ');\n    let b=null;\n    if(a.hon){ const h=a.hon, txt=String(h.text||''), subj=h.subj!=null?String(h.subj):txt.split('\\n')[0];\n      b={path:'hon', label:V.P1, mail:{at:h.at, from:h.name||'', subj:subj||V.NOSUBJ, src:h.src||'mail', folder:h.folder||'', draft:!!h.draft, rcp:h.src==='csv'||!h.noRcp, by:by(txt, h.invoices), hit:hit57(h.body!=null?h.body:txt, /本登録/), n:(X.hon||[]).length}}; }\n    else if(X.honOtsu&&!a.ref){ const o=X.honOtsu, txt=String(o.subj||'')+' '+String(o.body||'');\n      b={path:'otsu', label:V.P2, mail:{at:o.at, from:o.from||'', subj:o.subj||V.NOSUBJ, src:'mail', folder:o.folder||'', draft:!!o.draft, rcp:!!o.rcp, by:by(txt), hit:hit57(txt, V40A.HON_DONE_RE), n:1}}; }\n    else if(a.ref===V26.BL_FIXED) b={path:'blfix', label:V.P4, detail:(a.refFields||[]).join(' · ')+(X.blFix&&X.blFix.file?' ('+X.blFix.file+')':'')};\n    else if(a.ref===V26.LATER) b={path:'later', label:V.P3, detail:[out.fd&&out.fd.s==='done'?out.fd.why:'', out.bl&&out.bl.s==='done'?out.bl.why:''].filter(Boolean)[0]||''};\n    if(!b) return out;\n    const m=b.mail; b.only=!!(m&&m.src!=='csv'&&(!m.rcp||m.draft));\n    b.text=V.HEAD+': '+b.label+(m?' — '+hm57(m.at)+(m.from?' '+m.from:'')+' 「'+m.subj+'」 · '+where(m)+' · '+m.by+(m.hit?' · 「'+m.hit+'」':'')+(m.n>1?' · '+V.MORE.replace('{n}',m.n-1):''):b.detail?' — '+b.detail:'');\n    a.basis=b; a.why=a.why+' · '+b.text; return out; }\n",
  "  const psGateNeed = s => !s||s.st!=='ok';\n"
 ],
 [
  "  return {/* v0.49.6.57 */ V49657, aclBasis57, hit57, hm57, /* v0.49.6.56 */ V49656, ",
  "  return {/* v0.49.6.56 */ V49656, "
 ],
 [
  "+'&$select=id,subject,from,sentDateTime,bodyPreview,toRecipients,ccRecipients,parentFolderId,isDraft&$top=100', n=0; const L=[];   /* v0.42 (N105): rcp@ CC を見る · v0.49.6.57 (R96Y): フォルダ · 下書き (根拠の表示だけ) */",
  "+'&$select=id,subject,from,sentDateTime,bodyPreview,toRecipients,ccRecipients&$top=100', n=0; const L=[];   /* v0.42 (N105): rcp@ CC を見る */"
 ],
 [
  "S.honRaw.push({at:m.sentDateTime, from:fromOf(m), subject:m.subject||'', body:ub||m.bodyPreview||'', noRcp:!DOC.honRcp(m, dom), folder:m.parentFolderId||'', draft:!!m.isDraft}); });",
  "S.honRaw.push({at:m.sentDateTime, from:fromOf(m), subject:m.subject||'', body:ub||m.bodyPreview||'', noRcp:!DOC.honRcp(m, dom)}); });"
 ],
 [
  "S.hon.push({at:m.at, name:nameOf(m.from), text:m.subject+'\\n'+m.body, subj:m.subject, body:m.body, folder:m.folder||'', draft:!!m.draft, src:'mail', noRcp:!!m.noRcp, mine:",
  "S.hon.push({at:m.at, name:nameOf(m.from), text:m.subject+'\\n'+m.body, src:'mail', noRcp:!!m.noRcp, mine:"
 ],
 [
  "  const sel='$select=id,webLink,subject,from,toRecipients,ccRecipients,receivedDateTime,hasAttachments,bodyPreview,parentFolderId,isDraft&$expand=attachments($select=name,isInline)&$top=1000';   // v0.8: id · webLink = 元のメールを Outlook で開く (下書きの返信先) · v0.49.6.57 (R96Y): フォルダ · 下書き (ACL ✓ の根拠の表示だけ)",
  "  const sel='$select=id,webLink,subject,from,toRecipients,ccRecipients,receivedDateTime,hasAttachments,bodyPreview&$expand=attachments($select=name,isInline)&$top=1000';   // v0.8: id · webLink = 元のメールを Outlook で開く (下書きの返信先)"
 ],
 [
  "    m.fromAddr=from; m.toBuyer=(g.toRecipients||[]).map(adr).filter(a=>DOC.senderKind(a,ctx)==='buyer');   // v0.12: B/L Draft のメールの下書きの宛先 (船社 = Draft メールの送り手 · バイヤー = 前にバイヤーへ送ったメールの宛先)\n    m.folder=g.parentFolderId||''; m.draft=!!g.isDraft; m.rcp=DOC.honRcp(g, String((LEENAI.user&&LEENAI.user.email)||'').toLowerCase().split('@')[1]||'');   // v0.49.6.57 (R96Y): ACL ✓ の根拠 (フォルダ · 下書き · rcp@ CC)\n",
  "    m.fromAddr=from; m.toBuyer=(g.toRecipients||[]).map(adr).filter(a=>DOC.senderKind(a,ctx)==='buyer');   // v0.12: B/L Draft のメールの下書きの宛先 (船社 = Draft メールの送り手 · バイヤー = 前にバイヤーへ送ったメールの宛先)\n"
 ],
 [
  "if(ho) x.honOtsu={at:ho.at||new Date(ho.t-9*3600e3).toISOString(), subj:ho.subj, body:ho.body||'', from:ho.fromName||ho.fromAddr||'', folder:ho.folder||'', draft:!!ho.draft, rcp:!!ho.rcp};   /* v0.49.6.57 (R96Y): 根拠の表示 */\n  x.foldName=FOLD57.names; [x.honOtsu&&x.honOtsu.folder].concat((x.hon||[]).map(h=>h.folder)).forEach(fold57Need);",
  "if(ho) x.honOtsu={at:ho.at||new Date(ho.t-9*3600e3).toISOString(), subj:ho.subj};"
 ],
 [
  "/* v0.49.6.57 (R96Y · M-57): メールのフォルダの名前 (受信トレイ · 送信済み · 下書き …) — GET だけ · 1 つの id に 1 回 · ✓ の根拠の表示だけ */\nconst FOLD57={names:{}, wait:{}};\nfunction fold57Need(id){ if(!id||FOLD57.names[id]||FOLD57.wait[id]) return; FOLD57.wait[id]=1;\n  Promise.resolve().then(()=>graphFetch(GRAPH+'me/mailFolders/'+encodeURIComponent(id)+'?$select=displayName',{headers:{Accept:'application/json'}})).then(r=>r&&r.ok?r.json():null).then(j=>{ FOLD57.names[id]=(j&&j.displayName)||DOC.V49657.NOFOLD; renderSoon(); }).catch(()=>{ FOLD57.names[id]=DOC.V49657.NOFOLD; }); }\nfunction ivRow40(b, x){ ",
  "function ivRow40(b, x){ "
 ],
 [
  "  if(c.basis) body='<div class=\"dt-note'+(c.basis.only?' dt-c-diff':'')+'\" id=\"dtAclBasis\" style=\"font-weight:600\">'+esc(c.basis.text)+'</div>'+body;   /* v0.49.6.57 (R96Y · M-57): ✓ の根拠 (どの道 · メール · この画面だけ) */\n  body=aclNg40(r.iv)+body;   /* v0.49.6.40 (R95): この TOOL の ACL 照合結果を読めなかった = 赤 1 行 (一番上) */\n",
  "  body=aclNg40(r.iv)+body;   /* v0.49.6.40 (R95): この TOOL の ACL 照合結果を読めなかった = 赤 1 行 (一番上) */\n"
 ]
];
const html = h => { let s=require('./r96x').html(String(h));   /* v0.49.6.58 (R96X): R96X 바뀜 먼저 되돌림 */ PAIRS.slice().reverse().forEach(([n,o])=>{ s=s.split(n).join(o); }); return s; };
/* 使い方 m46 → m45 (5 장 1 줄 · keys 2) */
const NEW5="- ACL が ✓ の時、印にマウスを乗せた説明と ACL タブの一番上に「✓ の根拠」が出ます（① 本登録メール · ② 乙仲の「本登録済」メール · ③ 後の段階 · ④ B/L Draft で訂正済み）。メールなら 日時 · 送り手 · 件名 · フォルダ（受信トレイ · 送信済み · 下書き）· 結んだ番号が出ます。「この画面だけ（自分のメールボックス · rcp@ CC なし）」と赤で出た時 = ほかの人の画面では ✓ にならないかもしれません。違うと思ったら この画面を写して 知らせてください。\n";
const r96yM=m=>{ const j=JSON.parse(JSON.stringify(require('./r96x').manual(m)));   /* v0.49.6.58 (R96X): m47 → m46 먼저 */ if(j.version!=='m46') return j; j.version='m45'; j.tool='v0.49.6.56';
  (j.sections||[]).forEach(x=>{ if(x.id==='5'){ x.md=String(x.md||'').split(NEW5).join(''); x.keys=(x.keys||[]).filter(k=>k!=='根拠'&&k!=='この画面だけ'); } }); return j; };
module.exports = {PAIRS, NEW5, html, manual:r96yM};
