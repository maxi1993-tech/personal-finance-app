# personal-finance-app

Application de finances personnelles : solde, transactions, budgets, cagnottes et factures récurrentes. Solution du défi Frontend Mentor [« Personal finance app »](https://www.frontendmentor.io/challenges/personal-finance-app-JfjtZgyMt1), construite par la software factory de Max, une carte à la fois. Données fictives, fournies par le défi.

- Ce que fait l'application : `spec.md`.
- Choix et leurs raisons : `docs/decisions/INDEX.md`.
- Fichiers du défi : `challenge/starter-code/` (pages de départ, `data.json`, images, polices). Le brief, l'aperçu et le fichier Figma restent sur l'ordinateur de Max, jamais envoyés (licence de Frontend Mentor) ; ils se retéléchargent sur Frontend Mentor.

## Installer

Prérequis : Node (version de `.nvmrc`) et pnpm.

```bash
pnpm install
```

Le `.gitignore` à la racine est celui du défi et reste tel quel (décision `2026-12-15-challenge-files-and-mockups`). Les dossiers écrits par les outils (`node_modules/`, `test-results/`, `playwright-report/`, `.lighthouseci/`) s'ignorent donc dans `.git/info/exclude`, propre à chaque copie du dépôt :

```bash
printf 'node_modules/\ntest-results/\nplaywright-report/\n.lighthouseci/\n' >> .git/info/exclude
```

## Tester

```bash
pnpm test
```

Lance tous les contrôles (décision `2026-12-15-stack-and-tools`) : mise en forme (Prettier), HTML (html-validate), CSS (Stylelint), calculs (`node --test`), chaque page dans Chromium, Firefox et WebKit, en taille téléphone, tablette et ordinateur, avec l'accessibilité automatique (Playwright et axe), puis Lighthouse. La première fois, installer aussi les navigateurs de test :

```bash
pnpm exec playwright install --with-deps chromium firefox webkit
```

Sur GitHub, la CI lance en plus la recherche de secrets (Gitleaks) ; chaque contrôle y a sa propre étape, et toutes tournent même si l'une échoue. La version de main n'est publiée que si tout est vert.

## Voir l'application sur son ordinateur

Les pages sont dans `app/` ; n'importe quel petit serveur de fichiers les sert, par exemple :

```bash
pnpm dlx serve app
```

## Publier

Chaque fusion sur main publie `app/` sur GitHub Pages, par GitHub Actions. Rien d'autre à faire.

## Revenir en arrière

Si la version en ligne est cassée :

1. Sur GitHub, ouvrir la PR fusionnée qui a cassé l'application (onglet « Pull requests », filtre « Closed »).
2. Cliquer sur « Revert », puis fusionner la PR créée.
3. Attendre la fin de la publication (onglet « Actions »), puis vérifier l'adresse en ligne.

Si la panne vient de plus loin, annuler les PR une à une, de la plus récente à la plus ancienne. Les changements gardés dans le navigateur d'un visiteur peuvent ne pas convenir à une version plus ancienne : le bouton « données de départ » les efface.

## Licence

Le code original du projet : MIT, où qu'il soit. Les ressources du défi gardent leurs conditions, même copiées ailleurs :

| Ressource | Provenance | Conditions |
| --- | --- | --- |
| Pages de départ, `data.json`, images, icônes | Frontend Mentor, défi « Personal finance app » | Usage pour sa solution et son portfolio ; redistribution du paquet interdite (`frontendmentor.io/license`) |
| Police Public Sans | Fichiers du défi, Google Fonts | SIL Open Font License, notice `OFL.txt` gardée avec les polices |
