# Cahier des charges : Personal finance app

Projet 1 de l'usine. Défi Frontend Mentor « Personal finance app » (premium, niveau guru), d'abord sans serveur. Brief d'origine : `challenge/README.md` (sur l'ordinateur seulement, hors du dépôt) ; décisions du projet : `docs/decisions/INDEX.md`. Écrit par Claude au cadrage (séance 26) ; Max valide les comportements de chaque carte et les démos, jamais ce fichier ligne à ligne.

## 1. But et public

- But : prouver la chaîne de l'usine de bout en bout sur une vraie application, puis la montrer en portfolio (le défi le permet : « use what you create in your portfolio »).
- Utilisateur : une personne qui suit ses finances personnelles, sur téléphone, tablette ou ordinateur, à la souris, au toucher ou au clavier seul.
- Contenu : textes, données et images fournis par le défi (`challenge/starter-code/`), en anglais, comme les maquettes. Les messages ajoutés par nous (erreurs, confirmations, avertissements) sont écrits en anglais court et relus à chaque carte.
- Données fictives : le titre de chaque page commence par « Frontend Mentor | », et chaque page affiche une mention courte et visible : démonstration, données d'exemple, changements gardés dans ce navigateur.
- Références (règle fixée après la relecture de GPT) : `data.json` décide des données de départ et de tous les calculs ; les maquettes ordinateur décident de la présentation, des textes et des exemples ; une différence réelle entre les deux est tranchée par une décision du projet. Vérifié sur l'aperçu du défi : les trois montants du haut de la vue d'ensemble sont identiques dans `data.json` et la maquette ; les cagnottes, elles, diffèrent (aperçu : 850 $ épargnés ; `data.json` : 920 $), et `data.json` l'emporte.
- Maquettes : le Figma du défi (`challenge/design/`, jamais envoyé), exporté en images quand une carte en a besoin (décision `2026-12-15-challenge-files-and-mockups`).

## 2. Périmètre

Ce que demande le brief : les cinq pages et les comportements de la section 3, sur téléphone, tablette et ordinateur, au clavier seul, avec survol et focus visibles.

Ce que nous ajoutons, choisi pour le projet :
- les changements de l'utilisateur gardés dans son navigateur entre deux visites, et un bouton pour revenir aux données de départ (décision `2026-12-15-stack-and-tools`) ;
- la mention « démonstration » de la section 1 ;
- les états vides et les erreurs de la section 3.

Ce que demande la livraison : publication, page 404, aperçu de partage, mentions (section 8, angles morts), soumission de la solution sur Frontend Mentor (brief, « Submitting your solution »).

Hors de l'application, pour l'instant : serveur, base de données, comptes et connexion (bonus du brief, décision à part plus tard) ; thème sombre ; autre langue que l'anglais.

## 3. Comportements attendus

Date du jour de l'application : le 19 août 2024, jour de la dernière transaction. « Ce mois-ci » veut dire août 2024. Le jour et le mois d'une transaction se lisent en UTC, comme ses dates dans `data.json`, quel que soit le fuseau du navigateur. Les chiffres de référence ci-dessous sont calculés depuis `data.json` et, quand c'est dit, comparés à l'aperçu du défi (`challenge/preview.jpg`, hors du dépôt) : ils servent d'exemples dans les cartes, établis sans le code de l'application.

Navigation : un menu mène aux cinq pages ; sur ordinateur, il peut être réduit (« Minimize Menu ») ; une page par adresse : `index.html`, `transactions.html`, `budgets.html`, `pots.html`, `recurring-bills.html` (décision `2026-12-15-stack-and-tools`).

Vue d'ensemble :
- solde actuel 4 836,00 $, revenus 3 814,25 $, dépenses 1 700,50 $ (`balance` de `data.json`, identiques à l'aperçu) ; le solde change avec les cagnottes ;
- résumés, chacun avec un lien vers sa page, d'après l'aperçu : total épargné et les quatre premières cagnottes ; anneau des budgets avec le dépensé du mois sur le total des maximums (aperçu : 338 $ sur 975 $, vérifié depuis `data.json`) ; les cinq dernières transactions ; les trois totaux des factures (aperçu : payées 190,00 $, à venir 194,98 $, bientôt dues 59,98 $, vérifiés depuis `data.json`). Faits en dernier, comme le conseille le brief.

Transactions :
- 49 transactions, dix par page : cinq pages, la dernière en a neuf ;
- recherche par nom (sans tenir compte des majuscules), filtre par catégorie (les dix catégories du brief) et tri s'appliquent ensemble à toutes les transactions, avant le découpage en pages ; changer un critère ramène à la page 1 ; aucun résultat : un message le dit, et on peut effacer les critères ;
- tris : plus récentes, plus anciennes, A à Z, Z à A, montant le plus haut, le plus bas ; le montant se compare avec son signe (une entrée de +50 $ passe avant une dépense de −10 $, elle-même avant −100 $ ; supposé, à comparer aux maquettes) ; à égalité, la plus récente d'abord. « Plus récentes » compare le jour ; à jour égal, l'ordre de `data.json` est gardé : c'est l'ordre de la maquette (Emma Richardson avant Savory Bites Bistro le 19 août, bien que Savory Bites Bistro ait une heure plus tardive ; relevé par Codex). Même règle pour les trois dernières transactions d'un budget et pour la vue d'ensemble.

Budgets :
- chaque budget : catégorie, maximum, dépensé en août 2024 (somme des dépenses de la catégorie ce mois-là ; les entrées ne comptent pas), reste (maximum moins dépensé, jamais affiché en négatif), et ses trois dernières transactions, quel que soit le mois ;
- un dépassement se voit en mots, pas seulement en couleur : Dining Out a 133 $ dépensés pour 75 $ de maximum ;
- références : Entertainment 15 $ sur 50 $, Bills 150 $ sur 750 $, Dining Out 133 $ sur 75 $, Personal Care 40 $ sur 100 $ ;
- l'anneau montre la part de chaque budget dans le dépensé total, avec au centre le dépensé sur la somme des maximums (s'en approcher, sans exigence de copie exacte, brief) ;
- « See All » mène aux transactions filtrées sur la catégorie ;
- créer, modifier, supprimer un budget (catégorie, maximum, couleur) ; une catégorie ou une couleur déjà prise n'est pas proposée (supposé, à comparer aux maquettes) ; un budget créé reprend tout de suite ses trois dernières transactions et son dépensé ; un budget supprimé disparaît aussi de la vue d'ensemble.

Cagnottes :
- chaque cagnotte : nom, montant épargné, objectif, progression ; cinq au départ, 920 $ au total (Savings 159 $, Concert Ticket 110 $, Gift 110 $, New Laptop 10 $, Holiday 531 $) ;
- créer, modifier, supprimer ; supprimer rend tout l'argent de la cagnotte au solde ;
- ajouter de l'argent la remplit et baisse le solde d'autant ; retirer fait l'inverse ;
- l'argent ne se crée ni ne se perd : après chaque versement, retrait ou suppression, solde plus total des cagnottes reste le même (au centime près) ; exemple : verser 25 $ dans Savings (159 $) la porte à 184 $ et le solde passe de 4 836,00 $ à 4 811,00 $ ;
- refusés, avec un message : un montant nul, négatif ou mal écrit ; un retrait plus grand que le contenu de la cagnotte ; un versement plus grand que le solde ; un objectif plus petit que le montant déjà épargné ; dépasser l'objectif par un versement est permis et se voit.

Factures récurrentes :
- huit fournisseurs, une ligne chacun : la date d'échéance est le jour du mois de sa dernière transaction récurrente, et son montant celui de cette transaction ;
- statut d'août 2024 : payée si une transaction récurrente de ce fournisseur existe en août (Spark Electric Solutions, Serenity Spa & Wellness, Elevate Education, Pixel Playground : 190,00 $) ; sinon à venir (Nimbus Data Storage le 21, ByteWise le 23, EcoFuel Energy le 29, Aqua Flow Utilities le 30 : 194,98 $) ; parmi les factures à venir, bientôt due si l'échéance tombe du 20 au 24 août (Nimbus et ByteWise : 59,98 $). « À venir » inclut donc « bientôt due », comme dans l'aperçu ;
- cas limites (aucun dans les données, supposés) : échéance le 24 et impayée, bientôt due ; le 25, à venir ; le 19 ou avant et impayée, à venir ;
- recherche par nom ; tri comme les transactions, « plus récentes » voulant dire le plus tôt dans le mois ; la recherche ne change pas les trois totaux.

Formulaires (règle commune) : chaque champ obligatoire, format et limite a son message, en mots clairs, attaché à son champ ; les saisies restent après une erreur ; « annuler » ne change rien ; un double clic sur « confirmer » ne fait l'opération qu'une fois ; à la fermeture, le focus revient au bouton qui a ouvert le formulaire ; après une suppression, ce bouton n'existe plus : le focus va à l'élément suivant de la liste, sinon au précédent, sinon au bouton de création.

États vides et erreurs : plus aucun budget, plus aucune cagnotte, aucun résultat : un message et l'action possible ; `data.json` illisible : un message et un bouton pour réessayer ; sauvegarde du navigateur refusée ou illisible : l'application marche avec les données de départ et dit que les changements ne seront pas gardés.

Données gardées : chaque changement (budget, cagnotte, argent) est encore là après un changement de page, une actualisation, et la fermeture puis la réouverture du navigateur ; il est déjà visible dans les résumés de la vue d'ensemble.

## 4. Apparence et règles d'interface

- Choix de style (couleurs, polices, espacements) repris du design system du Figma, écrits une seule fois dans un fichier de style ; le Figma tient lieu de page maquette.
- Largeurs visées : téléphone, tablette, ordinateur, d'après les cadres du Figma (supposé : 375, 768 et 1440 pixels, vérifié à l'export) ; la page reste utilisable entre ces largeurs, à 320 pixels, et avec le texte agrandi à 200 %.
- Police Public Sans, servie par l'application (fichiers du défi, licence OFL, notice gardée avec les polices), avec une police de secours.
- Montants en dollars, comme les maquettes ; dates au format des maquettes (par exemple « 19 Aug 2024 »).
- Une couleur n'est jamais seule à porter une information : budgets, cagnottes, statuts des factures, dépassements et erreurs se lisent aussi en mots ou en icônes.
- Pas d'animation qui ne respecte pas le réglage « réduire les animations » du visiteur.
- HTML natif d'abord, JavaScript seulement pour ce que le HTML ne sait pas faire (règle `web-quality` de l'usine). Écart assumé avec le point I03 de la liste de l'usine : sans JavaScript, la page affiche son menu, son titre et un message qui explique que l'application en a besoin, pas les données.
- Navigateurs : moteurs Chromium, Firefox et WebKit dans la CI (proches de Chrome, Firefox et Safari, sans les remplacer) ; à la fin, essai sur les vrais navigateurs disponibles, en nommant ceux qui n'ont pas pu l'être.

## 5. Hébergement et mise en ligne

- GitHub Pages (gratuit pour un dépôt public, HTTPS automatique) ; limites connues : site statique, pas d'en-têtes HTTP réglables (supposé). Outils et seuils : décision `2026-12-15-stack-and-tools`.
- Prévisualisation en ligne dès la première carte, accessible par son lien, non indexée par les moteurs (balise `noindex`) ; publication officielle à la fin, indexation alors permise (plan de l'usine, étape 5). Les adresses des pages ne changent pas entre les deux.
- Retour en arrière : une procédure courte et guidée (README), essayée une fois avant la publication, y compris vers une version plus ancienne que la précédente et avec des changements gardés dans le navigateur.
- Recherche de secrets à chaque envoi, avant toute fusion ; dépendances surveillées par un outil de GitHub.

## 6. Critères d'acceptation

- Chaque comportement de la section 3 se démontre, avec les chiffres de référence, sur téléphone, tablette et ordinateur, et au clavier seul.
- Tous les contrôles de la CI passent : tests, HTML et CSS valides, accessibilité automatique sans erreur, seuils Lighthouse ; chacun a d'abord refusé une page fausse.
- Max a essayé chaque démo, et l'application en ligne est celle qui a été relue.

## 7. Coûts

Aucun coût nouveau : GitHub et GitHub Pages gratuits, compte Figma gratuit, adresse en `github.io`. Frontend Mentor Pro : déjà payé par Max.

## 8. Juridique et données

- Fichiers du défi : seuls `challenge/starter-code/` (pages, `data.json`, images, polices) et notre code vont dans le dépôt public, comme le brief le décrit ; le brief, l'aperçu, le modèle de README et le Figma restent sur l'ordinateur, jamais envoyés (décision `2026-12-15-challenge-files-and-mockups`).
- Ressources externes, avec leur provenance et leurs conditions : inventaire dans `README.md` ; la police Public Sans garde sa licence OFL et sa notice, même copiée dans `app/`.
- Données : les changements saisis dans la démonstration restent dans ce navigateur (`localStorage`, pour garder les changements demandés par l'utilisateur, jusqu'à ce qu'il revienne aux données de départ ou efface les données du site) ; aucun cookie, aucune mesure d'audience, aucune ressource d'un tiers. GitHub Pages, l'hébergeur, enregistre l'adresse IP des visiteurs pour sa sécurité (documentation de GitHub) : dit dans les mentions. Sans consentement à demander, cette sauvegarde étant nécessaire au service demandé (supposé, d'après la CNIL).
- Déclaration d'accessibilité : non obligatoire pour un projet personnel (supposé, d'après le RGAA, qui vise les services publics et les grandes entreprises) ; l'application vise quand même les critères de la section E.
- Licence : MIT pour le code original du projet, où qu'il soit ; images, icônes, données, textes et polices du défi restent sous leurs conditions d'origine, où qu'ils soient copiés.

## 9. Livraison

- `README.md` autonome : installer, tester, publier, revenir en arrière ; lien vers la page du défi.
- Sauvegarde : le dépôt GitHub ; le brief, l'aperçu et le Figma, hors de Git, se retéléchargent sur Frontend Mentor.
- Mises à jour après la livraison (textes du portfolio, dépendances) : Max, avec l'usine.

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
| B01 | § 1 : textes du défi ; nos messages en anglais court, relus à chaque carte |
| B02 | § 1 : textes du défi ; nos messages en anglais court, relus à chaque carte |
| B03 | Chaque carte qui crée une page : titre unique, vérifié par ses tests |
| B04 | CI : accessibilité automatique ; structure des titres relue à chaque carte |
| B05 | Ne s'applique pas : pas d'appel ni d'itinéraire dans l'application |
| B06 | Ne s'applique pas : pas de commerce |
| B07 | § 1 : nos messages relus à chaque carte ; textes du défi repris tels quels |
| B08 | CI : accessibilité automatique ; « See All » et « See Details » nomment leur liste, écouté au lecteur d'écran |
| B09 | Chaque carte qui affiche une image : texte alternatif utile ou vide si décoratif ; CI : accessibilité automatique |
| B10 | § 1 : mention visible sur chaque page ; titre « Frontend Mentor | … » |
| B11 | CI : accessibilité automatique (`lang="en"`) |
| B12 | § 4 |
| C01 | Ne s'applique pas : application personnelle, pas de référencement visé |
| C02 | CI : Lighthouse, référencement |
| C03 | § 3, navigation |
| C04 | Ne s'applique pas : pas de commerce local |
| C05 | Ne s'applique pas : pas de référencement visé |
| C06 | § 5 : prévisualisation non indexée, indexation à la publication |
| C07 | Ne s'applique pas : une seule adresse par page |
| C08 | Carte P34 (publication) |
| C09 | Ne s'applique pas : pas de référencement visé |
| C10 | Ne s'applique pas : pas d'établissement |
| C11 | Ne s'applique pas : pas d'établissement |
| C12 | Carte P34 (publication) |
| C13 | Ne s'applique pas : images non destinées aux moteurs |
| D01 | Carte P34 (publication) : éditeur et hébergeur nommés |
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
| E03 | Carte P04 (chaque page) |
| E04 | Carte P03 (menu et zones de la page) |
| E05 | § 4 : 320 pixels et texte à 200 %, essayés à chaque carte de page |
| E06 | § 4 |
| E07 | CI : Lighthouse ; démo de Max sur téléphone pour les commandes rapprochées |
| E08 | Chaque carte : démo de Max avec un parcours au lecteur d'écran et ce qu'il doit entendre |
| E09 | CI : accessibilité automatique |
| E10 | § 4 : statuts, dépassements, graphiques et erreurs lisibles sans la couleur |
| F01 | § 4 |
| F02 | Ne s'applique pas : le Figma du défi tient lieu de maquette |
| F03 | § 4 |
| F04 | Carte P04 (chaque page) : icône fournie par le défi |
| F05 | § 4 |
| F06 | Ne s'applique pas : pas de thème sombre dans le design (§ 2) |
| F07 | Chaque carte : survol et focus, demandés par le brief |
| F08 | Ne s'applique pas : application, rien à imprimer |
| F09 | CI : Lighthouse (images trop lourdes ou trop grandes) |
| F10 | § 3, états vides et erreurs ; cartes P07, P16, P33 |
| G01 | CI : Lighthouse, seuils fixés à la décision technique |
| G02 | CI : Lighthouse, poids maximal chiffré à la maintenance des contrôles |
| G03 | CI : Lighthouse (décalage à l'affichage) |
| G04 | § 4 |
| G05 | § 5 : réglé par GitHub Pages, non modifiable |
| H01 | § 5 |
| H02 | § 5 : GitHub Pages ne les permet pas |
| H03 | CI : recherche de secrets à chaque envoi, avant toute fusion |
| H04 | § 5 |
| H05 | Ne s'applique pas : aucun lien ouvert dans un nouvel onglet |
| H06 | Ne s'applique pas : aucun formulaire envoyé à un serveur |
| I01 | CI : validation du HTML et du CSS |
| I02 | § 4 ; CI : trois moteurs ; carte de publication : vrais navigateurs |
| I03 | § 4 : écart assumé, message sans JavaScript |
| I04 | CI : Lighthouse (réglage mobile) et tests de la page (encodage) ; outil exact prouvé à la maintenance des contrôles |
| I05 | § 3, données gardées ; cartes qui changent une donnée, P32, P33 |
| J01 | § 5 |
| J02 | Ne s'applique pas : adresse `github.io` gratuite |
| J03 | § 5 |
| J04 | Carte P35 (publication vérifiée) |
| J05 | § 5 : procédure guidée, essayée |
| J06 | Ne s'applique pas : application de démonstration, sans engagement de disponibilité |
| J07 | § 5 : adresses fixées dès la prévisualisation, inchangées à la publication |
| K01 | § 8 |
| K02 | Ne s'applique pas : aucune mesure |
| L01 | § 9 |
| L02 | § 9 : Max, avec l'usine |
| L03 | § 9 |
| L04 | § 5, § 9 |
| L05 | Ne s'applique pas : pas de client |
| L06 | Carte P35 : essai sur les appareils et navigateurs de Max |
| L07 | Ne s'applique pas ici : bilan dans l'usine (plan, étape 5) |

## 11. Cartes

Découpage par Claude (note de l'usine `claude-splits-cards`), après une recherche courte des méthodes (décision de l'usine `2026-12-12-splitting-methods-first`), lue le 15 décembre 2026 :
- tranches verticales (« tracer bullets ») : chaque carte traverse tout ce qu'il faut (données, calcul, page, tests) et se démontre seule ; elle tient dans une seule séance de Claude ; elle nomme les cartes qui doivent être finies avant elle (skill `to-tickets` de Matt Pocock, `github.com/mattpocock/skills`) ;
- découpe par écran, par chemin, par donnée et par règle (SPIDR de Mike Cohn, `mountaingoatsoftware.com`) : le téléphone d'abord (P01), puis les autres largeurs (P02) ; chaque action (ajouter, modifier, supprimer) dans sa carte ; une combinaison de règles dans sa propre carte (P10) ;
- INVEST (Bill Wake, `xp123.com`) : chaque carte a de la valeur pour Max et se teste.

Chaque carte répond aux quatre questions : Max peut l'essayer lui-même ; la colonne « Fin » dit comment il saura qu'elle marche ; elle ne montre qu'une chose ; toutes ensemble couvrent les sections 2 à 4 (brief, ajouts choisis, livraison), sans rien en plus. Sauf P01 et P02, chaque carte marche au clavier seul, avec survol et focus visibles, sur téléphone, tablette et ordinateur. Les numéros P sont provisoires : le tableau de l'usine donne le vrai numéro (C-001…) à la création. La vue d'ensemble, hors de ses trois montants, vient en dernier, comme le conseille le brief. Chaque carte qui change une donnée vérifie qu'elle est encore là après un changement de page, une actualisation et une réouverture. Les chiffres de la colonne « Fin » viennent de la section 3, et chaque exemple part des données de départ (recalculés de façon indépendante par Codex, séance 26 : tous justes) ; chaque carte reçoit à sa création un court scénario en français avec ses chiffres. Découpage revu après la relecture de GPT (P03, P09, P20 et P28 de la première version découpées ; dépendances corrigées).

| N° | Ce que Max pourra essayer | Fin : comment il saura | Après |
| --- | --- | --- | --- |
| P01 | Sur mon téléphone, la page d'accueil m'affiche mon solde, mes revenus et mes dépenses | Je lis 4 836,00 $, 3 814,25 $ et 1 700,50 $, au format de la maquette ; le lecteur d'écran annonce chaque libellé avec son montant | Contrôles du dépôt |
| P02 | Sur tablette et ordinateur, ces trois montants sont disposés comme dans les maquettes | Les trois largeurs ressemblent aux maquettes exportées, et rien ne se perd entre elles | P01 |
| P03 | Un menu mène aux cinq pages : en bas sur téléphone, sur le côté sur ordinateur | Au clavier seul, j'ouvre chaque page ; la page en cours est signalée autrement que par la couleur | P01 |
| P04 | Chaque page a son lien d'évitement, son icône, la mention « démonstration », et un message si JavaScript est coupé | Tab depuis le haut propose d'aller au contenu ; JavaScript coupé, le message s'affiche | P03 |
| P05 | Sur ordinateur, je peux réduire le menu | Le menu réduit ne garde que les icônes, se rouvre, et le reste à la page suivante | P03 |
| P06 | La page Transactions affiche mes transactions, dix par page | Cinq pages ; la première commence par Emma Richardson (+75,50 $, 19 Aug 2024) ; la dernière en a neuf | P03 |
| P07 | Je cherche une transaction par son nom | « emma » ne garde que les transactions d'Emma Richardson ; un nom inconnu affiche « aucun résultat » et un moyen d'effacer | P06 |
| P08 | Je trie les transactions de six façons | Pour chaque tri, les trois premières lignes sont celles de la fiche de la carte, calculées depuis `data.json` sans le code de l'application | P06 |
| P09 | Je filtre les transactions par catégorie | « Dining Out » ne garde que cette catégorie ; le nombre de pages suit | P06 |
| P10 | Recherche, filtre, tri et pages marchent ensemble | Depuis la page 3, je choisis une catégorie, je cherche un nom, je change le tri : je reviens en page 1 avec les bons résultats, puis j'efface tout | P07, P08, P09 |
| P11 | La page Budgets montre chaque budget : maximum, dépensé en août, reste, trois dernières transactions | Entertainment 15 $ sur 50 $, Bills 150 $ sur 750 $, Personal Care 40 $ sur 100 $ ; Dining Out 133 $ sur 75 $, dépassement écrit en mots | P03 |
| P12 | « See All » d'un budget ouvre ses transactions | Depuis Entertainment, la page Transactions s'ouvre filtrée sur Entertainment ; le lecteur d'écran dit quelle liste le lien ouvre | P11, P09 |
| P13 | Les budgets s'affichent aussi en anneau | Au centre, 338 $ sur 975 $ ; chaque part a sa couleur et son nom écrit à côté | P11 |
| P14 | J'ajoute un budget | Groceries, 200 $ : il apparaît avec 78,50 $ dépensés en août, 121,50 $ de reste, et ses trois dernières transactions ; un champ vide ou un montant négatif donne un message ; il est encore là après actualisation et réouverture | P11 |
| P15 | Je modifie un budget | Entertainment passe à 80 $ : le reste devient 65 $ ; encore là après réouverture ; « annuler » ne change rien | P11 |
| P16 | Je supprime un budget | Après confirmation, il disparaît ; encore disparu après réouverture ; sans aucun budget, un message invite à en créer un | P11 |
| P17 | La page Pots montre chaque cagnotte et sa progression | Cinq cagnottes, 920 $ au total ; Savings 159 $ et sa barre ; progression lisible en pourcentage écrit | P03 |
| P18 | J'ajoute une cagnotte | Elle apparaît ; un nom vide ou un objectif négatif donne un message ; encore là après réouverture | P17 |
| P19 | Je modifie une cagnotte | Le nouveau nom, objectif ou couleur s'affiche ; un objectif plus petit que l'épargné est refusé avec un message | P17 |
| P20 | Je supprime une cagnotte | Supprimer Holiday (531 $) : le solde passe de 4 836,00 $ à 5 367,00 $ ; encore vrai après réouverture | P17, P01 |
| P21 | J'ajoute de l'argent à une cagnotte | Verser 25 $ dans Savings : 184 $, et le solde passe à 4 811,00 $ ; verser plus que le solde est refusé ; encore vrai après réouverture | P17, P01 |
| P22 | Je retire de l'argent d'une cagnotte | Retirer 9 $ de Savings : 150 $, et le solde passe à 4 845,00 $ ; retirer 200 $ est refusé avec un message | P17, P01 |
| P23 | La page Recurring Bills montre une ligne par fournisseur, avec son échéance et son montant | Huit lignes ; ByteWise : le 23, 49,99 $ | P03 |
| P24 | Chaque facture a son statut d'août 2024 | Payées : Spark, Serenity, Elevate, Pixel Playground ; bientôt dues : Nimbus et ByteWise ; à venir : EcoFuel et Aqua Flow ; statut écrit, pas seulement en couleur | P23 |
| P25 | La page montre les totaux des factures | Payées 190,00 $, à venir 194,98 $, bientôt dues 59,98 $ | P24 |
| P26 | Je cherche une facture par son nom | « byte » ne garde que ByteWise ; les totaux ne changent pas | P23 |
| P27 | Je trie les factures | « Latest » met d'abord l'échéance la plus tôt dans le mois ; les autres tris comme dans la fiche de la carte | P23 |
| P28 | La vue d'ensemble résume mes cagnottes | 920 $ épargnés et les quatre premières cagnottes ; après un versement (P21), le total suit ; le lien mène à Pots | P17, P21, P02 |
| P29 | La vue d'ensemble résume mes budgets | Anneau 338 $ sur 975 $ et les budgets ; un budget supprimé n'y est plus ; le lien mène à Budgets | P13, P16, P02 |
| P30 | La vue d'ensemble montre mes dernières transactions | Les cinq plus récentes, Emma Richardson d'abord ; le lien mène à Transactions | P06, P02 |
| P31 | La vue d'ensemble résume mes factures récurrentes | Payées 190,00 $, à venir 194,98 $, bientôt dues 59,98 $ ; le lien mène à Recurring Bills | P25, P02 |
| P32 | Je reviens aux données de départ | Après plusieurs changements (budget, cagnotte, versement), le bouton remet tout comme au premier chargement, après confirmation | P14, P15, P16, P18, P19, P20, P21, P22 |
| P33 | L'application reste utilisable si les données ou la sauvegarde manquent | Données illisibles : un message et « réessayer » ; sauvegarde refusée par le navigateur : l'application marche et le dit | P14 |
| P34 | L'application est prête à publier | Page 404 utile, aperçu de partage, mentions (éditeur, hébergeur, adresse IP enregistrée par GitHub), indexation permise | P03 |
| P35 | L'application est publiée et je l'essaie sur mes appareils | Adresse en ligne qui répond ; essai sur mon téléphone, mon ordinateur et les navigateurs disponibles, ceux non essayés nommés ; retour en arrière essayé | P01 à P34 |
| P36 | Ma solution est soumise sur Frontend Mentor | La page de ma solution sur Frontend Mentor montre l'adresse en ligne et le dépôt ; le README du dépôt présente le projet, ce que j'ai appris et une capture | P35 |
