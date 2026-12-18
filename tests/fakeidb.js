/* 가짜 IndexedDB (시험용 · 메모리) — open · createObjectStore · transaction · getAll · put · delete · clear */
function make(){ const DBS={};
  const req=(fn)=>{ const r={}; setTimeout(()=>{ try{ r.result=fn(); r.onsuccess&&r.onsuccess({target:r}); }catch(e){ r.error=e; r.onerror&&r.onerror(e); } },0); return r; };
  function db(name){ const D=DBS[name]; return { objectStoreNames:{contains:k=>!!D.stores[k]}, createObjectStore(k,o){ D.stores[k]=D.stores[k]||{key:o.keyPath, m:new Map()}; return {}; },
    transaction(k){ const S=D.stores[k]; if(!S) throw new Error('no store'); return { objectStore(){ return {
      getAll:()=>req(()=>[...S.m.values()].map(v=>JSON.parse(JSON.stringify(v)))), put:v=>{ S.m.set(v[S.key], JSON.parse(JSON.stringify(v))); return req(()=>v[S.key]); },
      delete:k2=>{ S.m.delete(k2); return req(()=>undefined); }, clear:()=>{ S.m.clear(); return req(()=>undefined); } }; } }; } }; }
  return { DBS, open(name, ver){ const r={}; setTimeout(()=>{ const fresh=!DBS[name]; if(fresh) DBS[name]={stores:{}, ver}; r.result=db(name); if(fresh&&r.onupgradeneeded) r.onupgradeneeded({target:r}); setTimeout(()=>{ r.onsuccess&&r.onsuccess({target:r}); },0); },0); return r; } }; }
module.exports={make};
