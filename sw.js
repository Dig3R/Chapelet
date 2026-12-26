/* Garde le site sur l'appareil : une fois ouvert, on peut prier même sans réseau. */
const V = "chapelet-f79e4b2699";
const PRIER = ["./", "polices/alegreya-sans-500.woff2", "polices/alegreya-sans-700.woff2", "images/chapelet-md.webp", "images/chapelet-eteint.webp", "images/velin-boucle.webp", "images/rinceau-roses.webp", "images/rinceau-haut.webp", "images/fleurettes.webp", "images/lettres-2.webp", "images/bouts.webp", "images/enfile.webp", "images/velin-page.webp", "images/filet.webp", "images/fleur-bleue.webp", "images/fleur-bourrache.webp", "images/fleur-bouton.webp", "images/fleur-marguerite.webp", "images/fleur-marguerite2.webp", "images/fleur-mauve.webp", "images/fleur-oeillet.webp", "images/fleur-papillon.webp", "images/fleur-pensee.webp", "images/fleur-pois.webp", "images/fleur-pois2.webp", "images/fleur-pompon.webp", "images/fleur-rose.webp", "images/fleur-rose-cote.webp", "images/fleur-rose-rouge.webp", "images/ini-A.webp", "images/ini-C.webp", "images/ini-D.webp", "images/ini-G.webp", "images/ini-H.webp", "images/ini-I.webp", "images/ini-J.webp", "images/ini-M.webp", "images/ini-N.webp", "images/ini-O.webp", "images/ini-P.webp", "images/ini-S.webp"];
const range = (q, r) => { if (r.ok && r.type === "basic"){ const c = r.clone(); caches.open(V).then(k => k.put(q, c)); } return r; };
addEventListener("install", e => e.waitUntil(caches.open(V).then(k => k.addAll(PRIER)).then(() => skipWaiting())));
addEventListener("activate", e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(x => x !== V).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener("fetch", e => {
  const q = e.request; if (q.method !== "GET" || new URL(q.url).origin !== location.origin) return;
  /* la page : la plus récente, ou celle de la dernière visite si le réseau manque ; le reste : ce qui est déjà gardé d'abord */
  e.respondWith(q.mode === "navigate" ? fetch(q).then(r => range("./", r)).catch(() => caches.match("./")) : caches.match(q).then(r => r || fetch(q).then(r => range(q, r))));
});
