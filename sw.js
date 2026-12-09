/* Guarda os arquivos do app para funcionar sem internet. Ao mudar os dados, aumente a VERSAO. */
const VERSAO = "sm-v0.36.0";
const ARQUIVOS = ["./", "index.html", "css/app.css", "js/app.js", "js/dados-1ano.js", "js/dados-erer-computacao.js", "js/explicacoes-1ano.js", "js/pontes-1ano.js", "js/criticas-1ano.js", "js/propostas-1ano.js", "js/atividades-1ano.js", "js/materiais-1ano.js",
  "js/dados-2ano.js", "js/explicacoes-2ano.js", "js/pontes-2ano.js", "js/criticas-2ano.js", "js/propostas-2ano.js", "js/atividades-2ano.js", "js/materiais-2ano.js",
  "js/dados-3ano.js", "js/explicacoes-3ano.js", "js/pontes-3ano.js", "js/criticas-3ano.js", "js/propostas-3ano.js", "js/atividades-3ano.js", "js/materiais-3ano.js",
  "js/dados-4ano.js", "js/explicacoes-4ano.js", "js/pontes-4ano.js", "js/criticas-4ano.js", "js/propostas-4ano.js", "js/atividades-4ano.js", "js/materiais-4ano.js",
  "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "img/logo.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSAO).then(c => c.addAll(ARQUIVOS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* Rede primeiro: com internet, sempre pega a versão mais nova; sem internet, usa a guardada. */
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(resp => {
    if (resp.ok && new URL(e.request.url).origin === location.origin) {
      const copia = resp.clone(); caches.open(VERSAO).then(c => c.put(e.request, copia));
    }
    return resp;
  }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
