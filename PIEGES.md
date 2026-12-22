# PIEGES — Cabas

## À retenir
- [2026-12-22] Toute modification d'un article passe par `touch(L, it)` (ou `ptouch`) ; pour un « + / − », donner l'écart en 3ᵉ argument — sinon la fusion entre les deux téléphones perd le changement.
- [2026-12-22] Prix enregistré = prix d'UN paquet avec son contenu ; ligne du chariot = prix TOTAL ; `it.price` vaut pour la quantité `it.pq`.
- [2026-12-22] Le site partage son domaine avec les autres applis : ne jamais effacer de cache ni de service worker qui ne commence pas par `cabas-`.
- [2026-12-22] À chaque version : `APP_VERSION` (index.html), `CACHE_VERSION` (sw.js) et `version.json` ensemble.
- [2026-12-22] Ne pas toucher `package.json`, `android/`, `app-shell/` ou `capacitor.config.json` pour une mise à jour web : cela lance un nouvel APK.
- [2026-12-22] Les noms de produits choisis par Chris l'emportent sur ceux des tickets et du catalogue.

## Pièges rencontrés
- [2026-12-22] Date sans année = produit qui paraît périmé : `fdateS` (ligne), `fdateY` (fiche), `fdate` ailleurs.
- [2026-12-22] Le téléphone de Chris agrandit le texte (environ 130 %) : vérifier le menu du bas à cette taille.
- [2026-12-22] « Pâtes » et « Paté » ont la même clé sans accents : cas traité dans `keyOf`.
- [2026-12-22] Dans l'APK (WebView), le téléchargement d'un fichier `blob:` ne fait rien : la sauvegarde est un texte à copier.
- [2026-12-22] Ajouter un mot au catalogue (`SEED_GEN`) change sa clé : `reK` rattache les anciens prix.
