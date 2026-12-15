# Preuves des contrôles

Tableau demandé par la décision `2026-12-15-stack-and-tools` (« Quand »). Pour chaque promesse de `spec.md` vérifiée par la CI, il donne le défaut glissé exprès, l'outil qui doit le voir, et la preuve qu'il le refuse. Établi pendant la maintenance des contrôles (PR n° 3), le 15 décembre 2026.

## La fusion est réellement bloquée

- `protect-main` exige le contrôle `test` de GitHub Actions et une branche à jour avec main.
- Tous les contrôles ci-dessous sont des étapes du seul job `test` : un seul refus rend `test` rouge.
- Preuve : sur la PR n° 4 (branche `chore/red-check`, jamais fusionnée), la tentative de fusion est refusée par GitHub avec « Repository rule violations found. Required status check "test" is failing. » (HTTP 405).

## Chaque contrôle refuse son défaut

Exécutions de la CI sur `chore/red-check` : n° 49640362370 pour les sept étapes, puis l'exécution du commit `62cd73e` pour le poids des pages. La même page, sans défaut, passe sur `chore/quality-checks`.

| Promesse de `spec.md` | Défaut glissé | Outil | Preuve |
| --- | --- | --- | --- |
| H03 : secrets cherchés à chaque envoi | fausse clé `api_key` dans `app/app.js` | Gitleaks | CI : `generic-api-key`, « leaks found: 1 » |
| I01 : HTML valide | identifiant `a` en double | html-validate | CI : `no-dup-id` |
| I01 : CSS valide | couleur `#ggg` | Stylelint | CI : `declaration-property-value-no-unknown` |
| B04, B08, E01, E09 : accessibilité automatique | image sans texte alternatif | axe (Playwright), 3 moteurs × 3 largeurs | CI : `image-alt`, 9 échecs sur 9, Firefox compris ; aussi html-validate `wcag/h37` |
| B11 : `lang="en"` | `lang="fr"` | Playwright | En local seulement (copie jetable) : « Expected: "en" » ; contrôle ajouté après l'exécution rouge |
| I04 : encodage | `<meta charset>` retiré | Playwright | En local seulement (copie jetable) : `meta[charset]` absent ; contrôle ajouté après l'exécution rouge |
| C02 : référencement | (avec les défauts ci-dessus) | Lighthouse | CI : référencement 0,86 pour un seuil de 0,9 |
| G01 : seuils de Lighthouse | (avec les défauts ci-dessus) | Lighthouse | CI : accessibilité 0,84 et bonnes pratiques 0,96, pour un seuil de 1 ; **performance pas prise en défaut** |
| G02, F09 : poids maximal d'une page (500 Ko) | script de 1,2 Mo (908 Ko compressé) | Lighthouse | CI : `total-byte-weight` 945 862 octets |
| Aucune erreur JavaScript (bonnes pratiques) | `console.error` dans la page | Playwright et Lighthouse | CI : `errors-in-console` ; en local : le test commun reçoit l'erreur |
| Mise en forme | `app/app.js` mal formé | Prettier | CI : `[warn] app/app.js` |
| Calculs testés | test faux exprès | `node --test` | CI : « fail 1 » |
| Chaque page a un titre ; `app/` a au moins une page | titre vide ; dossier sans page | Playwright | En local seulement (copie jetable) |

## Pas encore prouvé

- **G01, performance, et G03, décalage à l'affichage (CLS) :** aucun défaut glissé ne les a fait échouer. Les seuils sont en place, mais leur refus n'est pas démontré.
- **E07, cibles tactiles :** contrôlé par Lighthouse sur l'accessibilité, mais aucun défaut dédié n'a été glissé.
- **Réactivité après un clic (INP) :** pas mesurée. `spec.md` ne l'exige pas, et la page n'a encore aucune interaction.

## Installation depuis une copie neuve

À chaque exécution, la CI part d'une machine vierge : récupération du dépôt, `pnpm install --frozen-lockfile`, installation des trois navigateurs de test, puis tous les contrôles.
