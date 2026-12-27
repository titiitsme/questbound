// Réseau d'abord, copie locale si hors ligne
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open('qb').then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request))
  );
});
