// Banque complète de QCM issus de tous les supports de révision (Partiel blanc S5, Contrôle Git, QCM Agile & Aide-mémoire UML)
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.qcm = [
  // =========================================================================
  // PARTIEL BLANC S5 — GIT & GITHUB (Q1 à Q8)
  // =========================================================================
  {
    id: "s5-q1",
    theme: "git",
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
    source: "Partiel blanc S5",
    question: "Quelle commande envoie les commits locaux vers le dépôt distant ?",
    choices: ["git pull", "git add", "git push"],
    answer: [2],
    explanation: "`git push` envoie les commits locaux vers le dépôt distant (`origin`). `git pull` fait l'inverse (récupère + intègre), et `git add` prépare localement dans l'index."
  },
  {
    id: "s5-q6",
    theme: "git",
    source: "Partiel blanc S5",
    question: "Quel outil Git met un brouillon de côté sans créer de commit sur la branche ?",
    choices: ["git stash", "git log", "git diff"],
    answer: [0],
    explanation: "`git stash` (ou `git stash push -u` pour inclure les fichiers non suivis) met de côté les modifications locales non commitées afin de nettoyer la copie de travail (ex. avant un pull ou changement de branche)."
  },
  {
    id: "s5-q7",
    theme: "git",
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
  // CONTRÔLE GIT (git_controle.odt — 10 QCM)
  // =========================================================================
  {
    id: "git-q1",
    theme: "git",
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
    source: "Contrôle Git",
    question: "Une Pull Request (PR) sert à :",
    choices: [
      "Supprimer une branche",
      "Proposer des modifications pour relecture et validation",
      "Lancer automatiquement un workflow"
    ],
    answer: [1],
    explanation: "Une PR est avant tout une demande de relecture et de validation avant d'intégrer une branche dans une autre (souvent `main`). Elle peut déclencher un workflow CI en bonus, mais son but premier est la revue."
  },
  {
    id: "git-q4",
    theme: "git",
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
    source: "Contrôle Git",
    question: "Les hooks `pre-commit` s’exécutent :",
    choices: [
      "Avant chaque commit",
      "Après chaque commit",
      "Avant chaque merge"
    ],
    answer: [0],
    explanation: "Un hook `pre-commit` s'exécute localement avant que le commit soit validé. Si le contrôle (lint, formatage, test rapide) échoue, le commit est refusé."
  },
  {
    id: "git-q6",
    theme: "git",
    source: "Contrôle Git",
    question: "Si un workflow GitHub Actions (mode entreprise) échoue :",
    choices: [
      "La PR ne peut pas être mergée si les règles de protection de branche sont activées",
      "Le code est quand même intégré automatiquement",
      "Rien ne se passe"
    ],
    answer: [0],
    explanation: "Lorsque des règles de protection de branche (branch protection rules) exigent la réussite des contrôles CI, un échec du workflow bloque la fusion de la PR."
  },
  {
    id: "git-q7",
    theme: "git",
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
    source: "Contrôle Git",
    question: "Pour supprimer un fichier tout en le retirant du suivi Git (et préparer sa suppression pour le commit), on utilise :",
    choices: [
      "rm fichier.txt",
      "git rm fichier.txt",
      "git reset fichier.txt"
    ],
    answer: [1],
    explanation: "`git rm fichier.txt` supprime le fichier sur le disque ET prépare sa suppression dans l'index pour le prochain commit. `rm` seul ne met pas à jour l'index."
  },
  {
    id: "git-q9",
    theme: "git",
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
    source: "Contrôle Git",
    question: "Que fait `git reset --hard` (ex: `git reset --hard HEAD`) ?",
    choices: [
      "Supprime définitivement les modifications locales non commitées (index et fichiers suivis)",
      "Sauvegarde les fichiers dans le stash",
      "Fait un merge automatique"
    ],
    answer: [0],
    explanation: "Attention ! `git reset --hard HEAD` réinitialise l'index ET les fichiers suivis au dernier commit : les modifications locales sont définitivement perdues. Ce n'est pas une sauvegarde."
  },

  // =========================================================================
  // PARTIEL BLANC S5 — GESTION DE PROJET (Q9 à Q20)
  // =========================================================================
  {
    id: "s5-q9",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Qui ordonne le backlog produit selon la valeur pour la bibliothèque ?",
    choices: [
      "Le Scrum Master",
      "Le Product Owner",
      "Le dernier auteur de la PR"
    ],
    answer: [1],
    explanation: "Le Product Owner (PO) est responsable de la valeur du produit : il clarifie les besoins et ordonne (priorise) le Product Backlog."
  },
  {
    id: "s5-q10",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Dans une matrice RACI, quelle lettre désigne la personne qui répond de la décision finale (Approbateur / Accountable) ?",
    choices: ["R", "C", "A"],
    answer: [2],
    explanation: "RACI = **R**esponsible (Réalise), **A**ccountable (Approuve / décide en dernier ressort, une seule personne), **C**onsulted (Consulté avant décision), **I**nformed (Informé). Piège classique : R fait le travail, A porte la responsabilité finale !"
  },
  {
    id: "s5-q11",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Quelle proposition est une User Story ?",
    choices: [
      "Comme étudiant, je veux consulter ma demande pour savoir si je dispose de la salle.",
      "Ajouter une colonne statut dans la base.",
      "Créer une branche pour la consultation."
    ],
    answer: [0],
    explanation: "Une User Story suit la structure « En tant que / Comme [qui], je veux [quoi] afin de / pour [pourquoi] ». Elle exprime un besoin métier du point de vue utilisateur, pas une tâche technique."
  },
  {
    id: "s5-q12",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Que montre principalement un diagramme de Gantt ?",
    choices: [
      "Les responsabilités de validation",
      "Les tâches et leurs dates sur un calendrier",
      "Les états possibles d’une demande"
    ],
    answer: [1],
    explanation: "Le Gantt situe les tâches dans le temps (dates de début/fin, durées sur un calendrier). Le réseau PERT met l'accent sur les dépendances entre tâches."
  },
  {
    id: "s5-q13",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "La démo dépend d’une validation. Selon le planning, elle ne peut commencer qu’après cette validation. Que représente ce lien ?",
    choices: ["Un rôle", "Un incident", "Une dépendance"],
    answer: [2],
    explanation: "Le fait qu'une tâche B ne puisse commencer qu'après la fin d'une tâche A est une **dépendance** (lien d'antériorité dans la planification / PERT / Gantt)."
  },
  {
    id: "s5-q14",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Mercredi, l’accès nécessaire à la répétition est déjà bloqué. Comment qualifier ce blocage constaté ?",
    choices: ["Un incident", "Un risque futur", "Une hypothèse de départ"],
    answer: [0],
    explanation: "Un **risque** est un événement incertain qui *pourrait* arriver dans le futur. Dès qu'il survient et est constaté aujourd'hui, c'est un **incident** (ou problème avéré) à traiter."
  },
  {
    id: "s5-q15",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Sans contrôle des doubles réservations, la V1 manque son objectif. Quelle priorité MoSCoW lui attribuer ?",
    choices: ["Could have", "Must have", "Won’t have this time"],
    answer: [1],
    explanation: "MoSCoW : **Must have** (indispensable sans quoi le projet échoue), **Should have** (important mais non bloquant), **Could have** (confort/bonus), **Won’t have this time** (exclu de cette version)."
  },
  {
    id: "s5-q16",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "La démo a lieu dans une heure et son accès est bloqué. Selon la matrice d’Eisenhower, débloquer l’accès est…",
    choices: [
      "important mais non urgent",
      "urgent mais peu important",
      "urgent et important"
    ],
    answer: [2],
    explanation: "Échéance imminente (1 heure → **urgent**) + impact direct sur la réussite de la démo (**important**) ⇒ quadrant 1 : **urgent et important** (à faire immédiatement)."
  },
  {
    id: "s5-q17",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Que cherche-t-on à décider au Sprint Planning ?",
    choices: [
      "L’objectif du sprint et le travail envisagé",
      "Les améliorations de méthode après le sprint",
      "La note finale du projet"
    ],
    answer: [0],
    explanation: "Au Sprint Planning, l'équipe Scrum définit l'objectif du sprint et les développeurs construisent le Sprint Backlog (éléments retenus + plan de réalisation). Les améliorations de méthode se décident en Rétrospective."
  },
  {
    id: "s5-q18",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "Pendant quelle rencontre montre-t-on le résultat aux utilisateurs / parties prenantes pour discuter de la suite ?",
    choices: ["Rétrospective", "Sprint Planning", "Sprint Review"],
    answer: [2],
    explanation: "Mémo imparable : **Sprint Review = Produit** (démo du travail terminé aux parties prenantes et recueil de retours). **Rétrospective = Équipe** (comment mieux travailler ensemble)."
  },
  {
    id: "s5-q19",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "L’équipe veut comprendre pourquoi ses PR sont trop grandes et changer sa pratique. Quel moment convient ?",
    choices: ["Sprint Review", "Rétrospective", "Lancement de la release"],
    answer: [1],
    explanation: "La **Rétrospective** permet à l'équipe d'examiner son propre fonctionnement (processus, outils, pratiques de PR) et de choisir une amélioration concrète pour le sprint suivant."
  },
  {
    id: "s5-q20",
    theme: "gestion",
    source: "Partiel blanc S5",
    question: "En Kanban, la limite de deux cartes en revue (WIP limit = 2) est atteinte. Quelle action respecte cette limite ?",
    choices: [
      "Aider à terminer une revue avant d’en tirer une autre",
      "Commencer une troisième revue si elle est petite",
      "Déclarer une carte terminée sans la relire"
    ],
    answer: [0],
    explanation: "Le principe fondamental de Kanban est de limiter le travail en cours (WIP) : quand une colonne est pleine, on n'y ajoute rien (même « petit ») et on ne triche pas sur la qualité — on aide à débloquer et finir ce qui est en cours !"
  },

  // =========================================================================
  // QCM GESTION DE PROJET AGILE (QCM_Gestion_de_Projet_Agile.docx — 21 QCM)
  // =========================================================================
  {
    id: "ag-q1",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quel est le document de référence des méthodes agiles ?",
    choices: ["Le manifeste Agile", "Le guide Scrum", "Le cahier des charges", "Le PMBOK"],
    answer: [0],
    explanation: "Le **Manifeste Agile** (2001) est le texte fondateur commun à toutes les méthodes agiles (4 valeurs, 12 principes). Le Guide Scrum ne concerne que Scrum."
  },
  {
    id: "ag-q2",
    theme: "gestion",
    source: "QCM Agile",
    multi: true,
    question: "Quel(s) outil(s) sont classiquement dédiés au suivi visuel des tâches dans un projet Agile (tableaux Kanban / Scrum) ?",
    choices: ["Trello", "Jira", "Notion", "Excel"],
    answer: [0, 1],
    explanation: "**Trello** (tableaux Kanban simples) et **Jira** (outil de référence Scrum/Kanban en entreprise) sont les deux grands classiques cités en cours. Notion peut aussi servir d'espace projet, mais Excel est un tableur non dédié Agile."
  },
  {
    id: "ag-q3",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quel est le nom du cycle de développement en Scrum ?",
    choices: ["Sprint", "Itération", "Phase", "Prototype"],
    answer: [0],
    explanation: "En Scrum, le travail est organisé en cycles courts de durée fixe appelés **Sprints** (1 mois maximum, typiquement 2 à 4 semaines)."
  },
  {
    id: "ag-q4",
    theme: "gestion",
    source: "QCM Agile",
    question: "Combien de principes fondateurs contient le Manifeste Agile ?",
    choices: ["4", "8", "12", "10"],
    answer: [2],
    explanation: "Ne confondez pas les deux chiffres du Manifeste Agile : **4 valeurs** et **12 principes** !"
  },
  {
    id: "ag-q5",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelles sont les trois responsabilités / entités principales de Scrum ?",
    choices: [
      "Product Owner, Scrum Master, Équipe de développement",
      "Client, Manager, Développeur",
      "Chef de projet, Testeur, Architecte",
      "Product Manager, UX Designer, Développeur"
    ],
    answer: [0],
    explanation: "L'équipe Scrum réunit 3 responsabilités : le **Product Owner** (priorités produit), le **Scrum Master** (cadre Scrum et obstacles) et les **Développeurs** (réalisation). Il n'y a pas de « chef de projet » dans Scrum."
  },
  {
    id: "ag-q6",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quand le Sprint Backlog est-il créé ?",
    choices: [
      "Pendant la rétrospective",
      "Pendant le Sprint Planning",
      "Pendant le daily meeting",
      "À la fin du sprint"
    ],
    answer: [1],
    explanation: "Le **Sprint Backlog** (objectif du sprint + éléments retenus du Product Backlog + plan de réalisation) est établi lors du **Sprint Planning** au début du sprint."
  },
  {
    id: "ag-q7",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle est la durée typique (et maximale) d’un Daily Scrum / daily stand-up ?",
    choices: ["5 minutes", "10 minutes", "15 minutes", "30 minutes"],
    answer: [2],
    explanation: "Le Daily Scrum dure **15 minutes** chaque jour ouvré. Il sert aux développeurs à inspecter leur progression vers l'objectif du sprint et adapter leur plan du jour."
  },
  {
    id: "ag-q8",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle est la taille recommandée pour une équipe Scrum ?",
    choices: ["3 à 5 personnes", "5 à 9 personnes", "10 à 15 personnes", "15 à 20 personnes"],
    answer: [1],
    explanation: "La fourchette classique recommandée en cours est **5 à 9 personnes** (le Guide Scrum indique une petite équipe autonome de 10 personnes ou moins pour rester agile et fluide en communication)."
  },
  {
    id: "ag-q9",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qui fixe les engagements sur ce qui est réalisable durant le sprint ?",
    choices: ["Le Product Owner", "Le Scrum Master", "L’équipe de développement", "Le client"],
    answer: [2],
    explanation: "Ce sont les **développeurs** qui évaluent ce qu'ils peuvent raisonnablement accomplir pendant le sprint (ni le PO ni le SM ne leur impose un volume). Toute l'équipe Scrum s'accorde ensuite sur l'objectif du sprint."
  },
  {
    id: "ag-q10",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle méthode N'est PAS une méthode agile ?",
    choices: ["Scrum", "Kanban", "Cycle en V", "XP (Extreme Programming)"],
    answer: [2],
    explanation: "Le **Cycle en V** est une approche traditionnelle séquentielle (spécification et conception en amont, puis phases de tests correspondantes en aval). Scrum, Kanban et XP sont des approches agiles."
  },
  {
    id: "ag-q11",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quel est le rôle principal du Product Owner ?",
    choices: [
      "Tester les fonctionnalités développées",
      "Définir les besoins et prioriser le backlog",
      "Organiser les sprints",
      "Manager les développeurs"
    ],
    answer: [1],
    explanation: "Le PO représente la voix du besoin métier : il clarifie les besoins et ordonne le Product Backlog par valeur. Il ne distribue pas les tâches et ne manage pas hiérarchiquement les développeurs."
  },
  {
    id: "ag-q12",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qu’est-ce que le Product Backlog ?",
    choices: [
      "La liste des tâches terminées",
      "La liste ordonnée des besoins à réaliser pour améliorer le produit",
      "Un rapport de fin de sprint",
      "Un document de conception"
    ],
    answer: [1],
    explanation: "Le Product Backlog est la liste unique et ordonnée par priorité de tout ce qu'il reste à faire pour améliorer le produit."
  },
  {
    id: "ag-q13",
    theme: "gestion",
    source: "QCM Agile",
    question: "Qui ordonne le Product Backlog ?",
    choices: ["Le Scrum Master", "Le Product Owner", "Le client", "Le chef de projet"],
    answer: [1],
    explanation: "Seul le **Product Owner** est responsable de l'ordre (la priorisation) du Product Backlog, même s'il recueille les avis du client et de l'équipe."
  },
  {
    id: "ag-q14",
    theme: "gestion",
    source: "QCM Agile",
    question: "Que signifie l’acronyme « KPI » ?",
    choices: [
      "Key Performance Indicator",
      "Knowledge Process Index",
      "Key Project Item",
      "Known Project Indicator"
    ],
    answer: [0],
    explanation: "**KPI = Key Performance Indicator** (Indicateur clé de performance). Il mesure concrètement l'avancement vers un objectif (ex: délai moyen de réponse à une demande)."
  },
  {
    id: "ag-q15",
    theme: "gestion",
    source: "QCM Agile",
    question: "Que signifie l’acronyme « ROI » ?",
    choices: [
      "Return On Investment",
      "Rate Of Innovation",
      "Return Of Interest",
      "Risk Of Implementation"
    ],
    answer: [0],
    explanation: "**ROI = Return On Investment** (Retour sur investissement). Formule : `(Gains − Coût) / Coût`. Exemple du cours : `(1 300 − 1 000) / 1 000 = 30 %`."
  },
  {
    id: "ag-q16",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle méthode agile repose sur un flux continu de tâches sans sprint obligatoire ?",
    choices: ["Scrum", "Kanban", "XP", "SAFe"],
    answer: [1],
    explanation: "**Kanban** organise un flux tiré continu avec une limite de travail en cours (WIP limit) : on prend la tâche suivante dès qu'une place se libère, sans besoin de sprints."
  },
  {
    id: "ag-q17",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle réunion Scrum sert à planifier le contenu et l’objectif du sprint ?",
    choices: ["Sprint Planning", "Daily stand-up", "Sprint Review", "Backlog grooming"],
    answer: [0],
    explanation: "Le **Sprint Planning** ouvre le sprint : on fixe l'objectif du sprint, les éléments sélectionnés et le plan de travail."
  },
  {
    id: "ag-q18",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle réunion Scrum permet de présenter le travail terminé aux parties prenantes ?",
    choices: ["Sprint Review", "Sprint Retrospective", "Daily meeting", "Grooming"],
    answer: [0],
    explanation: "La **Sprint Review** (revue de sprint) présente l'incrément terminé aux parties prenantes afin de recueillir leurs retours et adapter le Product Backlog."
  },
  {
    id: "ag-q19",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle approche traditionnelle de gestion de projet est séquentielle ?",
    choices: ["Cycle en V", "Scrum", "Kanban", "Lean"],
    answer: [0],
    explanation: "Le **Cycle en V** enchaîne des phases séquentielles (analyse, conception descendante, développement, puis phases de validation/tests remontantes)."
  },
  {
    id: "ag-q20",
    theme: "gestion",
    source: "QCM Agile",
    question: "Quelle est la première étape d’un projet classique ?",
    choices: ["Exécution", "Conception", "Cadrage", "Clôture"],
    answer: [2],
    explanation: "Avant même de concevoir une solution, la première étape est toujours le **cadrage** : préciser le besoin, l'objectif, le périmètre (ce qui est inclus/exclu) et les contraintes."
  },
  {
    id: "ag-q21",
    theme: "gestion",
    source: "QCM Agile",
    question: "Dans Scrum, combien de temps dure typiquement un sprint ?",
    choices: ["1 jour", "1 semaine", "2 à 4 semaines", "3 mois"],
    answer: [2],
    explanation: "La durée typique d'un sprint est de **2 à 4 semaines**. La règle du Guide Scrum fixe le plafond à **1 mois maximum** (un sprint d'1 semaine est donc légal, mais « 2 à 4 semaines » est la durée typique attendue)."
  },

  // =========================================================================
  // UML — QCM DE MAÎTRISE (basés sur Aide-mémoire PDF & Corrigé UML)
  // =========================================================================
  {
    id: "uml-q1",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, dans quel sens pointe la flèche `«include»` ?",
    choices: [
      "Du comportement inclus vers le cas de base",
      "Du cas de base vers le comportement nécessaire qu’il inclut",
      "De l’acteur vers le système"
    ],
    answer: [1],
    explanation: "`«include»` : **Base ──► Inclus**. Le cas de base inclut obligatoirement le sous-comportement (ex: « Passer commande » ──`«include»`──► « S’authentifier »)."
  },
  {
    id: "uml-q2",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, dans quel sens pointe la flèche `«extend»` ?",
    choices: [
      "Du cas de base vers le comportement optionnel",
      "Du comportement supplémentaire (optionnel) vers le cas de base",
      "Entre deux acteurs uniquement"
    ],
    answer: [1],
    explanation: "Piège très fréquent ! `«extend»` pointe **à l'inverse** de `«include»` : **Extension ──► Base**. Le cas de base peut fonctionner seul ; l'extension vient s'y greffer sous condition."
  },
  {
    id: "uml-q3",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de cas d’utilisation, que signifie un trait plein entre un acteur et un cas ?",
    choices: [
      "Un ordre chronologique d’exécution",
      "Une simple participation de l’acteur à ce cas, sans notion d’ordre",
      "Une relation d’héritage"
    ],
    answer: [1],
    explanation: "Un trait d'association entre un acteur et une ellipse indique uniquement que cet acteur participe au cas d'utilisation. Un diagramme de cas d'utilisation ne décrit PAS un ordre d'étapes !"
  },
  {
    id: "uml-q4",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, quelle différence sépare le losange de la barre noire épaisse ?",
    choices: [
      "Losange = OU (décision / fusion) ; Barre noire = ET (parallélisme fork / synchronisation join)",
      "Losange = ET (parallélisme) ; Barre noire = OU (choix exclusif)",
      "Ils sont interchangeables en UML"
    ],
    answer: [0],
    explanation: "Règle d'or pour le partiel : **Losange = OU** (1 seule branche choisie selon une garde, ou 1 seule branche entrante suffit pour continuer). **Barre noire = ET** (fork lance toutes les branches en parallèle ; join attend toutes les branches)."
  },
  {
    id: "uml-q5",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, que fait un losange de FUSION (plusieurs entrées, une sortie) ?",
    choices: [
      "Il bloque tant que toutes les branches entrantes ne sont pas arrivées",
      "Il réunit des chemins alternatifs : une seule branche entrante suffit pour continuer",
      "Il effectue un nouveau test conditionnel"
    ],
    answer: [1],
    explanation: "Un losange de **fusion** rassemble des chemins alternatifs (OU) sans effectuer de contrôle et sans attendre les autres branches (contrairement au `join` en barre noire qui attend toutes les branches)."
  },
  {
    id: "uml-q6",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Comment lit-on l’étiquette d’une transition dans un diagramme d’états-transitions : `retour [réservation en attente] / notifier le lecteur` ?",
    choices: [
      "action [événement] / garde",
      "événement [garde] / effet (action)",
      "état [transition] / objet"
    ],
    answer: [1],
    explanation: "Syntaxe universelle : **`événement [garde] / action`**. Ici, l'événement `retour` déclenche la transition SI la garde `[réservation en attente]` est vraie, et exécute l'effet `/ notifier le lecteur`."
  },
  {
    id: "uml-q7",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’états-transitions, laquelle de ces formulations désigne un ÉTAT (et non une action) ?",
    choices: ["Prêter le livre", "En prêt", "Vérifier le créneau"],
    answer: [1],
    explanation: "Un **état** est une situation qui dure dans le temps (« En prêt », « En attente », « Confirmée »). « Prêter » ou « Vérifier » sont des **actions** (verbes d'action, typiques d'un diagramme d'activité)."
  },
  {
    id: "uml-q8",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes, que représente un losange NOIR côté « tout » (ex. Commande ◆── LigneCommande) ?",
    choices: [
      "Une agrégation partagée : les parties survivent indépendamment",
      "Une composition : les parties encore rattachées disparaissent avec le tout",
      "Une généralisation (héritage)"
    ],
    answer: [1],
    explanation: "**Losange noir = Composition** (lien fort : le cycle de vie des parties dépend du tout). **Losange blanc = Agrégation** (lien faible : les parties peuvent exister indépendamment). **Triangle vide = Héritage**."
  },
  {
    id: "uml-q9",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de classes : `Client [1] ──── [0..*] Commande`. Comment lire cette multiplicité ?",
    choices: [
      "Une Commande peut avoir 0 ou plusieurs Clients, et un Client a exactement 1 Commande",
      "Un Client peut avoir 0, 1 ou plusieurs Commandes ; chaque Commande appartient à exactement 1 Client",
      "Il y a exactement 1 Client dans toute la base de données"
    ],
    answer: [1],
    explanation: "Règle UML : pour **UN** objet à une extrémité, on lit le nombre écrit **à l'autre bout** ! Pour 1 `Client` → `0..*` `Commande`. Pour 1 `Commande` → `1` `Client`."
  },
  {
    id: "uml-q10",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Quelle différence fondamentale existe entre un diagramme de classes et un diagramme d’objets ?",
    choices: [
      "Le diagramme de classes donne la règle générale (types/attributs) ; le diagramme d’objets montre des instances concrètes soulignées (`l1 : Livre`) avec des valeurs à un instant précis",
      "Le diagramme de classes sert uniquement au code Java ; le diagramme d’objets sert aux bases SQL",
      "Le diagramme d’objets montre le temps qui passe avec des lignes de vie"
    ],
    answer: [0],
    explanation: "Classe = modèle / règle générale (`Livre`, `titre : Texte`). Objet = exemple concret à un instant t, reconnaissable à son **nom souligné** (`l1 : Livre`) et ses **valeurs concrètes** (`titre = \"Dune\"`)."
  },
  {
    id: "uml-q11",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, comment reconnaît-on un appel SYNCHRONE ?",
    choices: [
      "Flèche en pointillés",
      "Trait plein et pointe triangulaire PLEINE (l’appelant attend la fin de l’appel)",
      "Trait plein et pointe OUVERTE (l’émetteur continue sans attendre)"
    ],
    answer: [1],
    explanation: "Séquence — les 3 flèches à connaître par cœur :\n• Trait plein + **pointe pleine** = appel synchrone (bloquant)\n• Trait plein + **pointe ouverte** = message asynchrone (non bloquant)\n• **Pointillés** = retour / réponse."
  },
  {
    id: "uml-q12",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme de séquence, à quoi sert le cadre nommé `alt` séparé par une ligne pointillée horizontale ?",
    choices: [
      "À répéter une boucle tant qu’une condition est vraie",
      "À représenter des scénarios alternatifs exclusifs selon des gardes [condition]",
      "À exécuter deux participants en parallèle"
    ],
    answer: [1],
    explanation: "Le fragment combiné **`alt`** découpe une zone en **alternatives exclusives** (ex: `[Données ok]` vs `[Erreur données]`) : une seule branche s'exécute."
  },
  {
    id: "uml-q13",
    theme: "uml",
    source: "Corrigé UML",
    question: "Quel diagramme UML choisir pour montrer QUI appelle QUI, dans quel ordre et QUI répond ?",
    choices: [
      "Diagramme d’activité",
      "Diagramme de séquence",
      "Diagramme de cas d’utilisation"
    ],
    answer: [1],
    explanation: "Le **diagramme de séquence** montre les échanges de messages entre participants au fil du temps (de haut en bas). Pour montrer les étapes d'un processus métier avec décisions et couloirs, on préfère le diagramme d'activité."
  },
  {
    id: "uml-q14",
    theme: "uml",
    source: "Corrigé UML",
    question: "Quel diagramme UML choisir pour suivre le cycle de vie d’UN MÊME objet (ex : une Demande ou un Robot tondeuse) au fil des événements ?",
    choices: [
      "Diagramme d’états-transitions",
      "Diagramme de classes",
      "Diagramme de cas d’utilisation"
    ],
    answer: [0],
    explanation: "Le **diagramme d'états-transitions** répond à la question : « Que devient un même objet au fil du temps et selon quels événements change-t-il d'état ? »"
  },
  {
    id: "uml-q15",
    theme: "uml",
    source: "Corrigé UML",
    question: "Dans un diagramme de classes, vers où pointe le triangle vide de la généralisation (héritage) ?",
    choices: [
      "Vers la sous-classe (classe spécialisée)",
      "Vers la super-classe (classe générale : ex. Roman ──▷ Livre)",
      "Indifféremment dans les deux sens"
    ],
    answer: [1],
    explanation: "Le triangle vide pointe toujours vers la **classe générale** : `Roman ──▷ Livre` se lit « un Roman EST UN Livre »."
  },
  {
    id: "uml-q16",
    theme: "uml",
    source: "Aide-mémoire UML",
    question: "Dans un diagramme d’activité, que signifie un cercle contenant une croix (⊗) par opposition à un disque noir cerclé (◉) ?",
    choices: [
      "Le cercle avec croix termine uniquement le flux qui l’atteint ; le disque cerclé met fin à toute l’activité",
      "Le cercle avec croix signifie une erreur système fatale",
      "Ils signifient exactement la même chose"
    ],
    answer: [0],
    explanation: "Détail précieux du corrigé officiel : le **disque noir cerclé** (nœud final d'activité) arrête l'activité entière ; le **cercle avec une croix** (fin de flux) termine seulement le flux courant."
  }
];
