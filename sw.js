/* 한 번 열면 인터넷 없이도 됩니다. 새 버전은 뒤에서 받아 두었다가 다음에 열 때 나옵니다. */
const C='twelve-28666bd1af',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('twelve-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||/privacy(-en)?\.html$/.test(u.pathname))return;const nav=e.request.mode=='navigate';e.respondWith(caches.open(C).then(c=>c.match(nav?'./':e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
