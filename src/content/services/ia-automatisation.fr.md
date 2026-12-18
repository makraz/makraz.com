---
slug: ia-automatisation
lang: fr
kind: leaf
pillar: developpement
order: 9
title: "IA & automatisation"
seoTitle: "Intégration d'IA et automatisation des processus"
lead: "Confier aux machines les tâches répétitives, et brancher un modèle d'IA là où il fait gagner du temps — avec des garde-fous, pas une démo."
included:
  - title: Automatisation des flux de travail
    description: "Relier les outils que vous utilisez déjà pour qu'une saisie, une relance ou un rapport se fasse sans copier-coller."
  - title: Assistants sur vos propres documents
    description: "Un assistant qui répond à partir de vos procédures, de votre base de connaissances ou de votre support, et qui cite ses sources."
  - title: Traitement de documents et de formulaires
    description: "Extraction et classement des informations d'un devis, d'une facture ou d'un formulaire, avec une vérification humaine là où l'erreur coûte cher."
  - title: Intégration d'un modèle d'IA dans votre produit
    description: "Brancher une API de modèle de langage dans une application web ou mobile existante : choix du modèle, coûts, limites et comportement en cas de panne."
steps:
  - title: Repérer
    description: "Quelles tâches reviennent chaque semaine, combien de temps elles prennent, et lesquelles ne tolèrent aucune erreur."
  - title: Prototyper
    description: "Un essai court sur vos vraies données, pour savoir si l'IA apporte quelque chose avant d'y investir davantage."
  - title: Construire
    description: "Mise en production avec journalisation, limites de coût et accès restreints aux données dont l'outil a réellement besoin."
  - title: Mesurer
    description: "Suivi du temps gagné et des erreurs, et ajustement — ou retrait si l'outil ne rend pas le service attendu."
engagement:
  model: "Un prototype au forfait pour valider l'idée, puis forfait ou régie pour la mise en production. Les comptes et clés des fournisseurs d'IA restent à votre nom."
  drivers: "Le nombre d'outils à relier, la qualité et la sensibilité de vos données, le volume de traitements, et le niveau de vérification humaine nécessaire."
faq:
  - q: "Utilisez-vous ces outils vous-mêmes ?"
    a: "Oui. Nous travaillons chaque jour avec des agents d'IA, isolés dans des conteneurs que nous avons construits, et avec des flux d'instructions que nous avons écrits pour planifier, coder et relire. Nous en documentons le fonctionnement sur notre blog."
  - q: "Nos données partent-elles chez un fournisseur d'IA ?"
    a: "Seulement celles que vous acceptez d'envoyer. Nous limitons ce que l'outil peut lire, nous choisissons des offres qui n'entraînent pas leurs modèles sur vos données, et nous le documentons avant de commencer."
  - q: "Et si l'IA se trompe ?"
    a: "Elle se trompera parfois. C'est pourquoi nous gardons une vérification humaine sur les décisions qui comptent, et une sortie de secours quand le modèle n'est pas sûr de sa réponse."
---

Nous utilisons l'IA dans notre propre travail avant de la proposer. Nos agents de développement tournent dans un conteneur isolé dont le trafic sortant est filtré — c'est l'outil [ddev-claude](/fr/blog/ddev-claude), que nous avons construit pour nos projets. Et nous planifions, codons et relisons avec des instructions écrites pour ces agents, décrites dans [notre article sur les skills Claude Code](/fr/blog/claude-code-skills).

Ce que nous en avons retenu vaut pour vos projets : un outil d'IA utile est un outil limité. Il lit seulement ce dont il a besoin, il laisse une trace de ce qu'il fait, et un humain garde la main sur ce qui compte. C'est ainsi que nous concevons chaque automatisation.
