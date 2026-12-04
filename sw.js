/* Service worker do Noleto's Rodízio Simulator
   - imagens, emojis e sons: pré-carregados no install; cache-first com
     revalidação em segundo plano (stale-while-revalidate)
   - HTML/CSS/JS: network-first (deploy novo chega na hora), cache como fallback offline
   - música: passa direto (o Howler usa streaming com Range requests)            */
importScripts("js/manifest.js");

const CACHE_ASSETS = `nrs-assets-${MANIFESTO.versao}`;
const CACHE_CODIGO = "nrs-codigo";
const ASSETS = [
  ...Object.values(MANIFESTO.noleto), ...MANIFESTO.imagens, ...MANIFESTO.personagens,
  ...MANIFESTO.emoji, ...MANIFESTO.sfx,
];

self.addEventListener("install", ev => {
  ev.waitUntil((async () => {
    const codigo = await caches.open(CACHE_CODIGO);
    await Promise.all(["./", ...MANIFESTO.codigo, "js/manifest.js"].map(u => codigo.add(u).catch(() => {})));
    const c = await caches.open(CACHE_ASSETS);
    // um por um: se um arquivo falhar, os outros continuam
    await Promise.all(ASSETS.map(async u => { if (!(await c.match(u))) await c.add(u).catch(() => {}); }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", ev => {
  ev.waitUntil((async () => {
    for (const nome of await caches.keys())
      if (nome.startsWith("nrs-assets-") && nome !== CACHE_ASSETS) await caches.delete(nome);
    await self.clients.claim();
  })());
});

const ehCodigo = url => url.pathname.endsWith("/") || /\.(html|js|css)$/.test(url.pathname);

self.addEventListener("fetch", ev => {
  const req = ev.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return;
  if (url.pathname.includes("/assets/music/") || req.headers.has("range")) return;

  if (req.mode === "navigate" || ehCodigo(url)) {
    ev.respondWith((async () => {
      try {
        const resp = await fetch(req);
        if (resp.ok) (await caches.open(CACHE_CODIGO)).put(req, resp.clone());
        return resp;
      } catch {
        return (await caches.match(req, { ignoreSearch: true })) || (await caches.match("./")) || Response.error();
      }
    })());
    return;
  }

  ev.respondWith((async () => {
    const c = await caches.open(CACHE_ASSETS);
    const emCache = await c.match(req, { ignoreSearch: true });
    const daRede = fetch(req).then(resp => { if (resp.ok) c.put(req, resp.clone()); return resp; }).catch(() => null);
    if (emCache) { ev.waitUntil(daRede); return emCache; }
    return (await daRede) || Response.error();
  })());
});
