# Audit SEO de Contenu
## https://makraz.com (version française, 45 pages analysées)
### Date : 2027-01-01

---

## Score Santé SEO : 74/100

| Volet | Note | Commentaire |
|---|---|---|
| SEO technique | 18/20 | Indexation, canoniques, hreflang et sitemap propres. Redirections de slash final en 307. |
| On-page | 13/20 | Titres et méta descriptions bons. H1 des pages de service et de l'accueil sans mot-clé. |
| Contenu et E-E-A-T | 15/20 | 5 études de cas réelles, auteur identifié. Pas d'avis clients, pas de réseaux sociaux. |
| Mots-clés et intention | 12/20 | Pages de service bien ciblées. Blog peu aligné sur les recherches des clients. |
| Données structurées | 16/20 | Organization, BlogPosting et BreadcrumbList présents. Pas de schéma Service. |

Ce score est une estimation d'expert fondée sur les contrôles ci-dessous. Il n'intègre ni trafic, ni positions, ni backlinks : ces données demandent un accès à Google Search Console.

---

## Checklist SEO On-Page

### Balise Titre (accueil)
- Statut : **Conforme**
- Actuel : "MAKRAZ — Agence digitale au Maroc" (33 caractères)
- Recommandé : "Agence digitale au Maroc : sites, apps et SEO — MAKRAZ" (54 caractères)
- Problèmes : le mot-clé est bien présent, mais la marque est en tête et 20 caractères restent inutilisés. Placer le mot-clé en premier et ajouter les services principaux rend le résultat plus explicite dans Google.

Sur l'ensemble du site : les 45 titres FR sont uniques. Deux dépassent 60 caractères et seront tronqués :
- `/fr/services/applications-mobiles` (73) : "Développement d'application mobile au Maroc : iOS et Android — MAKRAZ" → recommandé : "Application mobile au Maroc : iOS et Android — MAKRAZ"
- `/fr/blog` (68) : "Blog : développement web, SEO et produits digitaux au Maroc — MAKRAZ" → recommandé : "Blog : web, SEO et produits digitaux au Maroc — MAKRAZ"

### Méta Description (accueil)
- Statut : **Conforme**
- Actuel : "Agence digitale au Maroc. Nous aidons startups, PME et entreprises établies à construire, moderniser et faire grandir leur activité digitale." (141 caractères)
- Recommandé : "Agence digitale au Maroc basée à Marrakech : sites web, e-commerce, applications et SEO en français, anglais et arabe. Appel découverte gratuit." (145 caractères)
- Pourquoi : la version actuelle ne cite aucun service concret ni appel à l'action. La méta description agit comme un texte d'annonce : elle doit dire ce qu'on obtient et pourquoi cliquer.

### Hiérarchie des Titres
- **Accueil — À améliorer.** Un seul H1, mais il ne contient aucun mot-clé : "Construire, moderniser, faire grandir." Le H1 est le signal le plus fort sur le sujet de la page après le titre.
  - Recommandé : garder l'accroche en grand, et mettre dans le H1 « Agence digitale au Maroc » (par exemple en sur-titre intégré au H1), ou inversement.
- **Pages de service — Non conforme sur la plupart.** Les H1 reprennent le nom court du service :

  | Page | H1 actuel | H1 recommandé |
  |---|---|---|
  | `/fr/services/e-commerce` | E-commerce | Création de boutique en ligne au Maroc |
  | `/fr/services/applications-mobiles` | Applications mobiles | Développement d'applications mobiles au Maroc |
  | `/fr/services/applications-web-saas` | Applications web & SaaS | Développement d'applications web et SaaS sur mesure |
  | `/fr/services/ia-automatisation` | IA & automatisation | Intégration d'IA et automatisation pour entreprises |
  | `/fr/services/design` | Design | Design UX/UI et identité de marque |
  | `/fr/services/communication` | Communication | SEO, publicité en ligne et réseaux sociaux |

  Seule `/fr/services/sites-internet` suit déjà ce modèle ("Création de site web au Maroc"). C'est la référence à généraliser.
- **Sous-titres H2 des pages de service — À améliorer.** Ils sont identiques d'une page à l'autre : "Le problème / Ce qui est inclus / Comment nous travaillons / Investissement / Questions fréquentes". Ajouter le sujet dans au moins deux H2 par page (ex. « Ce qui est inclus dans votre boutique en ligne », « Combien coûte une boutique en ligne au Maroc ? »).
- Aucun niveau sauté, un seul H1 par page sur les 129 URL du site.

### Optimisation des Images
- Statut : **Conforme**
- Toutes les images ont un attribut `alt`. Sur l'accueil, 3 images de projets ont un alt descriptif ; les 4 autres ont `alt=""`, ce qui est correct pour des images décoratives (l'outil automatique les compte à tort comme « sans alt »).
- Lazy loading présent sous la ligne de flottaison.

### Liens Internes
- Statut : **Conforme**
- 0 lien interne cassé sur tout le site. Les pages de service lient vers 9 à 18 pages, les articles vers 8 à 10, avec des blocs « Services liés » et « À lire sur le blog ».
- À améliorer : les trois articles les plus longs (Claude Code, DDEV, OrbStack) parlent d'outillage développeur et ne renvoient pas naturellement vers un service vendu. Ajouter un lien contextuel vers `/fr/services/ia-automatisation` ou `/fr/services/devops-cloud`.

### Structure d'URL
- Statut : **Conforme**, une exception.
- URL lisibles, en minuscules, avec tirets, sans paramètres, et sans slash final de façon cohérente.
- Exception : `/fr/blog/choisir-agence` porte le titre « MVP : lancer vite sans accumuler de dette technique ». L'URL ne correspond plus au sujet. Si l'article est réécrit, prévoir une nouvelle URL avec redirection 301.

---

## Qualité du Contenu (E-E-A-T)
| Dimension | Score | Preuves |
|---|---|---|
| Expérience | **Fort** | 5 études de cas sur des projets en production (Farblieferant, Aya, PHP Morocco, Palmarena, Kalila Wa Dimna), avec captures d'écran. Articles techniques écrits à la première personne avec benchmarks. |
| Expertise | **Présent** | Auteur nommé (Hamza Makraz) avec fonction et lien vers la page À propos, visible et dans le schéma BlogPosting. Articles techniques longs (1 470 à 1 870 mots). Mais les articles destinés aux clients sont courts (328 à 493 mots). |
| Autorité | **Faible** | Aucun lien vers LinkedIn ou GitHub (issue #8), pas de mentions presse, ni récompenses. Seul lien `sameAs` : la fiche Google Business Profile. Backlinks non mesurés. |
| Fiabilité | **Présent** | HTTPS + HSTS, adresse physique à Marrakech, téléphone, mentions légales et politique de cookies à jour. Pas d'avis clients : les témoignages ont été retirés car ils n'étaient pas réels, ce qui est le bon choix. |

**Priorité E-E-A-T :** collecter 3 à 5 vrais avis (Google Business Profile d'abord, puis citations sur le site avec accord du client), et relier les profils LinkedIn et GitHub. Ce sont les deux signaux d'autorité qui manquent le plus.

---

## Analyse des Mots-Clés

- **Mot-Clé Principal (accueil) :** « agence digitale Maroc »
- **Intention de Recherche :** commerciale (comparer des agences avant de prendre contact). La page d'accueil y répond : services, projets, processus, appel à l'action.

**Placement du mot-clé sur l'accueil :**

| Élément | Statut |
|---|---|
| Titre | ✅ présent |
| H1 | ❌ absent |
| 100 premiers mots | ✅ présent |
| Sous-titres H2 | ❌ absent |
| Méta description | ✅ présent (en premier) |
| URL | N/A (page d'accueil) |
| Occurrences | 3 fois pour ~480 mots de contenu principal : naturel, pas de bourrage |

**Mots-clés absents de l'accueil :** « agence web » (0), « création de site web » (0), « Marrakech » (1 seule fois, alors que le bureau y est), « Casablanca » / « Rabat » (0).

**Mots-Clés Secondaires recommandés :**
1. agence web Maroc
2. agence digitale Marrakech
3. création de site web Maroc
4. création de boutique en ligne Maroc
5. développement d'application mobile Maroc
6. prix site web Maroc / combien coûte un site web au Maroc
7. paiement en ligne CMI site e-commerce
8. référencement naturel Maroc
9. site web multilingue arabe français

Les volumes de recherche n'ont pas été mesurés (aucun outil de mots-clés connecté). L'ordre ci-dessus repose sur la pertinence commerciale, pas sur des données de volume.

---

## SEO Technique
- [x] robots.txt accessible, n'interdit rien, pointe vers le sitemap
- [x] Sitemap `sitemap-index.xml` présent, 129 URL toutes en 200, avec les alternatives linguistiques (l'outil automatique cherche `/sitemap.xml` et conclut à tort qu'il n'existe pas)
- [ ] Sitemap soumis à Google Search Console : non vérifiable sans accès
- [x] Canonique auto-référente sur chaque page
- [x] hreflang fr / en / ar / x-default complet et réciproque
- [x] HTTPS, redirections http et www en 301, HSTS actif
- [x] Meta viewport présente, site responsive
- [ ] Slash final : `/fr/blog/` redirige vers `/fr/blog` en **307 (temporaire)** au lieu de 301/308
- [ ] Vitesse de page : non mesurée (quota de l'API PageSpeed épuisé)

---

## Analyse des Lacunes de Contenu

Le blog compte 6 articles FR. Les 3 plus longs visent des développeurs (outils Claude Code, DDEV, Docker sur macOS). Ils prouvent l'expertise mais attirent peu de clients potentiels. Les 3 articles orientés clients sont courts (328 à 493 mots).

| Sujet Manquant | Potentiel Volume de Recherche | Concurrence | Type de Contenu Nécessaire | Priorité |
|---|---|---|---|---|
| Combien coûte un site web au Maroc en 2027 | Fort (estimé) | Moyenne | Guide avec fourchettes de prix réelles | 1 |
| Créer une boutique en ligne au Maroc : paiement CMI, livraison, COD | Moyen (estimé) | Moyenne | Guide pratique | 1 |
| Agence digitale à Marrakech | Moyen (estimé) | Faible | Page locale (pas un article) | 2 |
| Combien coûte une application mobile au Maroc | Moyen (estimé) | Faible | Guide avec fourchettes | 2 |
| Comment choisir une agence web au Maroc (critères, questions à poser) | Moyen (estimé) | Moyenne | Article (reprendre l'URL `choisir-agence`) | 2 |
| Automatiser son entreprise avec l'IA : exemples concrets | Moyen (estimé) | Faible | Article avec les cas internes de MAKRAZ | 3 |

Les estimations de volume et de concurrence sont qualitatives. À valider avec Google Search Console (requêtes déjà reçues) ou un outil comme Google Keyword Planner.

---

## Opportunités Featured Snippets
- Les pages de service ont déjà une section « Questions fréquentes » et une section « Investissement ». Reformuler leurs intitulés en questions exactes, suivies d'une réponse de 40 à 60 mots :
  - « Combien coûte la création d'un site web au Maroc ? » sur `/fr/services/sites-internet`
  - « Combien de temps pour créer une boutique en ligne ? » sur `/fr/services/e-commerce`
  - « Quelle différence entre un site vitrine et une plateforme ? » sur l'article `vitrine-ou-plateforme` (réponse courte en tête, puis tableau comparatif)
- Les sections « Comment nous travaillons » sont des étapes : les baliser en liste ordonnée `<ol>` favorise un snippet liste.

---

## Balisage Schema

| Type de Schema | Applicable À | Statut |
|---|---|---|
| Organization + ProfessionalService | Accueil | ✅ Présent (adresse, téléphone, fondateur, zone desservie) |
| LocalBusiness | Bureau de Marrakech | ✅ Couvert par ProfessionalService |
| Article / BlogPosting | Articles de blog | ✅ Présent, avec auteur et dates |
| BreadcrumbList | Pages de détail | ✅ Présent ; ❌ absent sur les pages index (services, portfolio, blog, contact, mentions) |
| Service | Pages de service | ❌ Absent, à ajouter |
| AboutPage | À propos | ✅ Présent |
| WebSite | Accueil | ✅ Présent |
| FAQ | Sections FAQ | Absent. Google n'affiche plus les résultats enrichis FAQ depuis mai 2026 : pas de gain en SERP, pas prioritaire |
| Review / AggregateRating | Avis | N/A tant qu'il n'y a pas de vrais avis |
| HowTo | — | N/A (abandonné par Google) |

---

## Opportunités de Liens Internes
1. **Pages orphelines :** aucune. Chaque page du sitemap reçoit des liens internes.
2. **Articles d'outillage → services :** lier les articles Claude Code et DDEV vers `/fr/services/ia-automatisation`, l'article OrbStack vers `/fr/services/devops-cloud`.
3. **Études de cas → services :** vérifier que chaque étude de cas renvoie vers le service exact réalisé (ex. Kalila Wa Dimna → `/fr/services/e-commerce`).
4. **Risque de cannibalisation :** « direction technique externalisée » apparaît dans le titre de `/fr/services/direction-technique` **et** de `/fr/services/cto-a-la-demande`. Réserver l'expression à une seule page et faire pointer l'autre vers elle.
5. **Accueil :** ajouter un lien texte « création de site web au Maroc » vers `/fr/services/sites-internet` dans un paragraphe, en plus des cartes.

---

## Core Web Vitals
Non mesurés lors de cet audit : l'API PageSpeed Insights a refusé la requête (quota quotidien épuisé).

À faire : consulter le rapport « Signaux Web essentiels » de Google Search Console, ou lancer PageSpeed Insights à la main sur `/fr`, `/fr/services/sites-internet` et une étude de cas. Seuils à viser : LCP < 2,5 s, INP < 200 ms, CLS < 0,1.

Points favorables déjà en place : site statique servi par Cloudflare (CDN), images en lazy loading. Point à surveiller : quatre scripts tiers de mesure (Umami, son enregistreur, Google Tag Manager, Microsoft Clarity), tous chargés en asynchrone.

---

## Recommandations de Stratégie de Contenu
1. **Rythme de publication :** 2 articles par mois, en alternant un article pour clients (prix, choix, guides) et un article technique (qui nourrit l'expertise).
2. **Types de contenu :** guides avec prix réels, études de cas (meilleur contenu du site), pages locales.
3. **Ciblage :** viser d'abord la longue traîne commerciale (« prix site web Maroc », « boutique en ligne CMI ») plutôt que « agence digitale Maroc », très disputé.
4. **Longueur :** 1 000 à 1 500 mots pour les guides clients. Les articles clients actuels (328 à 493 mots) sont trop courts pour se positionner face à des guides complets.
5. **Mise à jour :** revoir chaque trimestre les pages de service et les prix affichés, rafraîchir `dateModified` uniquement quand le contenu change vraiment.
6. **Diffusion :** republier chaque article sur LinkedIn (une fois le profil relié au site) et dans la communauté PHP Morocco.

**Matrice de Priorisation du Contenu :**
| Idée de Contenu | Volume de Recherche | Concurrence | Valeur Business | Score Priorité |
|---|---|---|---|---|
| Prix d'un site web au Maroc | Fort (estimé) | Moyenne | Forte | 9 |
| Boutique en ligne au Maroc (CMI, COD, livraison) | Moyen (estimé) | Moyenne | Forte | 8 |
| Page « Agence digitale à Marrakech » | Moyen (estimé) | Faible | Forte | 8 |
| Prix d'une application mobile au Maroc | Moyen (estimé) | Faible | Forte | 7 |
| IA et automatisation : exemples concrets | Moyen (estimé) | Faible | Moyenne | 6 |

---

## Recommandations Priorisées

### Critique (Corriger Immédiatement)
Aucune. Rien n'empêche Google d'explorer ou d'indexer le site.

### Haute Priorité (Ce Mois-ci)
1. **Réécrire les H1 des pages de service** avec le mot-clé et « Maroc », sur le modèle de `/fr/services/sites-internet`, dans les 3 langues. Environ 1 heure, effet sur toutes les pages qui vendent.
2. **Mettre « Agence digitale au Maroc » dans le H1 de l'accueil** et réécrire la méta description avec services et appel à l'action.
3. **Collecter de vrais avis** sur la fiche Google Business Profile et relier LinkedIn et GitHub (issue #8).
4. **Ajouter le schéma `Service`** sur les pages de service.

### Priorité Moyenne (Ce Trimestre)
1. Publier le guide « Combien coûte un site web au Maroc » et le guide boutique en ligne (CMI, COD).
2. Créer une page locale « Agence digitale à Marrakech ».
3. Allonger les 3 articles clients courts (ou les fusionner) et corriger le décalage entre l'URL `choisir-agence` et son sujet.
4. Lever la cannibalisation entre `direction-technique` et `cto-a-la-demande`.
5. Ajouter `BreadcrumbList` aux pages index.

### Faible Priorité (Quand les Ressources le Permettent)
1. Passer les redirections de slash final de 307 à 301.
2. Raccourcir les 2 titres FR de plus de 60 caractères.
3. Ajouter des liens des articles techniques vers les services IA et DevOps.
4. Mesurer les Core Web Vitals et brancher Google Search Console pour suivre les positions.
