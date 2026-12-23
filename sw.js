self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e) => {
  // Не кэшируем — простая заглушка для PWA-установки.
  // При желании можно добавить кэш статики.
});