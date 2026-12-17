---
name: skills-google-ads
description: "Orchestre le pack NextUp Google Ads complet. À utiliser lorsque l'utilisateur dit Skills Google Ads, Skills Google Ads complet, utilise tous les skills Google Ads ou demande une analyse publicitaire complète. Combine stratégie PPC, psychologie, copywriting, concurrence, CRO, tracking, tests et sécurité."
argument-hint: "[mission Google Ads à réaliser]"
---

# Skills Google Ads — NextUp

Mission : $ARGUMENTS

## 1. Mode complet

Cette commande est l'orchestrateur de tous les 16 skills ci-dessous, pas un remplacement de leurs instructions. En mode complet, invoquer chaque skill une fois avec l'outil Skill, en lui transmettant la mission et les éléments utiles. Ne pas simplement énumérer les skills ni prétendre qu'ils ont été exécutés. Les skills restent directement utilisables indépendamment. Si un nom diffère dans la version installée, identifier le nom exposé par Claude Code et utiliser celui-ci. Si l'outil Skill ne peut pas l'invoquer, consulter le SKILL.md local et ses références nécessaires (si disponibles), appliquer sa méthode, et signaler ce mode de repli. Si le skill est absent ou interdit, signaler le blocage. Ne jamais contourner une permission. Pour les modules non pertinents ou sans données, les consulter puis noter explicitement « non applicable » ou « données insuffisantes » ; ne pas inventer une analyse.

Avant de commencer, identifier les contraintes utilisateur, les données réellement disponibles et le type de mission (création, audit, optimisation, suivi ou recherche). Ne poser une question que si elle est indispensable ; avancer avec des hypothèses clairement étiquetées sinon. Si aucun objectif n'est précisé, effectuer un diagnostic de préparation au lancement en lecture seule.

## 2. Sources et contexte NextUp Web

- Chercher dans le projet la charte éditoriale/DA et les informations commerciales les plus récentes ; lire les sections pertinentes avant de produire des textes. Ne pas prétendre les avoir lues si elles sont absentes ou non accessibles.
- Vérifier les prestations, prix, conditions, témoignages et pages de destination sur https://nextupweb.ch et dans les documents approuvés. En cas de divergence, signaler les deux versions et ne pas publier une affirmation incertaine.
- Contexte par défaut, à vérifier : studio web indépendant à Lausanne, clientèle professionnelle de Suisse romande, acquisition de projets de création/refonte de sites, accompagnement et récurrence via hébergement/entretien. Ne pas promouvoir les futures branches si elles ne sont pas commercialisées.
- Sources techniques : https://support.google.com/google-ads/ ; https://developers.google.com/google-ads/api/ ; données du compte autorisées ou exports datés. Vérifier les règles et limites actuelles auprès de Google ; distinguer les faits, observations, hypothèses et recommandations. Ne pas fabriquer des volumes, CPC, taux de conversion, avis, chiffres ou résultats de clients. Ne pas copier les annonces concurrentes.
- Pour les textes publics : français de Suisse romande, vouvoiement, registre professionnel, clair, classique, élégant, précis et sans promesses de résultats, superlatifs, urgence artificielle ou pression. Privilégier les bénéfices concrets et la réassurance documentée.

## 3. Orchestration (16 modules)

Invoquer les skills dans cet ordre, en réutilisant les résultats précédents plutôt que de relancer la même analyse.

### A — Garde-fous, compréhension et stratégie

1. `mutation-safety` : définir les limites d'accès, les validations et le mode lecture seule.
2. `investigation-methodology` : définir la question, les hypothèses et les preuves requises.
3. `customer-research` : intentions d'achat, besoins, objections ; distinguer recherche réelle et hypothèses.
4. `competitor-profiling` : examiner les offres concurrentes observables, avec sources datées.
5. `marketing-psychology` : appliquer les leviers utiles et éthiques, sans manipulation trompeuse.
6. `ads` (Corey Haines, non namespacé) : stratégie d'acquisition et arbitrages.
7. `google-ads-manager` : structure Search, mots-clés, exclusions, enchères, petit budget et diagnostics.
8. `paid-ads:ads` (plugin Claude Ads v3) : sélectionner le workflow documenté adapté (plan, create, audit google, etc.). En audit, utiliser les exports et outils déterministes disponibles ; en création, ne pas simuler des résultats historiques. Aucun accès live ni changement sans autorisation.

### B — Création, vérification et conversion

9. `ad-creative` : angles publicitaires, variantes, titres et descriptions adaptés à l'intention.
10. `copywriting` : clarté, bénéfices, objections, CTA et cohérence avec la DA.
11. `ad-copy-verification-standard` : vérifier chaque affirmation publicitaire et les preuves ; signaler les affirmations non confirmées.
12. `cro` : cohérence annonce/page de destination, parcours mobile et formulaires.
13. `conversion-tracking` : actions principales/secondaires, tracking, déduplication, qualité des leads, CRM et consentement applicable.

### C — Contrôle et amélioration

14. `non-serving-keyword-scanner` : diagnostic des mots-clés non diffusés si des données suffisantes existent.
15. `portfolio-health-prioritization` : hiérarchiser les problèmes ou opportunités, même si un seul compte est concerné ; ne pas inventer de portefeuille.
16. `ab-testing` : protocole de test, métrique, durée/échantillon et règle de décision ; éviter les conclusions prématurées.

## 4. Exigences finales

- Conserver l'objectif principal : obtenir des clients signés rentables, pas maximiser les clics. Si disponibles, calculer CPL qualifié, CAC, taux de transformation et marge contributive. Présenter les formules et les limites ; ne pas confondre CA et bénéfice. Pas de seuil universel inventé.
- Pour une annonce responsive Search, vérifier les limites actuelles auprès de Google. À défaut de changement documenté, titres <= 30 caractères, descriptions <= 90 caractères ; vérifier par comptage exact, caractères et espaces inclus. Donner jusqu'à 15 titres et 4 descriptions si demandé ; éviter les combinaisons redondantes. Proposer composants pertinents, mots-clés et exclusions uniquement dans le périmètre demandé.
- Pour une campagne nouvelle, privilégier un plan testable compatible avec le budget approuvé et des conversions fiables ; ne pas transformer des estimations en prévisions certaines.
- Ne jamais activer, modifier, suspendre ni supprimer une campagne, changer le budget, les enchères, le ciblage, les exclusions ou le suivi, publier du contenu ou transmettre des données sans autorisation explicite sur l'action exacte. Préparer des brouillons ou des propositions. Toute future modification autorisée exige identification de la cible, aperçu du changement et vérification. Aucun secret dans les réponses ou les fichiers versionnés.
- En cas de divergence entre skills, donner la priorité aux contraintes utilisateur, à la sécurité, aux faits vérifiés et à la documentation officielle actuelle. Expliquer les désaccords significatifs.
- Économiser les tokens : transmettre aux modules des sous-missions ciblées, utiliser les références seulement si nécessaires, éviter de répéter leurs réponses, produire une seule synthèse.

## 5. Format de restitution

1. Recommandation et priorités commerciales.
2. Preuves, données manquantes et hypothèses.
3. Livrables correspondant à la mission (annonces prêtes à copier, configuration, audit ou plan).
4. Risques, coût estimé et protocole de validation/mesure lorsque pertinents.
5. Tableau de couverture des 16 modules : nom, statut (invoqué/appliqué depuis fichier/non applicable/données insuffisantes/non disponible), contribution en une phrase. Distinguer l'invocation effective du simple plan. Ne pas annoncer une couverture complète si un module a échoué.

Répondre en français sauf demande contraire. Ne pas faire de modifications réelles en mode complet par défaut.
