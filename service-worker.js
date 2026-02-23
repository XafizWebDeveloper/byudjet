const CACHE_NAME = 'budget-cache-v5'
const urlsToCache = [
  '/index.html',
  '/js.js',
  '/style.css',
  '/docx.min.js',
  '/FileSaver.min.js',
  '/icon-192.png',
  '/icon-512.png',
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(urlsToCache)),
  )
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches
      .match(event.request)
      .then((response) => response || fetch(event.request)),
  )
})
