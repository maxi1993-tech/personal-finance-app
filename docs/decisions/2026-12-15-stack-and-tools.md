---
name: 2026-12-15-stack-and-tools
description: HTML, CSS et JavaScript sans framework ni étape de build, une page HTML par page, données dans le navigateur ; Playwright, axe, html-validate, Stylelint, Prettier, Lighthouse CI et Gitleaks dans la CI ; GitHub Pages par GitHub Actions.
type: decision
status: active
tags: [stack, hosting]
---

# Technique et outils de contrôle

Date : 15 décembre 2026 · Statut : active · Décidé par : Claude (choix technique, note de l'usine `claude-splits-cards`)
Applique la règle de l'usine `web-quality` (HTML natif d'abord, les outils tranchent dans la CI). Documentation de chaque outil lue le 15 décembre 2026 ; ce qui n'a pas pu être vérifié est marqué « supposé » et s'essaie pendant la maintenance des contrôles.

## Choix

Application :
- HTML, CSS et JavaScript (modules du navigateur), sans framework ni étape de build : cinq pages, peu d'interactions lourdes ; le HTML natif suffit (formulaires, `dialog`, liens).
- Une page HTML par page de l'application, dans `app/` : `index.html` (vue d'ensemble), `transactions.html`, `budgets.html`, `pots.html`, `recurring-bills.html`. Adresses sans extension non vérifiées sur GitHub Pages : on garde `.html`.
- Données : `data.json` du défi au premier chargement ; les changements de l'utilisateur gardés dans le navigateur (`localStorage`), avec un moyen de revenir aux données de départ.
- Calculs (dépensé du mois, factures dues, tri, filtre) dans des modules sans affichage, testés seuls.
- Images, icônes et polices copiées de `challenge/starter-code/assets/` vers `app/` au fil des cartes, seulement celles qui servent.

Contrôles, dans la CI de chaque envoi (une seule commande `pnpm test` qui les lance tous ; un échec bloque la carte) :
- Tests dans un navigateur : Playwright (`@playwright/test`, version 1.66 vue dans les notes de version) ; moteurs Chromium, Firefox et WebKit ; téléphone (`iPhone 13`, vérifié dans la doc), tablette et ordinateur ; serveur local lancé par l'option `webServer` (vérifiée).
- Accessibilité automatique : `@axe-core/playwright` (4.14.1, `AxeBuilder(...).analyze()`), sur chaque page testée ; zéro violation. La présence de `lang` passe par axe (supposé, règle `html-has-lang`), html-validate n'ayant pas de règle vérifiée pour cela.
- Calculs : `node --test`.
- HTML : html-validate (11.29.0, préréglage `html-validate:recommended`, plus `html-validate:prettier`).
- CSS : Stylelint (18.2.0) avec `stylelint-config-standard`.
- Mise en forme : Prettier (3.10), `prettier --check`.
- Lighthouse CI (`@lhci/cli`, 0.17.0, Node 22 au moins) sur `app/` (`staticDistDir`) ; seuils : accessibilité 1, bonnes pratiques 1, référencement 0,9, performance 0,9 (supposés atteignables, ajustés une fois mesurés, jamais baissés sans décision).
- Secrets : `gitleaks/gitleaks-action@v3` (gratuit pour un compte personnel, vérifié).
- Dépendances : Dependabot de GitHub, pour npm et les actions (supposé suffisant).
- Actions de GitHub aux dernières versions majeures vues : `actions/checkout@v7`, `actions/setup-node@v7`, `pnpm/action-setup@v6` ; Node 24 (`.nvmrc`), pris en charge par Playwright et Lighthouse CI.

Hébergement :
- GitHub Pages, publié par GitHub Actions depuis main (`actions/upload-pages-artifact@v4`, `actions/deploy-pages@v4`, vus dans la doc de GitHub), seul le dossier `app/` publié ; HTTPS automatique pour `github.io` (vérifié) ; page 404 par `404.html` (vérifié).
- Prévisualisation : la version de main en ligne dès la première carte fusionnée.
- Retour en arrière : une PR qui annule la dernière fusion (`git revert`), fusionnée par Max, republie la version d'avant ; essayé une fois avant la publication officielle.
- En-têtes HTTP propres au site : non vérifié ; considérés comme non réglables.

Licence : MIT pour notre code ; `challenge/` reste sous les conditions de Frontend Mentor (supposé suffisant).

## Quand

Les outils s'installent dans une maintenance séparée (`chore/<sujet>`), avant la première carte (plan de l'usine, étape 3) ; une page fausse doit y être réellement refusée par chacun.

## Options écartées

- Un framework (React, Vue) ou un outil de build (Vite) : plus de pièces, sans besoin constaté ; à reposer si l'état partagé entre pages devient difficile à tenir.
- Une seule page qui change de vue en JavaScript : adresses et retour arrière à refaire à la main, quand des liens HTML le font tout seuls.
- Serveur et base de données : plus tard, décision à part (décision de l'usine `2026-12-15-personal-finance-app`).
