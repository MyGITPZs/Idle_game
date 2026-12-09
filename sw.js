// Network-first (ข้ามแคช HTTP ของเบราว์เซอร์ด้วย no-cache): เปิดออนไลน์จะได้เวอร์ชันล่าสุดเสมอ ออฟไลน์ใช้ของที่แคชไว้
const C='idlebound-v2'; // เปลี่ยนเลขเวอร์ชันทุกครั้งที่ปล่อยอัปเดต เพื่อล้างแคชเก่า
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return; // HEAD ที่ใช้ซิงก์เวลาต้องผ่านเน็ตจริง
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('index.html'))));
});
