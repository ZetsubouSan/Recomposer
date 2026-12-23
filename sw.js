const C="recomp-3.17.2",B="recomp-bank";
const A=["./","index.html","manifest.webmanifest","icon.png","icon-192.png","apple-touch-icon.png","exj.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(x=>new Request(x,{cache:"no-cache"})))).then(()=>caches.open(B).then(c=>c.add(new Request("bank/bank.json",{cache:"no-cache"}))).catch(()=>{})).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C&&k!==B).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  if(e.request.method!=="GET")return;
  const u=new URL(e.request.url),bank=u.pathname.indexOf("/bank/")>=0,K=bank?B:C;
  /* todo sale del telefono; la version nueva llega cuando cambia este archivo (nombre de C) */
  e.respondWith(caches.open(K).then(c=>c.match(e.request,{ignoreSearch:true}).then(hit=>{
    if(hit)return hit;
    return fetch(e.request).then(r=>{if(r&&r.ok)c.put(e.request,r.clone());return r}).catch(()=>caches.match("index.html").then(r=>r||caches.match("./")))
  })))
});
