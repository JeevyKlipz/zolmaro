const cacheName =
    "zolmaro-" + encodeURIComponent(self.registration.scope) + "-c21467be655b4983",
  assets = ["./account-deletion.html","./app.css","./app.js","./chunk-SQE76S5B.js","./dm-sans-latin-wght-normal-X7UMQEPN.woff2","./garage.html","./HankenGrotesk-OFL.txt","./icon180.png","./icon192.png","./icon512.png","./index.html","./manifest.webmanifest","./maplibre-gl-5ZMQH3QL.js","./mark.svg","./motorola.css","./NOTICES.txt","./privacy.html","./requests.js","./ride.html","./rider.css","./terms.html","./assets/bike_cutout_cargo.webp","./assets/bike_cutout_commuter.webp","./assets/bike_cutout_dirt_emoto.webp","./assets/bike_cutout_emtb.webp","./assets/bike_cutout_fat_tire.webp","./assets/bike_cutout_folding.webp","./assets/bike_cutout_scrambler.webp","./assets/bike_cutout_trike.webp","./assets/bike_model_aventon_level3.webp","./assets/bike_model_lectric_xp3.webp","./assets/bike_model_lectric_xp_lite2.webp","./assets/bike_model_radrunner_max.webp","./assets/bike_model_super73_r_adventure.webp","./assets/bike_model_super73_s2.webp","./assets/bike_style_cargo.jpg","./assets/bike_style_commuter.jpg","./assets/bike_style_dirt_emoto.jpg","./assets/bike_style_emtb.jpg","./assets/bike_style_fat_tire.jpg","./assets/bike_style_folding.jpg","./assets/bike_style_scrambler.jpg","./assets/bike_style_trike.jpg","./assets/club_coast.webp","./assets/hanken_grotesk.ttf","./assets/z0.svg","./assets/z1.svg","./assets/z2.svg","./assets/z3.svg","./assets/z4.svg","./assets/z5.svg","./assets/z6.svg"];
self.addEventListener("install", (e) =>
  e.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(path => new Request(path, {cache: "reload"})));
    await self.skipWaiting();
  })()),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (
          key.startsWith(
            "zolmaro-" + encodeURIComponent(self.registration.scope) + "-",
          ) &&
          key !== cacheName
        )
          await caches.delete(key);
      await clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (
    e.request.method !== "GET" ||
    !url.href.startsWith(self.registration.scope)
  )
    return;
  e.respondWith(
    caches
      .open(cacheName)
      .then(
        async (c) =>
          (await c.match(
            e.request.mode === "navigate" && url.pathname.endsWith("/") ? "./index.html" : e.request,
            {ignoreSearch: true})) || fetch(e.request),
      ),
  );
});

