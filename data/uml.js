// Données complètes de l'Atelier UML : Méthode d'explication, Aide-mémoire SVG, 6 vrais diagrammes + 2 cas bonus
window.REVISION_DATA = window.REVISION_DATA || {};

window.REVISION_DATA.umlMethod = {
  intro: "À l'examen, aucun diagramme n'est à dessiner : on vous demande de LIRE, d'EXPLIQUER clairement en français ou de DÉTECTER/CORRIGER une erreur par rapport à un énoncé. Suivez toujours cette grille en 4 étapes !",
  steps: [
    {
      num: 1,
      title: "Identifier le type et l'objet du diagramme",
      detail: "Nommez immédiatement le type de diagramme et ce qu'il modélise (le système, l'objet suivi, le processus ou l'interaction).",
      phrase: "« Ce diagramme [de séquence / d'états / d'activité / de cas d'utilisation] représente le cycle de vie / le processus / les échanges autour de [nom du système ou objet]… »"
    },
    {
      num: 2,
      title: "Lister les protagonistes ou états principaux",
      detail: "Citez les acteurs externes (cas d'utilisation), les participants/lifelines (séquence), les couloirs (activité), les états stables (états-transitions) ou les classes (classes).",
      phrase: "« Il fait intervenir [X acteurs / lifelines / états] : [Nom 1] qui [rôle], [Nom 2] qui [rôle]… »"
    },
    {
      num: 3,
      title: "Dérouler la logique en lisant les symboles exacts",
      detail: "Suivez le sens de lecture : du point noir vers la fin (activité/états), de haut en bas (séquence), ou les multiplicités à l'autre bout (classes). Traduisez chaque symbole : `événement [garde] / action`, `alt`, losange (OU) vs barre noire (ET).",
      phrase: "« Le processus démarre par… Si [garde], alors… En cas de [événement], l'objet passe de l'état A à l'état B en exécutant [action]. »"
    },
    {
      num: 4,
      title: "Traquer les 5 pièges classiques d'examen (mode Audit)",
      detail: "Comparez CHAQUE flèche avec l'énoncé ! Vérifiez : (1) droits d'acteurs et fonctionnalités hors périmètre, (2) barre noire Fork au lieu d'un losange Décision, (3) état initial au mauvais endroit, (4) transition interdite, (5) étiquettes inversées ou manquantes.",
      phrase: "« Erreur détectée : le symbole [X] signifie [Y], ce qui contredit la règle [Z]. Il faut le remplacer par [W]. »"
    }
  ],
  cheatsheetTypes: [
    {
      name: "Cas d'utilisation",
      question: "Qui utilise le système, et dans quel but ?",
      readDirection: "Acteurs dehors → ellipses dedans (PAS d'ordre chronologique !)",
      traps: [
        "Un trait acteur–cas ne donne PAS d'ordre d'étapes.",
        "«include» : Base ──► Inclus. «extend» : Extension ──► Base (sens inverse !).",
        "Vérifiez qu'un acteur n'est pas relié à un cas réservé à un autre rôle (ex: Étudiant relié à Attribuer)."
      ]
    },
    {
      name: "Activité",
      question: "Quelles étapes, quels choix, en quel ordre ?",
      readDirection: "Du disque noir (début) au disque cerclé (fin), en suivant les flèches et les couloirs.",
      traps: [
        "Losange = OU (1 seule branche). Barre noire = ET (parallèle Fork / attente Join).",
        "Un losange avec plusieurs entrées et 1 sortie est une FUSION, pas un nouveau test !",
        "Les rectangles à angles droits (ex: Dossier) représentent des données qui circulent, pas des actions (coins arrondis)."
      ]
    },
    {
      name: "États-transitions",
      question: "Que devient UN MÊME objet au fil du temps ?",
      readDirection: "Suivre le point noir initial vers le 1er état, puis lire `événement [garde] / action`.",
      traps: [
        "Ne pas confondre un ÉTAT (« En prêt », qui dure) et une ACTION (« prêter », un verbe).",
        "Une transition sur soi (boucle) exécute une action sans changer d'état.",
        "Le disque cerclé = fin définitive du cycle (pas un simple repos)."
      ]
    },
    {
      name: "Séquence",
      question: "Qui envoie quel message, dans quel ordre, et qui répond ?",
      readDirection: "De haut en bas le long des lignes de vie pointillées.",
      traps: [
        "Pointe pleine = synchrone (attend). Pointe ouverte = asynchrone. Pointillés = retour.",
        "Cadre `alt` = alternatives exclusives séparées par une ligne pointillée.",
        "Ne pas inventer ce qui n'est pas sur le diagramme (ex: pas de serveur mail externe si absent)."
      ]
    },
    {
      name: "Classes & Objets",
      question: "Quels types et règles existent (Classes) ? Quel exemple concret à l'instant t (Objets) ?",
      readDirection: "Pour 1 objet d'une classe, lire la multiplicité à l'AUTRE extrémité.",
      traps: [
        "Losange blanc = Agrégation (indépendant). Losange noir = Composition (disparaît avec le tout).",
        "Triangle vide = Héritage (pointe vers la classe générale : Roman ──▷ Livre).",
        "Objet = nom SOULIGNÉ (`l1 : Livre`) + valeurs concrètes (`titre = \"Dune\"`)."
      ]
    }
  ]
};

// =========================================================================
// AIDE-MÉMOIRE VISUEL COMPLET DES SYMBOLES UML (2 pages du PDF en SVG nets)
// =========================================================================
window.REVISION_DATA.umlSymbols = [
  {
    category: "Cas d'utilisation",
    subtitle: "Qui utilise le système, et dans quel but ?",
    items: [
      {
        name: "Acteur",
        desc: "Rôle extérieur au système : personne, organisation ou autre système. Toujours placé hors du rectangle.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><circle cx="60" cy="14" r="8" fill="none" stroke="currentColor" stroke-width="2"/><line x1="60" y1="22" x2="60" y2="44" stroke="currentColor" stroke-width="2"/><line x1="42" y1="30" x2="78" y2="30" stroke="currentColor" stroke-width="2"/><line x1="60" y1="44" x2="46" y2="62" stroke="currentColor" stroke-width="2"/><line x1="60" y1="44" x2="74" y2="62" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Frontière du système",
        desc: "Rectangle nommé qui délimite le périmètre : les cas d'utilisation sont dedans, les acteurs dehors.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="18" y="10" width="84" height="50" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="26" text-anchor="middle" font-size="11" fill="currentColor" font-weight="600">Portail</text><ellipse cx="60" cy="44" rx="24" ry="10" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="3 2"/></svg>`
      },
      {
        name: "Cas d'utilisation",
        desc: "Ellipse nommée (souvent avec un verbe) : objectif que le système permet à un acteur d'atteindre.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><ellipse cx="60" cy="35" rx="44" ry="18" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="39" text-anchor="middle" font-size="12" fill="currentColor">Réserver</text></svg>`
      },
      {
        name: "Association",
        desc: "Trait plein reliant un acteur au cas auquel il participe. Ne donne aucun ordre chronologique.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Inclusion «include»",
        desc: "Flèche en pointillés du cas de BASE vers le comportement NÉCESSAIRE qu'il inclut obligatoirement.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><text x="60" y="25" text-anchor="middle" font-size="11" fill="currentColor">«include»</text><line x1="16" y1="40" x2="98" y2="40" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><polyline points="90,33 102,40 90,47" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Extension «extend»",
        desc: "Flèche en pointillés du comportement SUPPLÉMENTAIRE (optionnel) vers le cas de BASE (qui fonctionne seul).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><text x="60" y="25" text-anchor="middle" font-size="11" fill="currentColor">«extend»</text><line x1="16" y1="40" x2="98" y2="40" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><polyline points="90,33 102,40 90,47" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="60" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.75">Ext. ──► Base</text></svg>`
      }
    ]
  },
  {
    category: "Activité",
    subtitle: "Quelles étapes, quels choix, en quel ordre ?",
    items: [
      {
        name: "Début / Fin de l'activité",
        desc: "Disque noir plein : point de départ. Disque noir cerclé : fin de toute l'activité. (Cercle avec croix ⊗ : fin d'un seul flux).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><circle cx="36" cy="35" r="10" fill="currentColor"/><circle cx="84" cy="35" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="84" cy="35" r="7" fill="currentColor"/></svg>`
      },
      {
        name: "Action",
        desc: "Rectangle aux coins arrondis : étape à réaliser. Le libellé est généralement un verbe.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="20" y="18" width="80" height="34" rx="14" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="39" text-anchor="middle" font-size="12" fill="currentColor">Vérifier</text></svg>`
      },
      {
        name: "Décision : OU",
        desc: "Losange à 1 entrée et plusieurs sorties. Des gardes [condition] indiquent l'unique voie à suivre.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="14" y1="35" x2="42" y2="35" stroke="currentColor" stroke-width="2"/><polygon points="60,18 78,35 60,52 42,35" fill="none" stroke="currentColor" stroke-width="2"/><line x1="78" y1="35" x2="104" y2="20" stroke="currentColor" stroke-width="2"/><line x1="78" y1="35" x2="104" y2="50" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Fusion : OU",
        desc: "Losange à plusieurs entrées et 1 sortie. Rassemble des chemins alternatifs : un seul suffit pour continuer.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="20" x2="42" y2="35" stroke="currentColor" stroke-width="2"/><line x1="16" y1="50" x2="42" y2="35" stroke="currentColor" stroke-width="2"/><polygon points="60,18 78,35 60,52 42,35" fill="none" stroke="currentColor" stroke-width="2"/><line x1="78" y1="35" x2="106" y2="35" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Fourche (Fork) : ET",
        desc: "Barre noire épaisse : 1 entrée, plusieurs sorties. Lance toutes les branches EN PARALLÈLE.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="35" x2="54" y2="35" stroke="currentColor" stroke-width="2"/><rect x="55" y="12" width="7" height="46" fill="currentColor"/><line x1="62" y1="24" x2="104" y2="24" stroke="currentColor" stroke-width="2"/><line x1="62" y1="46" x2="104" y2="46" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Synchronisation (Join) : ET",
        desc: "Barre noire épaisse : plusieurs entrées, 1 sortie. Attend par défaut la fin de TOUTES les branches.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="24" x2="56" y2="24" stroke="currentColor" stroke-width="2"/><line x1="16" y1="46" x2="56" y2="46" stroke="currentColor" stroke-width="2"/><rect x="57" y="12" width="7" height="46" fill="currentColor"/><line x1="64" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Couloirs (Swimlanes)",
        desc: "Colonnes ou bandes regroupant les actions réalisées par un même rôle, acteur ou service.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="18" y="12" width="84" height="46" fill="none" stroke="currentColor" stroke-width="2"/><line x1="60" y1="12" x2="60" y2="58" stroke="currentColor" stroke-width="2"/><line x1="18" y1="26" x2="102" y2="26" stroke="currentColor" stroke-width="1.5"/></svg>`
      }
    ]
  },
  {
    category: "États-transitions",
    subtitle: "Que devient un même objet au fil du temps ?",
    items: [
      {
        name: "État",
        desc: "Situation qui peut durer : « En prêt » est un état ; « prêter » est une action.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="20" y="18" width="80" height="34" rx="10" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="39" text-anchor="middle" font-size="12" fill="currentColor">En prêt</text></svg>`
      },
      {
        name: "Initial / Final",
        desc: "Disque noir : suivre la flèche vers le premier état. Disque cerclé : fin définitive du cycle représenté.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><circle cx="36" cy="35" r="10" fill="currentColor"/><circle cx="84" cy="35" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="84" cy="35" r="7" fill="currentColor"/></svg>`
      },
      {
        name: "Transition : événement [garde] / action",
        desc: "L'événement déclenche le passage SI la [garde] est vraie, et exécute l'/action pendant le franchissement.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><text x="60" y="25" text-anchor="middle" font-size="9.5" fill="currentColor">ev [garde] / act</text><line x1="14" y1="40" x2="98" y2="40" stroke="currentColor" stroke-width="2"/><polyline points="90,33 102,40 90,47" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Transition sur soi",
        desc: "La flèche revient au même état : un événement déclenche une action sans changer l'état de l'objet.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="20" y="30" width="60" height="28" rx="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M 65 30 L 65 14 L 98 14 L 98 44 L 84 44" fill="none" stroke="currentColor" stroke-width="2"/><polyline points="90,39 81,44 90,49" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
      }
    ]
  },
  {
    category: "Classes",
    subtitle: "Quels types existent et comment sont-ils liés ? (Règle générale)",
    items: [
      {
        name: "Classe (Nom / Attributs / Opérations)",
        desc: "Modèle commun à plusieurs objets : boîte en 3 compartiments (nom, attributs typés, opérations).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="20" y="6" width="80" height="58" fill="none" stroke="currentColor" stroke-width="2"/><line x1="20" y1="24" x2="100" y2="24" stroke="currentColor" stroke-width="1.5"/><line x1="20" y1="44" x2="100" y2="44" stroke="currentColor" stroke-width="1.5"/><text x="60" y="19" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">Livre</text><text x="26" y="37" font-size="9" fill="currentColor">titre : Texte</text><text x="26" y="57" font-size="9" fill="currentColor">prêter()</text></svg>`
      },
      {
        name: "Multiplicité (Cardinalité)",
        desc: "1 (exactement un), 0..1 (zéro ou un), 0..* (zéro ou plusieurs), 1..* (au moins un). Lire le chiffre à l'AUTRE bout !",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="40" x2="104" y2="40" stroke="currentColor" stroke-width="2"/><text x="24" y="31" font-size="11" font-weight="700" fill="currentColor">1</text><text x="82" y="31" font-size="11" font-weight="700" fill="currentColor">0..*</text></svg>`
      },
      {
        name: "Agrégation (Losange blanc)",
        desc: "Losange vide du côté du tout : lien faible. Les parties peuvent exister indépendamment du tout.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><polygon points="18,35 32,26 46,35 32,44" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/><line x1="46" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Composition (Losange noir)",
        desc: "Losange plein du côté du tout : lien fort. Les parties encore rattachées disparaissent si le tout est détruit.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><polygon points="18,35 32,26 46,35 32,44" fill="currentColor" stroke="currentColor" stroke-width="2"/><line x1="46" y1="35" x2="104" y2="35" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Généralisation (Héritage)",
        desc: "Flèche à triangle vide pointant vers la classe générale (mère). Ex : un Roman EST UN Livre.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="35" x2="84" y2="35" stroke="currentColor" stroke-width="2"/><polygon points="84,26 104,35 84,44" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/></svg>`
      }
    ]
  },
  {
    category: "Objets",
    subtitle: "Quels objets concrets sont liés à cet instant précis ?",
    items: [
      {
        name: "Objet (Instance) & Valeurs",
        desc: "Rectangle au nom SOULIGNÉ (`l1 : Livre`) avec des valeurs concrètes (`titre = \"Dune\"`), pas juste des types.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="14" y="10" width="92" height="50" fill="none" stroke="currentColor" stroke-width="2"/><line x1="14" y1="32" x2="106" y2="32" stroke="currentColor" stroke-width="1.5"/><text x="60" y="25" text-anchor="middle" font-size="11" text-decoration="underline" font-weight="600" fill="currentColor">l1 : Livre</text><text x="60" y="49" text-anchor="middle" font-size="10" fill="currentColor">titre = "Dune"</text></svg>`
      },
      {
        name: "Lien entre objets",
        desc: "Trait plein reliant deux instances effectivement liées dans la situation concrète représentée (sans multiplicités).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="8" y="24" width="32" height="22" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="24" y="38" text-anchor="middle" font-size="9" text-decoration="underline" fill="currentColor">a1</text><line x1="40" y1="35" x2="80" y2="35" stroke="currentColor" stroke-width="2"/><rect x="80" y="24" width="32" height="22" fill="none" stroke="currentColor" stroke-width="1.8"/><text x="96" y="38" text-anchor="middle" font-size="9" text-decoration="underline" fill="currentColor">l1</text></svg>`
      }
    ]
  },
  {
    category: "Séquence",
    subtitle: "Qui envoie quel message, et dans quel ordre ? (De haut en bas)",
    items: [
      {
        name: "Participant, Ligne de vie & Activation",
        desc: "Boîte en haut, pointillés verticaux = temps qui passe. Rectangle vertical étroit = période d'exécution (activation).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="34" y="6" width="52" height="20" fill="none" stroke="currentColor" stroke-width="2"/><text x="60" y="20" text-anchor="middle" font-size="10" fill="currentColor">Portail</text><line x1="60" y1="26" x2="60" y2="66" stroke="currentColor" stroke-width="1.8" stroke-dasharray="4 3"/><rect x="55" y="36" width="10" height="22" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/></svg>`
      },
      {
        name: "Appel synchrone",
        desc: "Trait plein + pointe triangulaire PLEINE. L'appelant attend la fin de l'appel (bloquant).",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="35" x2="90" y2="35" stroke="currentColor" stroke-width="2"/><polygon points="90,28 104,35 90,42" fill="currentColor"/></svg>`
      },
      {
        name: "Message asynchrone",
        desc: "Trait plein + pointe OUVERTE. L'émetteur peut continuer son exécution sans attendre.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="16" y1="35" x2="100" y2="35" stroke="currentColor" stroke-width="2"/><polyline points="88,28 102,35 88,42" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Retour",
        desc: "Flèche en pointillés vers l'appelant : indique un résultat ou une réponse, et non un nouvel appel.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><line x1="104" y1="35" x2="20" y2="35" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/><polyline points="30,28 18,35 30,42" fill="none" stroke="currentColor" stroke-width="2"/></svg>`
      },
      {
        name: "Fragment alt",
        desc: "Cadre découpé par des pointillés en alternatives exclusives : les gardes [condition] indiquent quel scénario suivre.",
        svg: `<svg viewBox="0 0 120 70" class="sym-svg"><rect x="16" y="10" width="88" height="50" fill="none" stroke="currentColor" stroke-width="1.8"/><polygon points="16,10 44,10 44,22 36,27 16,27" fill="none" stroke="currentColor" stroke-width="1.5"/><text x="29" y="21" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor">alt</text><line x1="16" y1="37" x2="104" y2="37" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3"/></svg>`
      }
    ]
  }
];

// =========================================================================
// LES 6 VRAIS DIAGRAMMES DU COURS/PARTIEL + 2 CAS BONUS ORIGINAUX
// =========================================================================
window.REVISION_DATA.umlCases = [
  // ---------- SÉRIE 1 : EXPLIQUER & ANALYSER (revision_UML.docx) ----------
  {
    id: "uml-case-mail",
    series: "analyser",
    badge: "Révision UML — 3A",
    type: "Diagramme de séquence",
    title: "Envoyer un courriel",
    image: "assets/uml-sequence-mail.jpeg",
    context: "Un utilisateur clique pour rédiger un courriel dans son navigateur, saisit son message et le soumet au serveur qui vérifie les données avant de les enregistrer en base.",
    examTip: "Regardez attentivement le type de chaque flèche (pointe pleine vs pointillée), les auto-appels (flèches qui reviennent sur la même ligne de vie) et le cadre `alt`. Ne supposez rien qui ne soit pas dessiné !",
    questions: [
      {
        q: "1. Décrivez le scénario représenté étape par étape.",
        a: "L’utilisateur actionne le bouton « écrire mail ». Le navigateur charge sa fenêtre par un auto-appel (`chargerfemetre`), puis renvoie/affiche le formulaire d’envoi à l’utilisateur. L’utilisateur saisit et valide l’envoi. Le navigateur transmet la `Requête` au serveur, qui vérifie les données via un auto-appel (`VerifDonnees`). Le cadre `alt` sépare deux issues exclusives :\n• `[Données ok]` : le serveur enregistre les données dans la Base de données puis renvoie une `Confirmation envoi mail` au navigateur.\n• `[Erreur données]` : le serveur renvoie un `message d'erreur` au navigateur sans enregistrement représenté."
      },
      {
        q: "2. Quel est le rôle de chaque lifeline (ligne de vie) ?",
        a: "• **Utilisateur** : déclenche l'ouverture du formulaire, puis saisit et valide l'envoi.\n• **Navigateur** : charge et affiche le formulaire, transmet la requête au serveur et reçoit le retour.\n• **Serveur** : reçoit la requête, vérifie les données, décide du scénario (`alt`) et renvoie la réponse.\n• **Base de données** : reçoit et stocke les données lorsque celles-ci sont valides."
      },
      {
        q: "3. Quels sont les messages synchrones, asynchrones et retours ?",
        a: "• **Appels synchrones** (trait plein + pointe pleine) : `Actionner bouton écrire mail`, `chargerfemetre`, `Saisie et validation d'envoi`, `Requête`, `VerifDonnees`, `Enregistrement données`.\n• **Messages asynchrones** : aucun n'est explicitement représenté.\n• **Retours** (flèches pointillées) : `Affichage du formulaire envoi`, `Confirmation envoi mail` et `message d'erreur`."
      },
      {
        q: "4. Comment interpréter les activations (rectangles verticaux) ?",
        a: "Les rectangles étroits marquent les périodes de prise en charge d'un traitement (ex. le serveur traite la requête et vérifie les données). **Nuance importante du corrigé** : ici les barres sont dessinées de manière approximative (notamment la barre de la Base de données qui démarre très tôt), il ne faut donc pas en déduire une durée mesurée ni un traitement de la base avant l'appel d'enregistrement."
      },
      {
        q: "5. Quel est le but global de cette interaction ?",
        a: "Traiter la soumission d’un formulaire de courriel, valider les données et informer l’utilisateur du succès ou de l’erreur. *(Remarque fine : le diagramme montre l'enregistrement en base et une confirmation, mais ni serveur SMTP externe ni livraison effective au destinataire.)*"
      }
    ]
  },
  {
    id: "uml-case-tondeuse",
    series: "analyser",
    badge: "Révision UML — 3B",
    type: "Diagramme d'états-transitions",
    title: "Le robot tondeuse",
    image: "assets/uml-etat-tondeuse.png",
    context: "Ce diagramme décrit le fonctionnement autonome d'un robot tondeuse entre sa station de charge, sa phase de tonte et son retour à la base.",
    examTip: "Dans un diagramme d'états, distinguez toujours : les ÉTATS (boîtes), les ÉVÉNEMENTS (ce qui survient), les GARDES `[entre crochets]` (conditions) et les ACTIONS `/ après slash` (ce qui est exécuté). Repérez aussi les transitions sur soi !",
    questions: [
      {
        q: "1. Quel est l’objet ou la classe dont on décrit le cycle de vie ?",
        a: "On décrit le cycle de vie du **robot tondeuse** (et non uniquement celui de la batterie ou de la station de charge)."
      },
      {
        q: "2. Listez les états présents et leur signification.",
        a: "Il y a **3 états** :\n• **Arrêté / chargement** : le robot est à sa base et recharge sa batterie (`Do: recharger la batterie`).\n• **Tonte aléatoire** : le robot se déplace et coupe l’herbe aléatoirement (`Do: Déplacement et coupe aléatoire`).\n• **Recherche Base** : le robot arrête sa lame et suit le fil périphérique jusqu’à retrouver sa station de charge."
      },
      {
        q: "3. Quel événement déclenche la transition `Tonte aléatoire` → `Recherche Base` ?",
        a: "Deux flèches mènent de `Tonte aléatoire` vers `Recherche Base` :\n1. L'événement **`Détection Pluie`**.\n2. Les deux conditions reliées par OU : **`[Batterie < Seuil Bas]` OU `[Temps de tonte terminé]`**.\nUn seul de ces trois motifs suffit. Si la question demande un *événement* au sens strict, **`Détection Pluie`** est celui explicitement étiqueté comme tel."
      },
      {
        q: "4. Décrivez le comportement global du système.",
        a: "Le robot quitte l'état `Arrêté / chargement` pour `Tonte aléatoire` soit automatiquement à l'heure de départ si `[Batterie chargée à 100%]`, soit manuellement via le `Bouton Marche` si `[Batterie > Seuil Minimum]`. Pendant la tonte, deux transitions sur soi le maintiennent dans l'état `Tonte aléatoire` : devant un obstacle il change de direction, et au fil périphérique il fait demi-tour vers l'intérieur. Dès que la pluie est détectée, que la batterie passe sous le seuil bas ou que le temps de tonte est écoulé, il passe en `Recherche Base` (lame arrêtée, suivi du fil). Enfin, lors de la `Détection Connecteur Base`, il s'amarre, coupe le moteur et revient en `Arrêté / chargement`."
      }
    ]
  },
  {
    id: "uml-case-credit",
    series: "analyser",
    badge: "Révision UML — 3C",
    type: "Diagramme d'activité",
    title: "Traiter une demande de crédit",
    image: "assets/uml-activite-credit.png",
    context: "Ce diagramme à 4 couloirs modélise le traitement d'une demande de crédit entre le client, l'agence locale, le système automatisé et l'agent régional. Attention : il comporte une erreur d'étiquetage dans l'énoncé !",
    examTip: "Piège réel présent sur ce sujet : repérez la différence entre le losange de DÉCISION (1 entrée, 2 sorties) et le losange de FUSION vide avant « Refus » (2 entrées, 1 sortie), ET vérifiez la cohérence des étiquettes (`OK` écrit sur la branche vers `Refus`!).",
    questions: [
      {
        q: "1. Quel processus est représenté et à quoi servent les 4 colonnes ?",
        a: "Il représente le processus de **traitement d'une demande de crédit**, du dépôt par le client jusqu'au refus ou au déblocage des fonds. Les 4 colonnes sont des **couloirs (swimlanes)** qui répartissent les responsabilités : `client`, `Agent de l'agence locale`, `Système Automatisé` et `Agent régional`."
      },
      {
        q: "2. Quelles sont les étapes principales (et que sont « Dossier » / « Dossier scoré ») ?",
        a: "1. Le client fait une `Demande de Crédit`.\n2. L’agent local saisit la demande et les pièces.\n3. Le système automatisé contrôle la `Conformité ?`.\n4. Si conforme, l’agent régional examine le `Score ok?`.\n5. Issue : soit `Refus` (puis fin de l'activité), soit `Déblocage des fonds`.\n*Attention* : `Dossier` et `Dossier scoré` (rectangles à angles droits) désignent des **objets/données qui circulent**, pas des actions humaines."
      },
      {
        q: "3. Identifiez les décisions (et ne tombez pas dans le piège du 3e losange !).",
        a: "Il y a **2 losanges de décision** : `Conformité ?` et `Score ok?`.\nLe 3e losange vide juste avant `Refus` n'est PAS une décision : c'est un **losange de fusion** (2 branches entrantes, 1 sortante) qui rassemble les deux motifs de refus sans faire de contrôle."
      },
      {
        q: "4. Expliquez les conditions des transitions (et l’erreur dans le dessin !).",
        a: "• Depuis `Conformité ?` : `OK` mène au `Dossier scoré` ; la branche sans étiquette vers la fusion/`Refus` signifie `[non conforme]`.\n• Depuis `Score ok?` : **Erreur dans le diagramme original !** La flèche qui va vers `Refus` est étiquetée `OK` par erreur alors qu'elle devrait porter **`[score insuffisant]`** (ou `KO`), tandis que la branche vers `Déblocage des fonds` correspond à **`[score acceptable / OK]`**."
      },
      {
        q: "5. Reformulez le processus en français courant (logique corrigée).",
        a: "Le client dépose une demande de crédit qui est saisie avec ses pièces par l'agent d'agence locale. Le système automatisé vérifie la conformité du dossier : s'il n'est pas conforme, la demande est refusée. Sinon, le dossier scoré est transmis à l'agent régional qui examine le score : si le score est suffisant, les fonds sont débloqués pour le client ; sinon, la demande est refusée."
      }
    ]
  },

  // ---------- SÉRIE 2 : DÉTECTER & CORRIGER DES ERREURS (revision_S5.docx — SallesCampus) ----------
  {
    id: "uml-case-salles-uc",
    series: "corriger",
    badge: "Partiel blanc S5 — C1 (2 pts)",
    type: "Cas d'utilisation (Audit)",
    title: "SallesCampus — Qui peut faire quoi ?",
    image: "assets/salles-usecase.png",
    context: "Règles SallesCampus : « À la bibliothèque, un étudiant peut demander une salle pour un créneau et consulter le statut de ses propres demandes. Une demande démarre « En attente ». Seul un bibliothécaire peut demander son attribution. Le service vérifie alors le créneau : s’il est libre, il confirme la demande et bloque le créneau ; s’il est pris, il refuse la demande sans modifier la réservation existante. Il n’y a pas de paiement. »",
    examTip: "En audit de Cas d'utilisation, comparez chaque trait et chaque ellipse mot à mot avec l'énoncé : (1) qui a le droit de faire quoi ? (2) y a-t-il un cas hors périmètre ?",
    correctedCaption: "Version corrigée : lien Étudiant–U3 supprimé (seul le Bibliothécaire attribue) et cas U4 « Payer une caution » retiré (hors périmètre : aucun paiement).",
    correctedSvg: `<svg viewBox="0 0 560 250" class="corrected-svg">
      <rect x="175" y="14" width="365" height="222" rx="6" fill="var(--bg-surface)" stroke="currentColor" stroke-width="2"/>
      <text x="357" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">SallesCampus (Corrigé ✓)</text>
      <!-- Acteurs -->
      <rect x="20" y="68" width="120" height="46" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="80" y="88" text-anchor="middle" font-size="11" fill="currentColor">« acteur »</text>
      <text x="80" y="105" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Étudiant</text>
      <rect x="20" y="168" width="120" height="46" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="80" y="188" text-anchor="middle" font-size="11" fill="currentColor">« acteur »</text>
      <text x="80" y="205" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Bibliothécaire</text>
      <!-- U4 barré -->
      <ellipse cx="360" cy="64" rx="135" ry="17" fill="none" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.65"/>
      <text x="360" y="68" text-anchor="middle" font-size="12" fill="#ef4444" text-decoration="line-through">U4 · Payer une caution (RETIRÉ)</text>
      <!-- U1 -->
      <ellipse cx="360" cy="112" rx="135" ry="20" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <text x="360" y="117" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">U1 · Demander une salle</text>
      <!-- U2 -->
      <ellipse cx="360" cy="160" rx="145" ry="20" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <text x="360" y="165" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">U2 · Consulter ses demandes</text>
      <!-- U3 -->
      <ellipse cx="360" cy="208" rx="135" ry="20" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <text x="360" y="213" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">U3 · Attribuer une salle</text>
      <!-- Liens valides -->
      <line x1="140" y1="88" x2="225" y2="110" stroke="#10b981" stroke-width="2.2"/>
      <line x1="140" y1="100" x2="215" y2="156" stroke="#10b981" stroke-width="2.2"/>
      <line x1="140" y1="195" x2="225" y2="208" stroke="#10b981" stroke-width="2.2"/>
      <!-- Lien supprimé -->
      <line x1="120" y1="114" x2="230" y2="200" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
      <text x="195" y="178" font-size="11" font-weight="700" fill="#ef4444">✕ supprimé</text>
    </svg>`,
    questions: [
      {
        q: "1a (1 pt) — Un cas donne un droit à un acteur qui ne devrait pas l’avoir. Quel lien précis faut-il supprimer ? Qui garde ce droit ?",
        a: "• **Lien à supprimer** : le lien **Étudiant — U3 (Attribuer une salle)** (0,5 pt).\n• **Qui garde ce droit** : seul le **Bibliothécaire** garde le droit d'attribuer une salle (0,5 pt)."
      },
      {
        q: "1b (1 pt) — Indépendamment de cette erreur de droit, quel cas entier faut-il retirer ? Citez la règle de SallesCampus qui justifie ce retrait.",
        a: "• **Cas à retirer** : **U4 · Payer une caution** (0,5 pt).\n• **Justification** : l'énoncé précise explicitement « **Il n'y a pas de paiement** » (hors périmètre) (0,5 pt)."
      }
    ]
  },
  {
    id: "uml-case-salles-act",
    series: "corriger",
    badge: "Partiel blanc S5 — C2 (3 pts)",
    type: "Diagramme d'activité (Audit)",
    title: "SallesCampus — Que se passe-t-il après la vérification ?",
    image: "assets/salles-activite.png",
    context: "Ce diagramme d'activité commence quand le bibliothécaire traite une demande en attente. Règle : « Le service vérifie le créneau : s'il est libre, il confirme la demande et bloque le créneau ; s'il est pris, il refuse la demande. »",
    examTip: "C'est LE grand classique d'examen en Activité : confondre la barre noire (Fork = ET = exécute les 2 en même temps !) avec le losange (Décision = OU = choisit une seule issue selon une garde `[condition]`).",
    correctedCaption: "Version corrigée : la barre noire (Fork) est remplacée par un losange de DÉCISION avec les gardes mutuellement exclusives [créneau libre] et [créneau pris].",
    correctedSvg: `<svg viewBox="0 0 560 275" class="corrected-svg">
      <defs>
        <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
        </marker>
        <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- Start -->
      <circle cx="280" cy="18" r="7" fill="currentColor"/>
      <line x1="280" y1="25" x2="280" y2="48" stroke="currentColor" stroke-width="2" marker-end="url(#arrC)"/>
      <!-- Action A -->
      <rect x="175" y="50" width="210" height="40" rx="16" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="280" y="75" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">A · Vérifier le créneau</text>
      <line x1="280" y1="90" x2="280" y2="112" stroke="#10b981" stroke-width="2.2" marker-end="url(#arrG)"/>
      <!-- Losange de décision -->
      <polygon points="280,115 304,136 280,157 256,136" fill="rgba(16,185,129,0.14)" stroke="#10b981" stroke-width="2.5"/>
      <text x="372" y="132" font-size="11" font-weight="700" fill="#10b981">Losange de décision (OU)</text>
      <!-- Vers C -->
      <path d="M 256 136 L 140 136 L 140 176" fill="none" stroke="#10b981" stroke-width="2.2" marker-end="url(#arrG)"/>
      <text x="195" y="128" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">[créneau libre]</text>
      <!-- Vers D -->
      <path d="M 304 136 L 420 136 L 420 176" fill="none" stroke="#10b981" stroke-width="2.2" marker-end="url(#arrG)"/>
      <text x="368" y="154" text-anchor="middle" font-size="12" font-weight="700" fill="#10b981">[créneau pris]</text>
      <!-- Action C -->
      <rect x="24" y="179" width="232" height="46" rx="16" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="140" y="199" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">C · Confirmer la demande</text>
      <text x="140" y="216" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">et bloquer le créneau</text>
      <!-- Action D -->
      <rect x="304" y="179" width="232" height="46" rx="16" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="420" y="207" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor">D · Refuser la demande</text>
      <!-- Fins -->
      <line x1="140" y1="225" x2="140" y2="246" stroke="currentColor" stroke-width="2" marker-end="url(#arrC)"/>
      <circle cx="140" cy="259" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="140" cy="259" r="6" fill="currentColor"/>
      <line x1="420" y1="225" x2="420" y2="246" stroke="currentColor" stroke-width="2" marker-end="url(#arrC)"/>
      <circle cx="420" cy="259" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
      <circle cx="420" cy="259" r="6" fill="currentColor"/>
    </svg>`,
    questions: [
      {
        q: "2a (1 pt) — Où est l’erreur de symbole ? Que signifie le symbole dessiné à cet endroit en UML ?",
        a: "• **Emplacement** : la **barre noire épaisse** située après `A · Vérifier le créneau` et avant `C` et `D` (0,5 pt).\n• **Signification UML** : c'est une **fourche (fork)**, qui lance les deux branches **en parallèle (ET)** — cela voudrait dire que la demande est confirmée ET refusée en même temps ! (0,5 pt)."
      },
      {
        q: "2b (1 pt) — Par quel symbole faut-il le remplacer ? Pourquoi le service a-t-il besoin de ce type de nœud ?",
        a: "• **Symbole correct** : un **losange de décision** (0,5 pt).\n• **Justification** : il exprime un choix exclusif (**OU**) : après vérification, une seule issue est possible — soit confirmer la demande, soit la refuser (0,5 pt)."
      },
      {
        q: "2c (1 pt) — Écrivez les deux conditions (gardes) à placer sur les flèches corrigées : vers C [ … ] ; vers D [ … ].",
        a: "• Vers C : **`[créneau libre]`** (0,5 pt).\n• Vers D : **`[créneau pris]`** (ou `[créneau occupé / déjà pris]`) (0,5 pt)."
      }
    ]
  },
  {
    id: "uml-case-salles-etats",
    series: "corriger",
    badge: "Partiel blanc S5 — C3 (3 pts)",
    type: "États-transitions (Audit)",
    title: "SallesCampus — Que devient une demande ?",
    image: "assets/salles-etats.png",
    context: "Ce diagramme d'états suit UNE seule demande. Règles : « Une demande démarre « En attente ». Les transitions T1 et T2 sont déclenchées par le bibliothécaire. Dans cette version, une décision de confirmation ou de refus est définitive. »",
    examTip: "Vérifiez toujours 3 choses sur un diagramme d'états : (1) où pointe le point noir initial ? (2) toutes les transitions respectent-elles les règles métier (notamment les états définitifs) ? (3) savez-vous simuler pas à pas un scénario concret ?",
    correctedCaption: "Version corrigée : point noir dirigé vers « En attente », transition T3 supprimée (décision définitive), et parcours T2 → « Refusée » mis en évidence.",
    correctedSvg: `<svg viewBox="0 0 560 205" class="corrected-svg">
      <defs>
        <marker id="arrG2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981"/>
        </marker>
        <marker id="arrB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#3b82f6"/>
        </marker>
      </defs>
      <!-- Point initial corrigé -->
      <circle cx="32" cy="138" r="7" fill="#10b981"/>
      <line x1="39" y1="138" x2="76" y2="138" stroke="#10b981" stroke-width="2.5" marker-end="url(#arrG2)"/>
      <text x="52" y="122" text-anchor="middle" font-size="10" font-weight="700" fill="#10b981">départ ✓</text>
      <!-- Etat En attente -->
      <rect x="80" y="114" width="118" height="48" rx="14" fill="var(--bg-card)" stroke="#10b981" stroke-width="2.2"/>
      <text x="139" y="143" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">En attente</text>
      <!-- Etat Confirmée -->
      <rect x="275" y="24" width="118" height="48" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="334" y="53" text-anchor="middle" font-size="14" font-weight="600" fill="currentColor">Confirmée</text>
      <!-- Etat Refusée -->
      <rect x="424" y="114" width="116" height="48" rx="14" fill="var(--bg-card)" stroke="#3b82f6" stroke-width="2.2"/>
      <text x="482" y="143" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">Refusée</text>
      <!-- T1 -->
      <path d="M 198 124 Q 235 88 273 56" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#arrG2)"/>
      <text x="210" y="68" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">T1 : attribuer</text>
      <text x="210" y="82" text-anchor="middle" font-size="11" fill="currentColor">[créneau libre]</text>
      <!-- T2 -->
      <line x1="198" y1="146" x2="420" y2="146" stroke="#3b82f6" stroke-width="2.5" marker-end="url(#arrB2)"/>
      <text x="310" y="138" text-anchor="middle" font-size="11.5" font-weight="700" fill="#3b82f6">T2 : attribuer [créneau pris]</text>
      <!-- T3 supprimée -->
      <line x1="393" y1="60" x2="462" y2="110" stroke="#ef4444" stroke-width="1.8" stroke-dasharray="5 4" opacity="0.7"/>
      <text x="466" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444" text-decoration="line-through">T3 : annuler</text>
      <text x="466" y="86" text-anchor="middle" font-size="10" font-weight="700" fill="#ef4444">(✕ supprimée)</text>
    </svg>`,
    questions: [
      {
        q: "3a (1 pt) — Suivez la flèche qui part du point noir. Dans quel état le dessin place-t-il une demande à sa création ? Vers quel état devrait-elle pointer ?",
        a: "• **Erreur actuelle** : la flèche initiale pointe vers **`Confirmée`** (0,5 pt).\n• **Correction** : elle doit pointer vers **`En attente`**, car une demande démarre toujours « En attente » (0,5 pt)."
      },
      {
        q: "3b (1 pt) — Une transition numérotée est interdite par la règle de décision définitive. Donnez son numéro et expliquez pourquoi il faut la supprimer.",
        a: "• **Transition à supprimer** : **`T3`** (`T3 : annuler`) (0,5 pt).\n• **Explication** : une décision de confirmation est définitive dans cette version ; une demande `Confirmée` ne peut donc pas basculer ensuite en `Refusée` (0,5 pt)."
      },
      {
        q: "3c (1 pt) — Après correction, une deuxième demande vise un créneau déjà pris. Quelle transition numérotée suit-elle lors de son traitement et dans quel état arrive-t-elle ?",
        a: "• **Transition suivie** : **`T2`** (`attribuer [créneau pris]`) (0,5 pt).\n• **État d'arrivée** : **`Refusée`** (0,5 pt)."
      }
    ]
  },

  // ---------- SÉRIE 3 : BONUS INÉDITS (pour couvrir Classes/Objets et Séquence SallesCampus !) ----------
  {
    id: "uml-case-bonus-classes",
    series: "bonus",
    badge: "Entraînement Bonus — Classes & Objets",
    type: "Diagramme de classes & objets",
    title: "SallesCampus — Modèle des classes vs instantané d'objets",
    customSvg: `<svg viewBox="0 0 600 285" class="corrected-svg">
      <!-- Titre Classes -->
      <text x="16" y="22" font-size="12" font-weight="700" fill="var(--accent)">1. DIAGRAMME DE CLASSES (règle générale)</text>
      <!-- Classe Etudiant -->
      <rect x="16" y="34" width="142" height="82" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <line x1="16" y1="58" x2="158" y2="58" stroke="currentColor" stroke-width="1.5"/>
      <line x1="16" y1="90" x2="158" y2="90" stroke="currentColor" stroke-width="1.5"/>
      <text x="87" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Étudiant</text>
      <text x="24" y="78" font-size="11" fill="currentColor">nom : Texte</text>
      <text x="24" y="108" font-size="11" fill="currentColor">demanderSalle()</text>
      <!-- Classe Demande -->
      <rect x="228" y="34" width="152" height="82" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <line x1="228" y1="58" x2="380" y2="58" stroke="currentColor" stroke-width="1.5"/>
      <line x1="228" y1="90" x2="380" y2="90" stroke="currentColor" stroke-width="1.5"/>
      <text x="304" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Demande</text>
      <text x="236" y="78" font-size="11" fill="currentColor">statut : Texte</text>
      <text x="236" y="108" font-size="11" fill="currentColor">confirmer()</text>
      <!-- Classe Salle -->
      <rect x="448" y="34" width="136" height="82" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <line x1="448" y1="58" x2="584" y2="58" stroke="currentColor" stroke-width="1.5"/>
      <line x1="448" y1="90" x2="584" y2="90" stroke="currentColor" stroke-width="1.5"/>
      <text x="516" y="51" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Salle</text>
      <text x="456" y="78" font-size="11" fill="currentColor">code : Texte</text>
      <text x="456" y="108" font-size="11" fill="currentColor">estLibre(creneau)</text>
      <!-- Associations & multiplicités -->
      <line x1="158" y1="74" x2="228" y2="74" stroke="currentColor" stroke-width="2"/>
      <text x="166" y="66" font-size="12" font-weight="700" fill="var(--accent)">1</text>
      <text x="200" y="66" font-size="12" font-weight="700" fill="var(--accent)">0..*</text>
      <line x1="380" y1="74" x2="448" y2="74" stroke="currentColor" stroke-width="2"/>
      <text x="386" y="66" font-size="12" font-weight="700" fill="var(--accent)">0..*</text>
      <text x="434" y="66" font-size="12" font-weight="700" fill="var(--accent)">1</text>
      <!-- Séparateur -->
      <line x1="16" y1="142" x2="584" y2="142" stroke="currentColor" stroke-width="1" stroke-dasharray="5 5" opacity="0.4"/>
      <!-- Titre Objets -->
      <text x="16" y="168" font-size="12" font-weight="700" fill="#10b981">2. DIAGRAMME D'OBJETS (instantané concret à un instant t)</text>
      <!-- Objet e1 -->
      <rect x="16" y="182" width="142" height="70" rx="4" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <line x1="16" y1="210" x2="158" y2="210" stroke="#10b981" stroke-width="1.5"/>
      <text x="87" y="201" text-anchor="middle" font-size="12.5" font-weight="700" text-decoration="underline" fill="currentColor">e1 : Étudiant</text>
      <text x="24" y="234" font-size="11" fill="currentColor">nom = "Camille"</text>
      <!-- Objet d1 -->
      <rect x="228" y="182" width="152" height="70" rx="4" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <line x1="228" y1="210" x2="380" y2="210" stroke="#10b981" stroke-width="1.5"/>
      <text x="304" y="201" text-anchor="middle" font-size="12.5" font-weight="700" text-decoration="underline" fill="currentColor">d12 : Demande</text>
      <text x="236" y="234" font-size="11" fill="currentColor">statut = "En attente"</text>
      <!-- Objet s1 -->
      <rect x="448" y="182" width="136" height="70" rx="4" fill="var(--bg-card)" stroke="#10b981" stroke-width="2"/>
      <line x1="448" y1="210" x2="584" y2="210" stroke="#10b981" stroke-width="1.5"/>
      <text x="516" y="201" text-anchor="middle" font-size="12.5" font-weight="700" text-decoration="underline" fill="currentColor">sA : Salle</text>
      <text x="456" y="234" font-size="11" fill="currentColor">code = "Salle A"</text>
      <!-- Liens -->
      <line x1="158" y1="216" x2="228" y2="216" stroke="#10b981" stroke-width="2"/>
      <line x1="380" y1="216" x2="448" y2="216" stroke="#10b981" stroke-width="2"/>
    </svg>`,
    context: "La page 2 de votre aide-mémoire UML couvre les diagrammes de Classes et d'Objets ! Entraînez-vous à lire les multiplicités et à distinguer instantanément une classe d'une instance.",
    examTip: "Pour lire une multiplicité, placez-vous sur UN objet d'un côté et lisez le chiffre à l'AUTRE bout du trait. Dans un diagramme d'objets, vérifiez le soulignement et les valeurs concrètes.",
    questions: [
      {
        q: "1. Traduisez en français les multiplicités entre `Étudiant` et `Demande`, puis entre `Demande` et `Salle`.",
        a: "• **Étudiant — Demande (`1` — `0..*`)** : un étudiant peut effectuer **0, 1 ou plusieurs** demandes ; chaque demande appartient à **exactement 1** étudiant.\n• **Demande — Salle (`0..*` — `1`)** : une demande porte sur **exactement 1** salle ; une salle peut faire l'objet de **0, 1 ou plusieurs** demandes."
      },
      {
        q: "2. Quels sont les 3 indices visuels qui prouvent que la partie 2 est un diagramme d'objets (et non de classes) ?",
        a: "1. Les noms dans les en-têtes sont **soulignés** et de la forme `instance : Classe` (ex. `d12 : Demande`).\n2. Les attributs portent des **valeurs concrètes** (`statut = \"En attente\"`) au lieu de simples types (`statut : Texte`).\n3. Les traits entre boîtes sont des **liens** sans multiplicités (et les opérations ne sont pas affichées)."
      },
      {
        q: "3. Si on ajoutait une classe `SalleInformatique` reliée à `Salle` par un triangle vide pointant vers `Salle`, qu'est-ce que cela signifierait ?",
        a: "Une **généralisation (héritage)** : « une `SalleInformatique` EST UNE `Salle` ». Elle hérite des attributs (`code`) et opérations (`estLibre()`) de `Salle` tout en pouvant ajouter ses propres caractéristiques."
      }
    ]
  },
  {
    id: "uml-case-bonus-seq",
    series: "bonus",
    badge: "Entraînement Bonus — Séquence (Audit)",
    type: "Diagramme de séquence",
    title: "SallesCampus — Attribution d'une salle (trouvez l'erreur !)",
    customSvg: `<svg viewBox="0 0 600 280" class="corrected-svg">
      <defs>
        <marker id="arrFull" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
        <marker id="arrOpen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="currentColor" stroke-width="1.8"/>
        </marker>
      </defs>
      <!-- Lifelines headers -->
      <rect x="26" y="14" width="116" height="32" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="84" y="35" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Bibliothécaire</text>
      <rect x="234" y="14" width="132" height="32" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="300" y="35" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Service Salles</text>
      <rect x="462" y="14" width="112" height="32" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="2"/>
      <text x="518" y="35" text-anchor="middle" font-size="12.5" font-weight="700" fill="currentColor">Planning</text>
      <!-- Dashed lines -->
      <line x1="84" y1="46" x2="84" y2="268" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <line x1="300" y1="46" x2="300" y2="268" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <line x1="518" y1="46" x2="518" y2="268" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <!-- Activations -->
      <rect x="294" y="72" width="12" height="178" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <rect x="512" y="96" width="12" height="38" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <!-- Msg 1 -->
      <line x1="84" y1="74" x2="292" y2="74" stroke="currentColor" stroke-width="2" marker-end="url(#arrFull)"/>
      <text x="188" y="67" text-anchor="middle" font-size="11.5" fill="currentColor">1. attribuer(demande)</text>
      <!-- Msg 2 -->
      <line x1="306" y1="98" x2="510" y2="98" stroke="currentColor" stroke-width="2" marker-end="url(#arrFull)"/>
      <text x="408" y="91" text-anchor="middle" font-size="11.5" fill="currentColor">2. verifierCreneau()</text>
      <!-- Return 3 -->
      <line x1="510" y1="128" x2="308" y2="128" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrOpen)"/>
      <text x="408" y="121" text-anchor="middle" font-size="11" fill="currentColor">3. libre / pris</text>
      <!-- Cadre alt -->
      <rect x="44" y="144" width="520" height="114" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <polygon points="44,144 86,144 86,162 76,168 44,168" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.5"/>
      <text x="64" y="160" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">alt</text>
      <text x="98" y="162" font-size="11" font-weight="700" fill="#10b981">[créneau libre]</text>
      <!-- Msg 4 (OK) -->
      <line x1="306" y1="180" x2="514" y2="180" stroke="currentColor" stroke-width="2" marker-end="url(#arrFull)"/>
      <text x="410" y="173" text-anchor="middle" font-size="11" fill="currentColor">4. bloquerCreneau()</text>
      <line x1="292" y1="194" x2="88" y2="194" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrOpen)"/>
      <text x="188" y="188" text-anchor="middle" font-size="11" fill="currentColor">5. confirmée</text>
      <!-- Alt divider -->
      <line x1="44" y1="205" x2="564" y2="205" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="98" y="220" font-size="11" font-weight="700" fill="#ef4444">[créneau pris]</text>
      <!-- Msg 6 (ERREUR VOLONTAIRE!) -->
      <line x1="306" y1="234" x2="514" y2="234" stroke="#ef4444" stroke-width="2" marker-end="url(#arrFull)"/>
      <text x="410" y="228" text-anchor="middle" font-size="11" font-weight="700" fill="#ef4444">6. ecraserReservation()</text>
      <line x1="292" y1="248" x2="88" y2="248" stroke="currentColor" stroke-width="1.8" stroke-dasharray="5 4" marker-end="url(#arrOpen)"/>
      <text x="188" y="242" text-anchor="middle" font-size="11" fill="currentColor">7. refusée</text>
    </svg>`,
    context: "Un agent IA a généré ce diagramme de séquence pour l'attribution d'une salle dans SallesCampus. Rappel : « s'il est pris, il refuse la demande sans modifier la réservation existante ».",
    examTip: "Croisez toujours les messages dans chaque branche du `alt` avec les règles métier de l'énoncé !",
    questions: [
      {
        q: "1. Quelle nature ont les flèches 1, 2, 4 par rapport aux flèches 3, 5, 7 ?",
        a: "• **Flèches 1, 2, 4** (trait plein + pointe triangulaire pleine) : **appels synchrones** — l'appelant attend la fin du traitement.\n• **Flèches 3, 5, 7** (pointillés) : **retours / réponses** renvoyés à l'appelant."
      },
      {
        q: "2. Quelle erreur grave (en rouge) contredit les règles de SallesCampus dans le cadre `alt` ?",
        a: "Dans la branche `[créneau pris]`, le message **`6. ecraserReservation()`** envoyé au `Planning` est interdit ! L'énoncé stipule que si le créneau est pris, le service doit **refuser la demande sans modifier la réservation existante**. Il faut supprimer le message 6 et ne garder que le retour `refusée`."
      }
    ]
  },
  {
    id: "uml-case-bonus-act-cmd",
    series: "bonus",
    badge: "Spécial Partiel — Activité (Garanti !)",
    type: "Diagramme d'activité",
    title: "Traitement d'une commande (Couloirs, Décision, Fork & Join)",
    customSvg: `<svg viewBox="0 0 620 330" class="corrected-svg">
      <defs>
        <marker id="nActArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
      </defs>
      <!-- 3 Couloirs -->
      <rect x="8" y="8" width="188" height="314" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55"/>
      <rect x="196" y="8" width="224" height="314" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55"/>
      <rect x="420" y="8" width="192" height="314" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55"/>
      <rect x="8" y="8" width="188" height="28" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.4"/>
      <rect x="196" y="8" width="224" height="28" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.4"/>
      <rect x="420" y="8" width="192" height="28" fill="var(--bg-surface)" stroke="currentColor" stroke-width="1.4"/>
      <text x="102" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Client</text>
      <text x="308" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Système Boutique</text>
      <text x="516" y="27" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Entrepôt</text>
      <!-- Start -->
      <circle cx="102" cy="54" r="6" fill="currentColor"/>
      <line x1="102" y1="60" x2="102" y2="78" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <!-- Passer commande -->
      <rect x="26" y="80" width="152" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="102" y="101" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Passer commande</text>
      <line x1="178" y1="97" x2="226" y2="97" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <!-- Verifier paiement -->
      <rect x="228" y="80" width="160" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="308" y="101" text-anchor="middle" font-size="11.5" font-weight="600" fill="currentColor">Vérifier paiement</text>
      <line x1="308" y1="114" x2="308" y2="132" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <!-- Décision -->
      <polygon points="308,134 328,150 308,166 288,150" fill="var(--bg-card)" stroke="var(--accent)" stroke-width="2"/>
      <!-- Branche refusé -->
      <path d="M 288 150 L 102 150 L 102 184" fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <text x="200" y="143" text-anchor="middle" font-size="10.5" font-weight="700" fill="#ef4444">[paiement refusé]</text>
      <rect x="26" y="186" width="152" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="102" y="207" text-anchor="middle" font-size="11.5" fill="currentColor">Notifier échec</text>
      <line x1="102" y1="220" x2="102" y2="246" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <circle cx="102" cy="259" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="102" cy="259" r="5" fill="currentColor"/>
      <!-- Branche accepté -> Fork -->
      <line x1="308" y1="166" x2="308" y2="188" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <text x="355" y="180" text-anchor="middle" font-size="10.5" font-weight="700" fill="#10b981">[accepté]</text>
      <!-- Fork bar -->
      <rect x="236" y="190" width="290" height="7" fill="currentColor"/>
      <!-- Branche parallèle 1 : Facture -->
      <line x1="308" y1="197" x2="308" y2="216" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <rect x="230" y="218" width="156" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="308" y="239" text-anchor="middle" font-size="11.5" fill="currentColor">Éditer la facture</text>
      <!-- Branche parallèle 2 : Préparer colis -->
      <line x1="516" y1="197" x2="516" y2="216" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <rect x="440" y="218" width="152" height="34" rx="14" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="516" y="239" text-anchor="middle" font-size="11.5" fill="currentColor">Préparer le colis</text>
      <!-- Join bar -->
      <line x1="308" y1="252" x2="308" y2="271" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <line x1="516" y1="252" x2="516" y2="271" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <rect x="236" y="273" width="290" height="7" fill="currentColor"/>
      <!-- Expédier -> Fin -->
      <line x1="382" y1="280" x2="382" y2="294" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <rect x="302" y="295" width="160" height="22" rx="10" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="382" y="310" text-anchor="middle" font-size="11" font-weight="600" fill="currentColor">Expédier la commande</text>
      <line x1="462" y1="306" x2="496" y2="306" stroke="currentColor" stroke-width="1.8" marker-end="url(#nActArr)"/>
      <circle cx="510" cy="306" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/>
      <circle cx="510" cy="306" r="5" fill="currentColor"/>
    </svg>`,
    context: "Le diagramme d'activité est GARANTI au partiel ! Celui-ci combine tous les symboles clés à savoir expliquer : couloirs (swimlanes), losange de décision (OU), barre Fork (ET parallèle) et barre Join (synchronisation ET).",
    examTip: "Ne confondez jamais les 2 barres noires : celle du haut (1 entrée → 2 sorties) est un **Fork** (lance en parallèle) ; celle du bas (2 entrées → 1 sortie) est un **Join** (attend que les 2 soient finies avant d'expédier !).",
    questions: [
      {
        q: "1. Quel processus est représenté et quels sont les 3 couloirs (responsabilités) ?",
        a: "Le processus représente le **traitement d'une commande en ligne**, de la commande du client jusqu'à son expédition (ou notification d'échec). Les 3 couloirs répartissent les rôles : **Client** (passe la commande / reçoit la notification), **Système Boutique** (vérifie le paiement et édite la facture) et **Entrepôt** (prépare le colis)."
      },
      {
        q: "2. Quelle différence de sens sépare le losange (après Vérifier paiement) de la première barre noire épaisse ?",
        a: "• Le **losange** est un nœud de **décision (OU)** : une seule branche est suivie selon la garde — soit `[paiement refusé]` (notification d'échec puis fin), soit `[accepté]`.\n• La **première barre noire** (1 entrée → 2 sorties) est une **fourche / Fork (ET)** : elle lance **en parallèle** l'édition de la facture (Système Boutique) ET la préparation du colis (Entrepôt)."
      },
      {
        q: "3. Quel est le rôle exact de la seconde barre noire avant « Expédier la commande » ?",
        a: "C'est une **synchronisation (Join, logique ET)** : 2 entrées, 1 sortie. Elle **attend que les DEUX branches parallèles soient terminées** (facture éditée ET colis préparé) avant d'autoriser l'action `Expédier la commande`."
      },
      {
        q: "4. Reformulez l'intégralité du processus en français courant (format attendu au partiel).",
        a: "Le client passe une commande et le système vérifie le paiement. Si le paiement est refusé, un échec est notifié au client et le processus s'arrête. Si le paiement est accepté, le système édite la facture pendant qu'en parallèle l'entrepôt prépare le colis. Une fois la facture éditée ET le colis préparé, la commande est expédiée et l'activité se termine."
      }
    ]
  },
  {
    id: "uml-case-bonus-seq-emprunt",
    series: "bonus",
    badge: "Spécial Partiel — Séquence (Garanti !)",
    type: "Diagramme de séquence",
    title: "Emprunt d'un livre (Synchrone, Asynchrone, Auto-appel & alt)",
    customSvg: `<svg viewBox="0 0 620 315" class="corrected-svg">
      <defs>
        <marker id="nSeqFull" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor"/>
        </marker>
        <marker id="nSeqOpen" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 1 1 L 9 5 L 1 9" fill="none" stroke="currentColor" stroke-width="1.8"/>
        </marker>
      </defs>
      <!-- 4 Lifelines -->
      <rect x="16" y="12" width="96" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="64" y="31" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Lecteur</text>
      <rect x="162" y="12" width="112" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="218" y="31" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Portail Web</text>
      <rect x="328" y="12" width="118" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="387" y="31" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Service Prêt</text>
      <rect x="494" y="12" width="114" height="30" rx="4" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.8"/>
      <text x="551" y="31" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">Service Mail</text>
      <!-- Pointillés -->
      <line x1="64" y1="42" x2="64" y2="305" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="218" y1="42" x2="218" y2="305" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="387" y1="42" x2="387" y2="305" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/>
      <line x1="551" y1="42" x2="551" y2="305" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 4"/>
      <!-- Activations -->
      <rect x="212" y="64" width="12" height="222" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.6"/>
      <rect x="381" y="84" width="12" height="190" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.6"/>
      <rect x="545" y="186" width="12" height="34" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.6"/>
      <!-- 1. Synchrone -->
      <line x1="64" y1="68" x2="210" y2="68" stroke="currentColor" stroke-width="1.9" marker-end="url(#nSeqFull)"/>
      <text x="137" y="61" text-anchor="middle" font-size="10.5" fill="currentColor">1. demanderEmprunt(livre)</text>
      <!-- 2. Synchrone -->
      <line x1="224" y1="88" x2="379" y2="88" stroke="currentColor" stroke-width="1.9" marker-end="url(#nSeqFull)"/>
      <text x="302" y="81" text-anchor="middle" font-size="10.5" fill="currentColor">2. verifierDispo(livre)</text>
      <!-- 3. Auto-appel -->
      <path d="M 393 102 L 434 102 L 434 124 L 395 124" fill="none" stroke="currentColor" stroke-width="1.8" marker-end="url(#nSeqFull)"/>
      <text x="439" y="117" font-size="10.5" fill="currentColor">3. consulterStock()</text>
      <!-- Cadre alt -->
      <rect x="28" y="140" width="564" height="154" fill="none" stroke="currentColor" stroke-width="1.7"/>
      <polygon points="28,140 68,140 68,158 58,164 28,164" fill="var(--bg-card)" stroke="currentColor" stroke-width="1.5"/>
      <text x="48" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="currentColor">alt</text>
      <text x="78" y="158" font-size="10.5" font-weight="700" fill="#10b981">[exemplaire disponible]</text>
      <!-- 4. Asynchrone (pointe ouverte!) -->
      <line x1="393" y1="186" x2="543" y2="186" stroke="var(--accent)" stroke-width="2" marker-end="url(#nSeqOpen)"/>
      <text x="468" y="178" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--accent)">4. envoyerAccuseMail()</text>
      <!-- 5. Retour -->
      <line x1="379" y1="208" x2="226" y2="208" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#nSeqOpen)"/>
      <text x="302" y="201" text-anchor="middle" font-size="10.5" fill="currentColor">5. prêt enregistré</text>
      <!-- 6. Retour -->
      <line x1="210" y1="224" x2="66" y2="224" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#nSeqOpen)"/>
      <text x="137" y="218" text-anchor="middle" font-size="10.5" fill="currentColor">6. afficher confirmation</text>
      <!-- Séparateur alt -->
      <line x1="28" y1="238" x2="592" y2="238" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 4"/>
      <text x="78" y="254" font-size="10.5" font-weight="700" fill="#ef4444">[indisponible]</text>
      <!-- 7. Retour -->
      <line x1="379" y1="268" x2="226" y2="268" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#nSeqOpen)"/>
      <text x="302" y="261" text-anchor="middle" font-size="10.5" fill="currentColor">7. erreur : indisponible</text>
      <!-- 8. Retour -->
      <line x1="210" y1="283" x2="66" y2="283" stroke="currentColor" stroke-width="1.7" stroke-dasharray="5 4" marker-end="url(#nSeqOpen)"/>
      <text x="137" y="277" text-anchor="middle" font-size="10.5" fill="currentColor">8. afficher message indispo</text>
    </svg>`,
    context: "Le diagramme de séquence est GARANTI au partiel ! Entraîne-toi ici à distinguer les 3 types de flèches (synchrone, asynchrone, retour), l'auto-appel et le fragment `alt`.",
    examTip: "Regarde la pointe de la flèche 4 (`envoyerAccuseMail()`) : trait plein + **pointe ouverte** = message **asynchrone** ! Le `Service Prêt` continue immédiatement pour répondre au `Portail Web` sans attendre que le mail soit parti.",
    questions: [
      {
        q: "1. Décrivez le scénario représenté étape par étape (en lisant de haut en bas).",
        a: "Le `Lecteur` demande l'emprunt d'un livre au `Portail Web`, qui appelle `verifierDispo(livre)` sur le `Service Prêt`. Ce dernier vérifie le stock via un auto-appel (`consulterStock()`). Le cadre `alt` distingue deux cas exclusifs :\n• **`[exemplaire disponible]`** : le `Service Prêt` envoie un message asynchrone `envoyerAccuseMail()` au `Service Mail`, puis renvoie immédiatement `prêt enregistré` au `Portail Web` qui affiche la confirmation au `Lecteur`.\n• **`[indisponible]`** : le `Service Prêt` renvoie `erreur : indisponible` (sans contacter `Service Mail`), et le `Portail Web` affiche le message d'indisponibilité."
      },
      {
        q: "2. Classez tous les messages numérotés (1 à 8) en : appels synchrones, messages asynchrones et retours.",
        a: "• **Appels synchrones** (trait plein, pointe pleine) : **1** (`demanderEmprunt`), **2** (`verifierDispo`), **3** (`consulterStock`, auto-appel).\n• **Message asynchrone** (trait plein, pointe ouverte) : **4** (`envoyerAccuseMail()`).\n• **Retours / réponses** (pointillés) : **5**, **6**, **7**, **8**."
      },
      {
        q: "3. Pourquoi le message 4 (`envoyerAccuseMail()`) est-il asynchrone ? Qu'est-ce que cela change concrètement ?",
        a: "Parce que le `Service Prêt` n'a pas besoin de bloquer l'utilisateur en attendant l'envoi du courriel : grâce à cet appel **asynchrone**, il déclenche l'envoi du mail et continue aussitôt pour renvoyer `prêt enregistré` au `Portail Web` (et aucun retour du `Service Mail` n'est attendu)."
      },
      {
        q: "4. Quel est le rôle de chaque lifeline et que signifient les rectangles verticaux sur les lignes ?",
        a: "• **Lecteur** : initie la demande et lit le résultat. **Portail Web** : interface intermédiaire. **Service Prêt** : contrôle la disponibilité, orchestre l'emprunt et notifie le service mail. **Service Mail** : traite l'envoi de l'accusé en arrière-plan.\n• Les rectangles verticaux sont des **activations** : ils indiquent la période durant laquelle chaque participant prend en charge un traitement."
      }
    ]
  }
];
