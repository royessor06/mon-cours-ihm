export interface QuizQuestion {
  id: string;
  session: 1 | 2 | 3 | 4 | 5 | 6;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // Séance 1
  {
    id: 'q1-1',
    session: 1,
    question: 'Dans Akwè Mobile, pourquoi beaucoup d’utilisateurs appuient-ils deux fois de suite sur le bouton d’envoi lorsque le réseau est lent ?',
    options: [
      'Ils ne savent pas utiliser un smartphone',
      'L’interface manque de retour immédiat (feedback) après le premier appui',
      'Le bouton est placé trop bas sur l’écran',
      'La police utilisée est trop moderne',
    ],
    correctIndex: 1,
    explanation: 'Sans retour immédiat (« Envoi en cours… »), le Fossé 2 reste ouvert : la personne croit que son appui n’a pas fonctionné et appuie à nouveau.',
  },
  {
    id: 'q1-2',
    session: 1,
    question: 'Combien d’éléments nouveaux notre mémoire immédiate retient-elle confortablement en même temps ?',
    options: [
      'Environ 1 à 2 éléments',
      'Environ 4 à 7 éléments pendant ~20 secondes',
      'Exactement 12 éléments pendant 2 minutes',
      'Autant que l’écran peut en afficher',
    ],
    correctIndex: 1,
    explanation: 'C’est pourquoi un numéro à 10 chiffres sans nom oblige à un effort lourd : il vaut mieux faire reconnaître le nom du contact (Sika) que de faire retenir des chiffres.',
  },
  {
    id: 'q1-3',
    session: 1,
    question: 'Que prédit la loi de Fitts pour un bouton petit placé tout en haut à gauche d’un téléphone tenu d’une main ?',
    options: [
      'Il est plus rapide à atteindre car il est isolé',
      'Il protège mieux contre les clics accidentels sans ralentir',
      'Il est plus lent à atteindre et plus souvent raté',
      'Il consomme moins de batterie',
    ],
    correctIndex: 2,
    explanation: 'Selon la loi de Fitts, plus une cible est petite et éloignée du pouce, plus le geste prend du temps et risque d’échouer.',
  },

  // Séance 2
  {
    id: 'q2-1',
    session: 2,
    question: 'À quel moment un défaut d’interface coûte-t-il le moins cher à corriger ?',
    options: [
      'Juste après la mise en ligne grâce aux retours du support',
      'Pendant la phase de codage backend',
      'Sur le croquis papier ou la maquette avant de coder',
      'Lors de la campagne publicitaire',
    ],
    correctIndex: 2,
    explanation: 'Corriger un défaut sur croquis prend quelques minutes ; le corriger une fois l’application en service prend des semaines et fait perdre des utilisateurs.',
  },
  {
    id: 'q2-2',
    session: 2,
    question: 'Quelle question est la plus fiable lors d’un entretien utilisateur ?',
    options: [
      '« Est-ce que vous utiliseriez une fonction de cagnotte automatique ? »',
      '« Ne trouvez-vous pas que notre écran bleu est plus clair ? »',
      '« Racontez-moi votre dernier envoi d’argent et montrez-moi comment vous avez fait. »',
      '« Quelle note sur 10 donneriez-vous à cette idée ? »',
    ],
    correctIndex: 2,
    explanation: 'En entretien, on évite les questions fermées, orientées ou portant sur l’avenir ; on demande des récits concrets de situations déjà vécues.',
  },
  {
    id: 'q2-3',
    session: 2,
    question: 'Quelle règle caractérise un bon parcours d’écrans pour Rosine ?',
    options: [
      'Regrouper les 5 étapes sur un seul grand formulaire',
      'Poser une seule question simple par écran dans l’ordre naturel',
      'Commencer par créer un mot de passe complexe',
      'Afficher toutes les promotions en haut de chaque page',
    ],
    correctIndex: 1,
    explanation: 'Un écran par question (« À qui ? », « Combien ? », « Vérifier ») réduit la charge mentale et sécurise la relecture.',
  },

  // Séance 3
  {
    id: 'q3-1',
    session: 3,
    question: 'Pourquoi réalise-t-on une maquette fil de fer (wireframe) en gris avant de choisir les couleurs ?',
    options: [
      'Pour économiser l’encre à l’impression',
      'Parce que plus un écran a l’air fini tôt, moins on ose critiquer sa structure',
      'Parce que les écrans Android affichent d’abord en noir et blanc',
      'Pour cacher le texte réel jusqu’à la fin',
    ],
    correctIndex: 1,
    explanation: 'En gris et avec les vrais libellés, l’équipe et les testeurs discutent de la clarté et du rangement au lieu de débattre d’une nuance de vert.',
  },
  {
    id: 'q3-2',
    session: 3,
    question: 'L’utilisateur doit choisir un seul moyen de réception parmi 3 options (« Mobile Money », « Retrait agence », « Compte bancaire »). Quel composant choisir ?',
    options: [
      'Des cases à cocher carrées',
      'Des boutons radio ronds (un seul choix visible)',
      'Un interrupteur (switch)',
      'Une boîte de dialogue modale',
    ],
    correctIndex: 1,
    explanation: 'Le bouton radio rond sert à un choix unique parmi peu d’options (≤ 5) visibles d’un coup ; la case carrée sert aux choix multiples.',
  },
  {
    id: 'q3-3',
    session: 3,
    question: 'À quoi sert le « test des yeux plissés » sur une maquette ?',
    options: [
      'À vérifier la taille des icônes de batterie',
      'À s’assurer que la hiérarchie visuelle fait ressortir l’essentiel même dans le flou',
      'À mesurer la luminosité maximale du téléphone',
      'À tester la rapidité de frappe au clavier',
    ],
    correctIndex: 1,
    explanation: 'En plissant les yeux, les détails disparaissent : si l’information clé (ex. 15 150 F et le bouton principal) ressort encore, l’écran est bien rangé.',
  },

  // Séance 4
  {
    id: 'q4-1',
    session: 4,
    question: 'Un écran affiche l’erreur « Code ERR_409_BAL ». Quel critère de Bastien & Scapin est d’abord violé ?',
    options: [
      'Homogénéité et Adaptabilité',
      'Signifiance des codes et Gestion des erreurs (qualité des messages)',
      'Contrôle explicite uniquement',
      'Compatibilité matérielle',
    ],
    correctIndex: 1,
    explanation: 'Un code technique n’a aucun sens pour l’utilisateur et ne lui explique ni ce qui s’est passé ni comment s’en sortir.',
  },
  {
    id: 'q4-2',
    session: 4,
    question: 'Dans une inspection ergonomique, comment doivent travailler les 3 à 5 évaluateurs ?',
    options: [
      'Tous ensemble sur un seul ordinateur dès la première minute',
      'Chacun inspecte d’abord seul en suivant le scénario, puis on met en commun',
      'Un seul évaluateur suffit pour trouver 95 % des défauts',
      'On demande directement aux développeurs de noter leur propre écran',
    ],
    correctIndex: 1,
    explanation: 'Un évaluateur seul ne repère qu’environ 35 % des défauts ; 5 évaluateurs indépendants puis réunis en trouvent autour de 75 % sans s’influencer.',
  },
  {
    id: 'q4-3',
    session: 4,
    question: 'Dans un constat SUP3RS, que représente le « R » ?',
    options: [
      'La Résolution d’écran du téléphone',
      'Les Risques concrets pour l’utilisateur (accompagnés de la gravité 1 à 4)',
      'Le Remboursement demandé au client',
      'La Relecture grammaticale',
    ],
    correctIndex: 1,
    explanation: 'SUP3RS = Situation, URL/écran, Problème, Explication de l’Erreur Ergonomique, Risques (+ gravité) et Solution.',
  },

  // Séance 5
  {
    id: 'q5-1',
    session: 5,
    question: 'Pourquoi 5 participants suffisent-ils souvent lors d’un test utilisateur qualitatif ?',
    options: [
      'Parce que la loi interdit de tester plus de 5 personnes',
      'Parce que 5 personnes révèlent environ 84 % des problèmes majeurs, ce qui permet d’itérer vite',
      'Parce qu’on obtient un score statistique valable pour tout un pays',
      'Parce que le test dure exactement 5 secondes par personne',
    ],
    correctIndex: 1,
    explanation: 'D’après Nielsen & Landauer (1993), 5 utilisateurs suffisent pour débusquer ~84 % des blocages ; il vaut mieux faire 3 séries de 5 avec corrections entre chaque.',
  },
  {
    id: 'q5-2',
    session: 5,
    question: 'Pendant un test utilisateur, le participant bloque devant l’écran et vous regarde. Que devez-vous faire d’abord ?',
    options: [
      'Cliquer à sa place pour ne pas perdre de temps',
      'Rester silencieux, noter où il hésite et lui rappeler qu’il peut dire ce qu’il cherche à voix haute',
      'Arrêter le test et lui expliquer le code source',
      'Lui dire qu’il s’est trompé de bouton',
    ],
    correctIndex: 1,
    explanation: 'Le blocage du participant est justement la donnée précieuse que l’on cherche : aider tout de suite masque le défaut.',
  },
  {
    id: 'q5-3',
    session: 5,
    question: 'Quelle formulation correspond à une vraie tâche de test (et non à un mode d’emploi) ?',
    options: [
      '« Appuyez sur Envoi, tapez 01 97… puis cliquez sur Valider. »',
      '« Vous devez envoyer 15 000 F à votre fille Sika pour payer ses fournitures. »',
      '« Trouvez le bouton vert en bas à droite. »',
      '« Donnez une note à la page d’accueil. »',
    ],
    correctIndex: 1,
    explanation: 'Une tâche de test donne un objectif réaliste en situation sans souffler le chemin ni les mots des boutons.',
  },

  // Séance 6
  {
    id: 'q6-1',
    session: 6,
    question: 'Quelle pratique relève d’une « interface truquée » (dark pattern) interdite par la règle Web de liberté ?',
    options: [
      'Mettre le logo en haut à gauche pour revenir à l’accueil',
      'Précocher une assurance payante ou cacher le lien pour refuser',
      'Afficher un fil d’Ariane en haut de la page',
      'Adapter les colonnes sur smartphone',
    ],
    correctIndex: 1,
    explanation: 'Une interface truquée manipule l’attention ou cache le choix de refus pour forcer un paiement ou un abonnement.',
  },
  {
    id: 'q6-2',
    session: 6,
    question: 'Quelle taille minimale doit avoir une cible tactile sur téléphone pour éviter les ratés sous le pouce ?',
    options: [
      '16 × 16 px',
      '24 × 24 px',
      '48 × 48 px (~9 mm)',
      '120 × 120 px obligatoirement',
    ],
    correctIndex: 2,
    explanation: 'Les repères Android/Figma recommandent au moins 48 × 48 px (~9 mm, 44 pt Apple) et de placer l’action clé dans la zone du pouce en bas.',
  },
  {
    id: 'q6-3',
    session: 6,
    question: 'Que vérifie la règle d’accessibilité « Pas la couleur seule » ?',
    options: [
      'Que toute l’application soit uniquement en noir et blanc',
      'Qu’un état (erreur, succès, champ obligatoire) utilise aussi une icône ou un mot explicite en plus de la couleur',
      'Que les photos soient toujours en très haute définition',
      'Que les utilisateurs changent de thème chaque heure',
    ],
    correctIndex: 1,
    explanation: 'Une personne daltonienne ou en plein soleil ne distingue pas toujours rouge et vert : un symbole + un mot garantissent la lecture pour tous.',
  },
];
