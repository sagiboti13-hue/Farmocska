// Farmocska kezelő 2.3.1 – ez a fájl fogadja a telefonos értesítéseket.
// Minden beérkező értesítést maga jelenít meg, akkor is, ha az app a háttérben
// vagy bezárva van (a Firebase alap viselkedése helyett, ami egyes Androidokon elnyelte).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (x) { p = { notification: { title: 'Farmocska', body: e.data ? e.data.text() : '' } }; }
  const n = p.notification || {};
  const link = (p.fcmOptions && p.fcmOptions.link) || (p.fcm_options && p.fcm_options.link) || n.click_action || './';
  e.waitUntil(self.registration.showNotification(n.title || 'Farmocska', {
    body: n.body || '',
    icon: n.icon || 'icon-192.png',
    badge: n.badge || 'icon-192.png',
    tag: n.tag || undefined,
    renotify: !!n.tag,
    data: { link }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const link = (e.notification.data && e.notification.data.link) || './';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all) {
      if (c.url.startsWith(self.registration.scope)) {
        try { await c.navigate(link); } catch (x) {}
        return c.focus();
      }
    }
    return self.clients.openWindow(link);
  })());
});
