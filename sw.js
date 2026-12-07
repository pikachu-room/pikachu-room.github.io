const C="pika-v44",F=["./","index.html","style.css","app.js","img/counter-full.webp","img/hero-full3.webp","img/bar-dim.webp"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const q=e.request;if(q.method!=="GET")return;
  const u=new URL(q.url);
  if(u.origin===location.origin&&/\/img\/.*\.(webp|png|jpe?g)$/.test(u.pathname)){
    /* 画像: 保存済みを先に出し、裏で更新(ページ移行のバー写真を速くする) */
    e.respondWith(caches.open(C).then(c=>c.match(q).then(hit=>{
      const net=fetch(q).then(r=>{if(r.ok)c.put(q,r.clone());return r}).catch(()=>hit||fetch(q.url).catch(()=>fetch(q.url)));
      return hit||net;
    })));
    return;
  }
  e.respondWith(fetch(u.origin===location.origin?new Request(q,{cache:"no-cache"}):q).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(q,c));return r}).catch(()=>caches.match(q)))
});
