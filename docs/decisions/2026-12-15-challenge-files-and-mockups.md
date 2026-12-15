---
name: 2026-12-15-challenge-files-and-mockups
description: seul starter-code du défi va dans le dépôt public ; brief, aperçu, modèle de README et Figma restent sur l'ordinateur ; apparence tirée du Figma par des exports en images, sans compte Figma payant.
type: decision
status: active
tags: [licence, design]
---

# Fichiers du défi et maquettes : ce qui va où

Date : 15 décembre 2026 · Statut : active · Décidé par : Claude (choix technique), organisation acceptée par Max (« bah oui »)
Règle les deux points ouverts de la décision de l'usine `2026-12-15-personal-finance-app`.

## Vérifié le 15 décembre 2026

- Licence de Frontend Mentor (`frontendmentor.io/license`) : diffuser le code de départ et les fichiers de design est interdit, pour les défis gratuits comme payants.
- Brief du défi (`challenge/README.md`) : mettre `starter-code` dans un dépôt public est demandé ; seuls les fichiers de design (`.fig`, `.sketch`, `.xd`) n'y vont pas, et le `.gitignore` du défi doit être gardé tel quel.
- Les fichiers de départ ne contiennent aucune maquette en image : les écrans téléphone, tablette et ordinateur ne sont que dans le Figma (`challenge/design/personal-finance-app.fig`, 45 Mo).
- Figma (`developers.figma.com`, serveur MCP et API REST) : avec un compte gratuit, Claude ne peut lire un fichier que 20 fois par mois ; le serveur pour ordinateur demande un compte payant. La notice du défi dit qu'un compte gratuit peut importer le `.fig`.

## Choix

- Tout le projet dans un seul dossier, `projects/personal-finance-app/`, fichiers du défi dans `challenge/`.
- Dans le dépôt public, seulement `challenge/starter-code/` (pages, `data.json`, images, polices), que le brief demande de séparer du reste et de mettre dans un dépôt public. Le reste du paquet (brief `README.md`, `preview.jpg`, `README-template.md`) reste sur l'ordinateur, bloqué par `challenge/.gitignore`, et retiré de l'historique de la branche avant tout envoi (relecture de GPT : la licence interdit de redistribuer le paquet ; corrigé le 15 décembre 2026).
- Le Figma dans `challenge/design/`, jamais envoyé : le `.gitignore` du défi, à la racine, le bloque (vérifié par `git check-ignore`). Il se retélécharge sur Frontend Mentor, comme le brief et l'aperçu.
- Apparence : les écrans du Figma exportés en images par Max (compte Figma gratuit, guidé geste par geste), quand la première carte en a besoin ; Claude travaille à partir de ces images et du design system du Figma. Pas de compte Figma payant.
- Seul le suivi des cartes reste dans l'usine privée (décision de l'usine `2026-12-14-project-cards-in-private-factory`, confirmée par Max).

## Options écartées

- Fichiers du défi dans l'usine privée : documents du projet à deux endroits, difficile à suivre pour Max ; inutile, puisque le défi demande lui-même un dépôt public.
- Compte Figma payant : un coût, pour un besoin pas encore constaté.
- Lecture du Figma par Claude seulement : 20 lectures par mois, trop peu pour cinq pages.
