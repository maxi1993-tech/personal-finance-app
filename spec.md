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

Chaque numéro de `docs/design/web-project-checklist.md` (liste de l'usine) a sa place : une section de ce fichier (§), une carte, un outil de la CI, ou « ne s'applique pas » avec sa raison. Un script de l'usine vérifie qu'aucun numéro n'est oublié. Les cartes P sont celles de la section 11.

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
| C08 | Carte P28 (publication) |
| C09 | Ne s'applique pas : pas de référencement visé |
| C10 | Ne s'applique pas : pas d'établissement |
| C11 | Ne s'applique pas : pas d'établissement |
| C12 | Carte P28 (publication) |
| C13 | Ne s'applique pas : images non destinées aux moteurs |
| D01 | Carte P28 (publication) : éditeur et hébergeur nommés |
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
| E03 | Carte P03 (menu) |
| E04 | Carte P03 (menu) |
| E05 | Carte P03 (menu) : page lisible à 320 pixels de large, vérifiée par ses tests |
| E06 | § 4 |
| E07 | CI : Lighthouse, accessibilité |
| E08 | Chaque carte : démo de Max, dont un essai au lecteur d'écran |
| E09 | CI : accessibilité automatique |
| E10 | § 4 |
| F01 | § 4 |
| F02 | Ne s'applique pas : le Figma du défi tient lieu de maquette |
| F03 | § 4 |
| F04 | Carte P03 (menu) : icône fournie par le défi |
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
| J04 | Carte P28 (publication) |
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
| L06 | Carte P28 (publication) : essai sur le téléphone et l'ordinateur de Max |
| L07 | Ne s'applique pas ici : bilan dans l'usine (plan, étape 5) |

## 11. Cartes

Découpage par Claude (note de l'usine `claude-splits-cards`), après une recherche courte des méthodes (décision de l'usine `2026-12-12-splitting-methods-first`), lue le 15 décembre 2026 :
- tranches verticales (« tracer bullets ») : chaque carte traverse tout ce qu'il faut (données, calcul, page, tests) et se démontre seule ; elle tient dans une seule séance de Claude ; elle nomme les cartes qui doivent être finies avant elle (skill `to-tickets` de Matt Pocock, `github.com/mattpocock/skills`) ;
- découpe par écran, par chemin, par donnée et par règle (SPIDR de Mike Cohn, `mountaingoatsoftware.com`) : le téléphone d'abord (P01), puis les autres largeurs (P02) ; chaque action (ajouter, modifier, supprimer) dans sa carte ;
- INVEST (Bill Wake, `xp123.com`) : chaque carte a de la valeur pour Max et se teste.

Chaque carte répond aux quatre questions : Max peut l'essayer lui-même ; la colonne « Fin » dit comment il saura qu'elle marche ; elle ne montre qu'une chose ; toutes ensemble couvrent les sections 2 à 4, sans rien en plus. Sauf P01 et P02, chaque carte marche au clavier seul, avec survol et focus visibles, sur téléphone, tablette et ordinateur. Les numéros P sont provisoires : le tableau de l'usine donne le vrai numéro (C-001…) à la création. La vue d'ensemble, hors de ses trois montants, vient en dernier, comme le conseille le brief.

| N° | Ce que Max pourra essayer | Fin : comment il saura | Après |
| --- | --- | --- | --- |
| P01 | Sur mon téléphone, la page d'accueil m'affiche mon solde, mes revenus et mes dépenses | Les trois montants sont ceux de `data.json`, au format des maquettes, lus aussi par un lecteur d'écran | Contrôles du dépôt |
| P02 | Sur tablette et ordinateur, ces trois montants sont disposés comme dans les maquettes | Les trois largeurs ressemblent aux maquettes exportées | P01 |
| P03 | Un menu mène aux cinq pages : en bas sur téléphone, sur le côté sur ordinateur | Au clavier seul, j'atteins chaque page ; un lien d'évitement mène au contenu ; l'icône du site s'affiche ; lisible à 320 pixels | P01 |
| P04 | Sur ordinateur, je peux réduire le menu | Le menu réduit ne garde que les icônes, et se rouvre | P03 |
| P05 | La page Transactions affiche mes transactions, dix par page, avec la pagination | Les dix plus récentes d'abord ; chaque page suivante en montre dix autres | P03 |
| P06 | Je cherche une transaction par son nom | Seules les transactions dont le nom contient le texte restent | P05 |
| P07 | Je trie les transactions de six façons | Chaque tri du brief donne l'ordre attendu | P05 |
| P08 | Je filtre les transactions par catégorie | Seules les transactions de la catégorie choisie restent | P05 |
| P09 | La page Budgets montre chaque budget : maximum, dépensé en août 2024, reste, trois dernières transactions | Les montants dépensés sont justes ; « See All » ouvre les transactions filtrées sur la catégorie | P08 |
| P10 | Les budgets s'affichent aussi en anneau | Chaque part de l'anneau a la couleur et le nom de son budget | P09 |
| P11 | J'ajoute un budget | Il apparaît avec son dépensé et ses trois dernières transactions ; un champ vide donne un message ; il est encore là au prochain chargement | P09 |
| P12 | Je modifie un budget | Le nouveau maximum ou la nouvelle couleur s'affiche partout | P11 |
| P13 | Je supprime un budget | Il disparaît de la page Budgets, après confirmation | P11 |
| P14 | La page Pots montre chaque cagnotte et sa progression | Montant, objectif et barre de progression justes | P03 |
| P15 | J'ajoute une cagnotte | Elle apparaît ; un champ vide donne un message ; elle est encore là au prochain chargement | P14 |
| P16 | Je modifie une cagnotte | Le nouveau nom, objectif ou couleur s'affiche | P15 |
| P17 | Je supprime une cagnotte | Elle disparaît, et son argent revient au solde de la vue d'ensemble | P15, P01 |
| P18 | J'ajoute de l'argent à une cagnotte | Elle se remplit, et le solde baisse d'autant | P14, P01 |
| P19 | Je retire de l'argent d'une cagnotte | Elle se vide d'autant, et le solde monte d'autant | P18 |
| P20 | La page Recurring Bills montre une ligne par fournisseur, avec son statut d'août 2024 | Payée, à venir ou bientôt due, comme le décrit le brief ; totaux justes | P03 |
| P21 | Je cherche une facture par son nom | Seules les factures dont le nom contient le texte restent | P20 |
| P22 | Je trie les factures | Chaque tri du brief donne l'ordre attendu | P20 |
| P23 | La vue d'ensemble résume mes cagnottes | Total épargné et cagnottes justes ; le lien mène à Pots | P14, P02 |
| P24 | La vue d'ensemble résume mes budgets | Anneau et budgets justes ; un budget supprimé n'y est plus ; le lien mène à Budgets | P10, P13, P02 |
| P25 | La vue d'ensemble montre mes dernières transactions | Les plus récentes ; le lien mène à Transactions | P05, P02 |
| P26 | La vue d'ensemble résume mes factures récurrentes | Payées, à venir et bientôt dues, justes ; le lien mène à Recurring Bills | P20, P02 |
| P27 | Je reviens aux données de départ | Après confirmation, tout redevient comme au premier chargement | P11, P15 |
| P28 | L'application est publiée et je l'essaie sur mon téléphone et mon ordinateur | Adresse en ligne qui répond ; page 404 utile ; aperçu de partage ; éditeur et hébergeur nommés | Toutes |
