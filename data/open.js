// Banque complète des questions ouvertes et symboles à expliquer (Contrôle Git, QCM Agile, Révision UML & Partiel blanc S5)
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.openQuestions = [
  // =========================================================================
  // PARTIEL BLANC S5 — LECTURES COURTES GIT
  // =========================================================================
  {
    id: "open-s5-l1",
    theme: "git",
    source: "Partiel blanc S5 (L1)",
    question: "Sortie 1 (`git status`) : `docs/regles.md` est dans `Changes to be committed` et `README.md` est dans `Changes not staged for commit`. L’agent affirme : « ma modification du README est perdue puisqu’elle ne sera pas dans le commit ». Corrigez-le en une phrase : où est la modification et pourquoi ne sera-t-elle pas enregistrée dans ce commit ?",
    answer: "La modification de `README.md` n'est pas perdue : elle est toujours présente localement dans la copie de travail (répertoire de travail), mais elle ne sera pas enregistrée dans ce commit car elle n'a pas été préparée dans l'index (`git add`).",
    keyPoints: [
      "La modification du README est toujours dans la copie de travail / sur le disque (0,5 pt)",
      "Elle n'est pas préparée dans l'index (`not staged` / pas de `git add`), donc absente du commit (0,5 pt)"
    ]
  },
  {
    id: "open-s5-l2",
    theme: "git",
    source: "Partiel blanc S5 (Bonus Sortie 2)",
    question: "Sortie 2 (`git diff`) montre `-Statut initial : Confirmée` et `+Statut initial : En attente` dans `docs/demande.md`. Quel changement a été fait et pourquoi est-il conforme aux règles de SallesCampus ?",
    answer: "La ligne `Statut initial : Confirmée` a été remplacée par `Statut initial : En attente`. C'est conforme aux règles de SallesCampus car une demande doit toujours démarrer à l'état « En attente » avant d'être traitée par un bibliothécaire.",
    keyPoints: [
      "Identifier le remplacement : ancien statut « Confirmée » (-) → nouveau statut « En attente » (+)",
      "Relier à la règle métier SallesCampus : une demande démarre toujours « En attente »"
    ]
  },

  // =========================================================================
  // CONTRÔLE GIT — 20 QUESTIONS OUVERTES + EXERCICE PRATIQUE
  // =========================================================================
  {
    id: "open-git-1",
    theme: "git",
    source: "Contrôle Git",
    question: "Qu’est-ce que Git ? Quels sont ses avantages ?",
    answer: "Git est un système de gestion de versions distribué. Il permet de conserver l'historique complet des versions d'un projet, de travailler localement (même hors ligne), de comparer deux versions, de savoir qui a modifié quoi et pourquoi, de revenir en arrière en cas d'erreur, et de collaborer en parallèle grâce aux branches sans casser la branche principale.",
    keyPoints: [
      "Outil de gestion de versions distribué",
      "Historique complet & traçabilité (qui a changé quoi, retour arrière)",
      "Travail local/parallèle via branches sans casser `main`"
    ]
  },
  {
    id: "open-git-2",
    theme: "git",
    source: "Contrôle Git",
    question: "Qu’est-ce qu’un dépôt (repository) dans Git ?",
    answer: "Un dépôt Git est l'espace (dossier contenant le répertoire caché `.git`) qui stocke les fichiers suivis d'un projet, toutes ses versions enregistrées (commits), ses branches, ses tags et son historique complet. Il peut exister en local sur votre poste et/ou en distant (ex: sur GitHub).",
    keyPoints: [
      "Contient les versions enregistrées du projet et tout son historique",
      "Distinction dépôt local vs dépôt distant (origin)"
    ]
  },
  {
    id: "open-git-3",
    theme: "git",
    source: "Contrôle Git",
    question: "Que contient un objet commit ?",
    answer: "Un commit référence un instantané (snapshot) des fichiers suivis à un moment donné et un pointeur vers son ou ses commits parents (aucun pour le tout premier commit). Il contient aussi des métadonnées : l'auteur, la personne qui enregistre le commit (committer), les dates/heures et le message décrivant l'intention de la modification.",
    keyPoints: [
      "Instantané des fichiers suivis",
      "Référence au(x) commit(s) parent(s)",
      "Auteur, committer, dates et message de commit"
    ]
  },
  {
    id: "open-git-4",
    theme: "git",
    source: "Contrôle Git",
    question: "Qu’est-ce que la commande `git lg` ?",
    answer: "`git lg` n'est pas une commande native de Git : c'est un alias couramment configuré pour afficher un historique condensé et lisible (similaire à `git log --oneline --graph --decorate`). La commande standard correspondante est `git log --oneline`.",
    keyPoints: [
      "Alias éventuel (pas natif) de `git log`",
      "Affiche un historique court/condensé (comme `git log --oneline`)"
    ]
  },
  {
    id: "open-git-5",
    theme: "git",
    source: "Contrôle Git",
    question: "Quelles sont les différences entre `git diff` et `git status` ?",
    answer: "`git status` donne une vue d'ensemble au niveau des fichiers : branche courante, fichiers préparés dans l'index, fichiers modifiés non préparés et fichiers non suivis. `git diff` affiche le détail ligne par ligne du contenu modifié (lignes supprimées `-` et ajoutées `+`).",
    keyPoints: [
      "`git status` : liste des fichiers et leur état (indexé, modifié, non suivi) + branche courante",
      "`git diff` : détail précis ligne par ligne des changements de contenu"
    ]
  },
  {
    id: "open-git-6",
    theme: "git",
    source: "Contrôle Git",
    question: "Pour quelles raisons utilise-t-on les branches ?",
    answer: "Une branche isole une ligne de travail indépendante (nouvelle fonctionnalité, correction de bug, expérimentation). Elle permet à plusieurs personnes (ou agents) de travailler en parallèle et de faire relire leurs changements (via PR) avant de les intégrer dans `main`, qui reste ainsi propre et stable.",
    keyPoints: [
      "Isoler une fonctionnalité ou correction",
      "Travailler en parallèle sans casser `main`",
      "Permettre la relecture (PR) avant intégration"
    ]
  },
  {
    id: "open-git-7",
    theme: "git",
    source: "Contrôle Git",
    question: "Quel workflow (modèle de gestion de branches) adopter pour travailler ?",
    answer: "Deux modèles principaux selon la taille de l'équipe :\n1. Petit groupe / flux agile (GitHub Flow) : une branche `main` stable + des branches courtes par fonctionnalité (`feature-...`) + Pull Request avec revue et tests avant fusion.\n2. Projets structurés à versions planifiées (Gitflow) : `main` porte les versions publiées, `develop` rassemble les fonctionnalités avant de préparer des branches `release` (plus `feature` et `hotfix`).",
    keyPoints: [
      "Petit groupe : `main` + branches courtes + Pull Requests",
      "Gitflow : séparation `main` (versions publiées) et `develop` (intégration avant release)"
    ]
  },
  {
    id: "open-git-8",
    theme: "git",
    source: "Contrôle Git",
    question: "Quelle est la différence entre `git merge` et `git rebase` ?",
    answer: "`git merge` réunit deux historiques en créant (si nécessaire) un commit de fusion, sans modifier ni réécrire les commits existants. `git rebase` rejoue les commits de la branche courante par-dessus une nouvelle base : l'historique devient linéaire mais les identifiants (hash) des commits changent. On évite de rebaser une branche déjà partagée.",
    keyPoints: [
      "`merge` : réunit les historiques sans réécrire les commits existants",
      "`rebase` : rejoue les commits sur une nouvelle base → historique linéaire mais nouveaux identifiants",
      "Ne pas réécrire/rebaser l'historique d'une branche déjà partagée"
    ]
  },
  {
    id: "open-git-9",
    theme: "git",
    source: "Contrôle Git",
    question: "Quelles sont les étapes pour résoudre un conflit Git ?",
    answer: "1. Repérer les fichiers en conflit avec `git status`.\n2. Ouvrir chaque fichier concerné, comparer les deux versions entre les marqueurs (`<<<<<<<`, `=======`, `>>>>>>>`) et conserver/composer le résultat voulu.\n3. Retirer tous les marqueurs de conflit et vérifier (tests/relecture).\n4. Marquer le fichier comme résolu avec `git add <fichier>`.\n5. Finaliser avec `git commit` (cas d'un merge) ou `git rebase --continue` (cas d'un rebase).",
    keyPoints: [
      "Identifier les fichiers (`git status`)",
      "Éditer le fichier, choisir/fusionner le contenu et retirer les marqueurs `<<<<<<<` / `=======` / `>>>>>>>`",
      "`git add <fichier>` puis `git commit` (ou `git rebase --continue`)"
    ]
  },
  {
    id: "open-git-10",
    theme: "git",
    source: "Contrôle Git",
    question: "Qu’est-ce qu’un tag en Git ?",
    answer: "Un tag (`git tag v1.0`) est une étiquette fixe qui nomme un commit précis dans l'historique, sans le modifier. Il sert généralement à marquer un jalon important ou une version publiée (release).",
    keyPoints: [
      "Nomme un commit précis (repère fixe) sans le modifier",
      "Sert à identifier une version / release (`v1.0`)"
    ]
  },
  {
    id: "open-git-11",
    theme: "git",
    source: "Contrôle Git",
    question: "Quelle commande utilise-t-on pour supprimer une branche locale ?",
    answer: "Depuis une AUTRE branche, on exécute `git branch -d nom_branche` (suppression sûre, après intégration/merge). Pour forcer la suppression même si la branche n'a pas été fusionnée, on utilise `-D` (`git branch -D nom_branche`).",
    keyPoints: [
      "`git branch -d nom_branche` (depuis une autre branche)",
      "Option `-D` pour forcer si non fusionnée"
    ]
  },
  {
    id: "open-git-12",
    theme: "git",
    source: "Contrôle Git",
    question: "Qu’est-ce que le contrôle de version Git ?",
    answer: "C'est le mécanisme qui enregistre l'évolution des fichiers d'un projet au fil du temps afin de conserver chaque version, comparer les différences, restaurer un état antérieur et synchroniser le travail de plusieurs contributeurs.",
    keyPoints: [
      "Suivi de l'évolution des fichiers dans le temps",
      "Comparaison de versions, retour arrière et collaboration"
    ]
  },
  {
    id: "open-git-13",
    theme: "git",
    source: "Contrôle Git",
    question: "Donne un exemple d’erreur que l’on peut éviter avec un pre-commit hook.",
    answer: "Par exemple : empêcher un commit si un test unitaire échoue, si le code ne respecte pas le linter/formatage (faute de syntaxe, style non conforme), ou si un secret / mot de passe / fichier temporaire a été ajouté par inadvertance.",
    keyPoints: [
      "Exemple concret : test qui échoue, erreur de lint/syntaxe ou fuite de secret bloquée avant le commit"
    ]
  },
  {
    id: "open-git-14",
    theme: "git",
    source: "Contrôle Git",
    question: "Pourquoi est-il important d’avoir un pipeline automatisé (tests, lint, pre-commit) avec GitHub Actions et PR avant de merger sur `main` ? Donne deux avantages concrets.",
    answer: "1. Homogénéité et fiabilité : chaque PR est évaluée automatiquement selon exactement les mêmes règles (tests + lint), ce qui empêche d'introduire des régressions sur `main`.\n2. Visibilité et garde-fou collectif : le résultat des contrôles est visible par toute l'équipe dans la PR, et un échec peut bloquer automatiquement la fusion si la branche est protégée (ce qui libère les relecteurs humains pour vérifier la logique et le périmètre).",
    keyPoints: [
      "Avantage 1 : vérification systématique/reproductible (évite les bugs et régressions sur `main`)",
      "Avantage 2 : résultat visible par tout le groupe et blocage automatique de la fusion en cas d'échec"
    ]
  },
  {
    id: "open-git-15",
    theme: "git",
    source: "Contrôle Git",
    question: "Nommez quelques services d’hébergement de dépôts Git (et rappelez la différence avec Git).",
    answer: "GitHub, GitLab et Bitbucket sont des plateformes web qui hébergent des dépôts Git (et ajoutent des fonctions comme les PR, issues, CI/CD). Git lui-même est l'outil de versionnement local et distribué qui fonctionne sans site web.",
    keyPoints: [
      "Citer au moins 2-3 plateformes : GitHub, GitLab, Bitbucket",
      "Rappeler : Git ≠ GitHub (Git fonctionne sans site web)"
    ]
  },
  {
    id: "open-git-16",
    theme: "git",
    source: "Contrôle Git",
    question: "Pourquoi est-il conseillé de créer un commit supplémentaire plutôt que de modifier un commit existant (déjà partagé) ?",
    answer: "Modifier un commit existant (ex: `rebase` ou `commit --amend`) réécrit l'historique et change son identifiant (hash). Si la branche est déjà publiée/partagée, cela désynchronise les copies des autres collaborateurs et crée des conflits ou pertes de travail. Ajouter un commit correctif garde l'historique cohérent et transparent.",
    keyPoints: [
      "Modifier un commit réécrit l'historique et change son identifiant",
      "Risque de conflits / désynchronisation pour les collègues sur une branche partagée",
      "Un commit correctif préserve la traçabilité"
    ]
  },
  {
    id: "open-git-17",
    theme: "git",
    source: "Contrôle Git",
    question: "À quoi sert `git add` ?",
    answer: "`git add` sélectionne les modifications de la copie de travail (ou nouveaux fichiers) et les place dans l'**index** (zone de transit / staging area) afin qu'elles soient incluses dans le prochain commit. Avec `git add -p`, on peut même choisir bloc par bloc.",
    keyPoints: [
      "Copie les changements sélectionnés de la copie de travail vers l'index (zone de transit)",
      "Prépare le contenu exact du prochain `git commit` (option `-p` pour choisir par blocs)"
    ]
  },
  {
    id: "open-git-18",
    theme: "git",
    source: "Contrôle Git",
    question: "Tu modifies un fichier (A → B), tu fais `git add`, puis tu modifies à nouveau le même fichier (B → C) sans refaire `git add` ni `git commit`. Que montre `git diff` ? Et que montre `git diff --staged` ?",
    answer: "• `git diff --staged` compare le **dernier commit → index** : il montre le passage de A à B (ce qui entrerait dans le prochain commit).\n• `git diff` (sans option) compare **l'index → copie de travail** : il montre le passage de B à C.\nNote : le fichier apparaît dans les DEUX zones dans `git status`, et un `git commit` n'enregistrerait que B !",
    keyPoints: [
      "`git diff --staged` = dernier commit → index (A → B)",
      "`git diff` = index → copie de travail (B → C)",
      "Un commit immédiat n'enregistrerait que la version B (indexée)"
    ]
  },
  {
    id: "open-git-19",
    theme: "git",
    source: "Contrôle Git",
    question: "Que fait `git stash` ? Dans quel cas est-ce utile ?",
    answer: "`git stash` (ou `git stash push -u` pour inclure les fichiers non suivis) met temporairement de côté les modifications locales non commitées et remet la copie de travail propre. C'est très utile pour changer de branche rapidement ou faire un `git pull` sans créer de commit provisoire sale. On récupère ensuite son travail avec `git stash pop`.",
    keyPoints: [
      "Met de côté les modifications non commitées sans faire de commit",
      "Cas d'usage : changer de branche ou faire un `git pull` proprement",
      "Réapplication via `git stash pop`"
    ]
  },
  {
    id: "open-git-20",
    theme: "git",
    source: "Contrôle Git",
    question: "Tu es sur la branche `feature-A`. Tu veux intégrer les derniers changements de `main` dans ta branche. Quelle commande utilises-tu ? Pourquoi ?",
    answer: "En restant sur `feature-A`, on exécute `git fetch origin` puis `git merge origin/main` (ou `git merge main` si `main` local est déjà à jour). Pourquoi ? Parce que `git merge X` intègre toujours la branche `X` **dans la branche courante** : ainsi `feature-A` récupère les nouveautés de `main` sans toucher à `main`.",
    keyPoints: [
      "Rester sur `feature-A` et faire `git fetch origin` puis `git merge origin/main` (ou `git merge main`)",
      "Justifier le sens : `git merge X` intègre `X` dans la branche où l'on se trouve"
    ]
  },
  {
    id: "open-git-pratique",
    theme: "git",
    source: "Contrôle Git (Exercice pratique)",
    question: "Exercice pratique : quelles sont les commandes exactes pour cloner un dépôt, créer une branche `feature-prenom_nom`, créer `prenom_nom.txt`, commiter, pousser et ouvrir une PR ?",
    answer: "```bash\ngit clone https://github.com/glegoffUniv/Controle_SD_2025\ncd Controle_SD_2025\ngit switch -c feature-prenom_nom\necho \"Prenom Nom\" > prenom_nom.txt\ngit add prenom_nom.txt\ngit commit -m \"Add prenom_nom.txt\"\ngit push -u origin feature-prenom_nom\n```\nPuis sur GitHub : ouvrir une Pull Request avec **source = `feature-prenom_nom`** et **destination = `main`**. (Et `history` dans Git Bash affiche les commandes saisies, tandis que `git log` affiche les commits !)",
    keyPoints: [
      "`git clone` puis `cd` dans le dossier",
      "`git switch -c feature-...` (ou `git checkout -b`)",
      "`git add` → `git commit -m \"...\"` → `git push -u origin feature-...`",
      "PR sur GitHub : source `feature-...` → destination `main`"
    ]
  },

  // =========================================================================
  // GESTION DE PROJET & AGILE — 10 QUESTIONS OUVERTES
  // =========================================================================
  {
    id: "open-ag-1",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qu’est-ce qui définit un projet (par opposition à une activité courante) ?",
    answer: "Un projet est **temporaire** : il a un début, une fin, un résultat précis (unique) à livrer et des ressources limitées. Exemple du cours : créer un service de réservation est un projet ; traiter les réservations chaque jour est une activité courante.",
    keyPoints: [
      "Caractère temporaire (début et fin définis)",
      "Objectif / résultat précis à livrer avec ressources limitées",
      "Différence avec une activité courante répétitive"
    ]
  },
  {
    id: "open-ag-2",
    theme: "gestion",
    source: "QCM Agile",
    question: "Que sont les méthodes agiles ?",
    answer: "C'est une famille d'approches de gestion de projet (référencées par le Manifeste Agile : 4 valeurs et 12 principes) qui privilégie les livraisons fréquentes par petits incréments, la collaboration étroite avec les utilisateurs et l'adaptation continue selon les retours. Ce n'est pas une absence de plan, mais une planification adaptative.",
    keyPoints: [
      "Famille d'approches (Scrum, Kanban, XP…) basée sur le Manifeste Agile (4 valeurs, 12 principes)",
      "Livraison itérative/incrémentale, retours rapides et adaptation"
    ]
  },
  {
    id: "open-ag-3",
    theme: "gestion",
    source: "QCM Agile",
    question: "En quoi la méthode Agile se distingue-t-elle des approches traditionnelles (ex. Cycle en V) ?",
    answer: "Dans une approche traditionnelle (Cycle en V), les phases sont séquentielles : on fige tout le besoin et la conception en amont, puis on teste et livre tout à la fin. En Agile, on livre régulièrement de petits morceaux fonctionnels, on teste en continu et on ajuste les priorités au fil des retours.",
    keyPoints: [
      "Traditionnel (Cycle en V) : séquentiel, cahier des charges figé en amont, livraison tardive",
      "Agile : itératif/incrémental, boucles de feedback courtes, adaptation aux changements"
    ]
  },
  {
    id: "open-ag-4",
    theme: "gestion",
    source: "QCM Agile",
    question: "Pourquoi la méthode Agile a-t-elle été créée ?",
    answer: "Pour éviter l'effet tunnel des approches classiques : découvrir tout à la fin du projet que le produit livré ne répond plus au besoin réel (ou a dérivé en coûts/délais). L'Agile réduit ce risque en validant régulièrement la valeur avec les utilisateurs.",
    keyPoints: [
      "Éviter l'effet tunnel (découvrir trop tard que le produit ne correspond plus au besoin)",
      "S'adapter rapidement à l'évolution des besoins et réduire les risques"
    ]
  },
  {
    id: "open-ag-5",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quel est le rôle d’un Scrum Master ?",
    answer: "Le Scrum Master est le garant de la façon de travailler : il aide l'équipe (et l'organisation) à comprendre et appliquer Scrum correctement et lève les obstacles qui bloquent les développeurs. Il n'est ni chef de projet, ni décideur à la place du PO ou des développeurs.",
    keyPoints: [
      "Garant du cadre Scrum / de la façon de travailler",
      "Lève les obstacles (facilitateur / coach)",
      "Ne décide pas à la place du PO ni des développeurs"
    ]
  },
  {
    id: "open-ag-6",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quel est le rôle du Product Owner (PO) ?",
    answer: "Le Product Owner porte la vision et la valeur du produit : il clarifie les besoins métier et ordonne (priorise) le Product Backlog. Il ne distribue pas les tâches individuelles aux développeurs.",
    keyPoints: [
      "Clarifie les besoins et maximise la valeur du produit",
      "Ordonne/priorise le Product Backlog",
      "Ne distribue pas les tâches à chaque développeur"
    ]
  },
  {
    id: "open-ag-7",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qu’est-ce qu’une Rétrospective (Sprint Retrospective) ?",
    answer: "C'est le dernier rendez-vous d'un sprint durant lequel l'équipe Scrum examine son propre fonctionnement (organisation, pratiques, outils, communication) afin de décider d'une amélioration concrète à appliquer dès le sprint suivant. (Rappel : Review = produit ; Rétro = équipe).",
    keyPoints: [
      "Bilan sur la façon de travailler de l'équipe (et non sur le produit)",
      "Débouche sur au moins une action d'amélioration concrète"
    ]
  },
  {
    id: "open-ag-8",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qu’est-ce qu’une User Story ?",
    answer: "C'est une description courte et centrée utilisateur d'un besoin fonctionnel, formulée selon : « En tant que [rôle/qui], je veux [action/quoi] afin de [bénéfice/pourquoi] ». Exemple : « En tant qu'étudiante, je veux voir les créneaux libres afin de choisir une salle. » (Contrairement à une tâche technique comme « Créer une table SQL »).",
    keyPoints: [
      "Besoin formulé du point de vue utilisateur (qui, quoi, pourquoi)",
      "Distinction nette avec une tâche purement technique"
    ]
  },
  {
    id: "open-ag-9",
    theme: "gestion",
    source: "QCM Agile",
    question: "Pourquoi met-on en place un projet dans une entreprise ?",
    answer: "Une entreprise lance un projet pour résoudre un problème concret, saisir une opportunité (marché, innovation), se conformer à une contrainte ou améliorer un service/produit existant (en mesurant l'impact via des KPI et le ROI).",
    keyPoints: [
      "Résoudre un problème",
      "Saisir une occasion / opportunité",
      "Améliorer un service ou produit existant"
    ]
  },
  {
    id: "open-ag-10",
    theme: "gestion",
    source: "QCM Agile",
    question: "Citez au moins deux concepts fondamentaux qui ont participé à l’émergence de la gestion de projet.",
    answer: "Les deux fondements cités dans la fiche de cours sont :\n1. **La division du travail** : découper un objectif complexe et répartir les tâches.\n2. **La planification** : coordonner l'ordre (dépendances via PERT) et les délais (calendrier via Gantt).",
    keyPoints: [
      "Division du travail (découpage et répartition des tâches)",
      "Planification (ordre, dépendances PERT et délais Gantt)"
    ]
  },

  // =========================================================================
  // UML — 5 QUESTIONS DE COURS + 23 SYMBOLES (revision_UML.docx & Corrigé)
  // =========================================================================
  {
    id: "open-uml-1",
    theme: "uml",
    source: "Révision UML (Cours)",
    question: "Qu’est-ce qu’UML et à quoi sert-il ?",
    answer: "UML (Unified Modeling Language) est un langage graphique standardisé de modélisation. Il sert à représenter un système sous plusieurs angles (besoins, structure, dynamique) pour concevoir, documenter et vérifier que toutes les parties prenantes comprennent la même chose. Ce n'est ni une méthode de gestion de projet ni un langage de programmation.",
    keyPoints: [
      "Unified Modeling Language — langage graphique de modélisation",
      "Décrire un système sous plusieurs angles et partager une compréhension commune",
      "Ni une méthode de gestion de projet, ni un langage de programmation"
    ]
  },
  {
    id: "open-uml-2",
    theme: "uml",
    source: "Révision UML (Cours)",
    question: "Quelle est la différence entre un diagramme de classes et un diagramme d’objets ?",
    answer: "Le **diagramme de classes** décrit les types (modèles), leurs attributs, opérations et les liens possibles (règle générale : ex. un Client peut avoir plusieurs Commandes). Le **diagramme d'objets** montre un instantané concret d'instances spécifiques à un moment donné avec des valeurs réelles (`alice : Client` liée à `c42 : Commande`, noms soulignés).",
    keyPoints: [
      "Classes = règle générale / modèles (types, liens possibles)",
      "Objets = exemple concret à un instant t (instances soulignées, valeurs d'attributs)"
    ]
  },
  {
    id: "open-uml-3",
    theme: "uml",
    source: "Révision UML (Cours)",
    question: "Dans quel contexte utilise-t-on un diagramme de cas d’utilisation ?",
    answer: "On l'utilise au cadrage ou lors d'une revue du besoin pour préciser **qui** utilise le système (acteurs externes) et **dans quel but** (cas d'utilisation), tout en délimitant la frontière du système, indépendamment des écrans ou de la technique.",
    keyPoints: [
      "Phase de cadrage / expression ou revue du besoin",
      "Montrer qui utilise le système (acteurs), quels objectifs (cas) et le périmètre"
    ]
  },
  {
    id: "open-uml-4",
    theme: "uml",
    source: "Révision UML (Cours)",
    question: "Pourquoi utiliser un diagramme de séquence plutôt qu’un diagramme d’activité ?",
    answer: "On utilise le **diagramme de séquence** quand on veut savoir **qui appelle qui**, dans quel ordre chronologique et **qui répond** (échanges de messages entre composants/participants). On préfère le **diagramme d'activité** pour modéliser le déroulement d'un processus métier, ses décisions, fusions et branches parallèles.",
    keyPoints: [
      "Séquence = échanges de messages entre participants (qui appelle qui, ordre, réponses)",
      "Activité = enchaînement d'étapes d'un processus (décisions, parallélisme, couloirs)"
    ]
  },
  {
    id: "open-uml-5",
    theme: "uml",
    source: "Révision UML (Cours)",
    question: "À quoi sert un diagramme d’état-transition ? Donne un exemple de système adapté.",
    answer: "Il sert à suivre le cycle de vie d'un **même objet** au fil du temps : les états stables qu'il peut traverser et les événements (avec gardes et actions éventuelles) qui provoquent les changements d'état. Exemples : un robot tondeuse (Arrêté → Tonte → Recherche Base), une demande de salle (En attente → Confirmée / Refusée) ou un livre de bibliothèque.",
    keyPoints: [
      "Suivre une même entité et les événements qui changent son état",
      "Donner un exemple pertinent (robot tondeuse, demande de salle, commande, feu tricolore…)"
    ]
  },
  {
    id: "open-uml-sym-uc",
    theme: "uml",
    source: "Révision UML (Symboles — Cas d'utilisation)",
    question: "Explique les 5 symboles du diagramme de cas d’utilisation : Acteur, Cas d’utilisation, `«include»`, `«extend»`, Système.",
    answer: "• **Acteur** (bonhomme ou rectangle « acteur ») : rôle externe (personne, organisation, autre système) qui interagit avec le système.\n• **Cas d'utilisation** (ellipse nommée par un verbe) : objectif que le système permet à un acteur d'atteindre.\n• **«include»** (flèche pointillée **base → inclus**) : le cas de base inclut nécessairement le comportement inclus.\n• **«extend»** (flèche pointillée **extension → base**) : comportement supplémentaire optionnel greffé au cas de base (qui peut fonctionner seul).\n• **Système** (rectangle nommé) : frontière du périmètre ; les cas sont dedans, les acteurs dehors.",
    keyPoints: [
      "Acteur = rôle externe (hors du rectangle) ; Cas = ellipse (objectif, dedans)",
      "Sens exact : `«include»` Base → Inclus ; `«extend»` Extension → Base",
      "Système = rectangle délimitant le périmètre"
    ]
  },
  {
    id: "open-uml-sym-cls",
    theme: "uml",
    source: "Révision UML (Symboles — Classes)",
    question: "Explique les symboles du diagramme de classes : Attribut, Méthode/Opération, les 3 types d’associations (simple, agrégation, composition) + héritage, et les Cardinalités.",
    answer: "• **Attribut** : propriété portée par les objets (`nom : Type`, ex. `solde : Montant`).\n• **Opération / Méthode** : service proposé par la classe (`débiter(montant)` ; au sens strict la méthode est la réalisation de l'opération).\n• **3 types d'associations** :\n  1. *Association simple* (trait) : lien entre classes (Client — Compte).\n  2. *Agrégation* (losange blanc côté tout) : lien tout/partie faible, les parties existent indépendamment (Équipe ◇— Joueur).\n  3. *Composition* (losange noir côté tout) : lien fort, les parties encore rattachées disparaissent avec le tout (Commande ◆— Ligne).\n  *(L'héritage / généralisation est un triangle vide vers la classe mère, pas une association.)*\n• **Cardinalités (multiplicités)** : `1`, `0..1`, `0..*`, `1..*`. Pour 1 objet, on lit le nombre écrit **à l'autre extrémité**.",
    keyPoints: [
      "Attribut = donnée/type ; Opération = service",
      "Simple (trait), Agrégation (losange blanc = indépendant), Composition (losange noir = disparaît avec le tout)",
      "Rappel : héritage = généralisation (triangle vide), pas une association",
      "Cardinalités : lire le chiffre à l'autre extrémité (`1`, `0..1`, `0..*`, `1..*`)"
    ]
  },
  {
    id: "open-uml-sym-seq",
    theme: "uml",
    source: "Révision UML (Symboles — Séquence)",
    question: "Explique les symboles du diagramme de séquence : Lifeline, Activation, Message synchrone / asynchrone, Retour et Fragment `alt`.",
    answer: "• **Lifeline (ligne de vie)** : rectangle du participant en haut + ligne verticale en pointillés représentant sa présence au fil du temps (lecture de haut en bas).\n• **Activation** : rectangle vertical étroit sur la ligne de vie indiquant la période d'exécution/prise en charge d'une opération.\n• **Message synchrone** : trait plein + pointe triangulaire **pleine** (l'appelant attend la fin de l'appel).\n• **Message asynchrone** : trait plein + pointe **ouverte** (l'émetteur continue sans attendre).\n• **Retour** : flèche en **pointillés** vers l'appelant (résultat ou réponse).\n• **Fragment `alt`** : cadre divisé par des pointillés pour des alternatives exclusives avec gardes `[condition]`.",
    keyPoints: [
      "Lifeline = temps qui s'écoule de haut en bas ; Activation = barre verticale d'exécution",
      "Synchrone = pointe pleine (bloquant) ; Asynchrone = pointe ouverte (non bloquant)",
      "Retour = flèche pointillée ; `alt` = alternatives exclusives"
    ]
  },
  {
    id: "open-uml-sym-state",
    theme: "uml",
    source: "Révision UML (Symboles — États-transitions)",
    question: "Explique les symboles du diagramme d’états-transitions : État initial, État final, Transition, et la syntaxe Événement / Garde / Action.",
    answer: "• **État initial** : disque noir plein ; sa flèche mène au premier état de l'objet.\n• **État final** : disque noir entouré d'un cercle ; marque la fin définitive du cycle représenté (ce n'est pas un simple état de repos).\n• **Transition** : flèche orientée d'un état source vers un état cible (ou vers le même état = transition sur soi).\n• **Événement [garde] / action** : l'événement déclenche potentiellement le passage ; la **garde** entre crochets doit être vraie au moment de l'événement ; l'**action** (effet) après `/` est exécutée pendant le passage.",
    keyPoints: [
      "Disque noir = initial ; Disque noir cerclé = fin du cycle (pas repos)",
      "Transition orientée (possible vers soi-même)",
      "Formule exacte : `événement [garde] / action`"
    ]
  },
  {
    id: "open-uml-sym-act",
    theme: "uml",
    source: "Révision UML (Symboles — Activité)",
    question: "Explique les symboles du diagramme d’activité : Nœud d’action, Décision / Fusion, Fork / Join, Début / Fin et Couloirs.",
    answer: "• **Nœud d'action** : rectangle aux coins arrondis contenant une étape (généralement un verbe).\n• **Décision / Fusion** : **losange** = logique **OU**. Décision : 1 entrée, plusieurs sorties avec gardes `[condition]`. Fusion : plusieurs entrées, 1 sortie (1 seule branche suffit pour continuer).\n• **Fork / Join** : **barre noire épaisse** (horizontale ou verticale) = logique **ET**. Fork : 1 entrée → plusieurs branches en parallèle. Join : plusieurs entrées → 1 sortie (attend toutes les branches par défaut).\n• **Début / Fin** : disque noir plein (début) ; disque noir cerclé (fin de toute l'activité) ; cercle avec croix (fin d'un flux uniquement).\n• **Couloirs (swimlanes)** : colonnes/bandes regroupant les actions par rôle ou service.",
    keyPoints: [
      "Action = rectangle arrondi (verbe)",
      "Losange = Décision/Fusion (OU) vs Barre noire épaisse = Fork/Join (ET)",
      "Disque noir (début) / Disque cerclé (fin activité) / Couloirs = rôles"
    ]
  }
];
