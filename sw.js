const CACHE='parcel-app-v30';
const ASSETS=['./','./index.html','https://cdn.jsdelivr.net/npm/zxing-wasm@2/dist/iife/reader/index.js','https://cdn.jsdelivr.net/npm/zxing-wasm@2/dist/reader/zxing_reader.wasm','https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(clients.claim());});
self.addEventListener('fetch',e=>{
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    const copy=res.clone();
    caches.open(CACHE).then(c=>c.put(e.request,copy));
    return res;
  }).catch(()=>caches.match('./index.html'))));
});
