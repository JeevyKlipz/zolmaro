const cacheName =
    "zolmaro-" + encodeURIComponent(self.registration.scope) + "-2ff50ff327d818a9",
  assets = ["./account-deletion.html","./app.css","./app.js","./chunk-SQE76S5B.js","./dm-sans-latin-wght-normal-X7UMQEPN.woff2","./icon180.png","./icon192.png","./icon512.png","./index.html","./manifest.webmanifest","./maplibre-gl-5ZMQH3QL.js","./mark.svg","./NOTICES.txt","./privacy.html","./requests.js","./rider.css","./terms.html","./assets/bike_style_cargo.jpg","./assets/bike_style_commuter.jpg","./assets/bike_style_dirt_emoto.jpg","./assets/bike_style_emtb.jpg","./assets/bike_style_fat_tire.jpg","./assets/bike_style_folding.jpg","./assets/bike_style_scrambler.jpg","./assets/bike_style_trike.jpg","./assets/club_coast.webp"];
self.addEventListener("install", (e) =>
  e.waitUntil(caches.open(cacheName).then((c) => c.addAll(assets))),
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
          )) || fetch(e.request),
      ),
  );
});
