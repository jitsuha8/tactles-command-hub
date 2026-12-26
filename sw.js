const CACHE='command-hub-v2';
const FILES=['./','./index.html','./styles.css','./app.js','./manifest.webmanifest','./assets/app-icon.png','./assets/header_hero.webp','./assets/profile_avatar.webp','./assets/today_scenery.webp','./assets/jitsuha.webp','./assets/uma_lab.webp','./assets/side_business.webp','./assets/ideas.webp','./assets/archive.webp','./assets/schedule.webp','./assets/rules.webp','./assets/revenue.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method==='GET')e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));});
