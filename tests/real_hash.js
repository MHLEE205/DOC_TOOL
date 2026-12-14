/* 시험의 「실명 · 실제 값 금지 목록」 = 해시만 (R69 · 결정 #58 D-39 ② · 결정 #57 ④ 와 같은 방식 · 절대 규칙 6)
   목록 = [길이, 굴림 해시 12 bit (먼저 거르기), sha16] — sha16 = sha256("REAL:"+값) 앞 16 자 (CONTRACT_SEND tests/acl_bench/real_hash.js · 릴레이 push 검사 real_values 와 같은 함수) · 값 자체는 이 레포에 없음
   scanWith(글, 목록) = 글 안에 목록 값이 있으면 그 sha16 (값은 돌려주지 않음)
   ✦ Powered by LEENAI Automation System */
const crypto=require('crypto');
const sha16=v=>crypto.createHash('sha256').update('REAL:'+v,'utf8').digest('hex').slice(0,16);
const B=131, P={}; const powOf=L=>{ if(P[L]==null){ let p=1; for(let i=0;i<L-1;i++) p=Math.imul(p,B)>>>0; P[L]=p; } return P[L]; };
const roll=s=>{ let h=0; for(let i=0;i<s.length;i++) h=(Math.imul(h,B)+s.charCodeAt(i))>>>0; return h>>>20; };
const entry=v=>[String(v).length, roll(String(v)), sha16(String(v))];
function scanWith(text, LIST){ const t=String(text||''), out=new Set(), byL={};
  LIST.forEach(([L,b,h])=>{ (byL[L]=byL[L]||{b:new Set(), h:new Set()}); byL[L].b.add(b); byL[L].h.add(h); });
  for(const L of Object.keys(byL).map(Number)){ if(t.length<L) continue; const G=byL[L], p=powOf(L); let h=0;
    for(let i=0;i<L;i++) h=(Math.imul(h,B)+t.charCodeAt(i))>>>0;
    for(let i=0;;i++){ if(G.b.has(h>>>20)){ const s=sha16(t.substr(i,L)); if(G.h.has(s)) out.add(s); }
      if(i+L>=t.length) break; h=(Math.imul((h-Math.imul(t.charCodeAt(i),p))>>>0,B)+t.charCodeAt(i+L))>>>0; } }
  return [...out]; }
/* 옛 시험 (값을 쪼개 적은 목록) = git 에만 — 꺼내서 값의 배열로 (출력 0) */
function oldList(repoDir, rev, file, re){ try{ const s=require('child_process').execFileSync('git',['-C',repoDir,'show',rev+':'+file],{maxBuffer:1<<26}).toString('utf8'); const m=s.match(re); return m?(new Function('return '+m[1]))():null; }catch(e){ return null; } }
module.exports={sha16, roll, entry, scanWith, oldList};
