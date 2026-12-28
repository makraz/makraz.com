---
project: Librairie Kalila Wa Dimna
lang: fr
kicker: "Étude de cas · Librairie & e-commerce · Maroc"
---

## Le contexte

La Librairie Kalila Wa Dimna est installée avenue Mohammed V, à Rabat. Son catalogue réunit une section française, une section arabe, une section anglaise, le scolaire, la jeunesse, la bagagerie et les cadeaux — plus de 39 000 titres pour la seule section arabe.

La librairie vendait déjà en ligne. Son ancien site avait accumulé des années de données : les comptes des clients, leurs commandes, le catalogue et les contenus éditoriaux. Le logiciel de gestion de la librairie alimente cette même base en continu, avec le stock de chaque livre.

Le projet devait donc tout changer pour le client final sans rien perdre en coulisses. Pas question de repartir d'une base vide, ni de casser les liens vers les fiches livres déjà partagés ou indexés. Et la boutique devait parler aux deux publics de la librairie, en français comme en arabe.

## La solution

Nous avons construit la nouvelle boutique à partir de notre socle e-commerce, et nous l'avons branchée directement sur la base de données existante. Aucune migration vers un nouveau système : les comptes clients, l'historique des commandes et le catalogue sont là dès le premier jour. Chaque modification de la structure de la base est validée par la librairie avant d'être appliquée, et chaque mise en ligne commence par une sauvegarde.

Le stock vient du logiciel de gestion ; la boutique le lit et ne le modifie jamais. Un livre absent des rayons reste commandable « sur commande », avec un délai annoncé plus long. Les adresses de l'ancien site redirigent vers leur nouvelle page, pour que les liens partagés et les résultats de recherche continuent de mener au bon livre.

Trouver un livre se fait par titre ou par auteur, avec une recherche avancée, les nouveautés, les coups de cœur de la librairie, un Top 100 des meilleures ventes par section et un auteur du mois. Un lecteur peut suivre un auteur : il reçoit alors un e-mail quotidien dès qu'un de ses nouveaux livres entre au catalogue.

La boutique existe en français et en arabe ; en arabe, toute la page se lit de droite à gauche. La commande est possible sans créer de compte, avec livraison partout au Maroc ou retrait gratuit en librairie, et paiement à la livraison ou en magasin. En coulisses, l'équipe dispose d'un back-office en français où chacun n'accède qu'à ce que son rôle permet : gérance, commandes et livraison, service client, contenu, comptabilité.

Chaque évolution passe par des tests automatisés, dont des parcours complets dans le navigateur en français et en arabe. Ces tests tournent sur des clients fictifs : les données réelles des clients ne servent jamais aux tests.

## La boutique aujourd'hui

La nouvelle boutique tourne sur le vrai catalogue de la librairie, à l'adresse de préproduction kalilawadimna.codestika.com, en français et en arabe.

La bascule depuis l'ancien site est préparée étape par étape : une fenêtre pendant laquelle l'ancien site est gelé, une dernière copie des données, puis le changement de domaine. Les clients retrouveront leur compte et leurs commandes tels qu'ils les avaient laissés.
