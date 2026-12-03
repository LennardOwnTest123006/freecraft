/* Cross-Origin-Isolation per Service Worker (GitHub Pages kann keine COOP/COEP-Header setzen).
   Wird als Skript in der Seite UND als Service Worker benutzt. Lizenz: MIT-artig, eigene Umsetzung für FreeCraft. */
if (typeof window === "undefined") {
  self.addEventListener("install", () => self.skipWaiting());
  self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
  self.addEventListener("fetch", e => {
    const r = e.request;
    if (r.cache === "only-if-cached" && r.mode !== "same-origin") return;
    e.respondWith(fetch(r).then(res => {
      if (res.status === 0) return res;
      const h = new Headers(res.headers);
      h.set("Cross-Origin-Embedder-Policy", "credentialless");
      h.set("Cross-Origin-Opener-Policy", "same-origin");
      h.set("Cross-Origin-Resource-Policy", "cross-origin");
      return new Response(res.body, {status: res.status, statusText: res.statusText, headers: h});
    }).catch(err => { console.error(err); return Response.error(); }));
  });
} else {
  (() => {
    if (window.crossOriginIsolated) return;
    const n = navigator;
    if (!n.serviceWorker) return;
    n.serviceWorker.register(document.currentScript.src).then(reg => {
      const reload = () => { if (!sessionStorage.getItem("fc_coi")) { sessionStorage.setItem("fc_coi", "1"); location.reload(); } };
      if (reg.active && !n.serviceWorker.controller) reload();
      reg.addEventListener("updatefound", () => {
        const w = reg.installing; if (!w) return;
        w.addEventListener("statechange", () => { if (w.state === "activated") reload(); });
      });
      n.serviceWorker.ready.then(() => { if (!n.serviceWorker.controller) reload(); });
    }).catch(err => console.error("COI-Service-Worker:", err));
  })();
}
