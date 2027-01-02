// Salva l'app sul dispositivo, così si apre anche senza rete.
// A ogni modifica dei file dell'app va aumentato questo numero: è così che
// il telefono si accorge della versione nuova.
const VERSIONE = 29;

const PREFISSO = 'mia-agenda-app-';
const CACHE = PREFISSO + VERSIONE;
const FILE = [
  './',
  'giochi.js',
  'macchine.js',
  'nativo.js',
  'en/index.html',
  'en/giochi.js',
  'en/macchine.js',
  'en/nativo.js',
  'manifest.webmanifest',
  'icone/icona-180.png',
  'icone/icona-192.png',
  'icone/icona-512.png',
  'caratteri/schibsted-grotesk-latin-wght-normal.woff2',
  'caratteri/schibsted-grotesk-latin-ext-wght-normal.woff2',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith(PREFISSO) && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'aggiorna') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const pagina = /\/en\/(index\.html)?$/.test(new URL(r.url).pathname) ? 'en/index.html' : './';
    const salvato = await c.match(r.mode === 'navigate' ? pagina : r, { ignoreSearch: true });
    return salvato || fetch(r);
  })());
});
