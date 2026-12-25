// Keep API responses, administration and audio out of the service worker.
// The catalog always uses the network; no private content is cached.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.mode !== "navigate") return;

  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (
    url.origin !== scope.origin ||
    (url.pathname !== scope.pathname &&
      url.pathname !== scope.pathname + "index.html")
  ) return;

  event.respondWith(
    fetch(request).catch(() => new Response(
      '<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Podcast Crawler – Offline</title><body style="font:1rem system-ui;background:#f8f6ef;color:#203d35;padding:2rem"><h1>Podcast Crawler</h1><p>Du bist offline. Verbinde dich mit dem Internet, um den Katalog zu laden.</p><a href="">Erneut versuchen</a></body></html>',
      { status: 503, headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } },
    )),
  );
});
