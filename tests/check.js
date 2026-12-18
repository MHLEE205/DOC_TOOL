/* 기본 점검 (#8) — 문법 · version 1곳 · 공통 파일 1회 · confirm/alert 0 · 보안 grep 0 · 푸터 · 쓰기 경로 문지기
   node check.js [html] [version] */
const fs=require('fs'),cp=require('child_process'),path=require('path'),os=require('os');
const file=process.argv[2]||path.join(__dirname,'../index.html'), ver=process.argv[3]||'0.1';
const html=fs.readFileSync(file,'utf8');
const re=/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g; let m,n=0,fail=0;
while((m=re.exec(html))){ n++; const f=path.join(os.tmpdir(),'dtchk_'+n+'.js'); fs.writeFileSync(f,m[1]); try{ cp.execFileSync(process.execPath,['--check',f],{stdio:'pipe'}); }catch(e){ fail++; console.log('FAIL script',n,String(e.stderr).slice(0,500)); } }
const code=html.replace(/\/\*[\s\S]*?\*\//g,'').replace(/(^|[^:'"`])\/\/[^\n]*/g,'$1');   // 주석 제외
/* 쓰기 경로: SharePoint PUT 은 spPut 하나 (DOC.guardOut 먼저) · COMPASS 쓰기 (PATCH/POST) 는 dvWrite 하나 (DOC.guardDv 먼저) · DELETE 없음 */
const sp=code.match(/async function spPut\([^)]*\)\{\s*\/?\/?[^\n]*\n?\s*DOC\.guardOut\(p(?:, ?save)?\);/);   // v0.9: save (ACL の保存) も同じ門番
const putCalls=(code.match(/method:'PUT'/g)||[]).length;
/* v0.14: Graph $batch (읽기 묶음) 는 쓰기가 아님 — 1 줄만 · 안의 요청은 method:'GET' 고정 */
const batchLines=code.split('\n').filter(l=>/[fF]etch\(GRAPH\+'\$batch'/.test(l)), batchGetOnly=/requests:todo\.map\(x=>\(\{id:x\.id, method:'GET', url:x\.url\}\)\)/.test(code);
const mailLines=code.split('\n').filter(l=>/[fF]etch\(/.test(l)&&/\bmethod\b/.test(l)&&/DOC\.guardMail\(/.test(l));   // v0.19: Outlook 下書き (門番 guardMail を同じ行で通る) — 送る API は門番が止める
const aiLines=code.split('\n').filter(l=>/fetch\('https:\/\/api\.anthropic\.com\/v1\/messages',\{method:'POST'/.test(l));   // v0.21: TO BANK の頁判別 (AI) 1 行だけ — データの書き込みではない
const moveLines=code.split('\n').filter(l=>/spMoveGo=/.test(l)&&/[fF]etch\(/.test(l)&&/\bmethod\b/.test(l)), moveGuarded=/async function spMoveOld\(path, today\)\{ DOC\.guardUndo\(path, today\);/.test(code);   // v0.34 (N55): 取り消し の移動 = 1 か所 · 門番 guardUndo
const askLines=code.split('\n').filter(l=>/[fF]etch\(/.test(l)&&/\bmethod:'PUT'/.test(l)&&/^async function (?:askPut\(p, body\)\{ const kind=DOC\.guardAsk\(p, body\);|urgentPut\(p, body(?:, type)?\)\{ const kind=DOC\.guardUrg\(p, body, 'urgent'\);|improvePut\(p, body(?:, type)?\)\{ const kind=DOC\.guardUrg\(p, body, 'improve'\);|insHoldPut\(p, body, ifMatch\)\{ const kind=DOC\.guardInsHold\(p, body\);|idxPut98\(p, body, cond\)\{ const kind=DOC\.guardIndex98\(p, body\);)/.test(l));   // v0.49.6.72 (R98B): 種類別の一覧 = idxPut98 (門番 DOC.guardIndex98 · eTag · 初めて = 新規だけ)   // v0.49.1 (R24D): 保険の保留 = insHoldPut (門番 DOC.guardInsHold · eTag) · 依頼の画像 = urgentPut · improvePut の type   // v0.48 R3: 急ぎで依頼 · 改善依頼 = urgentPut · improvePut (門番 DOC.guardUrg)   // v0.48 (R2): AI 相談の質問 · ボタンの記録 = askPut 1 行 · 門番 DOC.guardAsk が同じ行の先頭
const sendLines=code.split('\n').filter(l=>/[fF]etch\(/.test(l)&&/\bmethod\b/.test(l)&&batchLines.indexOf(l)<0&&mailLines.indexOf(l)<0&&aiLines.indexOf(l)<0&&moveLines.indexOf(l)<0&&askLines.indexOf(l)<0), dvWrites=sendLines.filter(l=>!/method:'PUT'/.test(l)).length;   // 보내는 요청 (fetch 에 method) 줄
const dvWriteFns=(code.match(/async function dvWrite\(/g)||[]).length;
const dvGuarded=/async function dvWrite\([^)]*\)\{[^\n]*\n\s*DOC\.guardDv\(method, set, id, body, ctx\);/.test(code);
const deletes=(code.match(/'DELETE'/g)||[]).length;
const res={scripts:n, syntaxFail:fail,
  versionTarget:(html.match(new RegExp("version:'"+ver.replace(/\./g,'\\.')+"'",'g'))||[]).length,
  versionAny:(html.match(/version:'\d+(?:\.\d+)+'/g)||[]).length,
  commonJs:(html.match(/leenai-common\.js/g)||[]).length,
  confirmAlertCalls:(code.match(/\b(?:window\.)?(?:confirm|alert|prompt)\s*\(/g)||[]).length,
  secrets:(html.match(/ghp_|github_pat_|sk-ant|client_secret|AKIA[0-9A-Z]{12}/g)||[]).length,
  footer:/✦ Powered by LEENAI Automation System/.test(html),
  spPutGuarded:!!sp, putCalls, batchLines:batchLines.length, batchGetOnly, sendLines:sendLines.length, mailLines:mailLines.length, aiLines:aiLines.length, askLines:askLines.length, dvWrites, dvWriteFns, dvGuarded, deletes};   // 실제 거래 값 점검은 레포 밖 목록으로 (실제 이름을 공개 레포에 두지 않음)
console.log(JSON.stringify(res));
const ok=!fail&&batchLines.length<=1&&(batchLines.length===0||batchGetOnly)&&res.versionTarget===1&&res.versionAny===1&&res.commonJs===1&&!res.confirmAlertCalls&&!res.secrets&&res.footer&&res.spPutGuarded&&putCalls===1+askLines.length&&askLines.length<=5&&
  sendLines.length===1+dvWrites&&mailLines.length<=1&&aiLines.length<=1&&dvWrites===dvWriteFns&&dvWriteFns<=1&&(dvWriteFns===0||dvGuarded)&&!deletes&&moveLines.length<=1&&(moveLines.length===0||moveGuarded);
console.log(ok?'CHECK PASS':'CHECK FAIL'); process.exitCode=ok?0:1;
