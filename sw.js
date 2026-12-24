const base=self.registration.scope, prefix='egfr-slope:'+base+':', key=prefix+'2.6.0';
const files=['index.html','manifest.webmanifest','icon192.png','icon512.png'].map(f=>new URL(f,base).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==key).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const r=e.request,url=r.url===base?files[0]:r.url;
 if(r.method!=='GET'||!files.includes(url))return;
 e.respondWith(fetch(r).then(response=>response.ok?response:Promise.reject()).catch(()=>caches.open(key).then(c=>c.match(url))));
});
