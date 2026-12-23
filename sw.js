const C="recomp-3.18.1",B="recomp-bank";
const A=["./","index.html","manifest.webmanifest","icon.png","icon-192.png","apple-touch-icon.png","exj.json","Themes/barbell-400.woff2","Themes/barbell-600.woff2","Themes/barbell.woff2","Themes/iron.webp","Themes/magnesium.woff2","Themes/pool.webp","Themes/race-plate-400.woff2","Themes/race-plate-600.woff2","Themes/race-plate.woff2","Themes/target-400.woff2","Themes/target-600.woff2","Themes/target.webp","Themes/target.woff2","Themes/track.webp"];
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
