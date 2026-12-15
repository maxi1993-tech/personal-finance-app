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
