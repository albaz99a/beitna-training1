const CACHE_NAME = "beitna-mobile-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./P1.html",
  "./p2.html",
  "./manifest.json",
  "./icon.svg",
  "./routes-manifest.json",
  "./P1.html",
  "./p2.html",
  "./AAA/A1.html",
  "./AAA/A2.html",
  "./AAA/A3.html",
  "./AAA/A4.html",
  "./AAA/A5.html",
  "./AAA/A6.html",
  "./AAA/A7.html",
  "./AAA/A8.html",
  "./AAA/A9.html",
  "./AAA/A10.html",
  "./AAA/A11.html",
  "./AAA/A12.html",
  "./AAA/A13.html",
  "./AAA/A14.html",
  "./CCC/C1.html",
  "./CCC/C2.html",
  "./CCC/C3.html",
  "./CCC/C4.html",
  "./CCC/C5.html",
  "./CCC/C6.html",
  "./CCC/C7.html",
  "./CCC/C8.html",
  "./CCC/C9.html",
  "./CCC/C10.html",
  "./CCC/C11.html",
  "./CCC/C12.html",
  "./CCC/C13.html",
  "./CCC/C14.html",
  "./CCC/C15.html",
  "./CCC/C16.html",
  "./CCC/C17.html",
  "./CCC/C18.html",
  "./CCC/C19.html",
  "./SSS/S1.html",
  "./SSS/S2.html",
  "./SSS/S3.html",
  "./SSS/S4.html",
  "./SSS/S5.html",
  "./SSS/S6.html",
  "./SSS/S7.html",
  "./SSS/S8.html",
  "./SSS/S9.html",
  "./SSS/S10.html",
  "./SSS/S11.html",
  "./SSS/S12.html",
  "./SSS/S13.html",
  "./SSS/S14.html",
  "./SSS/S15.html",
  "./SSS/S16.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
