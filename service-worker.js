const CACHE_NAME = "readify-cache-v1";
const CACHE_FILES = [
  "index.html",
  "explorer.html",
  "tracker.html",
  "recommender.html",
  "flow.html",
  "feedback.html",
  "css/base.css",
  "css/navbar.css",
  "css/footer.css",
  "css/home.css",
  "css/explorer.css",
  "css/tracker.css",
  "css/recommender.css",
  "css/flow.css",
  "css/feedback.css",
  "js/data.js",
  "js/utils.js",
  "js/navbar.js",
  "js/home.js",
  "js/explorer.js",
  "js/tracker.js",
  "js/recommender.js",
  "js/flow.js",
  "js/feedback.js",
  "manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CACHE_FILES))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
