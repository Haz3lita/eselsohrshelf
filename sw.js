/* Eselsohr offline cache. Version dev-1.5.1 (941c8d23) */
const C='eselsohr-dev-1.5.1-941c8d23';
const FILES=['./', 'index.html', 'manifest.webmanifest', 'icons/eselsohr-symbol.svg', 'icons/eselsohr-symbol-192.png', 'icons/eselsohr-symbol-512.png', 'icons/apple-touch-icon.png', 'fonts/fonts.css', 'fonts/fraunces-latin-1.woff2', 'fonts/fraunces-latin-ext-0.woff2', 'fonts/nunito-latin-3.woff2', 'fonts/nunito-latin-ext-2.woff2', 'vendor/zxing.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(C).then(c=>c.put('index.html',cp));return res}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r)))});
