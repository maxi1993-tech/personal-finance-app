# Cahier des charges : Personal finance app

Projet 1 de l'usine. Défi Frontend Mentor « Personal finance app » (premium, niveau guru), d'abord sans serveur. Brief d'origine : `challenge/README.md` ; décisions du projet : `docs/decisions/INDEX.md`. Écrit par Claude au cadrage (séance 26) ; Max valide les comportements de chaque carte et les démos, jamais ce fichier ligne à ligne.

## 1. But et public

- But : prouver la chaîne de l'usine de bout en bout sur une vraie application, puis la montrer en portfolio (le défi le permet : « use what you create in your portfolio »).
- Utilisateur : une personne qui suit ses finances personnelles, sur téléphone, tablette ou ordinateur, à la souris, au toucher ou au clavier seul.
- Contenu : textes, données et images fournis par le défi (`challenge/starter-code/`), en anglais, comme les maquettes. Les données sont fictives ; le titre de chaque page commence par « Frontend Mentor | », comme dans les pages de départ, ce qui signale un défi.
- Maquettes : le Figma du défi (`challenge/design/`, jamais envoyé), exporté en images quand une carte en a besoin (décision `2026-12-15-challenge-files-and-mockups`). Les données des maquettes ordinateur font foi quand elles diffèrent de `data.json` (brief).

## 2. Périmètre

Dans l'application :
- cinq pages : vue d'ensemble, transactions, budgets, cagnottes (« Pots »), factures récurrentes (« Recurring Bills ») ;
- les comportements de la section 3, sur téléphone, tablette et ordinateur, au clavier seul, avec survol et focus visibles ;
- les changements de l'utilisateur (budgets, cagnottes, argent déplacé) gardés dans son navigateur entre deux visites (supposé utile, décision `2026-12-15-stack-and-tools`).

Hors de l'application, pour l'instant : serveur, base de données, comptes et connexion (bonus du brief, décision à part plus tard) ; thème sombre ; autre langue que l'anglais.

## 3. Comportements attendus (d'après le brief)

Date du jour de l'application : le 19 août 2024, date de la dernière transaction (Emma Richardson). « Ce mois-ci » veut dire août 2024.

Navigation : un menu mène aux cinq pages ; sur ordinateur, il peut être réduit (« Minimize Menu ») ; une page par adresse : `index.html`, `transactions.html`, `budgets.html`, `pots.html`, `recurring-bills.html` (décision `2026-12-15-stack-and-tools`).

Vue d'ensemble :
- solde actuel, revenus, dépenses (`balance` de `data.json`) ;
- résumés des cagnottes (total épargné), des budgets, des dernières transactions et des factures récurrentes, chacun avec un lien vers sa page. Faite en dernier pour ses résumés, qui reprennent la logique des autres pages (brief).

Transactions :
- toutes les transactions, dix par page, avec la pagination ;
- recherche par nom ;
- tri : plus récentes, plus anciennes, A à Z, Z à A, montant le plus haut, le plus bas ;
- filtre par catégorie (les dix catégories du brief) : seules les transactions de cette catégorie restent.

Budgets :
- chaque budget : catégorie, maximum, dépensé en août 2024 dans sa catégorie, reste, et ses trois dernières transactions, quel que soit le mois ;
- graphique en anneau des budgets (s'en approcher, sans exigence de copie exacte, brief) ;
- « See All » mène aux transactions filtrées sur la catégorie ;
- créer, modifier, supprimer un budget (catégorie, maximum, couleur) ; un budget créé reprend tout de suite ses trois dernières transactions et son dépensé d'août 2024 ; un budget supprimé disparaît aussi de la vue d'ensemble.

Cagnottes :
- chaque cagnotte : nom, montant épargné, objectif, progression ;
- créer, modifier, supprimer ; supprimer rend tout l'argent de la cagnotte au solde ;
- ajouter de l'argent la remplit et baisse le solde d'autant ; retirer fait l'inverse.

Factures récurrentes :
- une ligne par fournisseur, parmi les transactions récurrentes ;
- statut d'août 2024 : payée, à venir, ou bientôt due (pas encore payée, due dans les cinq jours après le 19 août 2024) ;
- recherche par nom ; tri comme les transactions, « plus récentes » voulant dire le plus tôt dans le mois.

Formulaires : un champ obligatoire vide donne un message qui dit quoi corriger.

## 4. Apparence et règles d'interface

- Choix de style (couleurs, polices, espacements) repris du design system du Figma, écrits une seule fois dans un fichier de style ; le Figma tient lieu de page maquette.
- Largeurs visées : téléphone, tablette, ordinateur, d'après les cadres du Figma (supposé : 375, 768 et 1440 pixels, vérifié à l'export).
- Police Public Sans, servie par l'application (fichiers du défi, licence OFL), avec une police de secours.
- Montants en dollars, comme les maquettes ; dates au format des maquettes (par exemple « 19 Aug 2024 »).
- Une couleur n'est jamais seule à porter une information : chaque budget et chaque cagnotte a aussi son nom écrit.
- Pas d'animation qui ne respecte pas le réglage « réduire les animations » du visiteur.
- HTML natif d'abord, JavaScript seulement pour ce que le HTML ne sait pas faire (règle `web-quality` de l'usine) ; l'application demande JavaScript (tri, filtres, modifications) et le dit au visiteur qui l'a coupé.
- Navigateurs visés : versions récentes de Chrome, Firefox et Safari, essayées dans la CI par leurs moteurs.

## 5. Hébergement et mise en ligne

- GitHub Pages (gratuit, HTTPS automatique) ; limites connues : site statique, pas d'en-têtes HTTP réglables (supposé). Outils et seuils : décision `2026-12-15-stack-and-tools`.
- Prévisualisation en ligne dès la première carte ; publication officielle à la fin (plan de l'usine, étape 5).
- Retour en un geste à la dernière version qui marchait, essayé une fois avant la publication.
- Aucun secret dans le dépôt, contrôlé avant chaque envoi ; dépendances surveillées par un outil de GitHub.

## 6. Critères d'acceptation

- Chaque comportement de la section 3 se démontre, sur téléphone, tablette et ordinateur, et au clavier seul.
- Tous les contrôles de la CI passent : tests, HTML et CSS valides, accessibilité automatique sans erreur, seuils Lighthouse.
- Max a essayé chaque démo, et l'application en ligne est celle qui a été relue.

## 7. Coûts

Aucun coût nouveau : GitHub et GitHub Pages gratuits, compte Figma gratuit, adresse en `github.io`. Frontend Mentor Pro : déjà payé par Max.

## 8. Juridique et données

- Images, icônes, données et textes : fournis par le défi, utilisables pour un portfolio ; Figma jamais publié (décision `2026-12-15-challenge-files-and-mockups`). Police Public Sans : licence OFL (`challenge/starter-code/assets/fonts/OFL.txt`).
- Aucune donnée personnelle envoyée nulle part ; les changements restent dans le navigateur de l'utilisateur. Aucun cookie, aucun traceur, aucune mesure d'audience, aucune ressource d'un tiers.
- Déclaration d'accessibilité : non obligatoire pour un projet personnel (supposé, d'après le RGAA, qui vise les services publics et les grandes entreprises) ; l'application vise quand même les critères de la section E.
- Licence de notre code : MIT, sauf `challenge/`, qui reste sous les conditions de Frontend Mentor (supposé suffisant).

## 9. Livraison

- `README.md` autonome : installer, tester, publier, revenir en arrière ; lien vers la page du défi.
- Sauvegarde : le dépôt GitHub ; le Figma, hors de Git, se retélécharge sur Frontend Mentor.

## 10. Angles morts

Chaque numéro de `docs/design/web-project-checklist.md` (liste de l'usine) a sa place : une section de ce fichier (§), une carte, un outil de la CI, ou « ne s'applique pas » avec sa raison. Un script de l'usine vérifie qu'aucun numéro n'est oublié. Les cartes nommées ici sont celles de la section 11.

| N° | Place |
| --- | --- |
| A01 | § 1 |
| A02 | § 3 |
| A03 | Ne s'applique pas : application personnelle, sans zone ni concurrents |
| A04 | § 2 |
| A05 | § 7 |
| A06 | § 1 : contenu fourni par le défi ; Max valide comportements et démos |
| A07 | § 6 |
| A08 | § 3, navigation |
| B01 | Ne s'applique pas : textes fournis par le défi |
| B02 | Ne s'applique pas : textes fournis par le défi |
| B03 | Chaque carte qui crée une page : titre unique, vérifié par ses tests |
| B04 | CI : accessibilité automatique |
| B05 | Ne s'applique pas : pas d'appel ni d'itinéraire dans l'application |
| B06 | Ne s'applique pas : pas de commerce |
| B07 | Ne s'applique pas : textes repris tels quels du défi |
| B08 | CI : accessibilité automatique |
| B09 | Chaque carte qui affiche une image ; CI : accessibilité automatique |
| B10 | § 1 : titre « Frontend Mentor | … » ; README |
| B11 | CI : accessibilité automatique (`lang="en"`) |
| B12 | § 4 |
| C01 | Ne s'applique pas : application personnelle, pas de référencement visé |
| C02 | CI : Lighthouse, référencement |
| C03 | § 3, navigation |
| C04 | Ne s'applique pas : pas de commerce local |
| C05 | Ne s'applique pas : pas de référencement visé |
| C06 | Ne s'applique pas : pas de référencement visé ; prévisualisation et publication au même endroit |
| C07 | Ne s'applique pas : une seule adresse par page |
| C08 | Carte « Publication » |
| C09 | Ne s'applique pas : pas de référencement visé |
| C10 | Ne s'applique pas : pas d'établissement |
| C11 | Ne s'applique pas : pas d'établissement |
| C12 | Carte « Publication » |
| C13 | Ne s'applique pas : images non destinées aux moteurs |
| D01 | Carte « Publication » : éditeur et hébergeur nommés |
| D02 | § 8 |
| D03 | § 8 |
| D04 | § 8 |
| D05 | § 8, § 4 (police servie par l'application) |
| D06 | § 8 |
| D07 | Ne s'applique pas : données fictives du défi |
| D08 | § 8 |
| D09 | Ne s'applique pas : rien n'est vendu |
| E01 | CI : accessibilité automatique |
| E02 | Chaque carte : tests au clavier ; § 6 |
| E03 | Carte « Navigation » |
| E04 | Carte « Navigation » |
| E05 | Carte « Navigation » : page lisible à 320 pixels de large, vérifiée par ses tests |
| E06 | § 4 |
| E07 | CI : Lighthouse, accessibilité |
| E08 | Chaque carte : démo de Max, dont un essai au lecteur d'écran |
| E09 | CI : accessibilité automatique |
| E10 | § 4 |
| F01 | § 4 |
| F02 | Ne s'applique pas : le Figma du défi tient lieu de maquette |
| F03 | § 4 |
| F04 | Carte « Navigation » : icône fournie par le défi |
| F05 | § 4 |
| F06 | Ne s'applique pas : pas de thème sombre dans le design (§ 2) |
| F07 | Chaque carte : survol et focus, demandés par le brief |
| F08 | Ne s'applique pas : application, rien à imprimer |
| F09 | Ne s'applique pas : images du défi déjà exportées à la bonne taille (brief) |
| G01 | CI : Lighthouse, seuils fixés à la décision technique |
| G02 | CI : Lighthouse, poids maximal |
| G03 | CI : Lighthouse (décalage à l'affichage) |
| G04 | § 4 |
| G05 | § 5 : réglé par GitHub Pages, non modifiable |
| H01 | § 5 |
| H02 | § 5 : GitHub Pages ne les permet pas |
| H03 | CI : recherche de secrets |
| H04 | § 5 |
| H05 | Ne s'applique pas : aucun lien ouvert dans un nouvel onglet |
| H06 | Ne s'applique pas : aucun formulaire envoyé à un serveur |
| I01 | CI : validation du HTML et du CSS |
| I02 | § 4 ; CI : tests dans les trois moteurs de navigateur |
| I03 | § 4 : l'application demande JavaScript et le dit |
| I04 | CI : validation du HTML |
| J01 | § 5 |
| J02 | Ne s'applique pas : adresse `github.io` gratuite |
| J03 | § 5 |
| J04 | Carte « Publication » |
| J05 | § 5 |
| J06 | Ne s'applique pas : application de démonstration, sans engagement de disponibilité |
| J07 | Ne s'applique pas : aucune adresse publiée avant la publication officielle |
| K01 | § 8 |
| K02 | Ne s'applique pas : aucune mesure |
| L01 | § 9 |
| L02 | Ne s'applique pas : pas de client ; données fournies par le défi |
| L03 | § 9 |
| L04 | § 5 |
| L05 | Ne s'applique pas : pas de client |
| L06 | Carte « Publication » : essai sur le téléphone et l'ordinateur de Max |
| L07 | Ne s'applique pas ici : bilan dans l'usine (plan, étape 5) |

## 11. Cartes

Proposées par Claude ; découpage final après la recherche courte des méthodes (décision de l'usine `2026-12-12-splitting-methods-first`), puis relu par GPT.

À venir.
