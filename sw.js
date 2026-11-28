// Nullstorm service worker: precaches the game for offline play.
// Bump VERSION on every release so players get the new files.
const VERSION='0.10.0',CACHE='nullstorm-'+VERSION,FONTS='nullstorm-fonts';
const ASSETS=["./", "index.html", "css/style.css", "js/00-core.js", "js/01-state.js", "js/02-audio.js", "js/03-upgrades.js", "js/04-spawners.js", "js/05-effects.js", "js/06-combat.js", "js/07-firing.js", "js/08-enemies.js", "js/09-update.js", "js/10-render.js", "js/11-ui.js", "js/12-input.js", "js/13-hazards.js", "js/14-ultimates.js", "js/15-main.js", "js/16-trials.js", "js/17-content.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('nullstorm-')&&k!==CACHE&&k!==FONTS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>hit||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res})));return}
 if(u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'){e.respondWith(caches.open(FONTS).then(c=>c.match(r).then(hit=>{const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}).catch(()=>hit);return hit||net})))}});
