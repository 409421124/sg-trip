// 離線快取：第一次打開後，沒網路也能看
const CACHE='sg-trip-v2';
const FILES=["./", "index.html", "data.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "img/0200.jpg", "img/02de.jpg", "img/092a.jpg", "img/0b43.jpg", "img/1a57.jpg", "img/2945.jpg", "img/29e3.jpg", "img/2ea0.jpg", "img/3040.jpg", "img/304f.jpg", "img/35a6.jpg", "img/385f.jpg", "img/3bd7.jpg", "img/3e54.jpg", "img/3e5e.jpg", "img/3f43.jpg", "img/42a6.jpg", "img/4700.jpg", "img/4f35.jpg", "img/57af.jpg", "img/5a96.jpg", "img/5eff.jpg", "img/6afd.jpg", "img/715d.jpg", "img/7d1d.jpg", "img/8162.jpg", "img/92aa.jpg", "img/9491.jpg", "img/97fd.jpg", "img/aa50.jpg", "img/af26.jpg", "img/bbaf.jpg", "img/c17e.jpg", "img/c19a.jpg", "img/c83b.jpg", "img/d0bf.jpg", "img/d819.jpg", "img/e2ef.jpg", "img/e6ca.jpg"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
