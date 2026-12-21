// Service worker: makes the lessons open with no internet AND updates only what changed.
//
// You no longer need to change any version number when you upload new files.
// Each time a student opens the app (with internet), every file is checked with the server:
//   - file NOT changed  -> nothing is downloaded again (the saved copy is used)
//   - file changed/new  -> only that file is downloaded and saved
// Pictures and sounds are saved too, and a changed picture/sound is replaced the next time it is used.
// (Only if you ever want to wipe everything saved on all devices, change CACHE below once.)
const CACHE = 'fme-app';
const CORE = ['./', './index.html', './students-config.js', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // Save each core file on its own, so one missing file can never stop the app from installing
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.all(CORE.map(u => c.add(u).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'fme-media-v1' && k !== 'fme-runtime').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ask the server "did this change?" - unchanged files cost almost no data (the server answers "not modified")
function fresh(req, key) {
  return fetch(req, { cache: 'no-cache' }).then(res => {
    if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key || req, copy)); }
    return res;
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (/youtube|youtu\.be|googlevideo/.test(url.hostname)) return;   // videos need internet
  // Other websites are never saved. Only pictures are saved.
  if (url.origin !== location.origin && req.destination !== 'image') return;

  // The page: checked every time, downloaded only if changed; saved copy when offline
  if (req.mode === 'navigate') {
    e.respondWith(fresh(req, './index.html').catch(() => caches.match('./index.html')));
    return;
  }

  // The class list (students, PINs, locks, extra questions): checked every time, downloaded only if changed
  if (url.origin === location.origin && url.pathname.endsWith('students-config.js')) {
    e.respondWith(fresh(req, './students-config.js').catch(() => caches.match('./students-config.js')));
    return;
  }

  // Everything else of this site (icons, manifest, pictures, sounds): show the saved copy at once,
  // and quietly check for a newer one in the background (replaced only if it changed)
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(req).then(hit => {
        const net = fetch(req, { cache: 'no-cache' }).then(res => {
          if (res && res.ok) { const copy = res.clone(); caches.open('fme-runtime').then(c => c.put(req, copy)); }
          return res;
        }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Pictures from other websites: saved copy first, then the network (and save it)
  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const copy = res.clone(); caches.open('fme-runtime').then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit))
  );
});
