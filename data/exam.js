// Partiel Blanc complet SallesCampus (fidèle à revision_S5.docx & correction_revision_S5.docx)
// 1h30 (90 min), sur 20 points : Git (6 pts) + Gestion de projet (6 pts) + UML (8 pts)
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.mockExam = {
  title: "Partiel Blanc L3 : SallesCampus",
  durationMinutes: 90,
  totalPoints: 20,
  scenario: "À la bibliothèque, un étudiant peut demander une salle pour un créneau et consulter le statut de ses propres demandes. Une demande démarre « En attente ». Seul un bibliothécaire peut demander son attribution. Le service vérifie alors le créneau : s’il est libre, il confirme la demande et bloque le créneau ; s’il est pris, il refuse la demande sans modifier la réservation existante. Il n’y a pas de paiement.",
  timeAdvice: "Chrono réglé sur 1h30 (90 min) : Git ~25 min · Gestion de projet ~20 min · UML ~40 min · Relecture ~5 min.",
  qcmIds: [
    "s5-q1", "s5-q2", "s5-q3", "s5-q4", "s5-q5", "s5-q6", "s5-q7", "s5-q8",
    "s5-q9", "s5-q10", "s5-q11", "s5-q12", "s5-q13", "s5-q14", "s5-q15", "s5-q16",
    "s5-q17", "s5-q18", "s5-q19", "s5-q20"
  ],
  gitReadings: [
    {
      id: "exam-l1",
      code: "L1",
      points: 1,
      snippetTitle: "Rappel — Sortie 1 (git status)",
      snippet: "On branch feature/salles\nChanges to be committed:\n        modified:   docs/regles.md\nChanges not staged for commit:\n        modified:   README.md",
      prompt: "L’agent affirme : « ma modification du README est perdue puisqu’elle ne sera pas dans le commit ». Corrigez-le en une phrase : où est la modification et pourquoi ne sera-t-elle pas enregistrée dans ce commit ?",
      rubric: [
        { text: "La modification du README est toujours dans le répertoire/copie de travail (elle n'est pas perdue)", pts: 0.5 },
        { text: "Elle n'est pas préparée dans l'index (not staged / pas de git add), donc elle ne figurera pas dans ce commit", pts: 0.5 }
      ]
    },
    {
      id: "exam-l2",
      code: "L2 (complément barème 20/20)",
      points: 1,
      snippetTitle: "Rappel — Sortie 2 (git diff)",
      snippet: "--- a/docs/demande.md\n+++ b/docs/demande.md\n@@ -1 +1 @@\n-Statut initial : Confirmée\n+Statut initial : En attente",
      prompt: "En une phrase : quel changement exact décrit ce diff dans `docs/demande.md`, et pourquoi corrige-t-il une erreur métier de SallesCampus ?",
      rubric: [
        { text: "Le statut initial passe de « Confirmée » (supprimé, -) à « En attente » (ajouté, +)", pts: 0.5 },
        { text: "Cohérent avec la règle SallesCampus : une demande démarre toujours « En attente »", pts: 0.5 }
      ]
    }
  ],
  umlSections: [
    {
      id: "exam-c1",
      code: "C1",
      title: "C1. Qui peut faire quoi ? — 2 points",
      intro: "Voici le diagramme de cas d’utilisation proposé par l’agent. Les rectangles « acteur » représentent les rôles externes. Les numéros U1 à U4 servent à désigner les cas dans vos réponses.",
      image: "assets/salles-usecase.png",
      items: [
        {
          id: "exam-1a",
          label: "1a · 1 pt",
          prompt: "Un cas donne un droit à un acteur qui ne devrait pas l’avoir. Quel lien précis faut-il supprimer ? Qui garde ce droit ?",
          rubric: [
            { text: "Supprimer le lien Étudiant — U3 (Attribuer une salle)", pts: 0.5 },
            { text: "Seul le bibliothécaire garde le droit d’attribution", pts: 0.5 }
          ]
        },
        {
          id: "exam-1b",
          label: "1b · 1 pt",
          prompt: "Indépendamment de cette erreur de droit, quel cas entier faut-il retirer ? Citez la règle de SallesCampus qui justifie ce retrait.",
          rubric: [
            { text: "Retirer U4 (Payer une caution)", pts: 0.5 },
            { text: "Règle SallesCampus : aucun paiement dans la version décrite", pts: 0.5 }
          ]
        }
      ]
    },
    {
      id: "exam-c2",
      code: "C2",
      title: "C2. Que se passe-t-il après la vérification ? — 3 points",
      intro: "Ce diagramme d’activité commence quand le bibliothécaire traite une demande en attente. Lisez les flèches avant de répondre.",
      image: "assets/salles-activite.png",
      items: [
        {
          id: "exam-2a",
          label: "2a · 1 pt",
          prompt: "Où est l’erreur de symbole ? Que signifie le symbole dessiné à cet endroit en UML ?",
          rubric: [
            { text: "La barre noire épaisse après A, avant C et D", pts: 0.5 },
            { text: "Fork (fourche) : ouvre deux branches en parallèle (ET)", pts: 0.5 }
          ]
        },
        {
          id: "exam-2b",
          label: "2b · 1 pt",
          prompt: "Par quel symbole faut-il le remplacer ? Pourquoi le service a-t-il besoin de ce type de nœud ?",
          rubric: [
            { text: "Remplacer par un losange de décision", pts: 0.5 },
            { text: "Une seule issue exclusive possible (OU) : confirmer OU refuser", pts: 0.5 }
          ]
        },
        {
          id: "exam-2c",
          label: "2c · 1 pt",
          prompt: "Écrivez les deux conditions à placer sur les flèches corrigées : vers C [ … ] ; vers D [ … ].",
          rubric: [
            { text: "Vers C : [créneau libre]", pts: 0.5 },
            { text: "Vers D : [créneau pris]", pts: 0.5 }
          ]
        }
      ]
    },
    {
      id: "exam-c3",
      code: "C3",
      title: "C3. Que devient une demande ? — 3 points",
      intro: "Ce diagramme d’états suit une seule demande. Les transitions T1 et T2 sont déclenchées par le bibliothécaire. Dans cette version, une décision de confirmation ou de refus est définitive.",
      image: "assets/salles-etats.png",
      items: [
        {
          id: "exam-3a",
          label: "3a · 1 pt",
          prompt: "Suivez la flèche qui part du point noir. Dans quel état le dessin place-t-il une demande à sa création ? Vers quel état devrait-elle pointer ?",
          rubric: [
            { text: "Le dessin démarre en « Confirmée »", pts: 0.5 },
            { text: "Elle devrait pointer vers « En attente »", pts: 0.5 }
          ]
        },
        {
          id: "exam-3b",
          label: "3b · 1 pt",
          prompt: "Une transition numérotée est interdite par la règle de décision définitive. Donnez son numéro et expliquez pourquoi il faut la supprimer.",
          rubric: [
            { text: "Supprimer la transition T3", pts: 0.5 },
            { text: "Une confirmation est définitive ; elle ne peut pas redevenir un refus", pts: 0.5 }
          ]
        },
        {
          id: "exam-3c",
          label: "3c · 1 pt",
          prompt: "Après correction, une deuxième demande vise un créneau déjà pris. Quelle transition numérotée suit-elle lors de son traitement et dans quel état arrive-t-elle ?",
          rubric: [
            { text: "Elle suit la transition T2", pts: 0.5 },
            { text: "Elle arrive dans l'état « Refusée »", pts: 0.5 }
          ]
        }
      ]
    }
  ]
};

// Configuration du Partiel Blanc "Format Exact du Vrai Partiel" (générateur aléatoire /20)
// 25 QCM Git (5 pts) + 25 QCM Gestion (5 pts) + 4 Questions ouvertes (4 pts) + 3 Diagrammes UML : Activité, Séquence + 1 autre (6 pts)
window.REVISION_DATA.realExamConfig = {
  title: "Partiel Blanc — Format Exact du Partiel",
  durationMinutes: 90,
  gitQcmCount: 25,
  gestionQcmCount: 25,
  qcmPointValue: 0.2, // 50 × 0,2 = 10 pts
  openGitCount: 2,
  openGestionCount: 2, // 4 × 1 pt = 4 pts
  umlPools: {
    activite: ["uml-case-bonus-act-cmd", "uml-case-credit", "uml-case-salles-act"],
    sequence: ["uml-case-bonus-seq-emprunt", "uml-case-mail", "uml-case-bonus-seq"],
    autre: [
      { id: "uml-case-tondeuse", group: "etats", label: "États-transitions" },
      { id: "uml-case-salles-etats", group: "etats", label: "États-transitions" },
      { id: "uml-case-salles-uc", group: "usecase", label: "Cas d'utilisation" },
      { id: "uml-case-bonus-classes", group: "classes", label: "Classes & Objets" }
    ]
  }
};
