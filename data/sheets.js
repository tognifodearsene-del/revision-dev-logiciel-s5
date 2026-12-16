// Fiches de révision synthétiques (Git & GitHub + Gestion de projet & Agile + Outils d'examen)
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.sheets = {
  git: [
    {
      title: "1. Git vs GitHub & Identité",
      icon: "🌿",
      blocks: [
        { type: "p", text: "**Git** est un système de gestion de versions **distribué** : chacun possède l'historique complet en local et travaille sans connexion." },
        { type: "p", text: "**Git ≠ GitHub** : Git fonctionne sans site web. **GitHub, GitLab et Bitbucket** sont des plateformes d'hébergement de dépôts (qui ajoutent PR, issues, CI/CD)." },
        { type: "code", text: "git config --global user.name \"Camille Martin\"   # tous les dépôts\ngit config --global user.email \"c@univ.fr\"\ngit config user.name \"Camille\"                   # dépôt courant uniquement" }
      ]
    },
    {
      title: "2. Les 3 endroits à distinguer (Piège n°1 au partiel !)",
      icon: "📦",
      blocks: [
        { type: "list", items: [
          "**Copie de travail** (Working Directory) : vos fichiers modifiés sur le disque (`not staged`).",
          "**Index / Zone de transit** (Staging Area) : ce que vous avez sélectionné avec `git add` pour le prochain commit (`Changes to be committed`).",
          "**Historique local** (Repository) : les instantanés validés par `git commit`. *Un commit ne publie rien sur GitHub !*"
        ]},
        { type: "callout", kind: "warn", text: "**Cas classique du cours** : `README.md` contient Salle A → vous écrivez Salle B → `git add README.md` → vous écrivez Salle C sans `git add`. Résultat : `git diff --staged` montre **A → B** (dernier commit → index) ; `git diff` montre **B → C** (index → copie de travail). Un `git commit` n'enregistre que **B**, tandis que **C** reste sur le disque !" },
        { type: "p", text: "**Contenu d'un commit** : instantané des fichiers suivis + commit(s) parent(s) + auteur + committer + dates + message expliquant l'intention." }
      ]
    },
    {
      title: "3. Branches, Merge vs Rebase & Conflits",
      icon: "🔀",
      blocks: [
        { type: "code", text: "git branch feature-A        # crée la branche sans changer de branche\ngit switch feature-A        # bascule sur une branche existante\ngit switch -c feature-B     # crée ET bascule (= git checkout -b)\ngit branch -m nouveau-nom   # renomme la branche courante\ngit branch -d feature-B     # supprime (depuis une AUTRE branche)" },
        { type: "list", items: [
          "**Sens de la fusion** : `git merge X` intègre **X dans la branche courante**. Pour mettre `feature-A` à jour avec `main` distant : rester sur `feature-A` → `git fetch origin` puis `git merge origin/main`.",
          "**Merge vs Rebase** : `merge` réunit les historiques sans réécrire les commits existants. `rebase` rejoue les commits sur une nouvelle base (leurs identifiants changent → **ne pas rebaser une branche déjà partagée**, préférer un commit correctif).",
          "**Deux workflows** : petit groupe = `main` + branches courtes + PR ; **Gitflow** = `develop` (intégration) + `main` (versions publiées).",
          "**Résoudre un conflit** : `git status` → ouvrir le fichier, choisir/fusionner, supprimer `<<<<<<<` / `=======` / `>>>>>>>`, vérifier → `git add fichier` → `git commit` (merge) ou `git rebase --continue`."
        ]}
      ]
    },
    {
      title: "4. Stash, Restore, Reset & Commandes à reconnaître",
      icon: "🧰",
      blocks: [
        { type: "code", text: "git stash push -u           # met de côté (fichiers non suivis inclus)\ngit stash pop               # réapplique le brouillon (conflit possible)\ngit restore --staged f.txt  # retire de l'index SANS perdre les modifs disque\ngit restore f.txt           # ABANDONNE les modifs non préparées !\ngit reset --hard HEAD       # DANGER : perd index + modifs locales suivies" },
        { type: "code", text: "git fetch                   # télécharge SANS fusionner\ngit pull                    # télécharge ET intègre (merge ou rebase)\ngit push -u origin feat     # envoie les commits locaux vers origin\ngit log --oneline           # historique court (git lg = alias éventuel)\ngit tag v1.0                # nomme le commit courant sans le modifier\ngit rm fichier.txt          # supprime le fichier suivi et prépare sa suppression" },
        { type: "p", text: "**Astuce Git Bash** : `history` affiche les commandes saisies dans le terminal ; `git log` affiche les commits." }
      ]
    },
    {
      title: "5. Pull Request, Pre-commit & GitHub Actions (CI)",
      icon: "🛡️",
      blocks: [
        { type: "list", items: [
          "**Pull Request (PR)** : demande de relecture et validation (source `feature-...` → destination `main`), **pas** une fusion automatique.",
          "**Hook `pre-commit`** : s'exécute localement **avant** chaque commit ; peut refuser le commit si un test ou le lint échoue.",
          "**Workflow GitHub Actions** : fichier YAML où la clé `on:` définit le déclencheur (`push`, `pull_request`…). Si un contrôle obligatoire échoue et que la branche est protégée, la fusion de la PR est **bloquée**.",
          "**Revue humaine indispensable** : même avec des tests verts (CI OK), toujours lire le diff ! (Ex: détecter une caution hors périmètre, ou un taux de couverture à 78 % < seuil de 80 %)."
        ]}
      ]
    }
  ],
  gestion: [
    {
      title: "1. Projet, Cadrage & Fondements",
      icon: "🎯",
      blocks: [
        { type: "p", text: "Un **projet** est **temporaire** : début, fin, résultat précis à livrer avec des ressources limitées. *(Créer un service de réservation = projet ; traiter les réservations chaque jour = activité courante.)*" },
        { type: "list", items: [
          "**Pourquoi lancer un projet ?** Résoudre un problème, saisir une occasion ou améliorer un service.",
          "**1re étape — le Cadrage** : préciser besoin, objectif, périmètre (inclus/exclu) et contraintes avant de concevoir.",
          "**Deux fondements** : **Division du travail** (répartir les tâches) et **Planification** (ordre & délais).",
          "**Gantt vs PERT** : le **Gantt** situe les tâches et leurs dates sur un calendrier ; le réseau **PERT** montre leurs **dépendances**."
        ]}
      ]
    },
    {
      title: "2. Cycle en V vs Agile (Scrum & Kanban)",
      icon: "⚡",
      blocks: [
        { type: "list", items: [
          "**Cycle en V (traditionnel, séquentiel)** : spécification et conception en amont, puis phases de tests correspondantes en aval.",
          "**Agile** : famille d'approches guidée par le **Manifeste Agile** (**4 valeurs**, **12 principes**). Livrer par petits morceaux, recueillir des retours et ajuster (pour éviter de découvrir trop tard que le produit ne répond plus au besoin).",
          "**Scrum** : cycles fixes appelés **Sprints** (règle : **1 mois maximum**, typiquement **2 à 4 semaines**). Équipe recommandée : **5 à 9 personnes**.",
          "**Kanban** : **flux continu** sans sprint obligatoire ; on limite le travail en cours (**limite WIP**) et on aide à terminer une tâche avant d'en tirer une nouvelle."
        ]}
      ]
    },
    {
      title: "3. Scrum : 3 Responsabilités & 4 Rendez-vous",
      icon: "🔄",
      blocks: [
        { type: "list", items: [
          "**Product Owner (PO)** : clarifie les besoins et **ordonne le Product Backlog** selon la valeur. Ne distribue pas les tâches individuelles.",
          "**Scrum Master (SM)** : garant de la méthode Scrum, aide l'équipe et lève les obstacles. Ne décide pas à la place du PO ou des devs.",
          "**Développeurs** : sélectionnent ce qui est réalisable et organisent le travail. Toute l'équipe définit ensemble l'objectif du sprint."
        ]},
        { type: "table", headers: ["Rendez-vous", "Quand / Durée", "Question clé & Résultat"], rows: [
          ["1. Sprint Planning", "Début du sprint", "Que vise-t-on ? → Objectif du sprint + Sprint Backlog"],
          ["2. Daily Scrum", "Chaque jour (15 min)", "Que doit-on ajuster aujourd'hui ? (Pas un rapport au chef !)" ],
          ["3. Sprint Review", "Fin du sprint", "Le produit répond-il au besoin ? → Démo aux parties prenantes"],
          ["4. Rétrospective", "Tout fin du sprint", "Comment mieux travailler ? → 1 amélioration d'équipe concrète"]
        ]},
        { type: "callout", kind: "tip", text: "**Mémo express** : **Review = Produit** (démo/utilisateurs) | **Rétrospective = Équipe** (méthode/pratiques de travail)." }
      ]
    },
    {
      title: "4. Besoin & Valeur : User Story, KPI et ROI",
      icon: "📊",
      blocks: [
        { type: "list", items: [
          "**User Story** : *« En tant que [qui], je veux [quoi] afin de [pourquoi] »*. Besoin utilisateur (≠ tâche technique comme « Créer une table SQL »).",
          "**KPI** (*Key Performance Indicator*) : indicateur clé mesurant la progression vers un objectif (ex: délai moyen de réponse).",
          "**ROI** (*Return On Investment*) : `(Gains − Coût) / Coût`. Exemple : coût 1 000 €, économies 1 300 € ⇒ `(1 300 − 1 000) / 1 000 = 30 %`."
        ]}
      ]
    },
    {
      title: "5. Les 4 Outils Clés du Partiel S5 (RACI, MoSCoW, Eisenhower, Risque/Incident)",
      icon: "🎯",
      blocks: [
        { type: "list", items: [
          "**RACI** : **R** = Responsible (réalise), **A** = Accountable (**répond de la décision finale**, unique !), **C** = Consulted (consulté), **I** = Informed (informé).",
          "**MoSCoW** : **M**ust have (indispensable pour que la V1 réussisse), **S**hould have (important mais contournable), **C**ould have (bonus), **W**on't have this time (exclu cette fois).",
          "**Matrice d'Eisenhower** : croise **Urgent** × **Important**. Ex : accès bloqué 1h avant la démo = **Urgent et Important** (à faire tout de suite).",
          "**Incident vs Risque** : un **risque** est incertain et futur ; un **incident** est un problème déjà survenu et constaté aujourd'hui !"
        ]}
      ]
    }
  ]
};
