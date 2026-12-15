# personal-finance-app

Application de finances personnelles : solde, transactions, budgets, cagnottes et factures récurrentes. Solution du défi Frontend Mentor [« Personal finance app »](https://www.frontendmentor.io/challenges/personal-finance-app-JfjtZgyMt1), construite par la software factory de Max, une carte à la fois. Données fictives, fournies par le défi.

- Ce que fait l'application : `spec.md`.
- Choix et leurs raisons : `docs/decisions/INDEX.md`.
- Fichiers du défi : `challenge/` (brief d'origine : `challenge/README.md`). Le fichier Figma n'est jamais envoyé sur GitHub : le `.gitignore` du défi le bloque ; il se retélécharge sur Frontend Mentor.

## Installer

Prérequis : Node (version de `.nvmrc`) et pnpm.

```bash
pnpm install
```

## Tester

```bash
pnpm test
```

Lance tous les contrôles : tests dans un navigateur (téléphone, tablette, ordinateur), accessibilité, HTML, CSS, mise en forme, Lighthouse. Ils arrivent avec la maintenance des contrôles, avant la première carte (décision `2026-12-15-stack-and-tools`).

## Voir l'application sur son ordinateur

Les pages sont dans `app/` ; n'importe quel petit serveur de fichiers les sert, par exemple :

```bash
pnpm dlx serve app
```

## Publier

Chaque fusion sur main publie `app/` sur GitHub Pages, par GitHub Actions. Rien d'autre à faire.

## Revenir en arrière

Si la version en ligne est cassée : sur GitHub, ouvrir la dernière PR fusionnée, cliquer sur « Revert », puis fusionner la PR créée. La version d'avant est republiée.

## Licence

Notre code : MIT. Le dossier `challenge/` reste sous les conditions de Frontend Mentor.
