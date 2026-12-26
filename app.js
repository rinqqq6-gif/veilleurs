// Version installée sur l'écran d'accueil : elle se met à jour seule, sans couper un combat.
if ("serviceWorker" in navigator) {
  let known = !!navigator.serviceWorker.controller,
    fresh = false;
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (!known) {
      // Première visite : le décor affiché est arrivé avant la mise en réserve, on l'y ajoute.
      for (const r of performance.getEntriesByType("resource")) fetch(r.name).catch(() => {});
      return (known = true);
    }
    // Le jeu vient d'ouvrir : autant repartir tout de suite sur la nouvelle version. Sinon, au prochain retour.
    if (performance.now() < 15000) location.reload();
    fresh = true;
  });
  navigator.serviceWorker.register("sw.js", { updateViaCache: "none" }).then(
    (r) =>
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) return;
        if (fresh) location.reload();
        else r.update().catch(() => {});
      }),
    (e) => console.warn("Jeu hors ligne indisponible", e),
  );
}
