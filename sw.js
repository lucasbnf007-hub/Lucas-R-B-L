const CACHE='vortex-ai-shell-v6';
const CORE=['/','/index.html','/manifest.webmanifest','/mark.svg','/icon-192.png','/icon-512.png','/icon-maskable-512.png','/apple-touch-icon.png','/favicon-32.png','/assets/vortex-logo.png','/vortex-mascote.mp4'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==location.origin)return;event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}return response;}).catch(()=>caches.match('/index.html'))));});
// Push payload: {"title":"VORTEX","body":"mensagem completa","url":"/"}
self.addEventListener('push',event=>{let payload={};try{payload=event.data?event.data.json():{};}catch(_){payload={body:event.data?event.data.text():''};}
const body=typeof payload.body==='string'?payload.body:(typeof payload.message==='string'?payload.message:'Você tem uma nova mensagem.');
const title='VORTEX';
event.waitUntil(self.registration.showNotification(title,{body,icon:'/icon-192.png',badge:'/icon-192.png',data:{url:typeof payload.url==='string'?payload.url:'/'},renotify:true}));});
self.addEventListener('notificationclick',event=>{event.notification.close();const target=new URL(event.notification.data&&event.notification.data.url||'/',self.location.origin).href;event.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{for(const client of clients){if(client.url.startsWith(self.location.origin)&&'focus'in client){client.navigate(target);return client.focus();}}return self.clients.openWindow(target);}));});
