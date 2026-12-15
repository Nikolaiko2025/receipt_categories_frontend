const scope = self.registration.scope;
const prefix = `receipt-categories:${scope}:`;
const cacheName = `${prefix}84f16b7c86f88728`;
const files = ["index.html","manifest.webmanifest","assets/index-DNji3vy6.js","assets/index-Bmh55tVi.css","DefaultImage.jpg","DefaultVideo.mp4","favicon.svg","receipt-192.png","receipt-512.png"];
const assetUrls = new Set(files.map((file) => new URL(file, scope).href));
const indexUrl = new URL("index.html", scope).href;
const videoUrl = new URL("DefaultVideo.mp4", scope).href;

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([...assetUrls].map((url) => new Request(url, { cache: "reload" })));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((key) => key.startsWith(prefix) && key !== cacheName).map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  if (request.mode === "navigate" && request.url.startsWith(scope)) {
    event.respondWith(fromCache(indexUrl, request));
  } else if (assetUrls.has(request.url)) {
    event.respondWith(fromCache(request.url, request));
  }
});

async function fromCache(url, request) {
  const cache = await caches.open(cacheName);
  const response = await cache.match(url);
  if (!response) return fetch(request);

  const range = request.headers.get("Range");
  if (url !== videoUrl || !range) return response;

  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return fetch(request);

  const video = await response.blob();
  const start = match[1] ? Number(match[1]) : Math.max(0, video.size - Number(match[2]));
  const end = match[1] && match[2] ? Math.min(Number(match[2]), video.size - 1) : video.size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${video.size}` } });

  return new Response(video.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": "video/mp4",
      "Content-Range": `bytes ${start}-${end}/${video.size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}
