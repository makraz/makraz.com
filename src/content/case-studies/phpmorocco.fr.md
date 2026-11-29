---
project: PHP Morocco
lang: fr
kicker: "Étude de cas · Plateforme communautaire · Maroc"
---

## Le contexte

PHP Morocco rassemble les développeurs, les entreprises et les curieux autour du langage qui fait tourner une grande partie du web. La communauté organise des conférences, des meetups et des ateliers dans plusieurs villes du pays — Casablanca, Rabat, Marrakech, Tanger — et vit de l'engagement de bénévoles.

Une communauté de ce type a deux besoins qui tirent dans des directions opposées. Il lui faut une vitrine crédible : quand une entreprise envisage de sponsoriser une conférence, ou qu'un développeur découvre le collectif via une annonce d'événement, le site est le premier élément de preuve. Et il lui faut un outil de travail : annoncer les prochaines rencontres, archiver celles qui ont eu lieu, publier des articles, exposer les offres d'emploi, présenter les formules de sponsoring, collecter des inscriptions à la newsletter.

Deux contraintes structurent tout le reste. D'abord la langue : le public marocain lit l'arabe, le français et l'anglais, et le vocabulaire technique circule en anglais — un site monolingue exclut une partie de ceux qu'il veut réunir. Ensuite le modèle bénévole : personne n'est payé pour administrer la plateforme. Une solution qui exige un serveur à surveiller, des mises à jour de sécurité mensuelles ou un budget d'hébergement récurrent finit abandonnée, quelle que soit sa qualité initiale.

## La solution

Nous avons conçu et développé la plateforme autour d'une question : qu'est-ce qu'une équipe de bénévoles pourra encore faire tourner dans deux ans ?

La réponse : un site sans rien à surveiller. Pas de serveur à superviser, pas de correctif de sécurité à appliquer dans l'urgence, pas de facture d'hébergement qui grossit avec le trafic. Les messages envoyés par les formulaires — inscription à la newsletter, prise de contact — arrivent dans la bonne boîte selon leur objet, et le spam automatisé est filtré avant que quiconque ait à le lire.

Les trois langues sont prévues dès le départ, pas ajoutées après coup. Chaque page existe en anglais, en français et en arabe : un développeur à Tanger, une recruteuse à Casablanca et un sponsor à l'étranger la lisent chacun dans la langue où ils travaillent, et les moteurs de recherche envoient chacun vers sa version. En arabe, toute la page se lit de droite à gauche, mise en page comprise.

Publier revient à remplir une fiche. Un événement est une conférence, un meetup ou un atelier, avec une ville, une date et un statut d'inscription ; une offre d'emploi porte une entreprise, un mode de travail et une fourchette de rémunération. Le site vérifie chaque fiche avant sa mise en ligne : une annonce incomplète est bloquée au lieu d'être publiée.

Chaque annonce s'affiche aussi correctement partout où elle circule. Événements, articles et offres apparaissent proprement dans les résultats de recherche, et chaque page reçoit automatiquement son image de partage — les organisateurs n'ont jamais à produire de visuel pour qu'une publication soit réussie sur les réseaux.

## La plateforme aujourd'hui

Le site est en ligne sur phpmorocco.ma, dans les trois langues, et constitue le point d'entrée public de la communauté.

Il porte l'ensemble des activités du collectif : le calendrier des rencontres à venir, l'archive des éditions passées — dont les rendez-vous du Technopark de Casablanca et les conférences annuelles —, un espace éditorial, les formules de sponsoring avec leurs contreparties détaillées, et un espace d'annonces d'emploi ouvert gratuitement aux entreprises qui recrutent des développeurs PHP au Maroc.

Le coût d'exploitation est resté à la mesure d'une organisation bénévole, sans aucune infrastructure à administrer. Ajouter un événement ou une offre prend quelques minutes, et l'annonce est prête à être partagée dès sa publication.
