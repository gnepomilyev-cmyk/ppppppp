const CACHE_NAME = "mchs-prep-v3.2";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./data.js",
  "./manifest.json",
  "./img/ac_70_70.png",
  "./img/ac_80_70.png",
  "./img/akp_32.png",
  "./img/bronto_30.png",
  "./img/nozzle_kurs8.png",
  "./img/nozzle_kurs8i.png",
  "./img/nozzle_rsku50.png",
  "./img/nozzle_rsku70.png",
  "./img/ptv_axe.jpg",
  "./img/ptv_belt.jpg",
  "./img/ptv_bop_1.jpg",
  "./img/ptv_bop_2.jpg",
  "./img/ptv_carabiner.jpg",
  "./img/ptv_g600a.jpg",
  "./img/ptv_gp_1.jpg",
  "./img/ptv_gp_2.jpg",
  "./img/ptv_gps600.jpg",
  "./img/ptv_helmet_1.jpg",
  "./img/ptv_helmet_2.jpg",
  "./img/ptv_hoses_1.jpg",
  "./img/ptv_hoses_2.jpg",
  "./img/ptv_hoses_3.jpg",
  "./img/ptv_keys.jpg",
  "./img/ptv_kolonka.jpg",
  "./img/ptv_l3k.jpg",
  "./img/ptv_lomy.jpg",
  "./img/ptv_lp.jpg",
  "./img/ptv_lsh_1.jpg",
  "./img/ptv_lsh_2.jpg",
  "./img/ptv_plsp20.jpg",
  "./img/ptv_rope.jpg",
  "./img/ptv_rs70.jpg",
  "./img/ptv_rsk50.jpg",
  "./img/ptv_rt.jpg",
  "./img/ptv_sv125_1.jpg",
  "./img/ptv_sv125_2.jpg",
  "./img/ptv_svp4.jpg",
  "./img/ptv_tok.jpg",
  "./img/ptv_vs125.jpg",
  "./img/ptv_zaderzhka.jpg",
  "./img/ptv_zazhim.jpg",
  "./img/taiga_551.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
