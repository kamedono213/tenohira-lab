// ページと js は必ずネットの新しい物を先に見る。ネットが無い時だけ控えを使う。絵は控えをすぐ出し、裏で新しくする。音楽はさわらない
const C='tenohira-lab-17',html=r=>(r.headers.get('content-type')||'').includes('text/html');
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.add(new Request('./',{cache:'reload'}))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tenohira-lab-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/bgm/')||q.headers.has('range')||u.searchParams.has('n'))return;
 const page=q.mode==='navigate',top=page&&/\/(index\.html)?$/.test(u.pathname),code=/\.(js|webmanifest)$/.test(u.pathname),key=top?'./':u.pathname;
 const net=async()=>{const r=await fetch(page?u.href:q.url,{cache:page||code?'no-store':'no-cache'});if(r.ok&&r.status===200&&page===html(r)){const c=await caches.open(C);await c.put(key,r.clone())}return r};
 if(page||code)e.respondWith(net().catch(async()=>await caches.match(key)||Response.error()));
 else e.respondWith(caches.match(key).then(h=>{const n=net();if(h){e.waitUntil(n.catch(()=>{}));return h}return n}))});
