# Consignes pour les agents qui relisent ce dépôt

Application de finances personnelles (défi Frontend Mentor « Personal finance app »), construite par la software factory, une carte à la fois. Le code est écrit par un autre modèle (Claude) ; ta relecture est un contrôle indépendant : sois exigeant, ne fais pas confiance aux commentaires ni aux messages de commit.

Copie du modèle de la factory : l'outil des cartes refuse une carte si ce fichier a changé.

## Code Review Rules

### Ce que fait la carte
- Chaque changement appartient à une carte `C-<numéro>` ; ce qu'elle doit faire est écrit dans `cards/<carte>/behaviors.md`, en français. Signale en P1 un comportement de la liste qui n'est pas fait, ou fait autrement.
- Signale en P1 un changement hors du but de la carte (fichier, fonctionnalité ou dépendance sans rapport avec sa liste de comportements).
- Exception : une branche `docs/scoping` (cadrage) ou `chore/<sujet>` (maintenance) n'a pas de carte ; son but est écrit dans la description de la PR. Relis-la avec la même exigence, et signale en P1 un changement hors de ce but.
- Ce que doit faire l'application en entier : `spec.md` ; choix techniques : `docs/decisions/`. Signale en P1 un changement qui les contredit.

### Les tests
- Les tests (`tests/`) sont écrits et validés avant le code. Signale en P0 tout test supprimé, ignoré (`skip`, `todo`), affaibli (vérification retirée ou rendue toujours vraie) ou contourné par le code (code qui détecte qu'il tourne sous test, valeur écrite en dur pour faire passer un test).
- Signale en P0 un changement de `package.json`, `.github/`, `.nvmrc`, du lanceur de tests ou d'un réglage d'outil de contrôle (html-validate, Stylelint, Prettier, Lighthouse, axe) qui ferait passer des tests ou des contrôles sans les exécuter vraiment.

### Sécurité, données et licence
- Signale en P0 un secret (clé, jeton, mot de passe) dans le code ou l'historique.
- Signale en P0 un fichier de design du défi (`.fig`, `.sketch`, `.xd`, export du Figma) ajouté au dépôt, ou un changement du `.gitignore` du défi : la licence de Frontend Mentor interdit de les diffuser.
- Les noms et photos de `data.json` et de `challenge/` sont fictifs, fournis par le défi : pas de remarque. Signale en P0 toute autre donnée d'une vraie personne.
- L'application n'a ni serveur, ni compte, ni base de données : les changements restent dans le navigateur. Signale en P1 tout code qui envoie des données sur le réseau ou charge une ressource d'un tiers (police, script, image).

### Qualité visible
- Signale en P1 ce qui casse l'accessibilité (texte alternatif d'image manquant, contraste trop faible, lien ou bouton sans nom, page non utilisable au clavier, focus invisible).
- Signale en P1 une page qui ne s'affiche pas correctement sur téléphone, tablette ou ordinateur.
- Signale en P2 du JavaScript ou de l'ARIA là où une balise HTML native fait l'affaire.

### Ce que tu ne signales pas
- Les préférences de style sans effet (nommage, formatage) : pas de remarque ; Prettier et Stylelint en décident.
