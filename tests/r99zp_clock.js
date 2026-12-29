/* R99ZP (미츠나리 M-281) — 시험용 「오늘」 바꾸기 (node -r ./r99zp_clock.js 시험.js · 환경 R99ZP_TODAY=YYYY-MM-DD)
   node 쪽 Date + jsdom 창 (fake.page 의 JSDOM) 의 Date 를 같은 차이만큼 옮김 (시간은 그대로 흐름 · 타이머 그대로).
   R99ZP_TODAY 가 없으면 아무것도 안 함. 가짜 데이터만 · 네트워크 0 · 쓰기 0. */
const DAY=process.env.R99ZP_TODAY;
if(DAY&&/^\d{4}-\d{2}-\d{2}$/.test(DAY)){
  const now0=new Date(), [y,m,d]=DAY.split('-').map(Number);
  const want=new Date(y,m-1,d,now0.getHours(),now0.getMinutes(),now0.getSeconds(),now0.getMilliseconds());
  const OFF=want.getTime()-now0.getTime();
  const shift=RD=>{ const realNow=RD.now.bind(RD);
    class FD extends RD { constructor(...a){ if(a.length===0) super(realNow()+OFF); else super(...a); } static now(){ return realNow()+OFF; } }
    return FD; };
  global.Date=shift(Date);
  const jd=require('jsdom'), J=jd.JSDOM;
  class JC extends J { constructor(h,o){ o=Object.assign({},o||{}); const bp=o.beforeParse; o.beforeParse=w=>{ w.Date=shift(w.Date); if(bp) bp(w); }; super(h,o); } }
  for(const k of Object.getOwnPropertyNames(J)) if(!(k in JC)) try{ JC[k]=J[k]; }catch(e){}
  jd.JSDOM=JC;
}
