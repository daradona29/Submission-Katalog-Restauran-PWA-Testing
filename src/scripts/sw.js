import {StaleWhileRevalidate} from 'workbox-strategies';
import {registerRoute} from 'workbox-routing';
import CacheHelper from './utils/cache-helper.js';

// Daftar asset yang akan di-caching
const assetsToCache = [
  './',
  './icons/icon-72x72.png',
  './icons/icon-96x96.png',
  './icons/icon-128x128.png',
  './icons/icon-144x144.png',
  './icons/icon-152x152.png',
  './icons/icon-192x192.png',
  './icons/icon-384x384.png',
  './icons/icon-512x512.png',
  './index.html',
  './favicon.png',
  './app.bundle.js',
  './app.webmanifest',
  './sw.bundle.js',
];

registerRoute(
    new RegExp('^https://restaurant-api.dicoding.dev/'),
    new StaleWhileRevalidate({
      cacheName: 'restaurants-api',
    }),
);

self.addEventListener('install', (event) => {
  event.waitUntil(CacheHelper.cachingAppShell([...assetsToCache]));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(CacheHelper.deleteOldCache());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'cache-api-response') {
    const {data} = event.data;
    caches.open('restaurants-api').then((cache) => {
      const baseUrl = 'https://restaurant-api.dicoding.dev';
      const endpoint = '/list';
      cache.put(
          new Request(baseUrl + endpoint),
          new Response(JSON.stringify(data)),
      );
    });
  }
});

self.addEventListener('fetch', (event) => {
  event.respondWith(CacheHelper.revalidateCache(event.request));
  event.respondWith(
      caches.match(event.request).then((response) => {
        if (response) {
          return response;
        }

        return fetch(event.request).then((fetchResponse) => {
          caches.open('app-cache').then((cache) => {
            cache.put(event.request, fetchResponse.clone());
          });

          if (event.request.url === self.registration.scope) {
            return fetch('/splash.html');
          }

          return fetchResponse;
        });
      }),
  );
});
