// 밤의 서재: 인터넷이 끊겨도 마지막으로 연 서재가 열리게. 화면은 늘 새로 물어보고, 안 되면 저장본.
const C='seojae-e05e2fc260';
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.webmanifest','./icon-192.png']).catch(()=>{}))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('seojae-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url);
  if(u.origin===location.origin&&!/\/(rooms|hanchaek)\/|jangbu\.html$/.test(u.pathname)&&(r.mode==='navigate'||u.pathname.endsWith('/seojae/'))){   // 12/9 방들 복도(rooms/)·12/29 한책읽기 방(hanchaek/)·장부는 서재 저장본에 덮어쓰지 않음
    e.respondWith(fetch(r.url,{cache:'no-cache',credentials:'same-origin'}).then(res=>{ const cp=res.clone(); caches.open(C).then(c=>c.put('./',cp)); return res; }).catch(()=>caches.match('./'))); return; }
  if(u.origin===location.origin&&/\.png$|\.webmanifest$/.test(u.pathname)||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{ if(res.ok||res.type==='opaque'){ const cp=res.clone(); caches.open(C).then(c=>c.put(r,cp)); } return res; }))); }
});
