// Service worker: guarda la app en el dispositivo para que funcione sin conexión.
// Al publicar una versión nueva, cambia VERSION para que los dispositivos se actualicen.
const VERSION = 'mew-202612150146-90u';
const ASSETS = [
  './', './index.html', './css/styles.css', './manifest.webmanifest',
  './js/app.js', './js/store.js', './js/speech.js', './js/srs.js', './js/exercises.js',
  './data/curriculum.js', './data/phonetics.js', './data/units/index.js',
  './data/units/A0-001.js',
  './data/units/A0-002.js',
  './data/units/A0-003.js',
  './data/units/A0-004.js',
  './data/units/A0-005.js',
  './data/units/A0-006.js',
  './data/units/A0-007.js',
  './data/units/A0-008.js',
  './data/units/A0-009.js',
  './data/units/A0-011.js',
  './data/units/A0-012.js',
  './data/units/A0-013.js',
  './data/units/A0-014.js',
  './data/units/A0-015.js',
  './data/units/A0-016.js',
  './data/units/A0-017.js',
  './data/units/A0-018.js',
  './data/units/A0-019.js',
  './data/units/A0-021.js',
  './data/units/A0-022.js',
  './data/units/A0-023.js',
  './data/units/A0-024.js',
  './data/units/A0-025.js',
  './data/units/A0-026.js',
  './data/units/A0-027.js',
  './data/units/A0-028.js',
  './data/units/A0-029.js',
  './data/units/A0-031.js',
  './data/units/A0-032.js',
  './data/units/A0-033.js',
  './data/units/A0-034.js',
  './data/units/A0-035.js',
  './data/units/A0-036.js',
  './data/units/A0-037.js',
  './data/units/A0-038.js',
  './data/units/A0-039.js',
  './data/units/A1-001.js',
  './data/units/A1-002.js',
  './data/units/A1-003.js',
  './data/units/A1-004.js',
  './data/units/A1-005.js',
  './data/units/A1-006.js',
  './data/units/A1-007.js',
  './data/units/A1-008.js',
  './data/units/A1-009.js',
  './data/units/A1-011.js',
  './data/units/A1-012.js',
  './data/units/A1-013.js',
  './data/units/A1-014.js',
  './data/units/A1-015.js',
  './data/units/A1-016.js',
  './data/units/A1-017.js',
  './data/units/A1-018.js',
  './data/units/A1-019.js',
  './data/units/A1-021.js',
  './data/units/A1-022.js',
  './data/units/A1-023.js',
  './data/units/A1-024.js',
  './data/units/A1-025.js',
  './data/units/A1-026.js',
  './data/units/A1-027.js',
  './data/units/A1-028.js',
  './data/units/A1-029.js',
  './data/units/A1-031.js',
  './data/units/A1-032.js',
  './data/units/A1-033.js',
  './data/units/A1-034.js',
  './data/units/A1-035.js',
  './data/units/A1-036.js',
  './data/units/A1-037.js',
  './data/units/A1-038.js',
  './data/units/A1-039.js',
  './data/units/A1-041.js',
  './data/units/A1-042.js',
  './data/units/A1-043.js',
  './data/units/A1-044.js',
  './data/units/A1-045.js',
  './data/units/A1-046.js',
  './data/units/A1-047.js',
  './data/units/A1-048.js',
  './data/units/A1-049.js',
  './data/units/A1-051.js',
  './data/units/A1-052.js',
  './data/units/A1-053.js',
  './data/units/A1-054.js',
  './data/units/A1-055.js',
  './data/units/A1-056.js',
  './data/units/A1-057.js',
  './data/units/A1-058.js',
  './data/units/A1-059.js',
  './icons/icon.svg', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Red primero (para recibir actualizaciones) y, sin conexión, la copia guardada.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(VERSION).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('./index.html')))
  );
});
