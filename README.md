# Cabas

Liste de courses par rayon (français / espagnol), magasins proches, suivi des prix, conseils d'achat et partage en direct entre deux téléphones.

Application : https://chrissorbadere.github.io/cabas/

## Partage en direct : mise en place (une seule fois)

1. Créer une feuille Google Sheets (n'importe quel nom).
2. Extensions › Apps Script : remplacer le contenu par `apps-script/Code.gs`.
3. Déployer › Nouveau déploiement › type « Application Web ».
   - Exécuter en tant que : moi
   - Qui a accès : tout le monde
4. Copier l'URL `https://script.google.com/macros/s/…/exec`.
5. Dans Cabas : Plus › Partage en direct, coller l'URL, indiquer son prénom, puis « Partager ».
6. « Inviter par WhatsApp » : l'autre téléphone ouvre le lien, indique son prénom et rejoint la liste (l'URL du script est transmise avec l'invitation). Dans l'appli Android : Plus › Partage en direct, coller le message.

## Mettre à jour le script (v2 : placard, menus, prix, dépenses, photos)

1. Feuille Google › Extensions › Apps Script : remplacer tout le code par `apps-script/Code.gs`, enregistrer.
2. Déployer › Gérer les déploiements › ✎ Modifier › Version : Nouvelle version › Déployer.
3. L'URL ne change pas : rien à refaire sur les téléphones.

Toute personne qui possède l'URL du script et le code de la liste peut lire et modifier cette liste.

## Appli Android (Capacitor)

- `android/`, `capacitor.config.json`, `package.json` : projet Capacitor. L'appli charge `chrissorbadere.github.io/cabas/` : les mises à jour web arrivent sans réinstaller.
- Fonctions natives : reconnaissance de texte Google ML Kit (étiquettes, tickets), lecteur de code-barres Google, rappels de péremption.
- `.github/workflows/apk.yml` : à chaque modification de la partie Android, GitHub construit l'APK signé (clé stockée dans les secrets GitHub du dépôt) et le publie dans **Releases**.
- Installer : page **Releases** › dernier `Cabas-….apk` › ouvrir › autoriser l'installation. Puis Plus › Partage en direct › coller le lien d'invitation.

## Sources de données

- Magasins : © contributeurs OpenStreetMap (Overpass, Nominatim)
- Produits : Open Food Facts
- Prix communautaires : Open Prices (ODbL)
- Police : Figtree (SIL Open Font License, `fonts/OFL-Figtree.txt`)
