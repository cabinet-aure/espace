// Tickets AURE : nécessaire pour l'installation de l'appli. Ne garde rien en cache.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
