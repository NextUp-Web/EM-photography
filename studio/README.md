# Studio Sanity — textes du site

Cet éditeur ne donne accès qu'aux **textes** du site (Accueil, Portfolio,
À propos, Contact, formulaire), en anglais et en français. Il ne touche ni aux photos,
ni à la mise en page, ni au code. Si Sanity est indisponible ou un champ est vide,
le site garde automatiquement les textes du code.

## Mise en place (une seule fois, par le propriétaire)

1. Créer le projet sur https://www.sanity.io/manage (nom : EM Photography, dataset : `production`)
   et noter l'identifiant du projet (« Project ID »).
2. Dans le dossier `studio/` :
   ```bash
   npm install
   export SANITY_STUDIO_PROJECT_ID=<project id>
   npx sanity login
   npm run seed      # copie les textes actuels dans Sanity (une seule fois)
   npm run deploy    # publie l'éditeur sur https://<nom>.sanity.studio
   ```
3. Dans Vercel (projet em-photography → Settings → Environment Variables), ajouter pour
   Preview et Production : `SANITY_PROJECT_ID` = `<project id>` et `SANITY_DATASET` = `production`.
   Puis redéployer. Aucun jeton secret n'est nécessaire (lecture publique des textes publiés).
4. Sur https://www.sanity.io/manage → projet → Members : mettre la personne en rôle **Editor**
   (jamais Administrator). Un Editor peut corriger et publier les textes, mais ne peut pas
   modifier la structure, les clés, les membres ni supprimer le projet.

## Utilisation par l'éditeur

Ouvrir l'adresse du Studio, choisir « Textes — anglais » ou « Textes — français », corriger,
puis **Publish**. Le site se met à jour en une minute environ.

---

## État actuel (déployé)

- Projet Sanity : **EM Photography** — ID `m9rfspm2`, dataset `production`.
- Éditeur en ligne : https://em-photography.sanity.studio
- **Un seul document**, `site-texts` : chaque texte du site y est écrit en **anglais (à gauche) et
  français (à droite)**, côte à côte. Le reste du site (photos, mise en page) est identique dans les deux langues.
- Variables Vercel : `SANITY_PROJECT_ID` et `SANITY_DATASET` (production et preview).

## Ce que la personne peut faire

1. **Corriger un texte** : ouvrir « Textes du site », dérouler une rubrique (Menu et boutons, Accueil,
   Portfolio, À propos, Contact, Formulaire, Reportages, Descriptions des photos, Google), modifier.
2. **Enregistrer** : Sanity enregistre tout seul (brouillon). Pour mettre en ligne : bouton **Publish** en bas à droite.
3. **Mettre en forme** : zone « Mise en forme des textes » — police, taille, gras, italique, souligné, majuscules,
   couleur, alignement, déplacement, largeur, espacement. La mise en forme vaut pour les deux langues.
   Dans un texte, `**mot**` = gras, `*mot*` = italique, `__mot__` = souligné.

Après **Publish**, le site se met à jour en environ une minute. Le rôle Sanity **Editor** suffit.

## Photos et sections de texte

**Photos** (« Photos (remplacer, recadrer, masquer, ajouter) »)
- Chaque photo du site a un emplacement fixe. Cliquer sur l'emplacement, importer une image, puis utiliser l'icône de recadrage pour choisir la zone à garder et le point important. Une image trop grande est réduite automatiquement.
- Emplacement vide = la photo d'origine reste en place.
- Galeries : « Masquer cette photo » retire le cadre ; « Photos ajoutées à la fin » ajoute des photos après les existantes.
- La mise en page ne change jamais.

**Sections de texte ajoutées**
- Pleine largeur, lues de gauche à droite, affichées en bas de la page choisie (accueil, portfolio, à propos, contact).
- Chaque section : petit titre, titre, paragraphes (EN | FR) et alignement.

## Aperçu, versions précédentes et sécurité (éditeur à déployer une fois)

Ces aides sont du code : elles demandent de déployer cet éditeur **une seule fois** depuis un ordinateur connecté à Sanity.

```bash
cd studio
npm install
export SANITY_STUDIO_PROJECT_ID=m9rfspm2
npx sanity login
npm run deploy   # nom d'adresse proposé : em-photography-editeur
```

Ce que l'éditeur apporte :
- **Aperçu** : chaque emplacement montre la photo d'origine du site (lue sur `SANITY_STUDIO_SITE_URL`, par défaut https://em-photography.vercel.app) et la photo importée.
- **Photo en couleurs** : une photo importée s'affiche telle quelle, jamais en noir et blanc.
- **Sauvegarder et publier** : à chaque clic, les 2 versions précédentes de chaque texte ou photo modifié sont gardées. Les modifications sont aussi enregistrées automatiquement en brouillon pendant la saisie.
- **Revenir en arrière, élément par élément** : sous chaque texte, « Versions précédentes » (revenir en EN + FR, EN seul ou FR seul) ; sous chaque photo, « Photos précédentes » (« Remettre celle-ci »). Seul cet élément change.
- **Double confirmation** avant de retirer une photo, une ligne, une photo ajoutée, une section ou une description.
- Le document ne peut ni être supprimé, ni dupliqué, ni dépublié.
- « Annuler mes modifications » et l'historique complet du document restent disponibles en dernier recours.

## Aperçu du site à côté de l'éditeur (onglet « Presentation »)

Dans l'éditeur, l'onglet **Presentation** affiche le site à droite et le formulaire à gauche. Les modifications (non publiées) apparaissent sur le site toutes les ~2,5 secondes ; un clic sur un texte du site ouvre son champ.

À faire une seule fois :
1. Sanity → projet EM Photography → **API → Tokens → Add API token** : rôle **Viewer** (lecture seule).
2. Vercel → projet em-photography → **Settings → Environment Variables** : `SANITY_API_READ_TOKEN` = cette clé (Production et Preview). Redéployer.

Sans cette clé, le site fonctionne normalement ; seul l'aperçu est désactivé.
Le site public n'est pas modifié : l'aperçu n'est activé que pour la personne qui l'ouvre depuis l'éditeur.
