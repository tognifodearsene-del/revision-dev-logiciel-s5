// Banque complète de 109 QCM couvrant TOUS les fichiers du dossier de révision
// Distracteurs calibrés pour l'examen (proches, plausibles, longueurs homogènes) + ordre des choix mélangé dynamiquement dans app.js
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.sourceFiles = [
  { key: "all", label: "Tous les fichiers du dossier (109)" },
  { key: "fiche-git", label: "🌿 Fiche_revision_Git.docx" },
  { key: "controle-git", label: "🌿 git_controle.odt" },
  { key: "fiche-gestion", label: "📊 Fiche_revision_Gestion_de_projet.docx" },
  { key: "qcm-agile", label: "📊 QCM_Gestion_de_Projet_Agile.docx" },
  { key: "aide-uml", label: "📐 Aide_memoire_UML_symboles.pdf" },
  { key: "revision-uml", label: "📐 revision_UML.docx & Corrigé" },
  { key: "partiel-s5", label: "⏱️ revision_S5.docx (Partiel blanc)" }
];

window.REVISION_DATA.qcm = [
  // =========================================================================
  // 1. PARTIEL BLANC S5 — GIT & GITHUB (Q1 à Q8) [file: "partiel-s5"]
  // =========================================================================
  {
    id: "s5-q1",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 1 — Extrait de git status",
    code: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
    question: "Sur quelle branche travaille-t-on ?",
    choices: ["main", "feature/salles", "origin/feature", "docs/regles.md"],
    answer: [1],
    explanation: "La première ligne de `git status` indique toujours la branche locale courante : `On branch feature/salles`."
  },
  {
    id: "s5-q2",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 1 — Extrait de git status",
    code: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
    question: "Sans autre commande, quelle modification entrera dans le prochain commit ?",
    choices: [
      "Uniquement celle de README.md",
      "Les deux fichiers modifiés ensemble",
      "Uniquement celle de docs/regles.md",
      "Aucune tant qu'un git push n'a pas été lancé"
    ],
    answer: [2],
    explanation: "Seuls les fichiers dans `Changes to be committed` (l'index) entrent dans le prochain commit. `README.md` reste en `not staged` (copie de travail)."
  },
  {
    id: "s5-q3",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 1 — Extrait de git status",
    code: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
    question: "Que ferait `git add README.md` dans cette situation ?",
    choices: [
      "Ajouter la modification de README.md à l'index pour le prochain commit",
      "Enregistrer immédiatement README.md dans un nouveau commit local",
      "Fusionner README.md avec docs/regles.md dans l'historique",
      "Envoyer la modification de README.md sur la branche distante"
    ],
    answer: [0],
    explanation: "`git add` prépare la modification dans l'index (zone de transit). Il ne crée pas de commit (`git commit`) et ne publie rien (`git push`)."
  },
  {
    id: "s5-q4",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 2 — Extrait de git diff",
    code: "--- a/docs/demande.md\n+++ b/docs/demande.md\n@@ -1 +1 @@\n-Statut initial : Confirmée\n+Statut initial : En attente",
    question: "Que signifie le signe `+` devant la dernière ligne dans ce `git diff` ?",
    choices: [
      "Une ligne supprimée par rapport à la version précédente",
      "Une ligne ajoutée dans la nouvelle version du fichier",
      "Une ligne conservée sans modification entre les deux versions",
      "Une ligne déjà poussée et verrouillée sur origin/main"
    ],
    answer: [1],
    explanation: "Dans `git diff`, `-` désigne une ligne supprimée (ancienne version `a/`) et `+` une ligne ajoutée (nouvelle version `b/`)."
  },
  {
    id: "s5-q5",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Quelle commande envoie les commits de la branche locale vers le dépôt distant ?",
    choices: ["git pull", "git fetch", "git push", "git commit --remote"],
    answer: [2],
    explanation: "`git push` publie les commits locaux vers `origin`. `git fetch` et `git pull` vont dans le sens inverse (distant → local)."
  },
  {
    id: "s5-q6",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Quelle commande Git met temporairement un brouillon local de côté sans créer de commit sur la branche ?",
    choices: ["git stash", "git restore", "git reset --soft", "git branch -t"],
    answer: [0],
    explanation: "`git stash` met de côté les modifications non commitées (récupérables via `git stash pop`). `git restore` les annulerait sans sauvegarde."
  },
  {
    id: "s5-q7",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Une Pull Request ajoute une gestion de caution hors périmètre. Tous les tests automatisés passent. Que faire ?",
    choices: [
      "Fusionner la PR puis ouvrir une issue pour discuter de la caution",
      "Demander de retirer la caution avant toute fusion dans main",
      "Fusionner car la CI verte valide la conformité fonctionnelle",
      "Créer un tag de release pour isoler cette fonctionnalité"
    ],
    answer: [1],
    explanation: "Des tests verts ne garantissent pas la conformité au périmètre ! En revue humaine, tout ajout hors périmètre doit être retiré avant fusion."
  },
  {
    id: "s5-q8",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Le seuil de couverture exigé est de 80 %. Tous les tests unitaires passent, mais la couverture atteint 78 %. Quel bilan ?",
    choices: [
      "Le seuil de qualité n'est pas atteint bien que tous les tests réussissent",
      "Les contrôles sont validés car aucun test n'a échoué",
      "Exactement 2 % des tests ont échoué pendant la CI",
      "La couverture n'est vérifiée qu'après le merge sur main"
    ],
    answer: [0],
    explanation: "Réussite des tests et couverture de code sont deux critères distincts : ici 0 test échoue, mais 78 % < 80 %, donc le contrôle de seuil échoue."
  },

  // =========================================================================
  // 2. CONTRÔLE GIT (git_controle.odt — 10 QCM durcis) [file: "controle-git"]
  // =========================================================================
  {
    id: "git-q1",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Quel est l'effet exact de la commande `git fetch` ?",
    choices: [
      "Télécharge les nouveaux commits et branches distants et les fusionne dans la branche courante",
      "Télécharge les nouveaux commits et branches distants sans modifier la branche courante",
      "Compare la copie de travail avec le dépôt distant sans rien télécharger",
      "Envoie les commits locaux vers le dépôt distant sans créer de merge"
    ],
    answer: [1],
    explanation: "`git fetch` rapatrie uniquement les nouveautés dans les références distantes (`origin/...`) sans toucher à votre branche courante. C'est `git pull` qui télécharge ET intègre."
  },
  {
    id: "git-q2",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    multi: true,
    question: "Laquelle / lesquelles de ces commandes créent réellement une nouvelle branche locale ?",
    choices: [
      "git switch nom_branche",
      "git branch nom_branche",
      "git checkout -b nom_branche",
      "git merge -b nom_branche"
    ],
    answer: [1, 2],
    explanation: "`git branch nom_branche` crée la branche sans changer de branche ; `git checkout -b nom_branche` (ou `git switch -c`) la crée ET bascule dessus. `git switch nom_branche` sans `-c` ne fait que basculer sur une branche déjà existante."
  },
  {
    id: "git-q3",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Quel est le rôle premier d'une Pull Request (PR) sur GitHub ?",
    choices: [
      "Fusionner immédiatement une branche locale dans main sans relecture",
      "Télécharger localement les commits d'une branche distante avant un merge",
      "Soumettre les modifications d'une branche pour relecture, discussion et validation avant fusion",
      "Déclencher localement les hooks pre-commit avant d'enregistrer un commit"
    ],
    answer: [2],
    explanation: "Une PR est une demande de relecture et validation avant intégration (pas une fusion automatique, ni un `git pull`)."
  },
  {
    id: "git-q4",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Dans un fichier YAML de workflow GitHub Actions, que définit la clé `on:` ?",
    choices: [
      "L'environnement système (ex: ubuntu-latest) qui exécute les jobs",
      "La liste ordonnée des commandes shell lancées dans un job",
      "Les événements qui déclenchent le workflow (ex: push, pull_request)",
      "Les branches autorisées à contourner la protection de branche"
    ],
    answer: [2],
    explanation: "`on:` spécifie les déclencheurs (`push`, `pull_request`…). La machine est `runs-on:` et les commandes sont dans `steps:`."
  },
  {
    id: "git-q5",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "À quel moment précis s'exécute un hook Git `pre-commit` ?",
    choices: [
      "Juste après la création du commit, avant le `git push`",
      "Localement, juste avant la validation de chaque `git commit`",
      "Sur les serveurs GitHub, au moment de l'ouverture d'une Pull Request",
      "Uniquement avant un `git merge` sur la branche principale"
    ],
    answer: [1],
    explanation: "Un hook `pre-commit` tourne localement avant d'enregistrer le commit ; s'il échoue, le commit est refusé."
  },
  {
    id: "git-q6",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Si un workflow GitHub Actions exigé par les règles de protection de branche échoue sur une PR :",
    choices: [
      "La PR est automatiquement fermée et la branche distante est supprimée",
      "La PR peut quand même être fusionnée si au moins un collègue l'approuve",
      "La fusion de la PR est bloquée tant que le contrôle exigé ne passe pas",
      "Les commits en échec sont retirés automatiquement par un `git reset`"
    ],
    answer: [2],
    explanation: "Lorsque le contrôle CI est requis par les règles de protection de branche, son échec bloque la fusion de la PR jusqu'à correction."
  },
  {
    id: "git-q7",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Quelle commande configure votre nom d'auteur Git pour l'ensemble de vos dépôts sur le poste ?",
    choices: [
      "git config user.name \"Nom\"",
      "git config --local user.name \"Nom\"",
      "git config --global user.name \"Nom\"",
      "git init --global user.name \"Nom\""
    ],
    answer: [2],
    explanation: "`--global` applique le paramètre à tous les dépôts de l'utilisateur. Sans `--global` (ou avec `--local`), le réglage ne vaut que pour le dépôt courant."
  },
  {
    id: "git-q8",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Quelle commande supprime un fichier suivi sur le disque ET prépare immédiatement sa suppression dans l'index ?",
    choices: [
      "rm fichier.txt",
      "git restore --staged fichier.txt",
      "git rm fichier.txt",
      "git reset HEAD -- fichier.txt"
    ],
    answer: [2],
    explanation: "`git rm fichier.txt` supprime le fichier du disque et indexe cette suppression. `rm` seul supprime sur le disque sans mettre à jour l'index."
  },
  {
    id: "git-q9",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Dans quelle situation exacte Git déclenche-t-il un conflit lors d'un `git merge` ?",
    choices: [
      "Dès que deux branches ont été modifiées depuis le dernier `git pull`, même sur des fichiers différents",
      "Quand deux branches ont apporté des modifications incompatibles aux mêmes lignes d'un même fichier",
      "Chaque fois qu'une branche comporte plus de commits que la branche `main`",
      "Quand on lance `git merge` sans avoir exécuté `git stash` au préalable"
    ],
    answer: [1],
    explanation: "Git combine automatiquement des changements touchant des fichiers ou zones distinctes ; un conflit survient uniquement quand deux modifications incompatibles portent sur les mêmes lignes."
  },
  {
    id: "git-q10",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Que produit exactement `git reset --hard HEAD` ?",
    choices: [
      "Retire les fichiers de l'index tout en conservant les modifications locales sur le disque",
      "Met les modifications en cours de côté dans la pile `stash` et nettoie la copie de travail",
      "Réinitialise l'index et les fichiers suivis au dernier commit en perdant les modifications locales",
      "Annule le dernier commit tout en gardant ses changements prêts dans l'index"
    ],
    answer: [2],
    explanation: "`git reset --hard HEAD` écrase l'index ET les fichiers suivis par l'état de `HEAD` : les modifications locales de ces fichiers sont définitivement perdues."
  },

  // =========================================================================
  // 3. FICHE RÉVISION GIT — 15 QCM AMBIGUS & CIBLÉS [file: "fiche-git"]
  // =========================================================================
  {
    id: "fgit-q1",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "`README.md` contient « Salle A » dans HEAD. Tu écris « Salle B », fais `git add README.md`, puis remplaces B par « Salle C » sans refaire `git add`. Que montre `git diff --staged` ?",
    choices: [
      "Le passage de Salle B vers Salle C",
      "Le passage de Salle A vers Salle C",
      "Le passage de Salle A vers Salle B",
      "Rien, car le fichier a été modifié après le `git add`"
    ],
    answer: [2],
    explanation: "`git diff --staged` compare toujours **HEAD → index** (soit Salle A → Salle B). `git diff` (sans `--staged`) compare **index → copie de travail** (Salle B → Salle C)."
  },
  {
    id: "fgit-q2",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans le même scénario (A dans HEAD, B dans l'index, C sur le disque), que se passe-t-il si tu lances `git commit -m \"Renomme\"` maintenant ?",
    choices: [
      "Git enregistre Salle C dans le commit et vide la copie de travail",
      "Git enregistre Salle B dans le commit, et Salle C reste modifiée sur le disque",
      "Git bloque le commit tant que Salle C n'a pas été indexée par `git add`",
      "Git enregistre Salle B et écrase Salle C par Salle B sur le disque"
    ],
    answer: [1],
    explanation: "`git commit` enregistre exactement l'instantané présent dans l'index (**Salle B**), sans toucher à la copie de travail où **Salle C** reste présente."
  },
  {
    id: "fgit-q3",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Tu as modifié deux paragraphes dans un même fichier mais tu veux n'en indexer qu'un seul pour le prochain commit. Quelle commande choisir ?",
    choices: ["git add -u", "git add --staged", "git add -p", "git diff --patch"],
    answer: [2],
    explanation: "`git add -p` (mode interactif par blocs / patch) permet de sélectionner précisément quels blocs d'un fichier entrent dans l'index."
  },
  {
    id: "fgit-q4",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quelle affirmation distingue correctement `git restore --staged f.md` et `git restore f.md` ?",
    choices: [
      "`--staged` annule les modifications sur le disque ; sans `--staged`, le fichier est retiré de l'index",
      "`--staged` retire le fichier de l'index en gardant le travail sur le disque ; sans `--staged`, il abandonne les modifications non indexées",
      "`--staged` supprime le fichier du dépôt ; sans `--staged`, il restaure le commit précédent",
      "Les deux commandes déplacent le pointeur HEAD vers le commit parent"
    ],
    answer: [1],
    explanation: "Piège classique : `git restore --staged f` désindexe sans rien perdre sur le disque ; `git restore f` restaure le fichier depuis l'index et **perd** les modifications non préparées."
  },
  {
    id: "fgit-q5",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Tu es sur `feature-A` et tu veux récupérer les derniers commits de `main` distant dans `feature-A`. Quelle séquence exécuter ?",
    choices: [
      "Basculer sur `main`, faire `git fetch origin`, puis `git merge feature-A`",
      "Rester sur `feature-A`, faire `git fetch origin`, puis `git merge origin/main`",
      "Rester sur `feature-A`, faire `git merge main`, puis `git fetch origin`",
      "Basculer sur `origin/main`, puis faire `git merge feature-A`"
    ],
    answer: [1],
    explanation: "`git merge X` intègre toujours `X` **dans la branche courante**. Il faut donc rester sur `feature-A`, actualiser les refs distantes (`git fetch origin`), puis lancer `git merge origin/main`."
  },
  {
    id: "fgit-q6",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que réalise la commande `git branch -m nouveau-nom` ?",
    choices: [
      "Fusionne la branche `nouveau-nom` dans la branche courante",
      "Crée une branche `nouveau-nom` et bascule immédiatement dessus",
      "Renomme la branche locale sur laquelle vous vous trouvez",
      "Supprime la branche `nouveau-nom` après vérification de son merge"
    ],
    answer: [2],
    explanation: "`-m` (move/rename) renomme la branche locale courante. (`-d` supprime ; `switch -c` crée et bascule)."
  },
  {
    id: "fgit-q7",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans le modèle de branches **Gitflow**, quelle distinction sépare `develop` et `main` ?",
    choices: [
      "`main` rassemble les fonctionnalités au fil de l'eau ; `develop` conserve uniquement les releases publiées",
      "`develop` rassemble les fonctionnalités avant préparation d'une release ; `main` porte les versions publiées",
      "`develop` sert uniquement aux tests locaux non poussés ; `main` contient les pull requests en attente",
      "`develop` et `main` pointent en permanence sur le même commit après chaque PR"
    ],
    answer: [1],
    explanation: "Dans Gitflow, `develop` est la branche d'intégration continue des fonctionnalités avant les releases, tandis que `main` porte les versions publiées."
  },
  {
    id: "fgit-q8",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quelle différence technique majeure oppose `git merge` et `git rebase` ?",
    choices: [
      "`merge` réécrit les identifiants des commits fusionnés ; `rebase` les conserve intacts",
      "`merge` ne peut jamais provoquer de conflit ; `rebase` provoque toujours un conflit",
      "`merge` réunit les historiques sans réécrire les commits existants ; `rebase` rejoue les commits sur une nouvelle base et change leurs identifiants",
      "`merge` fonctionne uniquement en distant ; `rebase` fonctionne uniquement sur `main`"
    ],
    answer: [2],
    explanation: "`merge` préserve les commits existants et leurs hash ; `rebase` rejoue les commits sur une nouvelle base, ce qui recrée de nouveaux identifiants de commits."
  },
  {
    id: "fgit-q9",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Tu repères une faute dans un commit déjà poussé sur une branche partagée avec ton équipe. Quelle action privilégier ?",
    choices: [
      "Modifier le commit avec `git commit --amend` puis forcer le push",
      "Rebaser la branche pour supprimer le commit fautif de l'historique",
      "Ajouter un nouveau commit correctif sans réécrire le commit publié",
      "Exécuter `git reset --hard HEAD~1` puis refaire un commit propre"
    ],
    answer: [2],
    explanation: "Sur une branche déjà partagée, on évite de réécrire l'historique (ce qui désynchronise l'équipe) : on ajoute simplement un commit correctif."
  },
  {
    id: "fgit-q10",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Pourquoi ajoute-t-on `-u` dans `git stash push -u` par rapport à un simple `git stash` ?",
    choices: [
      "Pour pousser automatiquement le brouillon sur le dépôt distant `origin`",
      "Pour inclure aussi les fichiers non suivis (`untracked`) dans la mise de côté",
      "Pour écraser le dernier stash existant sans créer de nouvelle entrée",
      "Pour réappliquer immédiatement le stash après le prochain `git pull`"
    ],
    answer: [1],
    explanation: "Sans `-u`, `git stash` ne met de côté que les fichiers déjà suivis par Git. `-u` (`--include-untracked`) inclut les nouveaux fichiers non suivis."
  },
  {
    id: "fgit-q11",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Un conflit survient pendant un `git rebase`. Tu corriges le fichier, retires les marqueurs et fais `git add fichier`. Quelle commande exécuter ensuite ?",
    choices: [
      "git commit -m \"Resolve conflict\"",
      "git merge --continue",
      "git rebase --continue",
      "git push --continue"
    ],
    answer: [2],
    explanation: "Après `git add` sur un fichier résolu : `git commit` termine un **merge**, tandis que `git rebase --continue` poursuit un **rebase**."
  },
  {
    id: "fgit-q12",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans Git Bash, quelle différence oppose `history` et `git log` ?",
    choices: [
      "`history` liste les commits de toutes les branches ; `git log` liste uniquement la branche courante",
      "`history` liste les commandes tapées dans le shell ; `git log` liste les commits du dépôt Git",
      "`history` affiche les diff des fichiers ; `git log` affiche uniquement les tags publiés",
      "`history` consulte l'historique GitHub ; `git log` consulte l'historique local"
    ],
    answer: [1],
    explanation: "`history` est une commande du terminal Bash (historique de vos commandes saisies), alors que `git log` affiche les commits enregistrés dans Git."
  },
  {
    id: "fgit-q13",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Après `git commit -m \"Doc regles\"`, où se trouve ce nouveau commit ?",
    choices: [
      "Dans l'index local, en attente d'un `git add` final",
      "Dans l'historique local du dépôt, mais pas encore publié sur GitHub",
      "Sur GitHub dans la branche distante, mais pas encore dans `main`",
      "Dans une Pull Request en brouillon automatiquement ouverte"
    ],
    answer: [1],
    explanation: "Un `git commit` écrit uniquement dans l'historique local. Rien n'est envoyé sur GitHub tant que vous ne lancez pas `git push`."
  },
  {
    id: "fgit-q14",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quel est l'effet exact de la commande `git tag v1.0` ?",
    choices: [
      "Crée une branche nommée `v1.0` qui avance automatiquement avec les commits suivants",
      "Modifie le message du dernier commit pour y préfixer `[v1.0]`",
      "Pose une étiquette fixe nommant le commit courant sans le modifier",
      "Publie immédiatement une release `v1.0` sur la page GitHub du projet"
    ],
    answer: [2],
    explanation: "`git tag v1.0` pose un repère fixe sur le commit courant sans l'altérer (et reste local tant qu'il n'est pas poussé)."
  },
  {
    id: "fgit-q15",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que signifie précisément la distinction « Git ≠ GitHub » ?",
    choices: [
      "Git gère les dépôts locaux uniquement ; GitHub gère les branches et les fusions",
      "Git est l'outil de versionnement distribué (utilisable sans site web) ; GitHub est un service d'hébergement de dépôts parmi d'autres (GitLab, Bitbucket)",
      "Git est la version en ligne de commande de GitHub, qui nécessite un compte connecté",
      "Git sert aux petits groupes ; GitHub est un modèle de branches équivalent à Gitflow"
    ],
    answer: [1],
    explanation: "Git fonctionne totalement en local sans aucun site web. GitHub, GitLab et Bitbucket sont des plateformes hébergeant des dépôts Git."
  },

  // =========================================================================
  // 4. PARTIEL BLANC S5 — GESTION DE PROJET (Q9 à Q20) [file: "partiel-s5"]
  // =========================================================================
  {
    id: "s5-q9",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Qui ordonne le Product Backlog selon la valeur pour la bibliothèque ?",
    choices: [
      "Le Scrum Master",
      "Le Product Owner",
      "L'équipe de développement",
      "Le dernier auteur de la Pull Request"
    ],
    answer: [1],
    explanation: "Le Product Owner (PO) clarifie les besoins métier et ordonne le Product Backlog selon la valeur."
  },
  {
    id: "s5-q10",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Dans une matrice RACI, quelle lettre désigne l'unique personne qui répond de la décision finale (Approbateur / Accountable) ?",
    choices: ["R (Responsible)", "C (Consulted)", "A (Accountable)", "I (Informed)"],
    answer: [2],
    explanation: "Piège classique : **R** réalise la tâche, tandis que **A** (*Accountable*) approuve et porte la responsabilité de la décision finale."
  },
  {
    id: "s5-q11",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Laquelle de ces formulations est une véritable User Story ?",
    choices: [
      "Comme étudiant, je veux consulter ma demande pour savoir si je dispose de la salle.",
      "Ajouter une colonne statut dans la table demandes de la base SQL.",
      "Créer une branche feature/consultation et écrire les tests unitaires.",
      "Afficher un badge vert sur le tableau de bord d'administration."
    ],
    answer: [0],
    explanation: "Une User Story suit la structure « Comme / En tant que [qui], je veux [quoi] pour / afin de [pourquoi] » (besoin utilisateur, et non tâche technique)."
  },
  {
    id: "s5-q12",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Que montre principalement un diagramme de Gantt ?",
    choices: [
      "La répartition des responsabilités de validation (RACI)",
      "Les tâches, leurs durées et leurs dates sur un calendrier",
      "Les états successifs possibles d'une demande au fil du temps",
      "La priorisation des exigences selon leur caractère indispensable"
    ],
    answer: [1],
    explanation: "Le Gantt situe les tâches dans le temps (dates/durées sur un calendrier). Le réseau PERT met l'accent sur leurs dépendances."
  },
  {
    id: "s5-q13",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "La démo ne peut commencer qu'après une validation préalable. Que représente ce lien dans le planning ?",
    choices: ["Un jalon de clôture", "Un incident constaté", "Une dépendance", "Une hypothèse de cadrage"],
    answer: [2],
    explanation: "Qu'une tâche B ne puisse démarrer qu'après la fin d'une tâche A définit une **dépendance**."
  },
  {
    id: "s5-q14",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Mercredi matin, l'accès serveur nécessaire à la répétition est déjà bloqué. Comment qualifier ce blocage constaté ?",
    choices: ["Un incident", "Un risque futur", "Une dépendance de planning", "Une hypothèse de départ"],
    answer: [0],
    explanation: "Un **risque** est incertain et futur ; dès qu'il survient et est constaté, c'est un **incident**."
  },
  {
    id: "s5-q15",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Sans contrôle des doubles réservations, la V1 manque son objectif principal. Quelle priorité MoSCoW lui attribuer ?",
    choices: ["Should have", "Must have", "Could have", "Won’t have this time"],
    answer: [1],
    explanation: "**Must have** = indispensable, sans quoi le produit échoue. *Should have* est important mais contournable."
  },
  {
    id: "s5-q16",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "La démo a lieu dans une heure et l'accès à l'application est bloqué. Selon la matrice d'Eisenhower, débloquer l'accès est…",
    choices: [
      "important mais non urgent",
      "urgent mais peu important",
      "urgent et important",
      "ni urgent ni important"
    ],
    answer: [2],
    explanation: "Échéance dans 1h (**urgent**) + impact critique sur la démo (**important**) ⇒ **urgent et important**."
  },
  {
    id: "s5-q17",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Que cherche-t-on à décider pendant le Sprint Planning ?",
    choices: [
      "L'objectif du sprint et le travail envisagé (Sprint Backlog)",
      "Les améliorations de méthode de travail pour le sprint suivant",
      "La validation de l'incrément livré avec les parties prenantes",
      "L'ajustement quotidien des tâches en 15 minutes"
    ],
    answer: [0],
    explanation: "Au **Sprint Planning**, on fixe l'objectif du sprint et le Sprint Backlog. (Améliorations = Rétrospective ; Démo = Sprint Review ; 15 min = Daily)."
  },
  {
    id: "s5-q18",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Pendant quelle rencontre présente-t-on le résultat terminé aux utilisateurs pour discuter de la suite du produit ?",
    choices: ["La Rétrospective", "Le Sprint Planning", "La Sprint Review", "Le Daily Scrum"],
    answer: [2],
    explanation: "**Sprint Review = Produit** (démo et retours utilisateurs). **Rétrospective = Équipe** (façon de travailler)."
  },
  {
    id: "s5-q19",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "L'équipe veut comprendre pourquoi ses Pull Requests sont trop grandes et améliorer sa pratique. Quel rendez-vous convient ?",
    choices: ["La Sprint Review", "La Rétrospective", "Le Sprint Planning", "Le Daily Scrum"],
    answer: [1],
    explanation: "La **Rétrospective** porte sur l'organisation et les pratiques internes de l'équipe."
  },
  {
    id: "s5-q20",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "En Kanban, la limite de 2 cartes en revue (WIP limit = 2) est atteinte. Quelle action respecte vraiment Kanban ?",
    choices: [
      "Aider à terminer une revue en cours avant de tirer une nouvelle carte",
      "Tirer une 3e carte uniquement si sa taille estimée est très petite",
      "Passer temporairement la limite WIP à 3 puis la remettre à 2 demain",
      "Déplacer la carte suivante en revue et mettre la plus ancienne en pause"
    ],
    answer: [0],
    explanation: "En Kanban, on respecte la limite WIP : on ne la contourne pas, on collabore pour débloquer et finir ce qui est déjà en cours avant de tirer une autre carte."
  },

  // =========================================================================
  // 5. QCM GESTION DE PROJET AGILE (21 QCM — distracteurs resserrés) [file: "qcm-agile"]
  // =========================================================================
  {
    id: "ag-q1",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quel est le document fondateur commun à l'ensemble des méthodes agiles ?",
    choices: ["Le Guide Scrum", "Le Manifeste Agile", "Le PMBOK", "Le cahier des charges fonctionnel"],
    answer: [1],
    explanation: "Le **Manifeste Agile** (4 valeurs, 12 principes) est la référence commune à toutes les approches agiles. Le Guide Scrum ne régit que Scrum."
  },
  {
    id: "ag-q2",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    multi: true,
    question: "Lesquels de ces outils sont classiquement dédiés au suivi visuel des tableaux Scrum / Kanban en projet Agile ?",
    choices: ["Trello", "Jira", "Microsoft Project", "Excel"],
    answer: [0, 1],
    explanation: "**Trello** (tableaux Kanban) et **Jira** (Scrum/Kanban) sont les deux références citées en cours. MS Project est plutôt orienté Gantt/traditionnel et Excel est un tableur générique."
  },
  {
    id: "ag-q3",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Comment nomme-t-on officiellement le cycle de développement de durée fixe en Scrum ?",
    choices: ["Un jalon", "Une phase", "Un Sprint", "Un incrément"],
    answer: [2],
    explanation: "En Scrum, le cycle de durée fixe s'appelle un **Sprint** (l'*incrément* est le résultat produit à la fin du sprint)."
  },
  {
    id: "ag-q4",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Combien de **principes** fondateurs contient le Manifeste Agile ?",
    choices: ["4", "8", "12", "10"],
    answer: [2],
    explanation: "Ne confondez pas les deux chiffres : le Manifeste Agile comporte **4 valeurs** et **12 principes**."
  },
  {
    id: "ag-q5",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelles sont les trois responsabilités qui composent une équipe Scrum ?",
    choices: [
      "Chef de projet, Product Owner, Équipe de développement",
      "Product Owner, Scrum Master, Équipe de développement",
      "Product Manager, Scrum Master, Client",
      "Scrum Master, Architecte, Testeur"
    ],
    answer: [1],
    explanation: "Une équipe Scrum réunit exactement 3 responsabilités : **Product Owner**, **Scrum Master** et **Développeurs** (pas de chef de projet)."
  },
  {
    id: "ag-q6",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "À quel moment précis le **Sprint Backlog** est-il construit ?",
    choices: [
      "Pendant la Sprint Review précédente",
      "Pendant le Sprint Planning",
      "Pendant le premier Daily Scrum",
      "Pendant la Rétrospective"
    ],
    answer: [1],
    explanation: "Le **Sprint Backlog** (objectif du sprint + éléments retenus + plan de réalisation) est établi lors du **Sprint Planning**."
  },
  {
    id: "ag-q7",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la durée maximale (timebox) d'un Daily Scrum ?",
    choices: ["5 minutes", "10 minutes", "15 minutes", "30 minutes"],
    answer: [2],
    explanation: "Le Daily Scrum est strictement limité à **15 minutes** chaque jour ouvré."
  },
  {
    id: "ag-q8",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la taille recommandée en cours pour une équipe Scrum ?",
    choices: ["3 à 5 personnes", "5 à 9 personnes", "10 à 15 personnes", "15 à 20 personnes"],
    answer: [1],
    explanation: "La fourchette classique du cours est **5 à 9 personnes** (petite équipe autonome de 10 personnes ou moins)."
  },
  {
    id: "ag-q9",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qui détermine le volume de travail réalisable et s'engage sur la réalisation durant le sprint ?",
    choices: ["Le Product Owner", "Le Scrum Master", "L'équipe de développement", "Le sponsor client"],
    answer: [2],
    explanation: "Ce sont les **développeurs** qui sélectionnent ce qu'ils estiment réalisable (avec le PO sur les priorités) et organisent la réalisation."
  },
  {
    id: "ag-q10",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Laquelle de ces méthodes N'est PAS une méthode agile ?",
    choices: ["Scrum", "Kanban", "Cycle en V", "XP (Extreme Programming)"],
    answer: [2],
    explanation: "Le **Cycle en V** est une approche traditionnelle séquentielle. Scrum, Kanban et XP sont agiles."
  },
  {
    id: "ag-q11",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quel est le rôle central du Product Owner (PO) ?",
    choices: [
      "Lever les obstacles techniques et faire respecter le cadre Scrum",
      "Clarifier les besoins métier et ordonner le Product Backlog par valeur",
      "Répartir chaque tâche quotidienne entre les développeurs",
      "Animer la Rétrospective et rédiger le compte rendu du Daily"
    ],
    answer: [1],
    explanation: "Le PO définit et priorise le Product Backlog. Lever les obstacles = Scrum Master ; répartir le travail technique = Développeurs."
  },
  {
    id: "ag-q12",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qu'est-ce que le **Product Backlog** ?",
    choices: [
      "Le sous-ensemble des tâches retenues uniquement pour le sprint en cours",
      "La liste unique et ordonnée des besoins à réaliser pour améliorer le produit",
      "L'historique des fonctionnalités déjà livrées et validées en Sprint Review",
      "Le cahier des spécifications techniques figé en phase de cadrage"
    ],
    answer: [1],
    explanation: "Le **Product Backlog** est la liste vivante et ordonnée de tout ce qui reste à faire pour le produit (le sous-ensemble du sprint est le *Sprint Backlog*)."
  },
  {
    id: "ag-q13",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qui a la responsabilité finale d'ordonner (prioriser) le Product Backlog ?",
    choices: ["Le Scrum Master", "Le Product Owner", "Les développeurs par vote", "Le comité de pilotage"],
    answer: [1],
    explanation: "Le **Product Owner** reste l'unique responsable de l'ordre du Product Backlog, même s'il consulte l'équipe et les parties prenantes."
  },
  {
    id: "ag-q14",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Que signifie exactement l'acronyme **KPI** ?",
    choices: [
      "Key Project Integration",
      "Key Performance Indicator",
      "Knowledge Process Index",
      "Key Priority Item"
    ],
    answer: [1],
    explanation: "**KPI = Key Performance Indicator** (Indicateur clé de performance)."
  },
  {
    id: "ag-q15",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Que signifie exactement l'acronyme **ROI** ?",
    choices: [
      "Rate Of Iteration",
      "Risk Of Implementation",
      "Return On Investment",
      "Return Of Indicator"
    ],
    answer: [2],
    explanation: "**ROI = Return On Investment** (Retour sur investissement) = `(Gains − Coût) / Coût`."
  },
  {
    id: "ag-q16",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle approche agile organise le travail en **flux tiré continu** avec limite WIP, sans sprint obligatoire ?",
    choices: ["Scrum", "Kanban", "Cycle en V", "SAFe"],
    answer: [1],
    explanation: "**Kanban** repose sur un flux continu et une limite de travail en cours (WIP), sans imposer de sprints."
  },
  {
    id: "ag-q17",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle cérémonie Scrum sert à planifier l'objectif et le contenu du sprint qui démarre ?",
    choices: ["Sprint Review", "Daily Scrum", "Sprint Planning", "Backlog Refinement"],
    answer: [2],
    explanation: "Le **Sprint Planning** fixe l'objectif du sprint et construit le Sprint Backlog."
  },
  {
    id: "ag-q18",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle cérémonie Scrum permet d'inspecter l'incrément terminé avec les parties prenantes ?",
    choices: ["Sprint Retrospective", "Sprint Review", "Sprint Planning", "Daily Scrum"],
    answer: [1],
    explanation: "La **Sprint Review** présente le produit terminé aux parties prenantes et recueille leurs retours."
  },
  {
    id: "ag-q19",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle approche associe à chaque phase de conception descendante une phase de test remontante correspondante ?",
    choices: ["Kanban", "Scrum", "Cycle en V", "Lean Startup"],
    answer: [2],
    explanation: "Le **Cycle en V** est une approche traditionnelle séquentielle où chaque étape de spécification/conception est vérifiée par son niveau de test symétrique."
  },
  {
    id: "ag-q20",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la toute première étape d'un projet avant même de concevoir la solution technique ?",
    choices: ["La conception détaillée", "Le cadrage", "La planification PERT", "Le prototypage"],
    answer: [1],
    explanation: "Le **cadrage** précise besoin, objectif, périmètre et contraintes avant toute conception."
  },
  {
    id: "ag-q21",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "En Scrum, quelle est la durée **typique** la plus courante d'un sprint ?",
    choices: ["1 à 3 jours", "2 à 4 semaines", "6 à 8 semaines", "1 trimestre"],
    answer: [1],
    explanation: "Durée typique : **2 à 4 semaines** (et la règle officielle Scrum fixe un plafond d'**1 mois maximum**)."
  },

  // =========================================================================
  // 6. FICHE GESTION DE PROJET — 12 QCM AMBIGUS & CIBLÉS [file: "fiche-gestion"]
  // =========================================================================
  {
    id: "fgest-q1",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Parmi ces activités d'une bibliothèque universitaire, laquelle relève d'un **projet** (et non d'une activité courante) ?",
    choices: [
      "Valider chaque matin les demandes de salles soumises par les étudiants",
      "Concevoir et mettre en place un nouveau portail de réservation avant la rentrée",
      "Répondre chaque jour aux incidents de connexion sur le portail existant",
      "Produire chaque fin de mois les statistiques d'occupation des salles"
    ],
    answer: [1],
    explanation: "Un projet est **temporaire** avec un résultat précis à livrer (créer le portail). Les autres tâches sont répétitives et continues (activités courantes)."
  },
  {
    id: "fgest-q2",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quels sont les deux fondements historiques de la gestion de projet cités dans la fiche de révision ?",
    choices: [
      "La priorisation MoSCoW et la matrice RACI",
      "La division du travail et la planification",
      "Le cadrage budgétaire et le calcul du ROI",
      "L'itération courte et la revue de code"
    ],
    answer: [1],
    explanation: "Les deux fondements de la fiche sont : **division du travail** (répartir les tâches) et **planification** (coordonner ordre et délais)."
  },
  {
    id: "fgest-q3",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Comment distinguer précisément le rôle d'un **Gantt** et celui d'un réseau **PERT** ?",
    choices: [
      "Le Gantt met l'accent sur les dépendances ; le PERT positionne les tâches sur un calendrier",
      "Le Gantt situe les tâches dans le temps (calendrier) ; le PERT met en évidence leurs dépendances",
      "Le Gantt sert au suivi Agile en sprints ; le PERT sert exclusivement au Cycle en V",
      "Le Gantt attribue les rôles RACI ; le PERT estime le ROI de chaque tâche"
    ],
    answer: [1],
    explanation: "Règle exacte de la fiche : le **Gantt** situe les tâches dans le temps ; le réseau **PERT** montre leurs **dépendances**."
  },
  {
    id: "fgest-q4",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Un service coûte 1 000 € à mettre en place et génère 1 300 € d'économies. Quel est son ROI ?",
    choices: ["23,1 %", "30 %", "130 %", "300 %"],
    answer: [1],
    explanation: "Piège classique : on divise le **gain net** par le **coût** (et non par les gains !). `(1 300 − 1 000) / 1 000 = 300 / 1 000 = 30 %`."
  },
  {
    id: "fgest-q5",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Lequel de ces éléments est un véritable **KPI** (Key Performance Indicator) ?",
    choices: [
      "La règle métier imposant qu'une demande démarre « En attente »",
      "Le délai moyen en heures pour obtenir une réponse à une demande de salle",
      "La liste ordonnée des User Stories du Product Backlog",
      "Le compte rendu de la dernière Rétrospective de sprint"
    ],
    answer: [1],
    explanation: "Un KPI est une métrique chiffrée qui mesure la progression vers un objectif concret (ici le délai moyen de réponse)."
  },
  {
    id: "fgest-q6",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Une équipe Scrum choisit de faire des sprints d'une semaine. Que dit la règle officielle Scrum ?",
    choices: [
      "C'est interdit : un sprint doit durer au minimum 2 semaines",
      "C'est réservé à Kanban et incompatible avec les 4 cérémonies Scrum",
      "C'est parfaitement valide : la règle Scrum impose 1 mois maximum (1 semaine est donc possible)",
      "C'est autorisé uniquement pour le tout premier sprint de cadrage"
    ],
    answer: [2],
    explanation: "2 à 4 semaines est la durée *typique*, mais la règle Scrum est **un mois maximum** : un sprint d'1 semaine est donc tout à fait conforme."
  },
  {
    id: "fgest-q7",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "En Scrum, sur quoi porte exactement l'engagement pris par l'équipe pour le sprint ?",
    choices: [
      "Sur une liste figée de tâches techniques qu'il est interdit de modifier pendant le sprint",
      "Sur l'objectif du sprint (défini ensemble par toute l'équipe Scrum), et non sur une liste figée",
      "Sur un engagement individuel pris par chaque développeur devant le Product Owner",
      "Sur la livraison intégrale du Product Backlog avant la fin du mois"
    ],
    answer: [1],
    explanation: "Toute l'équipe Scrum définit ensemble l'**objectif du sprint** : c'est lui qui constitue l'engagement, le plan détaillé pouvant s'adapter."
  },
  {
    id: "fgest-q8",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quel est le véritable objectif du **Daily Scrum** (15 minutes chaque jour ouvré) ?",
    choices: [
      "Faire un compte rendu individuel d'avancement au Product Owner ou au manager",
      "Permettre aux développeurs d'inspecter leur progression et d'adapter leur plan du jour",
      "Présenter les écrans terminés aux utilisateurs finaux pour valider le besoin",
      "Réordonner le Product Backlog et estimer les nouvelles User Stories"
    ],
    answer: [1],
    explanation: "Le Daily Scrum sert aux développeurs pour se synchroniser et adapter leur plan quotidien — ce n'est pas un reporting au chef."
  },
  {
    id: "fgest-q9",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Dans l'énoncé de cadrage « Permettre aux étudiants de réserver une salle avant la rentrée, sans gérer de paiement », que précise « sans gérer de paiement » ?",
    choices: [
      "Un indicateur clé de performance (KPI)",
      "Une limite de périmètre (exclusion explicite du projet)",
      "Une dépendance bloquante du réseau PERT",
      "Un incident déjà constaté lors de la phase de conception"
    ],
    answer: [1],
    explanation: "Le cadrage définit besoin, objectif, **périmètre** (ce qui est inclus ET exclu) et contraintes afin d'éviter les dérives hors sujet."
  },
  {
    id: "fgest-q10",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quelle proposition décrit le plus fidèlement ce qu'est l'approche **Agile** ?",
    choices: [
      "Une méthode unique imposant des sprints de 2 semaines sans aucune planification",
      "Une famille d'approches livrant par petits incréments avec retours fréquents et planification adaptative",
      "Une variante accélérée du Cycle en V où la phase de tests est supprimée",
      "Un outil logiciel permettant de remplacer les réunions d'équipe par un tableau Kanban"
    ],
    answer: [1],
    explanation: "L'Agile est une **famille d'approches** (Scrum, Kanban, XP…) guidée par le Manifeste Agile ; ce n'est jamais une absence de plan."
  },
  {
    id: "fgest-q11",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Au milieu d'un sprint, le Product Owner assigne nominativement chaque tâche technique aux développeurs. Que dit Scrum ?",
    choices: [
      "C'est son rôle puisqu'il est responsable de la valeur livrée à la fin du sprint",
      "Ce n'est pas son rôle : le PO ordonne le Product Backlog, mais les développeurs s'organisent eux-mêmes",
      "C'est autorisé uniquement si le Scrum Master valide l'attribution au Daily Scrum",
      "C'est le rôle du Scrum Master de distribuer les tâches individuelles aux développeurs"
    ],
    answer: [1],
    explanation: "Ni le PO ni le Scrum Master ne distribuent les tâches individuelles : les développeurs sont auto-organisés pour réaliser le travail."
  },
  {
    id: "fgest-q12",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "« La prochaine fois, faisons relire la maquette avant de coder l'écran. » À quel rendez-vous Scrum correspond cette décision ?",
    choices: ["Sprint Planning", "Sprint Review", "Rétrospective", "Daily Scrum"],
    answer: [2],
    explanation: "Améliorer la façon de travailler de l'équipe = **Rétrospective** (alors que tester/ajuster le produit avec les utilisateurs = Sprint Review)."
  },

  // =========================================================================
  // 7. AIDE-MÉMOIRE UML PDF (21 QCM — pièges serrés) [file: "aide-uml"]
  // =========================================================================
  {
    id: "uml-q1",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d'utilisation, dans quel sens exact pointe la flèche `«include»` ?",
    choices: [
      "Du comportement inclus vers le cas de base qui en a besoin",
      "Du cas de base vers le comportement nécessaire qu'il inclut",
      "De l'acteur principal vers le cas inclus obligatoire",
      "Dans les deux sens lorsque les deux cas sont indispensables"
    ],
    answer: [1],
    explanation: "`«include»` : **Base ──► Inclus** (le cas de base appelle systématiquement le comportement inclus)."
  },
  {
    id: "uml-q2",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d'utilisation, dans quel sens exact pointe la flèche `«extend»` ?",
    choices: [
      "Du cas de base vers le comportement supplémentaire optionnel",
      "Du comportement supplémentaire optionnel vers le cas de base",
      "De l'acteur secondaire vers le comportement supplémentaire",
      "Du cas inclus obligatoire vers le cas optionnel"
    ],
    answer: [1],
    explanation: "`«extend»` pointe à l'inverse de `«include»` : **Extension ──► Base**. Le cas de base fonctionne seul ; l'extension vient s'y greffer sous condition."
  },
  {
    id: "uml-q3",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d'utilisation, que signifie un trait plein entre un acteur et une ellipse ?",
    choices: [
      "L'ordre chronologique dans lequel l'acteur exécute les étapes",
      "La participation de l'acteur à ce cas d'utilisation, sans notion d'ordre",
      "Une dépendance obligatoire de type `«include»` entre l'acteur et le système",
      "Une généralisation indiquant que l'acteur hérite du cas d'utilisation"
    ],
    answer: [1],
    explanation: "L'association acteur–cas indique uniquement une participation, jamais une séquence temporelle."
  },
  {
    id: "uml-q4",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, quelle opposition logique sépare le **losange** et la **barre noire épaisse** ?",
    choices: [
      "Losange = ET (parallélisme / synchronisation) ; Barre noire = OU (décision / fusion)",
      "Losange = OU (décision / fusion) ; Barre noire = ET (fourche fork / synchronisation join)",
      "Losange = début/fin de branche ; Barre noire = séparation entre couloirs",
      "Losange = boucle sur soi ; Barre noire = condition de garde obligatoire"
    ],
    answer: [1],
    explanation: "Repère absolu : **Losange = OU** (1 branche parmi plusieurs) ; **Barre noire = ET** (toutes les branches en parallèle ou synchronisées)."
  },
  {
    id: "uml-q5",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, comment se comporte un **losange de fusion** (plusieurs entrées, une sortie) ?",
    choices: [
      "Il attend l'arrivée de toutes les branches entrantes avant de poursuivre",
      "Il évalue une nouvelle condition booléenne avant de laisser passer le flux",
      "Il rassemble des chemins alternatifs : une seule branche entrante suffit pour continuer",
      "Il duplique le flux entrant vers tous les couloirs voisins"
    ],
    answer: [2],
    explanation: "La **fusion** (losange, OU) ne teste rien et n'attend pas les autres chemins : dès qu'une branche alternative arrive, le flux continue (contrairement au `join` en barre noire)."
  },
  {
    id: "uml-q6",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Comment décomposer l'étiquette de transition `retour [réservation en attente] / notifier le lecteur` ?",
    choices: [
      "action [événement] / garde",
      "garde [action] / événement",
      "événement [garde] / effet (action)",
      "état [garde] / événement"
    ],
    answer: [2],
    explanation: "Syntaxe UML invariable : **`événement [garde] / action`**."
  },
  {
    id: "uml-q7",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'états-transitions d'un livre, quel libellé convient réellement pour un **état** ?",
    choices: ["Prêter le livre", "En prêt", "Enregistrer le retour", "Notifier le lecteur"],
    answer: [1],
    explanation: "Un **état** est une situation durable (`En prêt`, `Disponible`). Un verbe à l'infinitif (`Prêter`, `Enregistrer`, `Notifier`) décrit une action."
  },
  {
    id: "uml-q8",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes, que traduit un **losange noir** placé du côté du tout (`Commande ◆── Ligne`) ?",
    choices: [
      "Une agrégation : les parties peuvent exister indépendamment du tout",
      "Une généralisation : la classe côté losange hérite de l'autre classe",
      "Une composition : les parties encore rattachées disparaissent si le tout est détruit",
      "Une association orientée indiquant la multiplicité `1..*`"
    ],
    answer: [2],
    explanation: "**Losange noir = Composition** (dépendance forte de cycle de vie). **Losange blanc = Agrégation** (parties indépendantes)."
  },
  {
    id: "uml-q9",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "On lit `Client  1 ──── 0..*  Commande`. Quelle phrase traduit exactement ces multiplicités ?",
    choices: [
      "Un Client est associé à exactement 1 Commande ; une Commande peut avoir 0 ou plusieurs Clients",
      "Un Client peut avoir 0, 1 ou plusieurs Commandes ; chaque Commande appartient à exactement 1 Client",
      "Un Client a au moins 1 Commande ; une Commande peut exister sans Client",
      "Il existe exactement 1 Client pour l'ensemble des Commandes du système"
    ],
    answer: [1],
    explanation: "Pour UN objet d'un côté, on lit toujours la multiplicité écrite **à l'autre extrémité** : 1 `Client` → `0..*` `Commande` ; 1 `Commande` → `1` `Client`."
  },
  {
    id: "uml-q10",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Quelle différence sépare un diagramme de **classes** et un diagramme d'**objets** ?",
    choices: [
      "Le diagramme de classes représente la dynamique temporelle ; le diagramme d'objets représente les attributs typés",
      "Le diagramme de classes donne la règle générale (types, opérations, multiplicités) ; le diagramme d'objets montre des instances concrètes soulignées avec leurs valeurs à un instant précis",
      "Le diagramme de classes contient uniquement des interfaces ; le diagramme d'objets contient les classes concrètes",
      "Le diagramme d'objets remplace les associations par des flèches de séquence pointillées"
    ],
    answer: [1],
    explanation: "Classe = règle générale (`Livre`, `titre : Texte`). Objet = exemple concret à un instant t (`l1 : Livre` souligné, `titre = \"Dune\"`)."
  },
  {
    id: "uml-q11",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, comment identifie-t-on un **appel synchrone** ?",
    choices: [
      "Flèche en trait plein à pointe ouverte : l'appelant continue sans attendre",
      "Flèche en pointillés à pointe ouverte : réponse renvoyée à l'appelant",
      "Flèche en trait plein à pointe triangulaire pleine : l'appelant attend la fin de l'appel",
      "Flèche en pointillés à pointe pleine : création d'une nouvelle ligne de vie"
    ],
    answer: [2],
    explanation: "Trait plein + **pointe pleine** = appel synchrone (bloquant). Pointe ouverte = asynchrone. Pointillés = retour."
  },
  {
    id: "uml-q12",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, que modélise un cadre **`alt`** séparé horizontalement par des pointillés ?",
    choices: [
      "Une répétition de messages tant qu'une garde reste vraie",
      "Des échanges exécutés en parallèle par deux participants",
      "Des scénarios alternatifs exclusifs choisis selon des gardes `[condition]`",
      "Un sous-ensemble de messages optionnels toujours exécutés à la fin"
    ],
    answer: [2],
    explanation: "Le fragment `alt` découpe en alternatives mutuellement exclusives (une seule branche est suivie selon la garde)."
  },
  {
    id: "uml-q16",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, quelle nuance sépare un cercle barré d'une croix (⊗) et un disque noir cerclé (◉) ?",
    choices: [
      "Le cercle barré indique une erreur de garde ; le disque cerclé indique une fin normale",
      "Le cercle barré termine uniquement le flux qui l'atteint ; le disque cerclé met fin à toute l'activité",
      "Le disque cerclé termine un seul flux ; le cercle barré arrête l'activité entière",
      "Le cercle barré sert à synchroniser deux branches avant le disque cerclé"
    ],
    answer: [1],
    explanation: "Nœud final de flux (⊗) = arrête seulement cette branche ; nœud final d'activité (◉) = arrête toute l'activité."
  },
  {
    id: "auml-q1",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'états-transitions, que traduit une **transition sur soi** (flèche revenant sur le même état) ?",
    choices: [
      "L'état est bloqué et aucune autre transition ne pourra plus en sortir",
      "Un événement peut déclencher un effet (action) tout en laissant l'objet dans le même état",
      "L'objet passe brièvement par l'état initial avant de revenir",
      "La garde associée à cette transition est fausse en permanence"
    ],
    answer: [1],
    explanation: "Une transition sur soi exécute un effet (ex: changer de direction devant un obstacle) sans quitter l'état courant."
  },
  {
    id: "auml-q2",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "À quoi servent exactement les **couloirs** (swimlanes) dans un diagramme d'activité ?",
    choices: [
      "À séparer les scénarios alternatifs exclusifs comme un cadre `alt`",
      "À regrouper visuellement les actions réalisées par un même rôle, acteur ou service",
      "À indiquer la chronologie exacte en secondes de chaque étape",
      "À distinguer les actions synchrones des actions asynchrones"
    ],
    answer: [1],
    explanation: "Les couloirs organisent le diagramme d'activité par responsabilité (qui exécute quelles actions)."
  },
  {
    id: "auml-q3",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Que signifie la multiplicité **`1..*`** sur une association de diagramme de classes ?",
    choices: [
      "Zéro ou un",
      "Zéro, un ou plusieurs",
      "Au moins un (un ou plusieurs)",
      "Exactement un"
    ],
    answer: [2],
    explanation: "Les 4 multiplicités de l'aide-mémoire : `1` (exactement un), `0..1` (zéro ou un), `0..*` (zéro ou plusieurs), `1..*` (**au moins un**)."
  },
  {
    id: "auml-q4",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes, que traduit un **losange blanc** du côté du tout (`Équipe ◇── Joueur`) ?",
    choices: [
      "Une composition : supprimer l'équipe entraîne la suppression des joueurs",
      "Une agrégation : les parties (Joueurs) peuvent exister indépendamment du tout (Équipe)",
      "Une généralisation : un Joueur est une spécialisation d'Équipe",
      "Une dépendance temporaire valable uniquement dans un diagramme d'objets"
    ],
    answer: [1],
    explanation: "**Losange blanc = Agrégation** (lien tout/partie faible : les parties survivent indépendamment du tout)."
  },
  {
    id: "auml-q5",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, que représente une flèche en **trait plein avec pointe ouverte** ?",
    choices: [
      "Un message de retour vers l'appelant",
      "Un appel synchrone où l'appelant attend la réponse",
      "Un message asynchrone : l'émetteur peut continuer sans attendre",
      "Un auto-appel exécuté sur la même ligne de vie"
    ],
    answer: [2],
    explanation: "Trait plein + **pointe ouverte** = message **asynchrone**. (Pointe pleine = synchrone ; pointillés = retour)."
  },
  {
    id: "auml-q6",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, comment se lit l'écoulement du temps et que marque un rectangle vertical étroit sur une ligne ?",
    choices: [
      "De gauche à droite ; le rectangle marque la frontière du système",
      "De haut en bas le long des pointillés ; le rectangle marque une période d'activation (prise en charge d'une opération)",
      "De haut en bas ; le rectangle marque uniquement une période d'attente inactive",
      "Du centre vers les bords ; le rectangle marque une création d'objet"
    ],
    answer: [1],
    explanation: "Le temps s'écoule **de haut en bas** le long des lignes de vie pointillées, et le rectangle vertical étroit représente une **activation**."
  },
  {
    id: "auml-q7",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Concernant la frontière du système (rectangle nommé) dans un diagramme de cas d'utilisation :",
    choices: [
      "Les acteurs humains sont dehors, mais les autres systèmes externes se placent dedans",
      "Tous les acteurs (personnes, organisations ou autres systèmes) restent dehors ; seuls les cas sont dedans",
      "Les cas `«extend»` se placent dehors car ils sont optionnels",
      "Le rectangle délimite uniquement les écrans de l'interface graphique"
    ],
    answer: [1],
    explanation: "Tout acteur — humain, organisation ou **autre système** — est extérieur au système modélisé et reste hors du rectangle ; tous les cas sont dedans."
  },
  {
    id: "auml-q8",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, quel est le comportement par défaut d'une barre noire de **synchronisation (join)** (plusieurs entrées, une sortie) ?",
    choices: [
      "Elle laisse passer le flux dès que la première branche entrante arrive",
      "Elle attend que toutes les branches entrantes soient arrivées avant de continuer",
      "Elle choisit une seule branche entrante selon une garde `[condition]`",
      "Elle lance en parallèle toutes les branches situées après elle"
    ],
    answer: [1],
    explanation: "**Join (ET)** synchronise : par défaut il attend **toutes** les branches entrantes. (Une seule suffit = losange **Fusion** ; lancer en parallèle = **Fork**)."
  },

  // =========================================================================
  // 8. RÉVISION UML & CORRIGÉ (10 QCM — subtils) [file: "revision-uml"]
  // =========================================================================
  {
    id: "uml-q13",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Pourquoi choisir un **diagramme de séquence** plutôt qu'un **diagramme d'activité** ?",
    choices: [
      "Pour représenter les étapes d'un processus métier avec leurs décisions et branches parallèles",
      "Pour montrer qui appelle qui entre participants, dans quel ordre et qui renvoie une réponse",
      "Pour décrire les types d'objets du domaine et leurs cardinalités",
      "Pour suivre les changements d'état internes d'un unique objet au fil des événements"
    ],
    answer: [1],
    explanation: "**Séquence** = échanges de messages entre participants (qui appelle qui, ordre, réponses). **Activité** = cheminement d'étapes, décisions et branches d'un processus."
  },
  {
    id: "uml-q14",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Pour modéliser les différentes situations successives d'un **même objet** (ex. un robot tondeuse ou une demande) face aux événements, quel diagramme est le plus adapté ?",
    choices: [
      "Diagramme d'activité",
      "Diagramme d'objets",
      "Diagramme d'états-transitions",
      "Diagramme de cas d'utilisation"
    ],
    answer: [2],
    explanation: "Le **diagramme d'états-transitions** suit le cycle de vie d'une même entité et les événements qui la font changer d'état."
  },
  {
    id: "uml-q15",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans un diagramme de classes, que faut-il retenir sur le triangle vide de la généralisation (`Roman ──▷ Livre`) ?",
    choices: [
      "C'est un type particulier d'association qui pointe vers la sous-classe",
      "C'est une généralisation (héritage, et non une association) dont le triangle vide pointe vers la classe générale",
      "C'est une agrégation partagée dont le triangle pointe vers les parties",
      "Il indique qu'un Livre contient plusieurs Romans"
    ],
    answer: [1],
    explanation: "Double précision du corrigé : le triangle vide pointe vers la **classe générale** (`Livre`), et l'héritage est une **généralisation**, pas une association."
  },
  {
    id: "ruml-q1",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Quelle définition d'UML est strictement exacte selon le corrigé officiel ?",
    choices: [
      "Une méthode agile de conduite de projet complémentaire de Scrum",
      "Un langage graphique de modélisation (ni une méthode de gestion de projet, ni un langage de programmation)",
      "Un standard de conception exclusivement réservé aux bases de données relationnelles",
      "Un langage de programmation visuel permettant de générer directement l'interface utilisateur"
    ],
    answer: [1],
    explanation: "UML (*Unified Modeling Language*) est uniquement un **langage graphique de modélisation** permettant de décrire un système sous plusieurs angles."
  },
  {
    id: "ruml-q2",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme de séquence « Envoyer un courriel », quelle nuance critique le corrigé souligne-t-il sur le but global ?",
    choices: [
      "Le diagramme montre uniquement la validation côté navigateur sans serveur",
      "Le diagramme montre la soumission, l'enregistrement en base et une confirmation, mais ni serveur mail externe ni livraison au destinataire",
      "Le diagramme représente l'envoi asynchrone au serveur SMTP mais pas l'enregistrement en base",
      "Le cadre `alt` permet d'enregistrer les données en base même en cas d'erreur"
    ],
    answer: [1],
    explanation: "Point clé du corrigé : ne pas inventer ce qui n'est pas dessiné — aucun serveur de messagerie externe ni livraison effective au destinataire ne figurent sur ce schéma."
  },
  {
    id: "ruml-q3",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'états du **Robot tondeuse**, comment passe-t-il de `Tonte aléatoire` à `Recherche Base` ?",
    choices: [
      "Uniquement lorsque les trois conditions (pluie, batterie basse ET temps terminé) sont réunies simultanément",
      "Sur un seul de ces 3 motifs : événement `Détection Pluie`, garde `[Batterie < Seuil Bas]` OU garde `[Temps de tonte terminé]`",
      "Uniquement sur appui manuel du bouton Marche lorsque la batterie est à 100 %",
      "À chaque détection d'obstacle ou du fil périphérique pendant la tonte"
    ],
    answer: [1],
    explanation: "Deux flèches mènent de `Tonte aléatoire` à `Recherche Base` : `Détection Pluie` et `[Batterie < Seuil Bas] OU [Temps de tonte terminé]`. Un seul motif suffit. (Obstacle et fil sont des transitions sur soi)."
  },
  {
    id: "ruml-q4",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », que représentent les rectangles à angles droits `Dossier` et `Dossier scoré` ?",
    choices: [
      "Deux actions humaines effectuées respectivement par le client et l'agent régional",
      "Deux objets/données qui circulent entre les étapes, et non des actions",
      "Deux états durables du cycle de vie du client",
      "Deux couloirs supplémentaires dédiés au stockage"
    ],
    answer: [1],
    explanation: "Les actions sont des rectangles aux coins **arrondis**. Les rectangles à angles droits (`Dossier`, `Dossier scoré`) représentent des données en circulation."
  },
  {
    id: "ruml-q5",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », quel rôle joue le losange sans texte juste avant `Refus` ?",
    choices: [
      "C'est un 3e test vérifiant si le client peut faire appel du refus",
      "C'est une synchronisation (`join`) qui attend les deux refus simultanément",
      "C'est un losange de fusion qui rassemble deux chemins alternatifs vers `Refus` sans effectuer de contrôle",
      "C'est une fourche (`fork`) qui envoie le refus au client et à l'agence"
    ],
    answer: [2],
    explanation: "Deux branches alternatives entrent, une seule sort : c'est une **fusion (OU)** qui réunit les deux motifs de refus sans 3e contrôle."
  },
  {
    id: "ruml-q6",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », quelle incohérence d'étiquetage figure dans le sujet original ?",
    choices: [
      "La branche `OK` de `Conformité ?` mène directement à `Refus`",
      "La flèche allant de `Score ok?` vers la fusion/`Refus` est étiquetée `OK` au lieu de `[score insuffisant]`",
      "L'action `Déblocage des fonds` est placée dans le couloir du système automatisé",
      "Il manque un losange de fusion avant `Déblocage des fonds`"
    ],
    answer: [1],
    explanation: "Erreur explicitement corrigée dans le document enseignant : la branche partant de `Score ok?` vers `Refus` doit porter `[score insuffisant]` et non `OK`."
  },
  {
    id: "ruml-q7",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans un diagramme d'états-transitions, que désigne précisément le **disque noir cerclé** (état final) ?",
    choices: [
      "Un état de repos temporaire comme « Arrêté / chargement » en attendant un nouvel événement",
      "La fin définitive du cycle représenté pour cette région, et non un simple état de repos",
      "Le premier état atteint dès la création de l'objet",
      "Une transition sur soi qui réinitialise tous les attributs de l'objet"
    ],
    answer: [1],
    explanation: "Précision importante du corrigé : l'état final (disque noir cerclé) termine définitivement le cycle représenté ; ce n'est pas un état de pause/repos."
  }
];
