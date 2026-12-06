'use strict';
/* TrueLift Coach y Escritorio están retirados. Este service worker sustituye
   al antiguo en los navegadores que lo tenían instalado: borra la caché de la
   versión anterior, se da de baja y recarga las pestañas abiertas para que
   muestren el aviso «No disponible». Conservar este archivo en coach/ y en
   escritorio/: es la dirección que esos navegadores consultan al actualizar. */

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', ev => {
  ev.waitUntil((async () => {
    const claves = await caches.keys();
    await Promise.all(claves
      .filter(k => k.startsWith('tlescritorio-') || k.startsWith('tlcoach-'))
      .map(k => caches.delete(k)));
    await self.registration.unregister();
    const pestanas = await self.clients.matchAll({ type: 'window' });
    pestanas.forEach(p => p.navigate(p.url));
  })());
});
