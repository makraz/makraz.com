# Audit UI/UX de makraz.com

Date : 2027-01-01

## Périmètre et méthode

- **6 pages** testées sur le site en ligne : `/fr`, `/fr/services/sites-internet`, `/fr/portfolio/kalilawadimna`, `/fr/contact`, `/ar`, `/ar/contact`. Des contrôles ciblés ont aussi porté sur `/fr/services/e-commerce`.
- **2 formats d'écran** : mobile 390 × 844 (écran tactile) et desktop 1440 × 900.
- **Outils** :
  - Playwright pour les mesures (zones tactiles, débordement horizontal, tailles de police, focus clavier, position des appels à l'action et du formulaire) ;
  - axe-core 4.10 pour l'accessibilité (WCAG 2.0/2.1/2.2 A et AA, plus les bonnes pratiques) ;
  - captures d'écran relues à l'œil.

## Verdict

**La base est solide. Le principal défaut est un parcours mobile qui éloigne l'action.** axe ne relève aucune violation sur les pages testées, et le site est propre en clavier, en RTL et sur les formulaires.

Sur mobile, en revanche :
- les pages de service et les études de cas n'affichent aucun appel à l'action sur le premier écran ;
- sur la page contact, le formulaire commence sous la ligne de flottaison.

## Ce qui est conforme

| Contrôle | Résultat |
|---|---|
| Accessibilité automatique (axe, WCAG 2.2 AA + bonnes pratiques) | **0 violation** sur les 6 pages (41 à 44 règles passées par page) |
| Débordement horizontal | Aucun, en mobile comme en desktop |
| Texte de moins de 12 px | Aucun |
| Focus clavier | Anneau de focus visible sur chaque élément atteint au clavier ; lien « Aller au contenu principal » présent |
| Menu mobile | Bouton de 44 × 44 px avec `aria-label`, `aria-expanded` et `aria-controls` ; le glyphe est masqué aux lecteurs d'écran ; la touche Échap ferme le menu |
| Formulaire de contact | Vrais `<label>` visibles, `autocomplete`, `aria-invalid` et `aria-describedby` sur les erreurs, messages d'erreur à côté des champs, email forcé en `dir="ltr"` dans la version arabe |
| Arabe (RTL) | `dir="rtl"` et `lang="ar"`, mise en page inversée (logo à droite, menu à gauche), flèches des liens orientées ←, illustration inversée |
| Mouvement | `prefers-reduced-motion` pris en compte dans `src/styles/global.css` |
| Contraste des couleurs de texte | `#717171` sur blanc : 4,9:1 ; `#6a6a6a` sur blanc : 5,4:1 (seuil AA : 4,5:1) |

## Problèmes, classés par impact

### 1. Élevé : aucun appel à l'action sur le premier écran mobile des pages de service et des études de cas

- **Constat** :
  - Sous 900 px de large, le bouton « Démarrer un projet » de l'en-tête est masqué (classe `max-[900px]:hidden` dans `src/components/Header.astro`) et n'existe plus que dans le menu repliable.
  - Le hero des pages de service et des études de cas n'a pas de bouton.
  - Mesure sur 390 × 844 : **0 bouton visible** au premier écran de `/fr/services/sites-internet`, `/fr/services/e-commerce` et `/fr/portfolio/kalilawadimna`. Seul l'accueil en affiche deux.
- **Pourquoi c'est important** : ces pages sont souvent la page d'arrivée depuis Google. Sur mobile, le visiteur doit faire défiler toute la page, ou ouvrir le menu, pour trouver comment vous contacter.
- **Correctif**, l'un ou l'autre :
  - **(a)** garder un bouton compact « Appel gratuit » dans l'en-tête mobile, à côté du menu ;
  - **(b)** mieux, ajouter une barre collante en bas de l'écran mobile avec « Demander un appel » et « WhatsApp ». Cette option rejoint la recommandation de l'audit marketing (`docs/AUDIT-MARKETING.md`, section Conversion).

  Dans les deux cas, prévoir une zone tactile d'au moins 44 px et un espace réservé pour que la barre ne masque pas le pied de page.

### 2. Élevé : sur mobile, le formulaire de contact est sous la ligne de flottaison

- **Constat** :
  - Le haut du formulaire se trouve à **1 005 px** sur `/fr/contact` et à **910 px** sur `/ar/contact`, pour un écran de 844 px.
  - Le premier écran montre le titre, l'introduction et la liste email, WhatsApp, téléphone, bureau et langues.
  - Un visiteur qui a touché « Demander un appel » arrive donc sur une page où il ne voit pas de formulaire.
- **Correctif** :
  - faire pointer les appels à l'action vers `/contact#formulaire` (avec un `id` sur le formulaire et un `scroll-margin-top` pour l'en-tête) ;
  - ou, sur mobile seulement, placer le formulaire avant la liste des coordonnées.

  La première option ne change rien au desktop.

### 3. Moyen : plusieurs zones tactiles font moins de 44 px de haut sur mobile

- **Constat**, mesures sur 390 px :

  | Élément | Taille mesurée |
  |---|---|
  | Liens du pied de page | 76 × 32 px (46 × 32 px en arabe) |
  | Coordonnées du pied de page | 220 × 32 px |
  | Fil d'Ariane | 24 px de haut |
  | Liens texte « … → » (« Lire l'étude de cas », « En parler avec nous », « Tout le portfolio ») | 29 px de haut |
  | Sélecteur de langue et lien d'évitement | 40 px de haut |

- **Niveau** : le minimum WCAG 2.2 AA (24 × 24 px) est respecté partout, d'où l'absence d'erreur dans axe. Tout reste sous la recommandation de 44 px des guides Apple et WCAG AAA. Les liens du pied de page en arabe sont les plus étroits.
- **Correctif** :
  - passer ces liens à `min-h-11` (44 px) avec un `inline-flex items-center` ;
  - garder au moins 8 px entre deux liens voisins ;
  - en priorité : le pied de page, puis les liens « → », puis le fil d'Ariane.

### 4. Faible : l'icône du menu est un caractère « ☰ », pas une icône SVG

- **Constat** : `<span aria-hidden="true">☰</span>` dans `Header.astro`. L'accessibilité est correcte, mais le rendu dépend de la police de l'appareil : l'épaisseur et l'alignement varient, et le caractère peut être affiché en emoji sur certains systèmes.
- **Correctif** : le remplacer par une icône SVG en ligne de 20 px, en `stroke="currentColor"`. Ajouter une icône de fermeture (×) quand le menu est ouvert, pour que l'état soit visible.

### 5. Faible : contraste juste au seuil pour le gris clair sur fond gris

- **Constat** : `--color-txt-4` (`#717171`) sur `--color-surface-soft` (`#f7f7f7`) donne **4,56:1**, juste au-dessus du seuil AA de 4,5:1. axe classe le contraste de certains éléments comme « à vérifier » (texte sur image ou sur fond superposé) sans pouvoir conclure.
- **Correctif** : utiliser `--color-txt-3` (`#6a6a6a`, 5,1:1 sur `#f7f7f7`) pour le texte secondaire posé sur fond gris. Vérifier à la main les textes posés sur les captures d'écran des études de cas.

### 6. Faible : le logo du bandeau final n'a pas d'attributs `width` et `height`

- **Constat** : `<img src={logoWhite.src} alt="" class="... h-10 w-10 ...">` dans `src/components/CtaBand.astro`. La taille est fixée par les classes, donc il n'y a pas de décalage de mise en page aujourd'hui.
- **Correctif** : ajouter `width="40" height="40"` par précaution, ou utiliser le composant `<Image>` d'Astro comme ailleurs.

## Plan d'action

1. **Cette semaine** : les points 1 et 2, qui touchent la conversion mobile. Le point 2 ne coûte qu'un `id` et des liens ; le point 1 se fait avec la barre WhatsApp de l'audit marketing.
2. **Ce mois-ci** : le point 3, les zones tactiles, avec le pied de page en premier.
3. **Quand c'est pratique** : les points 4, 5 et 6.

## Non vérifié

- **Lecteur d'écran** : aucun passage réel sous VoiceOver ou TalkBack (issue #10). axe ne remplace pas ce test.
- **Appareils réels** : aucun test sur téléphone ni sur tablette (768 à 1024 px).
- **Pages non testées** : les autres pages de service, le blog, les mentions légales et la version anglaise.
- **Contraste sur images** : le contraste des textes posés sur des images n'a pas été mesuré.
- **Formulaire** : le formulaire n'a pas été envoyé, et le comportement de Turnstile n'a pas été testé.

## Contre-audit du 2027-01-02

Balayage du site en ligne après les corrections du jour : les **129 URL du sitemap**, chacune en mobile (390 × 844) et en desktop (1280 × 900), soit 258 pages vues.

| Contrôle | Résultat |
|---|---|
| Statut HTTP | 258 / 258 en 200 |
| axe-core 4.10 (WCAG A/AA) | 0 violation sur les 258 pages vues |
| Un seul H1 par page | 258 / 258 |
| Défilement horizontal | aucun |
| Appel ou WhatsApp visible sur le premier écran | 258 / 258 |
| Arabe en `dir="rtl"` | toutes les pages `/ar` |
| Zones tactiles < 24 px (hors liens dans le texte) | 1 par article de blog : le nom de l'auteur en fin d'article (18 px), corrigé à 24 px |

Corrigé depuis l'audit du 2027-01-01 : barre d'appel mobile, formulaire de contact atteint en un geste, zones tactiles, H1 de l'accueil et des services, portfolio, formulaire (message anti-robot, focus, envoi), pages de service et études de cas, numéros de téléphone et flèches en arabe, page À propos, menu mobile, table des matières du blog, page 404 localisée, focus clavier dégagé de l'en-tête fixe et de la barre mobile, photo du fondateur allégée.

Ajouté le même jour : bannière de consentement (Google Analytics et Clarity ne se chargent qu'après accord ; lien « Cookies » dans le pied de page pour changer d'avis) et mode sombre qui suit le réglage du système (axe : 0 violation sur 15 pages en sombre et en clair, mobile et desktop).

Reste : événement `generate_lead` dans Umami, tickets #7 à #11.
