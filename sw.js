const CACHE = "matrimatic-v2";
const FILES = [
  "./",
  "index.html",
  "chooseop.html",
  "inverse.html",
  "style.css",
  "images/logo.png",
  "images/matrimatic.png",
  "images/arrow.png",
  "images/arrow2.png",
  "fonts/Gochi_Hand/GochiHand-Regular.ttf"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
