/* Web Rádio Juac — service worker
   Regra de ouro: o áudio ao vivo (Brascast) NUNCA é cacheado.
   Só tratamos pedidos do próprio site do app (mesma origem).
   Qualquer pedido para outro domínio — streaming, WhatsApp, YouTube,
   redes sociais — passa direto, sem o service worker tocar. */
var CACHE = 'juac-app-v42';
var CORE = [
  './',
  'index.html',
  'manifest.json',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return cache.addAll(CORE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);

  // Fora do nosso domínio: NÃO intercepta (streaming ao vivo incluso).
  if (url.origin !== self.location.origin) return;
  // Defesa extra: qualquer menção à Brascast passa direto.
  if (url.href.indexOf('brascast.com') !== -1) return;
  // Áudio/vídeo nunca vai para o cache.
  if (req.destination === 'audio' || req.destination === 'video') return;

  // Página principal: rede primeiro (conteúdo fresco), cache como reserva offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html');
      })
    );
    return;
  }

  // Demais arquivos do app (imagens, dados, ícones): cache primeiro,
  // busca na rede e guarda para a próxima vez.
  event.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') {
          var copy = res.clone();
          caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        }
        return res;
      });
    })
  );
});
