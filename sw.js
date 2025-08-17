const CACHE_NAME = 'taboo-online-cache-v1';
const urlsToCache = [
  './gemini.html',
  'https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js'
  // Aggiungi qui i percorsi delle tue icone, es: './icona-192.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response; // Restituisce la risorsa dalla cache
        }
        return fetch(event.request); // Altrimenti, la richiede dalla rete
      }
    )
  );
});