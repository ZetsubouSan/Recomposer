/* Recomp: todo sale del telefono. Este archivo NO cambia entre versiones: asi la revision que hace el navegador al abrir no descarga nada.
   La version en uso esta en la cache que nombra recomp-cur; las imagenes del banco, en recomp-bank. La app las actualiza al halar hacia abajo (puBaja en index.html).
   files.json trae la version y la huella de cada archivo. Aqui solo se baja algo en la primera instalacion. */
const B="recomp-bank",P="recomp-cur";
const cur=async()=>{const r=await(await caches.open(P)).match("cur");return r?r.text():null};
async function primera(){
  if(await cur())return;
  const g=async u=>{const r=await fetch(new Request(u,{cache:"no-cache"}));if(!r.ok)throw new Error(u+" "+r.status);return new Response(await r.blob(),{headers:{"content-type":r.headers.get("content-type")||""}})};
  const m=await(await g("files.json")).json(),n="recomp-"+m.v,c=await caches.open(n);
  await Promise.all(Object.keys(m.f).filter(u=>!u.startsWith("bank/")||u==="bank/bank.json").map(async u=>(u.startsWith("bank/")?await caches.open(B):c).put(u,await g(u))));
  if(!(await(await c.match("index.html")).text()).includes('const VER="'+m.v+'"'))throw new Error("otra version");
  await c.put("files.json",new Response(JSON.stringify(m)));
  await(await caches.open(P)).put("cur",new Response(n));
  await self.skipWaiting()}
self.addEventListener("install",e=>e.waitUntil(primera()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const n=await cur();if(n)for(const k of await caches.keys())if(k!==n&&k!==B&&k!==P)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{
  const q=e.request,u=new URL(q.url);
  if(q.method!=="GET"||u.origin!==location.origin||u.searchParams.has("net"))return;
  e.respondWith((async()=>{
    const bank=u.pathname.includes("/bank/"),n=bank?B:await cur(),c=n&&await caches.open(n);
    const hit=c&&await c.match(q.mode==="navigate"?"index.html":q,{ignoreSearch:true});
    if(hit)return hit;
    /* solo si falta en el telefono (primera vez o si iOS borro lo guardado) */
    const r=await fetch(q);if(c&&r.ok&&q.mode!=="navigate")c.put(q,r.clone());return r})())
});
