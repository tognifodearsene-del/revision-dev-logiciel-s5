// Banque complète de 109 QCM couvrant TOUS les fichiers du dossier de révision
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
    choices: ["main", "feature/salles", "docs/regles.md"],
    answer: [1],
    explanation: "La première ligne de `git status` indique toujours la branche courante : `On branch feature/salles`. `docs/regles.md` est un fichier modifié, pas une branche."
  },
  {
    id: "s5-q2",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 1 — Extrait de git status",
    code: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
    question: "Sans autre commande, quelle modification entrera dans le prochain commit ?",
    choices: ["Celle du README", "Les deux", "Celle de docs/regles.md"],
    answer: [2],
    explanation: "Seuls les fichiers dans la section `Changes to be committed` (l'index / zone de transit) entrent dans le prochain commit. `README.md` est dans la copie de travail (`not staged`), donc non inclus."
  },
  {
    id: "s5-q3",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 1 — Extrait de git status",
    code: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
    question: "Que ferait `git add README.md` dans cette situation ?",
    choices: ["Préparer sa modification", "Créer un commit", "Publier le fichier"],
    answer: [0],
    explanation: "`git add` ajoute les modifications du fichier à l'index (zone de transit) pour les préparer au prochain commit. Il ne crée pas de commit (`git commit`) et ne publie rien (`git push`)."
  },
  {
    id: "s5-q4",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    context: "Sortie 2 — Extrait de git diff",
    code: "--- a/docs/demande.md\n+++ b/docs/demande.md\n@@ -1 +1 @@\n-Statut initial : Confirmée\n+Statut initial : En attente",
    question: "Que signifie le signe `+` devant la dernière ligne ?",
    choices: ["Ligne supprimée", "Ligne ajoutée", "Ligne déjà publiée"],
    answer: [1],
    explanation: "Dans `git diff`, une ligne préfixée par `-` a été supprimée (ancienne version `a/`) et une ligne préfixée par `+` a été ajoutée (nouvelle version `b/`)."
  },
  {
    id: "s5-q5",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Quelle commande envoie les commits locaux vers le dépôt distant ?",
    choices: ["git pull", "git add", "git push"],
    answer: [2],
    explanation: "`git push` envoie les commits locaux vers le dépôt distant (`origin`). `git pull` fait l'inverse (récupère + intègre), et `git add` prépare localement dans l'index."
  },
  {
    id: "s5-q6",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Quel outil Git met un brouillon de côté sans créer de commit sur la branche ?",
    choices: ["git stash", "git log", "git diff"],
    answer: [0],
    explanation: "`git stash` (ou `git stash push -u` pour inclure les fichiers non suivis) met de côté les modifications locales non commitées afin de nettoyer la copie de travail."
  },
  {
    id: "s5-q7",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Une PR de l’agent ajoute une caution hors périmètre. Les tests passent. Que faire ?",
    choices: [
      "Fusionner : la CI suffit",
      "Demander de retirer la caution avant fusion",
      "Créer une release pour valider le besoin"
    ],
    answer: [1],
    explanation: "Des tests verts ne garantissent pas la conformité au périmètre ! En revue de PR, on lit toujours le diff : toute fonctionnalité hors périmètre doit être retirée avant fusion."
  },
  {
    id: "s5-q8",
    theme: "git",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Le seuil de couverture est de 80 %. Tous les tests passent, mais la couverture atteint 78 %. Quel bilan ?",
    choices: [
      "Seuil non atteint malgré les tests réussis",
      "Contrôles tous validés",
      "Deux tests ont échoué"
    ],
    answer: [0],
    explanation: "La réussite des tests et le taux de couverture sont deux indicateurs distincts : ici 0 test n'a échoué, mais 78 % < 80 %, donc la qualité exigée (seuil de couverture) n'est pas atteinte."
  },

  // =========================================================================
  // 2. CONTRÔLE GIT (git_controle.odt — 10 QCM) [file: "controle-git"]
  // =========================================================================
  {
    id: "git-q1",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "La commande `git fetch` :",
    choices: [
      "Télécharge les nouvelles branches et commits sans les fusionner",
      "Télécharge et fusionne directement avec la branche courante",
      "Supprime l’historique Git"
    ],
    answer: [0],
    explanation: "`git fetch` télécharge uniquement les nouveautés du dépôt distant sans toucher à votre branche courante. C'est `git pull` qui télécharge ET intègre (merge ou rebase)."
  },
  {
    id: "git-q2",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    multi: true,
    question: "Laquelle / lesquelles de ces commandes permettent de créer une branche locale ?",
    choices: [
      "git switch",
      "git branch nom_branche",
      "git checkout -b nom_branche",
      "git create branch"
    ],
    answer: [1, 2],
    explanation: "Deux réponses sont valides ! `git branch nom_branche` crée la branche sans basculer dessus ; `git checkout -b nom_branche` (équivalent moderne : `git switch -c nom_branche`) crée la branche ET bascule dessus. `git switch` seul ne crée pas de branche sans `-c`."
  },
  {
    id: "git-q3",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Une Pull Request (PR) sert à :",
    choices: [
      "Supprimer une branche",
      "Proposer des modifications pour relecture et validation",
      "Lancer automatiquement un workflow"
    ],
    answer: [1],
    explanation: "Une PR est avant tout une demande de relecture et de validation avant d'intégrer une branche dans une autre (souvent `main`)."
  },
  {
    id: "git-q4",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Dans un workflow GitHub Actions (YAML), la section `on:` indique :",
    choices: [
      "La machine utilisée pour exécuter les jobs",
      "Les déclencheurs de lancement du workflow (ex: push, pull_request)",
      "Les étapes d’un job"
    ],
    answer: [1],
    explanation: "La clé `on:` définit les événements déclencheurs (`push`, `pull_request`, etc.). La machine est `runs-on:` et les étapes sont `steps:`."
  },
  {
    id: "git-q5",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Les hooks `pre-commit` s’exécutent :",
    choices: [
      "Avant chaque commit",
      "Après chaque commit",
      "Avant chaque merge"
    ],
    answer: [0],
    explanation: "Un hook `pre-commit` s'exécute localement avant que le commit soit validé. Si le contrôle échoue, le commit est refusé."
  },
  {
    id: "git-q6",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Si un workflow GitHub Actions (mode entreprise) échoue :",
    choices: [
      "La PR ne peut pas être mergée si les règles de protection de branche sont activées",
      "Le code est quand même intégré automatiquement",
      "Rien ne se passe"
    ],
    answer: [0],
    explanation: "Lorsque des règles de protection de branche exigent la réussite des contrôles CI, un échec du workflow bloque la fusion de la PR."
  },
  {
    id: "git-q7",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "La commande pour configurer le nom d’utilisateur sur l’ensemble des projets Git est :",
    choices: [
      "git config user.name \"Nom\"",
      "git config --global user.name \"Nom\"",
      "git init --name \"Nom\""
    ],
    answer: [1],
    explanation: "L'option `--global` applique le réglage à tous les dépôts de l'utilisateur. Sans `--global`, le paramètre ne s'applique qu'au dépôt courant."
  },
  {
    id: "git-q8",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Pour supprimer un fichier tout en le retirant du suivi Git (et préparer sa suppression pour le commit), on utilise :",
    choices: [
      "rm fichier.txt",
      "git rm fichier.txt",
      "git reset fichier.txt"
    ],
    answer: [1],
    explanation: "`git rm fichier.txt` supprime le fichier sur le disque ET prépare sa suppression dans l'index pour le prochain commit."
  },
  {
    id: "git-q9",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Un conflit de merge signifie :",
    choices: [
      "Que deux personnes (ou branches) ont modifié le même fichier aux mêmes lignes de manière incompatible",
      "Que GitHub est en panne",
      "Que le repo n’a plus de branche main"
    ],
    answer: [0],
    explanation: "Git fusionne automatiquement les modifications sur des zones différentes, mais déclenche un conflit dès que deux changements incompatibles touchent les mêmes lignes."
  },
  {
    id: "git-q10",
    theme: "git",
    file: "controle-git",
    source: "Contrôle Git",
    question: "Que fait `git reset --hard` (ex: `git reset --hard HEAD`) ?",
    choices: [
      "Supprime définitivement les modifications locales non commitées (index et fichiers suivis)",
      "Sauvegarde les fichiers dans le stash",
      "Fait un merge automatique"
    ],
    answer: [0],
    explanation: "`git reset --hard HEAD` réinitialise l'index ET les fichiers suivis au dernier commit : les modifications locales sont définitivement perdues."
  },

  // =========================================================================
  // 3. FICHE RÉVISION GIT — 15 NOUVEAUX QCM CIBLÉS [file: "fiche-git"]
  // =========================================================================
  {
    id: "fgit-q1",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Un fichier `README.md` contient « Salle A ». Tu écris « Salle B », fais `git add README.md`, puis remplaces B par C sans refaire `git add`. Que montre `git diff --staged` ?",
    choices: [
      "Salle A → Salle B (dernier commit → index)",
      "Salle B → Salle C (index → copie de travail)",
      "Salle A → Salle C"
    ],
    answer: [0],
    explanation: "`git diff --staged` compare toujours le **dernier commit → l'index** (soit Salle A → Salle B). C'est `git diff` (sans `--staged`) qui montre Salle B → Salle C."
  },
  {
    id: "fgit-q2",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans le même scénario (A commité, B indexé, C sur le disque), quelle version est enregistrée si tu fais immédiatement `git commit -m \"Renomme\"` ?",
    choices: [
      "Salle C, et le fichier devient propre",
      "Salle B, et Salle C reste modifiée sur le disque",
      "Git refuse le commit tant que C n'est pas indexé"
    ],
    answer: [1],
    explanation: "`git commit` n'enregistre QUE le contenu de l'index (**Salle B**). La version **Salle C** reste intacte dans la copie de travail (non indexée)."
  },
  {
    id: "fgit-q3",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quelle commande permet de n'ajouter à l'index que certains blocs précis d'un fichier modifié ?",
    choices: ["git add -p", "git add --hard", "git commit -p"],
    answer: [0],
    explanation: "`git add -p` (patch mode) permet de parcourir un fichier bloc par bloc et de choisir précisément ce qui entrera dans le prochain commit."
  },
  {
    id: "fgit-q4",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quelle est la différence cruciale entre `git restore --staged fichier` et `git restore fichier` ?",
    choices: [
      "`--staged` retire le fichier de l'index en gardant tes modifications sur le disque ; sans `--staged`, les modifications locales non préparées sont abandonnées",
      "Les deux suppriment définitivement le fichier du disque",
      "`git restore fichier` publie le fichier sur GitHub"
    ],
    answer: [0],
    explanation: "Piège classique de la Fiche Git : `git restore --staged f` désindexe sans perte ; `git restore f` (sans `--staged`) **écrase** vos modifications non indexées en restaurant depuis l'index !"
  },
  {
    id: "fgit-q5",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Tu es sur la branche `feature-A` et tu veux intégrer les derniers commits de `main` distant dans `feature-A`. Que fais-tu ?",
    choices: [
      "Rester sur `feature-A`, puis `git fetch origin` et `git merge origin/main`",
      "Basculer sur `main`, puis `git merge feature-A`",
      "Exécuter `git push origin main`"
    ],
    answer: [0],
    explanation: "`git merge X` intègre toujours `X` **dans la branche courante**. Pour mettre `feature-A` à jour depuis `origin/main`, on reste sur `feature-A` !"
  },
  {
    id: "fgit-q6",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que fait `git branch -m nouveau-nom` ?",
    choices: [
      "Supprime la branche courante",
      "Renomme la branche locale courante",
      "Fusionne `nouveau-nom` dans `main`"
    ],
    answer: [1],
    explanation: "`git branch -m nouveau-nom` renomme la branche locale sur laquelle vous êtes (`-m` pour move/rename)."
  },
  {
    id: "fgit-q7",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans le modèle **Gitflow**, quel est le rôle respectif des branches `develop` et `main` ?",
    choices: [
      "`develop` rassemble les fonctionnalités avant une release ; `main` porte les versions publiées",
      "`main` sert aux brouillons non testés ; `develop` contient les versions publiées",
      "Il n'y a pas de branche `main` dans Gitflow"
    ],
    answer: [0],
    explanation: "Dans Gitflow, `develop` intègre les fonctionnalités en continu avant la préparation d'une release, tandis que `main` ne contient que les versions publiées (stables)."
  },
  {
    id: "fgit-q8",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Quelle différence oppose `git merge` et `git rebase` sur les identifiants des commits ?",
    choices: [
      "`merge` réunit les historiques sans réécrire les commits existants ; `rebase` rejoue les commits sur une nouvelle base et change leurs identifiants",
      "`merge` change tous les identifiants ; `rebase` ne les modifie jamais",
      "Ils produisent exactement le même graphe de commits"
    ],
    answer: [0],
    explanation: "`rebase` recrée des commits sur une nouvelle base (nouveaux hash). C'est pourquoi on évite de rebaser une branche déjà partagée."
  },
  {
    id: "fgit-q9",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Sur une branche déjà partagée avec d'autres personnes, tu repères une petite erreur dans un commit publié. Quelle est la bonne pratique ?",
    choices: [
      "Ajouter un nouveau commit correctif plutôt que modifier le commit publié",
      "Réécrire le commit publié et forcer le push sans prévenir",
      "Supprimer le dépôt distant et le recréer"
    ],
    answer: [0],
    explanation: "Sur une branche déjà partagée, préférez toujours ajouter un commit correctif plutôt que réécrire un commit déjà publié."
  },
  {
    id: "fgit-q10",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "À quoi sert l'option `-u` dans `git stash push -u` ?",
    choices: [
      "Mettre aussi de côté les fichiers non suivis (untracked), pas seulement les fichiers déjà suivis",
      "Publier le stash sur GitHub",
      "Supprimer définitivement le stash après 1 heure"
    ],
    answer: [0],
    explanation: "Par défaut `git stash` ignore les nouveaux fichiers non suivis. L'option `-u` (`--include-untracked`) les inclut dans la mise de côté."
  },
  {
    id: "fgit-q11",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Après avoir résolu un conflit lors d'un `git rebase` et fait `git add fichier`, quelle commande termine l'opération ?",
    choices: ["git rebase --continue", "git merge --finish", "git push --force"],
    answer: [0],
    explanation: "Après `git add fichier`, on termine une fusion par `git commit`, et un rebase par `git rebase --continue`."
  },
  {
    id: "fgit-q12",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Dans Git Bash, quelle différence y a-t-il entre `history` et `git log` ?",
    choices: [
      "`history` affiche les commandes saisies dans le terminal ; `git log` affiche l'historique des commits Git",
      "`history` affiche les commits distants ; `git log` affiche les erreurs système",
      "Ce sont deux synonymes exacts"
    ],
    answer: [0],
    explanation: "Mentionné dans la Fiche Git : `history` est une commande du shell (liste des commandes tapées), tandis que `git log` (ou `git log --oneline`) liste les commits du dépôt."
  },
  {
    id: "fgit-q13",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que fait `git commit` vis-à-vis de GitHub ?",
    choices: [
      "Rien : un commit enregistre uniquement dans l'historique local et ne publie rien sur GitHub",
      "Il envoie automatiquement le code sur GitHub et fusionne dans `main`",
      "Il crée automatiquement une Pull Request"
    ],
    answer: [0],
    explanation: "`git commit` reste 100 % local. Il faut exécuter `git push` pour envoyer les commits vers le dépôt distant (`origin`)."
  },
  {
    id: "fgit-q14",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que fait `git tag v1.0` ?",
    choices: [
      "Nomme le commit courant avec l'étiquette `v1.0` sans le modifier",
      "Crée une nouvelle branche appelée `v1.0`",
      "Supprime tous les commits antérieurs à `v1.0`"
    ],
    answer: [0],
    explanation: "Un tag pose un repère fixe sur le commit courant (ex. pour marquer une version publiée) sans modifier le commit."
  },
  {
    id: "fgit-q15",
    theme: "git",
    file: "fiche-git",
    source: "Fiche Git",
    question: "Que signifie la formule « Git ≠ GitHub » ?",
    choices: [
      "Git est l'outil distribué qui fonctionne localement sans site web ; GitHub (comme GitLab ou Bitbucket) est une plateforme d'hébergement de dépôts",
      "GitHub ne permet pas d'utiliser Git",
      "Git ne fonctionne que sur Linux alors que GitHub ne fonctionne que sur Windows"
    ],
    answer: [0],
    explanation: "Git est le moteur de gestion de versions (utilisable en terminal, éditeur ou GUI, même hors ligne). GitHub, GitLab et Bitbucket hébergent les dépôts distants."
  },

  // =========================================================================
  // 4. PARTIEL BLANC S5 — GESTION DE PROJET (Q9 à Q20) [file: "partiel-s5"]
  // =========================================================================
  {
    id: "s5-q9",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Qui ordonne le backlog produit selon la valeur pour la bibliothèque ?",
    choices: ["Le Scrum Master", "Le Product Owner", "Le dernier auteur de la PR"],
    answer: [1],
    explanation: "Le Product Owner (PO) est responsable de la valeur du produit : il clarifie les besoins et ordonne (priorise) le Product Backlog."
  },
  {
    id: "s5-q10",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Dans une matrice RACI, quelle lettre désigne la personne qui répond de la décision finale (Approbateur / Accountable) ?",
    choices: ["R", "C", "A"],
    answer: [2],
    explanation: "RACI = **R**esponsible (Réalise), **A**ccountable (Approuve / décide en dernier ressort, une seule personne), **C**onsulted (Consulté), **I**nformed (Informé)."
  },
  {
    id: "s5-q11",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Quelle proposition est une User Story ?",
    choices: [
      "Comme étudiant, je veux consulter ma demande pour savoir si je dispose de la salle.",
      "Ajouter une colonne statut dans la base.",
      "Créer une branche pour la consultation."
    ],
    answer: [0],
    explanation: "Une User Story suit la structure « En tant que / Comme [qui], je veux [quoi] afin de / pour [pourquoi] » (besoin utilisateur, pas tâche technique)."
  },
  {
    id: "s5-q12",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Que montre principalement un diagramme de Gantt ?",
    choices: [
      "Les responsabilités de validation",
      "Les tâches et leurs dates sur un calendrier",
      "Les états possibles d’une demande"
    ],
    answer: [1],
    explanation: "Le Gantt situe les tâches dans le temps (dates/durées sur un calendrier). Le réseau PERT met l'accent sur leurs dépendances."
  },
  {
    id: "s5-q13",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "La démo dépend d’une validation. Selon le planning, elle ne peut commencer qu’après cette validation. Que représente ce lien ?",
    choices: ["Un rôle", "Un incident", "Une dépendance"],
    answer: [2],
    explanation: "Le fait qu'une tâche ne puisse commencer qu'après la fin d'une autre est une **dépendance** (lien d'antériorité)."
  },
  {
    id: "s5-q14",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Mercredi, l’accès nécessaire à la répétition est déjà bloqué. Comment qualifier ce blocage constaté ?",
    choices: ["Un incident", "Un risque futur", "Une hypothèse de départ"],
    answer: [0],
    explanation: "Un **risque** est incertain et futur. Dès qu'il survient et est constaté, c'est un **incident**."
  },
  {
    id: "s5-q15",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Sans contrôle des doubles réservations, la V1 manque son objectif. Quelle priorité MoSCoW lui attribuer ?",
    choices: ["Could have", "Must have", "Won’t have this time"],
    answer: [1],
    explanation: "**Must have** = exigence indispensable sans laquelle le projet échoue."
  },
  {
    id: "s5-q16",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "La démo a lieu dans une heure et son accès est bloqué. Selon la matrice d’Eisenhower, débloquer l’accès est…",
    choices: ["important mais non urgent", "urgent mais peu important", "urgent et important"],
    answer: [2],
    explanation: "Échéance imminente (**urgent**) + fort impact sur l'objectif (**important**) ⇒ **urgent et important**."
  },
  {
    id: "s5-q17",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Que cherche-t-on à décider au Sprint Planning ?",
    choices: [
      "L’objectif du sprint et le travail envisagé",
      "Les améliorations de méthode après le sprint",
      "La note finale du projet"
    ],
    answer: [0],
    explanation: "Au Sprint Planning, l'équipe Scrum définit l'objectif du sprint et le Sprint Backlog (éléments retenus + plan)."
  },
  {
    id: "s5-q18",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "Pendant quelle rencontre montre-t-on le résultat aux utilisateurs / parties prenantes pour discuter de la suite ?",
    choices: ["Rétrospective", "Sprint Planning", "Sprint Review"],
    answer: [2],
    explanation: "**Sprint Review = Produit** (démo et retours utilisateurs). **Rétrospective = Équipe** (méthode)."
  },
  {
    id: "s5-q19",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "L’équipe veut comprendre pourquoi ses PR sont trop grandes et changer sa pratique. Quel moment convient ?",
    choices: ["Sprint Review", "Rétrospective", "Lancement de la release"],
    answer: [1],
    explanation: "La **Rétrospective** examine le fonctionnement de l'équipe et choisit une amélioration concrète de ses pratiques."
  },
  {
    id: "s5-q20",
    theme: "gestion",
    file: "partiel-s5",
    source: "Partiel blanc S5",
    question: "En Kanban, la limite de deux cartes en revue (WIP limit = 2) est atteinte. Quelle action respecte cette limite ?",
    choices: [
      "Aider à terminer une revue avant d’en tirer une autre",
      "Commencer une troisième revue si elle est petite",
      "Déclarer une carte terminée sans la relire"
    ],
    answer: [0],
    explanation: "Quand la limite WIP est atteinte en Kanban, on n'ajoute pas de nouvelle carte et on aide à finir ce qui est en cours."
  },

  // =========================================================================
  // 5. QCM GESTION DE PROJET AGILE (21 QCM) [file: "qcm-agile"]
  // =========================================================================
  {
    id: "ag-q1",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quel est le document de référence des méthodes agiles ?",
    choices: ["Le manifeste Agile", "Le guide Scrum", "Le cahier des charges", "Le PMBOK"],
    answer: [0],
    explanation: "Le **Manifeste Agile** (4 valeurs, 12 principes) est la référence commune à toutes les méthodes agiles."
  },
  {
    id: "ag-q2",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    multi: true,
    question: "Quel(s) outil(s) sont classiquement dédiés au suivi visuel des tâches dans un projet Agile (tableaux Kanban / Scrum) ?",
    choices: ["Trello", "Jira", "Notion", "Excel"],
    answer: [0, 1],
    explanation: "**Trello** et **Jira** sont les deux outils Agile emblématiques (tableaux Kanban / Scrum). Excel n'est pas un outil Agile dédié."
  },
  {
    id: "ag-q3",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quel est le nom du cycle de développement en Scrum ?",
    choices: ["Sprint", "Itération", "Phase", "Prototype"],
    answer: [0],
    explanation: "En Scrum, les cycles de durée fixe s'appellent des **Sprints**."
  },
  {
    id: "ag-q4",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Combien de principes fondateurs contient le Manifeste Agile ?",
    choices: ["4", "8", "12", "10"],
    answer: [2],
    explanation: "Le Manifeste Agile comporte **4 valeurs** et **12 principes**."
  },
  {
    id: "ag-q5",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelles sont les trois responsabilités / entités principales de Scrum ?",
    choices: [
      "Product Owner, Scrum Master, Équipe de développement",
      "Client, Manager, Développeur",
      "Chef de projet, Testeur, Architecte",
      "Product Manager, UX Designer, Développeur"
    ],
    answer: [0],
    explanation: "L'équipe Scrum réunit Product Owner, Scrum Master et Développeurs."
  },
  {
    id: "ag-q6",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quand le Sprint Backlog est-il créé ?",
    choices: ["Pendant la rétrospective", "Pendant le Sprint Planning", "Pendant le daily meeting", "À la fin du sprint"],
    answer: [1],
    explanation: "Le **Sprint Backlog** est préparé lors du **Sprint Planning** en début de sprint."
  },
  {
    id: "ag-q7",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la durée typique (et maximale) d’un Daily Scrum / daily stand-up ?",
    choices: ["5 minutes", "10 minutes", "15 minutes", "30 minutes"],
    answer: [2],
    explanation: "Le Daily Scrum dure **15 minutes** chaque jour ouvré."
  },
  {
    id: "ag-q8",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la taille recommandée pour une équipe Scrum ?",
    choices: ["3 à 5 personnes", "5 à 9 personnes", "10 à 15 personnes", "15 à 20 personnes"],
    answer: [1],
    explanation: "La taille classique recommandée en cours est **5 à 9 personnes** (petite équipe autonome de 10 personnes ou moins)."
  },
  {
    id: "ag-q9",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qui fixe les engagements sur ce qui est réalisable durant le sprint ?",
    choices: ["Le Product Owner", "Le Scrum Master", "L’équipe de développement", "Le client"],
    answer: [2],
    explanation: "Les **développeurs** évaluent ce qui est réalisable. Toute l'équipe Scrum définit ensemble l'objectif du sprint."
  },
  {
    id: "ag-q10",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle méthode N'est PAS une méthode agile ?",
    choices: ["Scrum", "Kanban", "Cycle en V", "XP (Extreme Programming)"],
    answer: [2],
    explanation: "Le **Cycle en V** est une approche traditionnelle séquentielle."
  },
  {
    id: "ag-q11",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quel est le rôle principal du Product Owner ?",
    choices: [
      "Tester les fonctionnalités développées",
      "Définir les besoins et prioriser le backlog",
      "Organiser les sprints",
      "Manager les développeurs"
    ],
    answer: [1],
    explanation: "Le PO clarifie les besoins métier et ordonne le Product Backlog par valeur."
  },
  {
    id: "ag-q12",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qu’est-ce que le Product Backlog ?",
    choices: [
      "La liste des tâches terminées",
      "La liste ordonnée des besoins à réaliser pour améliorer le produit",
      "Un rapport de fin de sprint",
      "Un document de conception"
    ],
    answer: [1],
    explanation: "Le Product Backlog est la liste unique et priorisée de ce qu'il reste à faire pour améliorer le produit."
  },
  {
    id: "ag-q13",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Qui ordonne le Product Backlog ?",
    choices: ["Le Scrum Master", "Le Product Owner", "Le client", "Le chef de projet"],
    answer: [1],
    explanation: "Seul le **Product Owner** est responsable de l'ordre du Product Backlog."
  },
  {
    id: "ag-q14",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Que signifie l’acronyme « KPI » ?",
    choices: ["Key Performance Indicator", "Knowledge Process Index", "Key Project Item", "Known Project Indicator"],
    answer: [0],
    explanation: "**KPI = Key Performance Indicator** (Indicateur clé de performance)."
  },
  {
    id: "ag-q15",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Que signifie l’acronyme « ROI » ?",
    choices: ["Return On Investment", "Rate Of Innovation", "Return Of Interest", "Risk Of Implementation"],
    answer: [0],
    explanation: "**ROI = Return On Investment** (Retour sur investissement) : `(Gains − Coût) / Coût`."
  },
  {
    id: "ag-q16",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle méthode agile repose sur un flux continu de tâches sans sprint obligatoire ?",
    choices: ["Scrum", "Kanban", "XP", "SAFe"],
    answer: [1],
    explanation: "**Kanban** fonctionne en flux tiré continu avec une limite WIP, sans sprint obligatoire."
  },
  {
    id: "ag-q17",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle réunion Scrum sert à planifier le contenu et l’objectif du sprint ?",
    choices: ["Sprint Planning", "Daily stand-up", "Sprint Review", "Backlog grooming"],
    answer: [0],
    explanation: "Le **Sprint Planning** fixe l'objectif et le plan du sprint."
  },
  {
    id: "ag-q18",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle réunion Scrum permet de présenter le travail terminé aux parties prenantes ?",
    choices: ["Sprint Review", "Sprint Retrospective", "Daily meeting", "Grooming"],
    answer: [0],
    explanation: "La **Sprint Review** présente l'incrément terminé aux parties prenantes."
  },
  {
    id: "ag-q19",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle approche traditionnelle de gestion de projet est séquentielle ?",
    choices: ["Cycle en V", "Scrum", "Kanban", "Lean"],
    answer: [0],
    explanation: "Le **Cycle en V** est séquentiel (conception en amont, puis phases de tests correspondantes en aval)."
  },
  {
    id: "ag-q20",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Quelle est la première étape d’un projet classique ?",
    choices: ["Exécution", "Conception", "Cadrage", "Clôture"],
    answer: [2],
    explanation: "Le **cadrage** définit besoin, objectif, périmètre et contraintes avant de concevoir."
  },
  {
    id: "ag-q21",
    theme: "gestion",
    file: "qcm-agile",
    source: "QCM Agile",
    question: "Dans Scrum, combien de temps dure typiquement un sprint ?",
    choices: ["1 jour", "1 semaine", "2 à 4 semaines", "3 mois"],
    answer: [2],
    explanation: "Durée typique : **2 à 4 semaines**. La règle Scrum fixe la limite à **1 mois maximum** (1 semaine est donc aussi possible)."
  },

  // =========================================================================
  // 6. FICHE GESTION DE PROJET — 12 NOUVEAUX QCM CIBLÉS [file: "fiche-gestion"]
  // =========================================================================
  {
    id: "fgest-q1",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Laquelle de ces activités est un **projet** (et non une activité courante) ?",
    choices: [
      "Créer un nouveau service de réservation de salles avant la rentrée",
      "Traiter les réservations de salles chaque matin toute l'année",
      "Répondre chaque jour aux courriels de la bibliothèque"
    ],
    answer: [0],
    explanation: "Un projet est **temporaire** (début, fin, livrable précis). Traiter les réservations au quotidien est une activité courante répétitive."
  },
  {
    id: "fgest-q2",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quels sont les deux concepts fondamentaux de la gestion de projet cités dans la fiche ?",
    choices: [
      "La division du travail et la planification",
      "Le codage et le marketing",
      "Le recrutement et la comptabilité"
    ],
    answer: [0],
    explanation: "La **division du travail** répartit les tâches ; la **planification** coordonne leur ordre (PERT) et leurs délais (Gantt)."
  },
  {
    id: "fgest-q3",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quelle différence oppose un diagramme de **Gantt** et un réseau **PERT** ?",
    choices: [
      "Le Gantt situe les tâches dans le temps (calendrier) ; le réseau PERT montre leurs dépendances",
      "Le Gantt sert aux projets agiles ; le PERT sert uniquement aux bases de données",
      "Le PERT affiche le budget ; le Gantt affiche les rôles RACI"
    ],
    answer: [0],
    explanation: "Formule exacte de la fiche : « Le Gantt situe les tâches dans le temps ; le réseau PERT montre leurs dépendances. »"
  },
  {
    id: "fgest-q4",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Un service de réservation coûte 1 000 € et permet 1 300 € d'économies. Quel est son ROI ?",
    choices: ["23 %", "30 %", "130 %"],
    answer: [1],
    explanation: "ROI = `(1 300 − 1 000) / 1 000 = 300 / 1 000 = 30 %`."
  },
  {
    id: "fgest-q5",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Lequel de ces exemples est un **KPI** (indicateur clé de performance) ?",
    choices: [
      "Le délai moyen pour obtenir une réponse à une demande de salle",
      "La liste des classes UML du projet",
      "Le nom du Product Owner"
    ],
    answer: [0],
    explanation: "Un KPI est un indicateur mesurable qui suit la progression vers un objectif concret (ex: délai moyen de réponse)."
  },
  {
    id: "fgest-q6",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "En Scrum, un sprint d'une semaine est-il autorisé par la règle officielle ?",
    choices: [
      "Oui, car la règle Scrum fixe un plafond d'un mois maximum (même si 2 à 4 semaines est la durée typique)",
      "Non, un sprint doit obligatoirement durer exactement 3 semaines",
      "Non, 1 semaine est réservé à Kanban"
    ],
    answer: [0],
    explanation: "Nuance explicite de la Fiche Gestion de projet : la durée typique est 2 à 4 semaines, mais la règle Scrum est **un mois maximum**, donc 1 semaine est parfaitement valide."
  },
  {
    id: "fgest-q7",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Sur quoi porte l'engagement pris en début de sprint par l'équipe Scrum ?",
    choices: [
      "Sur l'objectif du sprint (défini ensemble par toute l'équipe Scrum), pas sur une liste de tâches figée",
      "Sur le nombre exact de lignes de code à écrire",
      "Sur une promesse personnelle du Scrum Master au client"
    ],
    answer: [0],
    explanation: "Toute l'équipe Scrum définit ensemble l'**objectif du sprint** : l'engagement porte sur cet objectif, et le plan de tâches peut s'adapter en cours de sprint."
  },
  {
    id: "fgest-q8",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "À qui s'adresse le Daily Scrum de 15 minutes ?",
    choices: [
      "Aux développeurs, pour faire le point sur leur progression et adapter leur plan du jour (ce n'est pas un compte rendu au chef)",
      "Au client, pour lui facturer les heures passées",
      "Uniquement au Product Owner et au Scrum Master"
    ],
    answer: [0],
    explanation: "Le Daily Scrum est un point de synchronisation des développeurs pour ajuster leur journée vers l'objectif du sprint — jamais un reporting hiérarchique."
  },
  {
    id: "fgest-q9",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Dans le cadrage d'un projet, à quoi sert le **périmètre** (ex. « sans gérer de paiement ») ?",
    choices: [
      "Délimiter clairement ce qui est inclus et ce qui est exclu du projet pour éviter les dérives",
      "Mesurer la surface en mètres carrés des bureaux de l'équipe",
      "Remplacer la phase de tests"
    ],
    answer: [0],
    explanation: "Le cadrage fixe besoin, objectif, **périmètre** (inclus/exclu) et contraintes avant de concevoir — ce qui permet ensuite de rejeter les ajouts hors périmètre (comme la caution dans SallesCampus !)."
  },
  {
    id: "fgest-q10",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Quelle affirmation sur l'approche **Agile** est VRAIE ?",
    choices: [
      "C'est une famille d'approches structurées avec planification adaptative, et non une absence de plan",
      "L'Agile interdit toute documentation et toute planification",
      "L'Agile est le nom d'un logiciel de tickets"
    ],
    answer: [0],
    explanation: "La fiche insiste : « C'est une famille d'approches, pas une absence de plan. »"
  },
  {
    id: "fgest-q11",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "Pendant un sprint, le Product Owner veut imposer à chaque développeur quelle tâche précise il doit coder aujourd'hui. Est-ce son rôle ?",
    choices: [
      "Non : le PO ordonne le Product Backlog par priorité, mais ce sont les développeurs qui organisent la réalisation",
      "Oui, le PO est le chef hiérarchique des développeurs",
      "Oui, mais uniquement pendant la Rétrospective"
    ],
    answer: [0],
    explanation: "La fiche précise : le PO clarifie les besoins et ordonne le Product Backlog ; **il ne distribue pas les tâches à chacun**."
  },
  {
    id: "fgest-q12",
    theme: "gestion",
    file: "fiche-gestion",
    source: "Fiche Gestion de projet",
    question: "« La prochaine fois, faisons relire la maquette avant de construire l'écran. » Dans quel rendez-vous Scrum prend-on ce type de décision ?",
    choices: ["La Rétrospective", "La Sprint Review", "Le Daily Scrum"],
    answer: [0],
    explanation: "C'est l'exemple exact de la fiche pour la **Rétrospective** : améliorer concrètement la façon de travailler de l'équipe."
  },

  // =========================================================================
  // 7. AIDE-MÉMOIRE UML PDF (21 QCM) [file: "aide-uml"]
  // =========================================================================
  {
    id: "uml-q1",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, dans quel sens pointe la flèche `«include»` ?",
    choices: [
      "Du comportement inclus vers le cas de base",
      "Du cas de base vers le comportement nécessaire qu’il inclut",
      "De l’acteur vers le système"
    ],
    answer: [1],
    explanation: "`«include»` : **Base ──► Inclus**. Le cas de base inclut nécessairement le sous-comportement."
  },
  {
    id: "uml-q2",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, dans quel sens pointe la flèche `«extend»` ?",
    choices: [
      "Du cas de base vers le comportement optionnel",
      "Du comportement supplémentaire (optionnel) vers le cas de base",
      "Entre deux acteurs uniquement"
    ],
    answer: [1],
    explanation: "`«extend»` pointe à l'inverse de `«include»` : **Extension ──► Base** (le cas de base peut fonctionner seul)."
  },
  {
    id: "uml-q3",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, que signifie un trait plein entre un acteur et un cas ?",
    choices: [
      "Un ordre chronologique d’exécution",
      "Une simple participation de l’acteur à ce cas, sans notion d’ordre",
      "Une relation d’héritage"
    ],
    answer: [1],
    explanation: "L'association relie un acteur au cas auquel il participe. Elle ne donne jamais d'ordre chronologique."
  },
  {
    id: "uml-q4",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, quelle différence sépare le losange de la barre noire épaisse ?",
    choices: [
      "Losange = OU (décision / fusion) ; Barre noire = ET (parallélisme fork / synchronisation join)",
      "Losange = ET (parallélisme) ; Barre noire = OU (choix exclusif)",
      "Ils sont interchangeables en UML"
    ],
    answer: [0],
    explanation: "**Losange = OU** (choix exclusif ou regroupement alternatif) ; **Barre noire = ET** (parallélisme fork / attente de toutes les branches join)."
  },
  {
    id: "uml-q5",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, que fait un losange de FUSION (plusieurs entrées, une sortie) ?",
    choices: [
      "Il bloque tant que toutes les branches entrantes ne sont pas arrivées",
      "Il réunit des chemins alternatifs : une seule branche entrante suffit pour continuer",
      "Il effectue un nouveau test conditionnel"
    ],
    answer: [1],
    explanation: "Une **fusion (OU)** laisse passer dès qu'un chemin alternatif arrive, sans attendre les autres branches."
  },
  {
    id: "uml-q6",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Comment lit-on l’étiquette d’une transition : `retour [réservation en attente] / notifier le lecteur` ?",
    choices: [
      "action [événement] / garde",
      "événement [garde] / effet (action)",
      "état [transition] / objet"
    ],
    answer: [1],
    explanation: "Formule exacte : **`événement [garde] / action`**."
  },
  {
    id: "uml-q7",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’états-transitions, laquelle de ces formulations désigne un ÉTAT (et non une action) ?",
    choices: ["Prêter le livre", "En prêt", "Vérifier le créneau"],
    answer: [1],
    explanation: "« En prêt » est une situation durable (**état**) ; « prêter » ou « vérifier » sont des **actions**."
  },
  {
    id: "uml-q8",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes, que représente un losange NOIR côté « tout » (`Commande ◆── Ligne`) ?",
    choices: [
      "Une agrégation partagée : les parties survivent indépendamment",
      "Une composition : les parties encore rattachées disparaissent avec le tout",
      "Une généralisation (héritage)"
    ],
    answer: [1],
    explanation: "**Losange noir = Composition** (les parties disparaissent avec le tout). **Losange blanc = Agrégation** (indépendantes)."
  },
  {
    id: "uml-q9",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes : `Client [1] ──── [0..*] Commande`. Comment lire cette multiplicité ?",
    choices: [
      "Une Commande peut avoir 0 ou plusieurs Clients, et un Client a exactement 1 Commande",
      "Un Client peut avoir 0, 1 ou plusieurs Commandes ; chaque Commande appartient à exactement 1 Client",
      "Il y a exactement 1 Client dans toute la base de données"
    ],
    answer: [1],
    explanation: "Pour UN objet à une extrémité, on lit toujours le nombre écrit **à l'autre bout** !"
  },
  {
    id: "uml-q10",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Quelle différence fondamentale existe entre un diagramme de classes et un diagramme d’objets ?",
    choices: [
      "Classes = règle générale (types/attributs) ; Objets = instances concrètes soulignées (`l1 : Livre`) avec valeurs à un instant précis",
      "Classes = Java uniquement ; Objets = SQL uniquement",
      "Objets = lignes de vie temporelles"
    ],
    answer: [0],
    explanation: "Classe = règle générale ; Objet = exemple concret souligné (`l1 : Livre`) avec valeurs concrètes (`titre = \"Dune\"`)."
  },
  {
    id: "uml-q11",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, comment reconnaît-on un appel SYNCHRONE ?",
    choices: [
      "Flèche en pointillés",
      "Trait plein et pointe triangulaire PLEINE (l’appelant attend la fin de l’appel)",
      "Trait plein et pointe OUVERTE (l’émetteur continue sans attendre)"
    ],
    answer: [1],
    explanation: "Trait plein + pointe pleine = synchrone (bloquant). Pointe ouverte = asynchrone. Pointillés = retour."
  },
  {
    id: "uml-q12",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, à quoi sert le cadre nommé `alt` séparé par une ligne pointillée horizontale ?",
    choices: [
      "À répéter une boucle",
      "À représenter des scénarios alternatifs exclusifs selon des gardes [condition]",
      "À exécuter deux participants en parallèle"
    ],
    answer: [1],
    explanation: "Le fragment `alt` découpe en alternatives exclusives : une seule branche s'exécute selon la garde."
  },
  {
    id: "uml-q16",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, que signifie un cercle contenant une croix (⊗) par opposition à un disque noir cerclé (◉) ?",
    choices: [
      "Le cercle avec croix termine uniquement le flux qui l’atteint ; le disque cerclé met fin à toute l’activité",
      "Le cercle avec croix signifie une erreur système fatale",
      "Ils signifient exactement la même chose"
    ],
    answer: [0],
    explanation: "Disque noir cerclé = fin de l'activité entière ; cercle avec croix = fin du seul flux courant."
  },
  {
    id: "auml-q1",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'états-transitions, que représente une **transition sur soi** (flèche qui revient au même état) ?",
    choices: [
      "Un événement peut déclencher un effet (action) sans faire passer l'objet dans un autre état",
      "Une erreur de dessin à corriger obligatoirement",
      "La suppression immédiate de l'objet"
    ],
    answer: [0],
    explanation: "Une transition sur soi exécute une action lors d'un événement tout en laissant l'objet dans le même état (ex: le robot tondeuse évite un obstacle et reste en `Tonte aléatoire`)."
  },
  {
    id: "auml-q2",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, à quoi servent les **couloirs** (swimlanes) ?",
    choices: [
      "Regrouper les actions réalisées par un même rôle, acteur ou service",
      "Indiquer la durée en secondes de chaque étape",
      "Séparer les attributs et les méthodes d'une classe"
    ],
    answer: [0],
    explanation: "Les couloirs organisent visuellement les responsabilités (qui réalise quelles actions dans le processus)."
  },
  {
    id: "auml-q3",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Que signifie la multiplicité `1..*` sur un diagramme de classes ?",
    choices: ["Zéro ou un", "Au moins un (1 ou plusieurs)", "Exactement un"],
    answer: [1],
    explanation: "Rappel des 4 multiplicités : `1` (exactement un), `0..1` (zéro ou un), `0..*` (zéro ou plusieurs), `1..*` (**au moins un**)."
  },
  {
    id: "auml-q4",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes, que représente un losange BLANC du côté du « tout » (`Équipe ◇── Joueur`) ?",
    choices: [
      "Une agrégation : les parties (Joueurs) peuvent exister indépendamment du tout (Équipe)",
      "Une composition : supprimer l'équipe supprime les joueurs",
      "Un héritage : un Joueur est une Équipe"
    ],
    answer: [0],
    explanation: "**Losange blanc = Agrégation** : les parties peuvent continuer d'exister indépendamment du tout."
  },
  {
    id: "auml-q5",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, que représente une flèche en trait plein à **pointe ouverte** ?",
    choices: [
      "Un message asynchrone : l'émetteur peut continuer sans attendre la réponse",
      "Un appel synchrone bloquant",
      "Un message de retour"
    ],
    answer: [0],
    explanation: "Trait plein + **pointe ouverte** = message **asynchrone** (l'émetteur n'est pas bloqué)."
  },
  {
    id: "auml-q6",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, dans quel sens lit-on l'écoulement du temps ?",
    choices: ["De haut en bas le long des lignes de vie en pointillés", "De gauche à droite uniquement", "De bas en haut"],
    answer: [0],
    explanation: "Les participants sont en haut et le temps s'écoule **de haut en bas** le long des pointillés verticaux (lignes de vie)."
  },
  {
    id: "auml-q7",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d'utilisation, où place-t-on les acteurs par rapport à la frontière du système (le rectangle nommé) ?",
    choices: [
      "Toujours à l'EXTÉRIEUR du rectangle ; les cas d'utilisation restent à l'INTÉRIEUR",
      "À l'intérieur du rectangle avec les ellipses",
      "Uniquement en bas du diagramme"
    ],
    answer: [0],
    explanation: "Règle absolue : un acteur est un rôle **extérieur** au système (dehors), tandis que les cas d'utilisation sont les services fournis par le système (dedans)."
  },
  {
    id: "auml-q8",
    theme: "uml",
    file: "aide-uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d'activité, que fait une barre noire de **synchronisation (join)** (plusieurs entrées, une sortie) ?",
    choices: [
      "Elle attend par défaut la fin de TOUTES les branches entrantes avant de continuer (ET)",
      "Elle continue dès que la première branche arrive (OU)",
      "Elle duplique le flux en deux branches parallèles"
    ],
    answer: [0],
    explanation: "**Join (ET)** synchronise : il attend par défaut toutes les branches entrantes. C'est le **Fork** qui ouvre les branches en parallèle, et la **Fusion** (losange) qui n'en attend qu'une."
  },

  // =========================================================================
  // 8. RÉVISION UML & CORRIGÉ (10 QCM) [file: "revision-uml"]
  // =========================================================================
  {
    id: "uml-q13",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Quel diagramme UML choisir pour montrer QUI appelle QUI, dans quel ordre et QUI répond ?",
    choices: ["Diagramme d’activité", "Diagramme de séquence", "Diagramme de cas d’utilisation"],
    answer: [1],
    explanation: "Le **diagramme de séquence** montre les échanges entre participants. Le diagramme d'activité sert plutôt au cheminement d'un dossier avec décisions/branches."
  },
  {
    id: "uml-q14",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Quel diagramme UML choisir pour suivre le cycle de vie d’UN MÊME objet (ex : Demande ou Robot tondeuse) au fil des événements ?",
    choices: ["Diagramme d’états-transitions", "Diagramme de classes", "Diagramme de cas d’utilisation"],
    answer: [0],
    explanation: "Le **diagramme d'états-transitions** suit une même entité et les événements qui changent son état."
  },
  {
    id: "uml-q15",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans un diagramme de classes, vers où pointe le triangle vide de la généralisation (héritage) ?",
    choices: [
      "Vers la sous-classe (classe spécialisée)",
      "Vers la super-classe (classe générale : ex. Roman ──▷ Livre)",
      "Indifféremment dans les deux sens"
    ],
    answer: [1],
    explanation: "Le triangle vide pointe toujours vers la classe générale : `Roman ──▷ Livre` (« un Roman est un Livre »). Et rappel du corrigé : l'héritage est une **généralisation**, pas une association !"
  },
  {
    id: "ruml-q1",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Qu'est-ce qu'UML exactement ?",
    choices: [
      "Un langage graphique de modélisation (ni une méthode de gestion de projet, ni un langage de programmation)",
      "Une méthode agile concurrente de Scrum",
      "Un langage de programmation compilé orienté objet"
    ],
    answer: [0],
    explanation: "UML (*Unified Modeling Language*) est uniquement un langage graphique de modélisation permettant de partager une compréhension commune du système."
  },
  {
    id: "ruml-q2",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme de séquence « Envoyer un courriel », quel élément n'est PAS représenté (piège de sur-interprétation) ?",
    choices: [
      "Un serveur de messagerie externe (SMTP) et la livraison effective au destinataire",
      "Le navigateur de l'utilisateur",
      "La vérification des données par le serveur"
    ],
    answer: [0],
    explanation: "Le corrigé officiel souligne ce point clé : le diagramme montre l'enregistrement en base et une confirmation, mais ni serveur de messagerie externe ni livraison effective au destinataire."
  },
  {
    id: "ruml-q3",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'états du **Robot tondeuse**, combien de motifs peuvent déclencher le passage de `Tonte aléatoire` à `Recherche Base` ?",
    choices: [
      "3 motifs indépendants (un seul suffit) : Détection Pluie, Batterie < Seuil Bas, ou Temps de tonte terminé",
      "1 seul motif : les trois conditions doivent être vraies en même temps",
      "Aucun : le robot ne quitte jamais l'état Tonte aléatoire"
    ],
    answer: [0],
    explanation: "Deux flèches mènent à `Recherche Base` : l'événement `Détection Pluie`, et les deux gardes reliées par OU (`[Batterie < Seuil Bas] OU [Temps de tonte terminé]`). Un seul des trois suffit."
  },
  {
    id: "ruml-q4",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », que représentent les rectangles à angles droits `Dossier` et `Dossier scoré` ?",
    choices: [
      "Des objets/données qui circulent entre les étapes, et non des actions humaines",
      "Des acteurs externes au système",
      "Des décisions conditionnelles"
    ],
    answer: [0],
    explanation: "Les actions sont des rectangles aux coins **arrondis** ; les rectangles à angles droits (`Dossier`, `Dossier scoré`) représentent des données/objets qui transitent."
  },
  {
    id: "ruml-q5",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », quel est le rôle du losange sans texte placé juste avant `Refus` ?",
    choices: [
      "C'est un losange de FUSION (rassemble deux chemins alternatifs de refus sans faire de 3e test)",
      "C'est un 3e contrôle de conformité",
      "C'est une synchronisation (join) qui attend que les deux refus arrivent ensemble"
    ],
    answer: [0],
    explanation: "Deux chemins alternatifs y entrent et une seule flèche en sort vers `Refus` : c'est une **fusion (OU)**, aucun test supplémentaire n'y est effectué."
  },
  {
    id: "ruml-q6",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans le diagramme d'activité « Demande de crédit », quelle erreur volontaire figure sur le schéma du sujet ?",
    choices: [
      "La flèche partant de `Score ok?` vers `Refus` porte l'étiquette `OK` au lieu de `[score insuffisant]`",
      "Le client est placé dans le couloir de l'agent régional",
      "Il manque l'état final"
    ],
    answer: [0],
    explanation: "Le corrigé signale explicitement cette erreur du sujet : la branche allant de `Score ok?` vers `Refus` doit être `[score insuffisant]` (et celle vers `Déblocage des fonds`, `[score acceptable]`)."
  },
  {
    id: "ruml-q7",
    theme: "uml",
    file: "revision-uml",
    source: "Révision UML & Corrigé",
    question: "Dans un diagramme d'états-transitions, que représente l'état final (disque noir cerclé) selon le corrigé ?",
    choices: [
      "La fin définitive du cycle représenté (ce n'est pas un simple état de repos comme « Arrêté / chargement »)",
      "Un état où l'objet attend un clic pour redémarrer",
      "Le point de départ du diagramme"
    ],
    answer: [0],
    explanation: "Nuance du corrigé officiel : le disque noir cerclé est la **fin du cycle représenté**, à ne pas confondre avec un état de repos temporaire."
  }
];
