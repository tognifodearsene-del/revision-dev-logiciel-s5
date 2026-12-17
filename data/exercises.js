// Exercices pratiques interactifs par domaine (Git, Gestion de projet & Agile, UML)
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.exercises = {
  // =========================================================================
  // DOMAINE 1 : EXERCICES PRATIQUES GIT & GITHUB
  // =========================================================================
  git: {
    ordering: [
      {
        id: "ex-git-ord-pr",
        source: "git_controle.odt & Fiche_revision_Git.docx",
        title: "Mission 1 — Du dépôt distant jusqu'à la Pull Request",
        prompt: "Clique sur les 6 étapes dans le BON ordre pour contribuer proprement sur le dépôt `Controle_SD_2025` (comme dans l'exercice pratique du contrôle) :",
        steps: [
          "git clone https://github.com/glegoffUniv/Controle_SD_2025 && cd Controle_SD_2025",
          "git switch -c feature-prenom_nom",
          "Créer et remplir le fichier prenom_nom.txt",
          "git add prenom_nom.txt",
          "git commit -m \"Add prenom_nom.txt\"",
          "git push -u origin feature-prenom_nom puis ouvrir une PR vers main"
        ],
        explanation: "On clone d'abord, puis on isole son travail sur une nouvelle branche AVANT de modifier/commiter, puis `add → commit → push`, et enfin on ouvre la PR (source `feature-...` → destination `main`)."
      },
      {
        id: "ex-git-ord-update",
        source: "Fiche_revision_Git.docx",
        title: "Mission 2 — Mettre à jour `feature-A` avec les nouveautés de `main` distant",
        prompt: "Tu travailles sur `feature-A` et des collègues ont mergé du code sur `main` distant. Remets dans l'ordre les 4 étapes pour intégrer `origin/main` dans `feature-A` :",
        steps: [
          "Vérifier qu'on est bien placé sur la branche feature-A (git status)",
          "git fetch origin (télécharger les nouveautés sans fusionner)",
          "git merge origin/main (intégrer origin/main dans la branche courante feature-A)",
          "Vérifier les tests / résoudre d'éventuels conflits"
        ],
        explanation: "Règle d'or : `git merge X` intègre toujours `X` DANS la branche courante. On reste donc sur `feature-A`, on `fetch` d'abord, puis on `merge origin/main`."
      },
      {
        id: "ex-git-ord-conflict",
        source: "Fiche_revision_Git.docx & git_controle.odt",
        title: "Mission 3 — Résoudre un conflit de fusion (`git merge`) en 5 étapes",
        prompt: "Un conflit éclate pendant un `git merge`. Remets dans l'ordre exact les 5 étapes pour le résoudre proprement :",
        steps: [
          "Exécuter git status pour repérer le ou les fichiers en conflit",
          "Ouvrir le fichier, comparer les versions entre <<<<<<<, ======= et >>>>>>> et garder le résultat voulu",
          "Supprimer tous les marqueurs de conflit et vérifier (relecture / tests)",
          "Exécuter git add <fichier> pour marquer le conflit comme résolu",
          "Exécuter git commit pour finaliser la fusion"
        ],
        explanation: "Sans retirer les marqueurs `<<<<<<<` / `=======` / `>>>>>>>`, le code est cassé ! Et pour un `rebase`, la dernière commande serait `git rebase --continue` au lieu de `git commit`."
      }
    ],
    audits: [
      {
        id: "ex-git-aud-1",
        source: "Fiche_revision_Git.docx",
        title: "Audit 1 — Lire un conflit Git sur `regles.md`",
        code: "<<<<<<< HEAD\nStatut initial : En attente\n=======\nStatut initial : Confirmée\n>>>>>>> origin/main",
        question: "Tu résous ce conflit pour SallesCampus (où une demande démarre « En attente »). Que doit contenir exactement le fichier avant de lancer `git add regles.md` ?",
        choices: [
          "Les lignes `<<<<<<< HEAD` et `Statut initial : En attente` pour indiquer à Git la branche conservée",
          "Uniquement `Statut initial : En attente`, en ayant supprimé les trois marqueurs `<<<<<<<`, `=======` et `>>>>>>>`",
          "Les deux lignes séparées par `=======` afin que `git commit` finalise l'arbitrage",
          "Uniquement `Statut initial : Confirmée` suivi d'un `git restore --staged regles.md`"
        ],
        answer: 1,
        explanation: "Il faut conserver le contenu métier voulu (`Statut initial : En attente`) ET supprimer intégralement les marqueurs `<<<<<<<`, `=======`, `>>>>>>>`, puis exécuter `git add` et `git commit`."
      },
      {
        id: "ex-git-aud-2",
        source: "Fiche_revision_Git.docx",
        title: "Audit 2 — Retirer un fichier de l'index sans perdre son travail local",
        code: "On branch feature/salles\nChanges to be committed:\n        modified:   config.env\n        modified:   app.js",
        question: "Tu as indexé `config.env` par erreur mais tu veux GARDER tes modifications locales dans `config.env` sur le disque. Quelle commande utiliser ?",
        choices: [
          "git restore config.env",
          "git reset --hard HEAD",
          "git restore --staged config.env",
          "git rm --cached config.env"
        ],
        answer: 2,
        explanation: "`git restore --staged config.env` (ou `git reset HEAD -- config.env`) retire uniquement le fichier de l'index tout en conservant le travail sur le disque. `git restore config.env` ou `reset --hard` perdent les modifs ; `git rm --cached` préparerait son retrait du suivi Git."
      },
      {
        id: "ex-git-aud-3",
        source: "Fiche_revision_Git.docx",
        title: "Audit 3 — Lire un fichier présent dans DEUX zones de `git status`",
        code: "On branch feature/salles\nChanges to be committed:\n        modified:   README.md\nChanges not staged for commit:\n        modified:   README.md",
        question: "Pourquoi `README.md` apparaît-il dans les deux sections, et quelle commande affiche exactement ce qui entrera dans le prochain commit ?",
        choices: [
          "Le fichier a été modifié deux fois avant `git add` ; `git diff` affiche ce qui entrera dans le commit",
          "Le fichier est en conflit entre local et distant ; `git status -v` affiche ce qui entrera dans le commit",
          "Le fichier a été indexé par `git add` puis remodifié ensuite ; `git diff --staged` affiche ce qui entrera dans le commit",
          "Le fichier est indexé en entier ; `git log -1` affiche ce qui entrera dans le prochain commit"
        ],
        answer: 2,
        explanation: "Cas `Salle A → B (add) → C` de la Fiche Git : `git diff --staged` compare `HEAD → index` (ce qui sera commité), tandis que `git diff` compare `index → copie de travail`."
      },
      {
        id: "ex-git-aud-4",
        source: "Partiel blanc S5 & Fiche Git",
        title: "Audit 4 — Revue de Pull Request générée par un agent IA",
        code: "PR #14 : feature/attribution -> main\n✓ Tests unitaires : 24/24 passed\n✓ Lint : 0 error\n⚠ Couverture : 76 % (seuil requis : 80 %)\nDiff : + ajout d'un champ 'caution_euro' dans Demande",
        question: "Quel bilan rigoureux poses-tu en tant que relecteur avant d'approuver cette PR ?",
        choices: [
          "Approuver la fusion car les 24 tests unitaires et le lint passent sans erreur",
          "Demander uniquement d'ajouter des tests pour dépasser 80 %, le champ `caution_euro` pouvant rester",
          "Refuser la fusion en l'état : seuil de couverture non atteint (76 % < 80 %) ET champ `caution_euro` hors périmètre",
          "Fusionner sur `main` puis ouvrir un commit correctif pour retirer `caution_euro`"
        ],
        answer: 2,
        explanation: "Double défaut bloquant : (1) 76 % < seuil de 80 % malgré les 24 tests verts, et (2) `caution_euro` viole la règle de périmètre (« sans gérer de paiement »)."
      },
      {
        id: "ex-git-aud-5",
        source: "Fiche_revision_Git.docx",
        title: "Audit 5 — Mettre un brouillon de côté avant un `git pull`",
        code: "On branch main\nChanges not staged for commit:\n        modified:   notes.md\nUntracked files:\n        brouillon.txt",
        question: "Tu dois exécuter `git pull` sans commiter ton brouillon et sans perdre le fichier non suivi `brouillon.txt`. Quelle suite de commandes est sûre et complète ?",
        choices: [
          "`git stash`, puis `git pull`, puis `git stash pop`",
          "`git stash push -u`, puis `git pull`, puis `git stash pop`",
          "`git restore .`, puis `git pull`, puis `git restore --staged .`",
          "`git fetch origin`, puis `git reset --hard origin/main`"
        ],
        answer: 1,
        explanation: "Piège subtil entre `git stash` et `git stash push -u` ! Un simple `git stash` sans `-u` ne met PAS de côté le fichier non suivi (`untracked`) `brouillon.txt`. Il faut bien **`git stash push -u`** !"
      },
      {
        id: "ex-git-aud-6",
        source: "git_controle.odt & Fiche Git",
        title: "Audit 6 — Lire un fichier GitHub Actions YAML",
        code: "name: CI\non: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: pytest --cov=src --cov-fail-under=80",
        question: "Quand ce workflow s'exécute-t-il, et quel est l'effet d'une couverture à 75 % sur une PR vers `main` protégée ?",
        choices: [
          "Il s'exécute localement avant chaque `git commit` et refuse le commit sous 80 %",
          "Il s'exécute sur GitHub à chaque `push` et `pull_request`, échoue sous 80 %, et bloque la fusion de la PR",
          "Il s'exécute uniquement après le merge sur `main` et envoie une alerte non bloquante",
          "Il s'exécute sur `pull_request` uniquement, mais n'empêche pas la fusion si pytest passe"
        ],
        answer: 1,
        explanation: "La clé `on: [push, pull_request]` déclenche la CI sur GitHub ; `--cov-fail-under=80` fait échouer le job à 75 %, ce qui bloque le merge si ce contrôle est exigé par la protection de branche."
      }
    ]
  },

  // =========================================================================
  // DOMAINE 2 : EXERCICES PRATIQUES GESTION DE PROJET & AGILE
  // =========================================================================
  gestion: {
    classifiers: [
      {
        id: "ex-gest-cls-us",
        source: "Fiche_revision_Gestion_de_projet.docx & Partiel S5",
        title: "Atelier 1 — User Story ou Tâche technique ?",
        prompt: "Classe chaque carte : s'agit-il d'une vraie **User Story** (besoin utilisateur : qui / quoi / pourquoi) ou d'une **Tâche technique** ?",
        categories: ["User Story", "Tâche technique"],
        items: [
          { text: "« En tant qu'étudiante, je veux voir les créneaux libres afin de choisir une salle. »", cat: 0, why: "Structure complète Qui / Quoi / Pourquoi du point de vue utilisateur." },
          { text: "« Créer une table SQL `reservations` avec une clé étrangère `salle_id`. »", cat: 1, why: "Travail d'implémentation technique sans formulation de valeur utilisateur." },
          { text: "« Comme bibliothécaire, je veux refuser une demande sur un créneau pris pour éviter les doublons. »", cat: 0, why: "Décrit un besoin métier du point de vue de l'utilisateur bibliothécaire." },
          { text: "« Créer une branche Git `feature/consultation` et configurer le linter. »", cat: 1, why: "Tâche technique de développement (exemple direct du Partiel S5)." },
          { text: "« Ajouter une colonne `statut` de type VARCHAR dans la base de données. »", cat: 1, why: "Détail technique d'architecture, pas un besoin utilisateur." },
          { text: "« En tant qu'étudiant, je veux consulter le statut de ma demande afin de savoir si je dispose de la salle. »", cat: 0, why: "Besoin utilisateur clair et orienté valeur (exemple du Partiel S5)." }
        ]
      },
      {
        id: "ex-gest-cls-inc",
        source: "Partiel blanc S5 & Fiche Gestion",
        title: "Atelier 2 — Incident, Risque futur ou Dépendance ?",
        prompt: "Distinction très testée au partiel S5 ! Classe chacune de ces 6 situations de projet :",
        categories: ["Incident (constaté)", "Risque (futur)", "Dépendance (planning)"],
        items: [
          { text: "Mercredi matin, l'accès serveur nécessaire à la répétition de la démo est déjà bloqué.", cat: 0, why: "Problème déjà survenu et constaté aujourd'hui ⇒ **Incident**." },
          { text: "La démo ne peut commencer qu'après la validation du jeu de données par la bibliothèque.", cat: 2, why: "Une tâche attend la fin d'une autre dans le planning (PERT/Gantt) ⇒ **Dépendance**." },
          { text: "Si deux bibliothécaires partent en congé la semaine prochaine, les validations pourraient prendre du retard.", cat: 1, why: "Événement incertain qui *pourrait* arriver dans le futur ⇒ **Risque**." },
          { text: "L'application plante actuellement avec une erreur 500 quand un étudiant soumet le formulaire.", cat: 0, why: "Panne réelle déjà constatée en ce moment ⇒ **Incident**." },
          { text: "L'intégration front-end ne peut pas démarrer avant la livraison des routes API du back-end.", cat: 2, why: "Lien d'antériorité obligatoire entre deux tâches ⇒ **Dépendance**." },
          { text: "Le prestataire d'authentification universitaire pourrait changer son API avant la mise en production.", cat: 1, why: "Menace potentielle non encore réalisée ⇒ **Risque futur**." }
        ]
      },
      {
        id: "ex-gest-cls-moscow",
        source: "Partiel blanc S5",
        title: "Atelier 3 — Priorisation MoSCoW sur SallesCampus",
        prompt: "Attribue la bonne priorité **MoSCoW** à chaque exigence de la V1 de SallesCampus :",
        categories: ["Must have", "Should have", "Could have", "Won't have"],
        items: [
          { text: "Contrôler les doubles réservations (sans cela, la V1 manque totalement son objectif).", cat: 0, why: "Indispensable à la réussite de la V1 ⇒ **Must have**." },
          { text: "Permettre le paiement d'une caution en ligne (le cadrage indique explicitement : « sans gérer de paiement »).", cat: 3, why: "Explicitement exclu du périmètre de cette version ⇒ **Won't have this time**." },
          { text: "Envoyer un rappel par courriel 1h avant le créneau (très utile, mais la V1 peut fonctionner sans si le temps manque).", cat: 1, why: "Important mais non bloquant pour le lancement ⇒ **Should have**." },
          { text: "Proposer un thème couleur saisonnier personnalisable pour le calendrier (petit bonus de confort).", cat: 2, why: "Confort souhaitable seulement s'il reste du temps ⇒ **Could have**." }
        ]
      },
      {
        id: "ex-gest-cls-eisen",
        source: "Partiel blanc S5",
        title: "Atelier 4 — Matrice d'Eisenhower (Urgent × Important)",
        prompt: "Classe ces 4 actions de gestion de projet dans le bon quadrant d'Eisenhower :",
        categories: ["Urgent & Important", "Important, non urgent", "Urgent, peu important", "Ni urgent, ni important"],
        items: [
          { text: "La démo devant le jury a lieu dans 1 heure et l'accès à l'application est bloqué.", cat: 0, why: "Échéance immédiate + impact majeur ⇒ **Urgent & Important** (à faire tout de suite)." },
          { text: "Rédiger les tests automatisés et la documentation d'architecture pour la V2 prévue dans 2 mois.", cat: 1, why: "Forte valeur long terme mais pas d'échéance immédiate ⇒ **Important, non urgent** (à planifier)." },
          { text: "Répondre aujourd'hui à un sondage interne optionnel sur le choix des gobelets de la machine à café.", cat: 2, why: "Demande immédiate mais impact quasi nul sur le projet ⇒ **Urgent, peu important** (déléguer / limiter)." },
          { text: "Rechercher de nouvelles icônes décoratives alors que la V1 n'est même pas encore testée.", cat: 3, why: "Distraction sans urgence ni impact ⇒ **Ni urgent, ni important** (éliminer)." }
        ]
      },
      {
        id: "ex-gest-cls-scrum",
        source: "Fiche_revision_Gestion_de_projet.docx & QCM Agile",
        title: "Atelier 5 — Cérémonies Scrum & Rôles (RACI inclus)",
        prompt: "Associe chaque situation concrète au bon moment Scrum ou au bon rôle :",
        categories: ["Sprint Planning", "Daily Scrum", "Sprint Review", "Rétrospective"],
        items: [
          { text: "L'équipe montre le calendrier fonctionnel à une étudiante qui remarque qu'on ne trouve pas les salles libres.", cat: 2, why: "Présentation du produit terminé aux parties prenantes pour recueillir des retours ⇒ **Sprint Review**." },
          { text: "L'équipe analyse pourquoi ses PR sont trop grosses et décide de relire les maquettes avant de coder.", cat: 3, why: "Amélioration de la méthode de travail de l'équipe ⇒ **Rétrospective**." },
          { text: "Chaque matin ouvré, les développeurs font un point de 15 minutes pour adapter leur plan du jour.", cat: 1, why: "Synchronisation quotidienne de 15 min des développeurs ⇒ **Daily Scrum**." },
          { text: "En début de sprint, l'équipe fixe l'objectif du sprint et prépare le Sprint Backlog.", cat: 0, why: "Définition de l'objectif et du travail retenu ⇒ **Sprint Planning**." },
          { text: "Une partie prenante demande une nouvelle priorité pour le sprint suivant après avoir testé l'incrément.", cat: 2, why: "Adapter la suite du produit suite à la démo ⇒ **Sprint Review**." },
          { text: "Les développeurs constatent un blocage sur un outil de CI et conviennent d'ajouter un hook pre-commit au prochain sprint.", cat: 3, why: "Changement de pratique d'équipe ⇒ **Rétrospective**." }
        ]
      }
    ],
    roiChallenges: [
      {
        id: "ex-gest-roi-1",
        source: "Fiche_revision_Gestion_de_projet.docx",
        title: "Défi ROI #1 (Exemple exact de la fiche)",
        prompt: "Le service de réservation coûte **1 000 €** à développer et permet **1 300 €** d'économies. Calcule le **ROI en %** :",
        expected: 30,
        unit: "%",
        formula: "(1 300 − 1 000) / 1 000 × 100 = 300 / 1 000 × 100 = 30 %"
      },
      {
        id: "ex-gest-roi-2",
        source: "Entraînement calcul ROI",
        title: "Défi ROI #2 — Projet d'automatisation CI",
        prompt: "Mettre en place un pipeline CI/CD coûte **2 000 €** (temps ingénieur) et économise **2 500 €** en heures de débogage évitées. Quel est le **ROI en %** ?",
        expected: 25,
        unit: "%",
        formula: "(2 500 − 2 000) / 2 000 × 100 = 500 / 2 000 × 100 = 25 %"
      },
      {
        id: "ex-gest-roi-3",
        source: "Entraînement calcul ROI",
        title: "Défi ROI #3 — Projet déficitaire (ROI négatif !)",
        prompt: "Un module d'export coûte **4 000 €** mais ne génère que **3 600 €** de gains. Quel est son **ROI en %** ? *(N'oublie pas le signe `-` !)*",
        expected: -10,
        unit: "%",
        formula: "(3 600 − 4 000) / 4 000 × 100 = −400 / 4 000 × 100 = −10 %"
      },
      {
        id: "ex-gest-roi-4",
        source: "Entraînement calcul ROI",
        title: "Défi ROI #4 — Retour doublé",
        prompt: "Une amélioration UX coûte **500 €** et rapporte **1 500 €** de gains. Quel est son **ROI en %** ?",
        expected: 200,
        unit: "%",
        formula: "(1 500 − 500) / 500 × 100 = 1 000 / 500 × 100 = 200 %"
      }
    ]
  },

  // =========================================================================
  // DOMAINE 3 : EXERCICES PRATIQUES UML
  // =========================================================================
  uml: {
    symbolFlash: [
      {
        id: "ex-uml-sym-1",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><polygon points="30,40 48,27 66,40 48,53" fill="currentColor" stroke="currentColor" stroke-width="2.2"/><line x1="66" y1="40" x2="155" y2="40" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme de classes, que représente ce symbole et quelle règle impose-t-il ?",
        choices: [
          "Agrégation : les parties survivent indépendamment si le tout est supprimé",
          "Composition : les parties encore rattachées disparaissent si le tout est détruit",
          "Généralisation : la classe à gauche hérite des attributs de celle de droite",
          "Association bidirectionnelle imposant une multiplicité `1..*` côté losange"
        ],
        answer: 1,
        explanation: "Losange **noir** (plein) côté tout = **Composition** (lien fort : les parties disparaissent avec le tout)."
      },
      {
        id: "ex-uml-sym-2",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><polygon points="30,40 48,27 66,40 48,53" fill="var(--bg-card)" stroke="currentColor" stroke-width="2.2"/><line x1="66" y1="40" x2="155" y2="40" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme de classes, que représente ce symbole ?",
        choices: [
          "Composition : les parties encore rattachées disparaissent avec le tout",
          "Association simple : lien sans distinction entre tout et partie",
          "Agrégation : les parties peuvent exister indépendamment du tout",
          "Généralisation : la classe de droite est une super-classe de celle de gauche"
        ],
        answer: 2,
        explanation: "Losange **blanc** (vide) côté tout = **Agrégation** (ex: Équipe ◇── Joueur : les parties existent indépendamment)."
      },
      {
        id: "ex-uml-sym-3",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><line x1="25" y1="40" x2="128" y2="40" stroke="currentColor" stroke-width="2.2"/><polygon points="128,27 156,40 128,53" fill="var(--bg-card)" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme de classes, que représente cette flèche et vers où pointe-t-elle ?",
        choices: [
          "Généralisation (héritage) : le triangle vide pointe vers la sous-classe spécialisée",
          "Association navigable : le triangle vide pointe vers la classe cible appelée",
          "Généralisation (héritage) : le triangle vide pointe vers la classe générale (mère)",
          "Composition : le triangle vide pointe vers la classe qui contient les parties"
        ],
        answer: 2,
        explanation: "**Généralisation (héritage)** : le triangle vide pointe toujours vers la **classe générale** (`Roman ──▷ Livre`)."
      },
      {
        id: "ex-uml-sym-4",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><line x1="24" y1="40" x2="78" y2="40" stroke="currentColor" stroke-width="2.2"/><rect x="80" y="12" width="9" height="56" fill="currentColor"/><line x1="89" y1="24" x2="155" y2="24" stroke="currentColor" stroke-width="2.2"/><line x1="89" y1="56" x2="155" y2="56" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme d'activité, quel est le rôle exact de ce nœud (1 entrée, 2 sorties) ?",
        choices: [
          "Décision (OU) : choisit une seule des deux sorties selon une garde",
          "Synchronisation / Join (ET) : attend la fin des deux branches entrantes",
          "Fourche / Fork (ET) : lance les deux branches en parallèle",
          "Fusion (OU) : réunit deux chemins alternatifs sans les synchroniser"
        ],
        answer: 2,
        explanation: "Barre noire épaisse avec 1 entrée → plusieurs sorties = **Fork (ET)** : exécution parallèle."
      },
      {
        id: "ex-uml-sym-5",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><line x1="25" y1="22" x2="70" y2="40" stroke="currentColor" stroke-width="2.2"/><line x1="25" y1="58" x2="70" y2="40" stroke="currentColor" stroke-width="2.2"/><polygon points="90,20 110,40 90,60 70,40" fill="none" stroke="currentColor" stroke-width="2.2"/><line x1="110" y1="40" x2="156" y2="40" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme d'activité, que fait ce nœud (2 entrées, 1 sortie) ?",
        choices: [
          "Décision (OU) : évalue une condition booléenne avant de continuer",
          "Fusion (OU) : rassemble des chemins alternatifs, une seule entrée suffit",
          "Synchronisation / Join (ET) : attend que les deux branches soient arrivées",
          "Fourche / Fork (ET) : dédouble le flux vers les deux branches"
        ],
        answer: 1,
        explanation: "Losange avec plusieurs entrées et 1 sortie = **Fusion (OU)** : aucun test effectué, une seule branche suffit pour poursuivre."
      },
      {
        id: "ex-uml-sym-6",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><line x1="24" y1="40" x2="144" y2="40" stroke="currentColor" stroke-width="2.4"/><polyline points="128,28 148,40 128,52" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>`,
        question: "Dans un diagramme de séquence, que représente exactement cette flèche ?",
        choices: [
          "Appel synchrone : l'appelant se bloque jusqu'à la fin de l'exécution",
          "Message de retour : renvoie la réponse d'un appel précédent",
          "Message asynchrone : l'émetteur peut continuer sans attendre de réponse",
          "Appel réflexif : un participant s'appelle lui-même sur sa ligne de vie"
        ],
        answer: 2,
        explanation: "Trait plein + **pointe ouverte** = message **asynchrone**. (Pointe pleine = synchrone ; pointillés = retour)."
      },
      {
        id: "ex-uml-sym-7",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><line x1="154" y1="40" x2="32" y2="40" stroke="currentColor" stroke-width="2.2" stroke-dasharray="7 5"/><polyline points="46,29 28,40 46,51" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme de séquence, que signifie cette flèche vers l'appelant ?",
        choices: [
          "Un message asynchrone envoyé en sens inverse par le serveur",
          "Un nouvel appel synchrone initié par le participant de droite",
          "Un retour renvoyant le résultat ou la réponse d'un appel précédent",
          "Une dépendance `«include»` entre deux lignes de vie"
        ],
        answer: 2,
        explanation: "Flèche en **pointillés** vers l'appelant = **Retour** (résultat/réponse, et non nouvel appel)."
      },
      {
        id: "ex-uml-sym-8",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><rect x="26" y="14" width="128" height="52" fill="none" stroke="currentColor" stroke-width="2"/><line x1="26" y1="38" x2="154" y2="38" stroke="currentColor" stroke-width="1.5"/><text x="90" y="31" text-anchor="middle" font-size="13" text-decoration="underline" font-weight="700" fill="currentColor">d12 : Demande</text><text x="90" y="57" text-anchor="middle" font-size="11.5" fill="currentColor">statut = "En attente"</text></svg>`,
        question: "À quel élément UML correspond précisément cette boîte ?",
        choices: [
          "Une classe du diagramme de classes avec un attribut initialisé par défaut",
          "Un objet (instance concrète) dans un diagramme d'objets",
          "Un état composite dans un diagramme d'états-transitions",
          "Un participant (lifeline) en haut d'un diagramme de séquence"
        ],
        answer: 1,
        explanation: "Nom **souligné** (`instance : Classe`) + **valeur concrète** (`statut = \"En attente\"`) ⇒ **Objet** dans un diagramme d'objets."
      },
      {
        id: "ex-uml-sym-9",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><circle cx="90" cy="40" r="18" fill="none" stroke="currentColor" stroke-width="2.4"/><line x1="77" y1="27" x2="103" y2="53" stroke="currentColor" stroke-width="2.4"/><line x1="103" y1="27" x2="77" y2="53" stroke="currentColor" stroke-width="2.4"/></svg>`,
        question: "Dans un diagramme d'activité, que signifie ce symbole (⊗) ?",
        choices: [
          "Nœud final d'activité : arrête immédiatement toute l'activité entière",
          "Nœud final de flux : termine uniquement la branche qui l'atteint",
          "Nœud d'annulation : annule toutes les actions déjà exécutées avant lui",
          "Nœud initial alternatif : point de départ secondaire d'un couloir"
        ],
        answer: 1,
        explanation: "Cercle barré d'une croix = **fin de flux** (termine seulement ce flux, sans stopper les autres branches actives, contrairement au disque noir cerclé ◉)."
      },
      {
        id: "ex-uml-sym-10",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><text x="90" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">«extend»</text><line x1="28" y1="45" x2="146" y2="45" stroke="currentColor" stroke-width="2.2" stroke-dasharray="6 4"/><polyline points="134,36 150,45 134,54" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme de cas d'utilisation, comment lire le sens exact de cette flèche ?",
        choices: [
          "Du cas de base vers le comportement optionnel qui le complète",
          "Du cas de base vers le comportement obligatoire qu'il inclut",
          "Du comportement supplémentaire (optionnel) vers le cas de base",
          "Du comportement obligatoire vers le cas de base qui peut fonctionner seul"
        ],
        answer: 2,
        explanation: "**`«extend»` : Extension (optionnelle) ──► Cas de base** (qui peut fonctionner seul). Ne pas confondre avec `«include»` (Base ──► Inclus)."
      },
      {
        id: "ex-uml-sym-11",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><rect x="34" y="34" width="84" height="32" rx="10" fill="none" stroke="currentColor" stroke-width="2.2"/><text x="76" y="54" text-anchor="middle" font-size="12" fill="currentColor">Tonte</text><path d="M 96 34 L 96 14 L 146 14 L 146 50 L 122 50" fill="none" stroke="currentColor" stroke-width="2.2"/><polyline points="130,44 119,50 130,56" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>`,
        question: "Dans un diagramme d'états-transitions, comment interpréter cette flèche ?",
        choices: [
          "Un auto-appel synchrone exécuté sur la ligne de vie d'un participant",
          "Une transition sur soi : un événement déclenche une action sans changer d'état",
          "Un état final bloquant empêchant toute sortie vers un autre état",
          "Une garde cyclique obligeant l'objet à revenir à l'état initial"
        ],
        answer: 1,
        explanation: "Une **transition sur soi** déclenche un effet (ex: changer de direction devant un obstacle) tout en maintenant l'objet dans le même état."
      },
      {
        id: "ex-uml-sym-12",
        svg: `<svg viewBox="0 0 180 80" class="sym-svg" style="height:92px"><rect x="24" y="10" width="132" height="60" fill="none" stroke="currentColor" stroke-width="2"/><polygon points="24,10 60,10 60,26 50,32 24,32" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/><text x="41" y="24" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">alt</text><line x1="24" y1="44" x2="156" y2="44" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4"/></svg>`,
        question: "Dans un diagramme de séquence, à quoi sert exactement ce cadre ?",
        choices: [
          "Exécuter simultanément deux groupes de messages en parallèle",
          "Répéter en boucle un groupe de messages tant qu'une condition est vraie",
          "Séparer des scénarios alternatifs exclusifs selon des gardes `[condition]`",
          "Regrouper des actions par rôle comme les couloirs d'un diagramme d'activité"
        ],
        answer: 2,
        explanation: "Le fragment combiné **`alt`** découpe l'interaction en **alternatives mutuellement exclusives** guidées par des gardes `[condition]`."
      }
    ],

    diagramChooser: [
      {
        id: "ex-uml-ch-1",
        scenario: "Au cadrage du projet, tu veux montrer quels acteurs externes (Étudiant, Bibliothécaire) utilisent SallesCampus et quels objectifs sont dans le périmètre.",
        answer: "Cas d'utilisation",
        why: "Le diagramme de **cas d'utilisation** répond exactement à « Qui utilise le système, et dans quel but ? » et délimite la frontière du système."
      },
      {
        id: "ex-uml-ch-2",
        scenario: "Tu veux montrer ce que devient UNE demande de salle de sa création (`En attente`) jusqu'à sa décision finale (`Confirmée` ou `Refusée`) selon les événements.",
        answer: "États-transitions",
        why: "Le diagramme d'**états-transitions** suit le cycle de vie d'UN même objet au fil du temps et des événements."
      },
      {
        id: "ex-uml-ch-3",
        scenario: "Tu veux détailler étape par étape qui appelle qui entre `Utilisateur`, `Navigateur`, `Serveur` et `Base de données`, et qui renvoie la confirmation ou l'erreur.",
        answer: "Séquence",
        why: "Le diagramme de **séquence** montre les échanges de messages entre participants dans l'ordre chronologique (qui appelle qui et qui répond)."
      },
      {
        id: "ex-uml-ch-4",
        scenario: "Tu veux modéliser le parcours complet d'un dossier de crédit réparti entre 4 services (couloirs), avec des décisions (`Conformité ?`, `Score ok ?`) et une fusion.",
        answer: "Activité",
        why: "Le diagramme d'**activité** représente l'enchaînement d'actions d'un processus, les choix/fusions, le parallélisme et les couloirs de responsabilités."
      },
      {
        id: "ex-uml-ch-5",
        scenario: "Tu veux définir la règle générale de structure des données : un `Client` possède `0..*` `Commandes`, chaque `Commande` est composée de `1..*` `Lignes`.",
        answer: "Classes",
        why: "Le diagramme de **classes** définit les types, attributs, opérations et relations/multiplicités générales."
      },
      {
        id: "ex-uml-ch-6",
        scenario: "Tu veux illustrer un cas concret à 14h05 : `alice : Client` est liée à `c42 : Commande` (dont `statut = \"Payée\"`).",
        answer: "Objets",
        why: "Le diagramme d'**objets** montre un instantané concret d'instances (noms soulignés) et de leurs valeurs à un moment précis."
      },
      {
        id: "ex-uml-ch-7",
        scenario: "Tu veux vérifier qu'après `Vérifier le créneau`, le service exécute soit `Confirmer`, soit `Refuser` (et pas les deux en parallèle).",
        answer: "Activité",
        why: "C'est une logique d'étapes et de décision (losange OU vs fork ET) dans un processus ⇒ **Activité**."
      },
      {
        id: "ex-uml-ch-8",
        scenario: "Tu veux montrer comment un robot tondeuse réagit à la pluie, aux obstacles ou à une batterie faible au cours de son cycle de fonctionnement.",
        answer: "États-transitions",
        why: "On suit un même objet (le robot tondeuse) qui change d'état selon des événements/gardes ⇒ **États-transitions**."
      },
      {
        id: "ex-uml-ch-9",
        scenario: "Tu veux préciser qu'un `Roman` hérite de `Livre` (généralisation) et possède un attribut `genre : Texte`.",
        answer: "Classes",
        why: "Les relations d'héritage et les définitions d'attributs typés appartiennent au diagramme de **classes**."
      },
      {
        id: "ex-uml-ch-10",
        scenario: "Tu veux montrer un appel asynchrone du `Portail` vers un `ServiceNotification` qui n'attend pas de réponse pour continuer.",
        answer: "Séquence",
        why: "La distinction synchrone/asynchrone et les réponses entre participants se modélisent en **Séquence**."
      }
    ],

    bugHunt: [
      {
        id: "ex-uml-bug-1",
        type: "Activité",
        title: "Chasse aux erreurs #1 — Paiement d'une commande",
        rule: "Règle : « Après vérification de la carte, si la carte est valide on débite ; sinon on rejette le paiement. »",
        svg: `<svg viewBox="0 0 460 200" class="corrected-svg">
          <defs><marker id="bhA1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs>
          <circle cx="230" cy="14" r="6" fill="currentColor"/>
          <line x1="230" y1="20" x2="230" y2="38" stroke="currentColor" stroke-width="2" marker-end="url(#bhA1)"/>
          <rect x="145" y="40" width="170" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="230" y="61" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Vérifier la carte</text>
          <line x1="230" y1="74" x2="230" y2="96" stroke="currentColor" stroke-width="2" marker-end="url(#bhA1)"/>
          <rect x="135" y="98" width="190" height="8" fill="#ef4444"/>
          <line x1="175" y1="106" x2="115" y2="146" stroke="currentColor" stroke-width="2" marker-end="url(#bhA1)"/>
          <text x="112" y="126" font-size="11" fill="currentColor">[valide]</text>
          <line x1="285" y1="106" x2="345" y2="146" stroke="currentColor" stroke-width="2" marker-end="url(#bhA1)"/>
          <text x="345" y="126" font-size="11" fill="currentColor">[invalide]</text>
          <rect x="35" y="148" width="150" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="110" y="169" text-anchor="middle" font-size="12.5" fill="currentColor">Débiter la carte</text>
          <rect x="275" y="148" width="150" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="350" y="169" text-anchor="middle" font-size="12.5" fill="currentColor">Rejeter paiement</text>
        </svg>`,
        question: "Quelle est l'erreur UML exacte sur ce schéma et comment la corriger ?",
        choices: [
          "Les gardes `[valide]` et `[invalide]` ne doivent pas être entre crochets sur un diagramme d'activité",
          "La barre noire (Fork = ET parallèle) exécute les deux actions simultanément : il faut la remplacer par un losange de décision (OU)",
          "Il manque une seconde barre noire de synchronisation (Join) juste après Débiter et Rejeter",
          "La barre noire est un Join mal orienté qui devrait se trouver au-dessus de `Vérifier la carte`"
        ],
        answer: 1,
        explanation: "Même erreur que dans SallesCampus C2 ! Une barre noire = **Fork (parallélisme ET)**. Pour un choix exclusif `[valide]` OU `[invalide]`, il faut obligatoirement un **losange de décision**."
      },
      {
        id: "ex-uml-bug-2",
        type: "Cas d'utilisation",
        title: "Chasse aux erreurs #2 — Portail Bibliothèque",
        rule: "Règle : « Un lecteur peut emprunter un livre. Optionnellement, il peut demander un sac de transport (extension). »",
        svg: `<svg viewBox="0 0 460 185" class="corrected-svg">
          <defs><marker id="bhA2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="#ef4444" stroke-width="2"/></marker></defs>
          <rect x="18" y="14" width="424" height="156" rx="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2"/>
          <text x="230" y="34" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Portail Bibliothèque</text>
          <rect x="34" y="72" width="84" height="42" rx="4" fill="var(--bg-card)" stroke="#ef4444" stroke-width="2"/>
          <text x="76" y="90" text-anchor="middle" font-size="10" fill="#ef4444">« acteur »</text>
          <text x="76" y="105" text-anchor="middle" font-size="12" font-weight="700" fill="#ef4444">Lecteur</text>
          <ellipse cx="218" cy="93" rx="68" ry="22" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="218" y="97" text-anchor="middle" font-size="12" fill="currentColor">Emprunter</text>
          <ellipse cx="378" cy="93" rx="54" ry="22" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="378" y="97" text-anchor="middle" font-size="11" fill="currentColor">Prendre sac</text>
          <line x1="118" y1="93" x2="150" y2="93" stroke="currentColor" stroke-width="2"/>
          <line x1="286" y1="93" x2="322" y2="93" stroke="#ef4444" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#bhA2)"/>
          <text x="304" y="83" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">«extend»</text>
        </svg>`,
        question: "Ce schéma cumule DEUX erreurs classiques en Cas d'utilisation. Lesquelles ?",
        choices: [
          "L'acteur `Lecteur` doit être relié aussi à `Prendre sac` ; et la flèche doit être renommée `«include»`",
          "L'acteur `Lecteur` doit rester à l'extérieur du rectangle système ; et la flèche `«extend»` est inversée (`Prendre sac` → `Emprunter`)",
          "Le trait `Lecteur — Emprunter` doit être en pointillés ; et `Prendre sac` doit sortir du rectangle",
          "La frontière du système ne doit entourer que `Emprunter` ; et `«extend»` doit être en trait plein"
        ],
        answer: 1,
        explanation: "Double piège classique ! Les acteurs restent toujours **hors** de la frontière du système, et `«extend»` pointe toujours de l'extension (`Prendre sac`) **vers le cas de base** (`Emprunter`)."
      },
      {
        id: "ex-uml-bug-3",
        type: "Classes",
        title: "Chasse aux erreurs #3 — Commande et Lignes de commande",
        rule: "Règle : « Une ligne appartient à une seule commande ; si la commande est supprimée, ses lignes disparaissent avec elle. »",
        svg: `<svg viewBox="0 0 460 130" class="corrected-svg">
          <rect x="24" y="34" width="130" height="62" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <line x1="24" y1="58" x2="154" y2="58" stroke="currentColor" stroke-width="1.5"/>
          <text x="89" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Commande</text>
          <text x="34" y="78" font-size="11" fill="currentColor">numero : Texte</text>
          <polygon points="154,65 170,55 186,65 170,75" fill="var(--bg-card)" stroke="#ef4444" stroke-width="2.4"/>
          <line x1="186" y1="65" x2="296" y2="65" stroke="currentColor" stroke-width="2"/>
          <text x="190" y="55" font-size="11.5" font-weight="700" fill="currentColor">1</text>
          <text x="272" y="55" font-size="11.5" font-weight="700" fill="currentColor">1..*</text>
          <rect x="296" y="34" width="140" height="62" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <line x1="296" y1="58" x2="436" y2="58" stroke="currentColor" stroke-width="1.5"/>
          <text x="366" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">LigneCommande</text>
          <text x="306" y="78" font-size="11" fill="currentColor">quantite : Entier</text>
        </svg>`,
        question: "Quelle erreur de symbole contredit la règle métier énoncée ?",
        choices: [
          "Le losange blanc doit être déplacé du côté de `LigneCommande` plutôt que du côté de `Commande`",
          "Les multiplicités `1` et `1..*` sont inversées entre `Commande` et `LigneCommande`",
          "Le losange est blanc (agrégation = parties indépendantes) au lieu d'être noir (composition = les lignes disparaissent avec la commande)",
          "La relation doit être remplacée par un triangle vide (généralisation) pointant vers `Commande`"
        ],
        answer: 2,
        explanation: "Lorsque le cycle de vie des parties dépend du tout (elles disparaissent avec lui), il faut un **losange noir (composition)**, pas un losange blanc (agrégation)."
      },
      {
        id: "ex-uml-bug-4",
        type: "États-transitions",
        title: "Chasse aux erreurs #4 — Cycle de vie d'un Livre",
        rule: "Règle : « Un livre neuf arrive dans l'état Disponible. Un emprunt le fait passer à En prêt. »",
        svg: `<svg viewBox="0 0 460 135" class="corrected-svg">
          <defs><marker id="bhA4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs>
          <circle cx="34" cy="30" r="6" fill="#ef4444"/>
          <path d="M 40 30 Q 170 8 310 54" fill="none" stroke="#ef4444" stroke-width="2" marker-end="url(#bhA4)"/>
          <rect x="52" y="64" width="124" height="44" rx="12" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="114" y="91" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">Disponible</text>
          <line x1="176" y1="86" x2="292" y2="86" stroke="currentColor" stroke-width="2" marker-end="url(#bhA4)"/>
          <text x="234" y="78" text-anchor="middle" font-size="11" fill="currentColor">emprunt</text>
          <rect x="296" y="64" width="136" height="44" rx="12" fill="var(--bg-card)" stroke="#ef4444" stroke-width="2"/>
          <text x="364" y="91" text-anchor="middle" font-size="13" font-weight="600" fill="#ef4444">Prêter le livre</text>
        </svg>`,
        question: "Quelles sont les DEUX erreurs présentes dans ce diagramme d'états ?",
        choices: [
          "La transition `emprunt` devrait être entre crochets `[emprunt]` ; et il manque un disque cerclé final après `Disponible`",
          "Le point noir initial pointe vers le mauvais état (il doit pointer vers `Disponible`) ; et `Prêter le livre` est une action (l'état doit être `En prêt`)",
          "`Disponible` est une action à renommer en verbe ; et la flèche `emprunt` doit être en pointillés",
          "Le point noir doit partir de `Disponible` ; et `emprunt` doit revenir en transition sur soi"
        ],
        answer: 1,
        explanation: "Deux pièges tirés directement de l'Aide-mémoire PDF et de SallesCampus C3 : le point noir doit pointer vers le 1er état (`Disponible`), et un état est une situation durable (`En prêt`, pas le verbe `Prêter`)."
      },
      {
        id: "ex-uml-bug-5",
        type: "Séquence",
        title: "Chasse aux erreurs #5 — Retour d'un appel serveur",
        rule: "Règle : « Le Navigateur appelle `verifier()` sur le Serveur (appel synchrone), puis le Serveur renvoie le résultat `OK` au Navigateur. »",
        svg: `<svg viewBox="0 0 460 165" class="corrected-svg">
          <defs><marker id="bhA5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/></marker></defs>
          <rect x="44" y="12" width="110" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="99" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Navigateur</text>
          <rect x="306" y="12" width="110" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
          <text x="361" y="32" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Serveur</text>
          <line x1="99" y1="42" x2="99" y2="152" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
          <line x1="361" y1="42" x2="361" y2="152" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
          <rect x="355" y="66" width="12" height="62" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
          <line x1="99" y1="70" x2="352" y2="70" stroke="currentColor" stroke-width="2" marker-end="url(#bhA5)"/>
          <text x="228" y="63" text-anchor="middle" font-size="11.5" fill="currentColor">verifier()</text>
          <line x1="352" y1="122" x2="103" y2="122" stroke="#ef4444" stroke-width="2.2" marker-end="url(#bhA5)"/>
          <text x="228" y="114" text-anchor="middle" font-size="11.5" font-weight="700" fill="#ef4444">résultat : OK</text>
        </svg>`,
        question: "Quel défaut de notation UML apparaît sur la flèche `résultat : OK` ?",
        choices: [
          "Elle devrait être un message asynchrone (trait plein, pointe ouverte) orienté de gauche à droite",
          "Elle est dessinée en trait plein + pointe pleine (appel synchrone) alors qu'un retour doit être en pointillés",
          "Elle devrait se situer à l'intérieur d'un fragment `alt` même s'il n'y a qu'un seul scénario",
          "Elle devrait partir du bas de la ligne de vie, en dehors du rectangle d'activation du Serveur"
        ],
        answer: 1,
        explanation: "Aide-mémoire PDF : « Retour = Flèche en **pointillés** vers l'appelant : résultat ou réponse, et non nouvel appel. »"
      }
    ],

    decoders: [
      {
        id: "ex-uml-dec-1",
        badge: "Transition d'état",
        expression: "retour [réservation en attente] / notifier le lecteur",
        question: "Dans cette transition officielle de l'aide-mémoire, quel est le bon triplet `(Événement ; Garde ; Effet)` ?",
        choices: [
          "Événement = `[réservation en attente]` · Garde = `retour` · Effet = `notifier le lecteur`",
          "Événement = `retour` · Garde = `[réservation en attente]` · Effet = `notifier le lecteur`",
          "Événement = `notifier le lecteur` · Garde = `[réservation en attente]` · Effet = `retour`",
          "Événement = `retour` · Garde = `notifier le lecteur` · Effet = `[réservation en attente]`"
        ],
        answer: 1,
        explanation: "Règle invariable : `événement [garde] / action`."
      },
      {
        id: "ex-uml-dec-2",
        badge: "Transition d'état",
        expression: "bouton Marche [batterie > seuil minimum] / démarrer le moteur",
        question: "Que se passe-t-il si l'on appuie sur `bouton Marche` alors que la batterie est inférieure ou égale au seuil minimum ?",
        choices: [
          "Le moteur démarre puis s'arrête aussitôt dès que la garde est évaluée",
          "La transition est franchie mais l'action `/ démarrer le moteur` est ignorée",
          "La garde est fausse : la transition n'est pas franchie et le moteur ne démarre pas",
          "L'objet passe en transition sur soi tout en exécutant `/ démarrer le moteur`"
        ],
        answer: 2,
        explanation: "La **garde** entre crochets doit être vraie au moment où l'événement survient ; sinon la transition ne se déclenche pas et l'action n'est pas exécutée."
      },
      {
        id: "ex-uml-dec-3",
        badge: "Transition d'état (Robot tondeuse)",
        expression: "Détection Obstacle / Changer de direction (flèche revenant sur Tonte aléatoire)",
        question: "Comment interpréter correctement l'absence de garde `[...]` et le retour vers le même état ?",
        choices: [
          "La transition est incomplète en UML car toute transition sur soi exige une garde",
          "L'événement déclenche le changement de direction sans condition, et le robot reste dans `Tonte aléatoire`",
          "L'événement fait sortir le robot de `Tonte aléatoire` puis redémarre le cycle depuis le point noir initial",
          "`Changer de direction` devient un nouvel état intermédiaire temporaire"
        ],
        answer: 1,
        explanation: "La garde est facultative ; sans garde, la transition se franchit dès que l'événement survient. Étant une transition sur soi, l'objet reste dans `Tonte aléatoire`."
      },
      {
        id: "ex-uml-dec-4",
        badge: "Multiplicité (Classes)",
        expression: "Bibliothèque  1 ────────── 1..*  Livre",
        question: "Quelle traduction en français lit ces multiplicités dans le BON sens ?",
        choices: [
          "Une Bibliothèque contient exactement 1 Livre ; un Livre appartient à 1 ou plusieurs Bibliothèques",
          "Une Bibliothèque contient 0 ou plusieurs Livres ; un Livre appartient à exactement 1 Bibliothèque",
          "Une Bibliothèque contient au moins 1 Livre (`1..*`) ; chaque Livre appartient à exactement 1 Bibliothèque (`1`)",
          "Chaque Bibliothèque possède 1 Livre au démarrage et au moins 1 ensuite"
        ],
        answer: 2,
        explanation: "Pour **1** objet d'un côté, on lit le nombre écrit **à l'autre bout** : 1 `Bibliothèque` → `1..*` `Livre` ; 1 `Livre` → `1` `Bibliothèque`."
      },
      {
        id: "ex-uml-dec-5",
        badge: "Multiplicité (Classes)",
        expression: "Étudiant  0..1 ────────── 0..1  BadgeAcces",
        question: "Quelle règle métier décrit exactement cette association `0..1 — 0..1` ?",
        choices: [
          "Chaque étudiant possède obligatoirement 1 badge ; un badge peut être non attribué",
          "Un étudiant a zéro ou un badge ; un badge d'accès est attribué à zéro ou un étudiant",
          "Un étudiant peut détenir plusieurs badges ; un badge appartient au plus à un étudiant",
          "Un étudiant a exactement 1 badge dès lors que le badge est créé"
        ],
        answer: 1,
        explanation: "`0..1` de chaque côté signifie « zéro ou un » (optionnel, au maximum un dans chaque sens)."
      },
      {
        id: "ex-uml-dec-6",
        badge: "Multiplicité (Classes)",
        expression: "Salle  1 ────────── 0..*  Demande",
        question: "Qu'autorise ou interdit cette association dans le modèle ?",
        choices: [
          "Une `Demande` peut exister sans `Salle` (`0..*`) ; une `Salle` doit avoir au moins 1 `Demande` (`1`)",
          "Une `Salle` peut n'avoir aucune `Demande` (`0..*`) ; une `Demande` porte obligatoirement sur exactement 1 `Salle` (`1`)",
          "Une `Salle` et une `Demande` doivent obligatoirement être créées en même temps (`1` et `0..*`)",
          "Une `Demande` peut porter simultanément sur plusieurs `Salles` (`0..*`)"
        ],
        answer: 1,
        explanation: "Lire à l'autre bout : 1 `Salle` → `0..*` `Demande` (0 autorisé) ; 1 `Demande` → `1` `Salle` (exactement 1 salle obligatoire)."
      }
    ]
  }
};
