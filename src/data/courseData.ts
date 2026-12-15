export interface GlossaryTerm {
  term: string;
  en: string;
  definition: string;
  session: 1 | 2 | 3 | 4 | 5 | 6;
}

export interface SessionIdea {
  title: string;
  summary: string;
  points: { label: string; detail: string }[];
  takeaway: string;
}

export interface SessionInfo {
  id: 1 | 2 | 3 | 4 | 5 | 6;
  code: string;
  stageLabel: string;
  title: string;
  question: string;
  accentHex: string;
  accentDarkBg: string;
  accentTextLight: string;
  ideas: SessionIdea[];
  retenir: string[];
}

export interface Sup3rsDefect {
  id: number;
  xPercent: number;
  yPercent: number;
  title: string;
  situation: string;
  urlOrScreen: string;
  problem: string;
  criterion: string;
  explanation: string;
  gravity: 1 | 2 | 3 | 4;
  gravityLabel: 'Mineur' | 'Modéré' | 'Majeur' | 'Critique';
  risk: string;
  solution: string;
}

export interface CriterionInfo {
  id: number;
  family: 'Je comprends' | 'Je ne me fatigue pas' | 'Je garde la main';
  name: string;
  question: string;
  subcriteria: string[];
  whatToLookFor: string;
  typicalDefects: string;
  akweExample: string;
}

export interface VerificationGridRow {
  id: number;
  group: 'Sur un téléphone, d’une seule main' | 'Sur le terrain' | 'Pour tous' | 'Sur le Web, en plus';
  label: string;
  question: string;
  howTo: string;
  threshold: string;
}

export interface ModeratorPhraseRow {
  situation: string;
  temptation: string;
  instead: string;
}

export const COURSE_SESSIONS: SessionInfo[] = [
  {
    id: 1,
    code: 'CM 1',
    stageLabel: 'La personne',
    title: 'Pourquoi certaines interfaces nous font-elles échouer ?',
    question: 'Quand un utilisateur se trompe sur un écran, est-ce sa faute ou celle de l’interface ?',
    accentHex: '#f2c14e',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#9c7108',
    ideas: [
      {
        title: '1. Ce n’est pas l’utilisateur qui est maladroit',
        summary:
          'Si une personne se trompe, c’est peut-être un hasard. Si tout le monde se trompe au même endroit, c’est une erreur de conception.',
        points: [
          {
            label: 'Interface & Interaction',
            detail:
              'L’interface est ce qui se trouve entre la personne et la machine (boutons, texte, sons). L’interaction est l’aller-retour entre les deux.',
          },
          {
            label: 'Utilisabilité (ISO 9241-11)',
            detail:
              'Trois mesures : Efficacité (« j’y arrive ? »), Efficience (« sans effort ? ») et Satisfaction (« sans m’énerver ? »). Utilisable ≠ joli.',
          },
          {
            label: 'Le coût d’un mauvais écran',
            detail:
              'Temps perdu, erreurs de destinataire, abandons, appels au support et files d’attente bloquées.',
          },
        ],
        takeaway: 'Une interface belle mais incompréhensible reste un échec.',
      },
      {
        title: '2. Comment on se sert d’une interface',
        summary:
          'Chaque action suit une boucle en trois temps : Je veux → Je fais → Je regarde. Deux fossés peuvent la bloquer.',
        points: [
          {
            label: 'Fossé 1 : Le Signifiant (signifier)',
            detail:
              '« Comment faire ? » — Un indice visible montre où et comment agir (une poignée ou « POUSSEZ » sur une porte, un libellé clair sur un champ).',
          },
          {
            label: 'Fossé 2 : Le Retour (feedback)',
            detail:
              '« Que s’est-il passé ? » — L’écran répond tout de suite : bouton pressé, « Paiement en cours… », puis reçu avec le montant exact.',
          },
          {
            label: 'Modèle mental',
            detail:
              'L’idée que l’utilisateur se fait de la machine. « Annuler » après validation ne rembourse pas un virement déjà envoyé — il faut utiliser des mots justes.',
          },
        ],
        takeaway: 'Toujours montrer où agir et confirmer ce qui vient de se passer.',
      },
      {
        title: '3. Nos limites sont les mêmes pour tous',
        summary:
          'Nos yeux, notre mémoire immédiate et notre main imposent des règles physiques que le concepteur doit respecter.',
        points: [
          {
            label: 'L’œil regroupe (Gestalt)',
            detail:
              'Proximité (ce qui est proche va ensemble : coller le libellé au champ) et similitude (même rôle = même forme et couleur).',
          },
          {
            label: 'La mémoire immédiate & Charge mentale',
            detail:
              'On ne retient que 4 à 7 éléments pendant ~20 secondes. Reconnaître dans une liste coûte bien moins d’effort que se souvenir d’un numéro.',
          },
          {
            label: 'La main & Loi de Fitts',
            detail:
              'Plus une cible est petite et loin du pouce, plus elle est lente à toucher et facile à rater. Le soleil, le bruit et la fatigue aggravent tout.',
          },
        ],
        takeaway: 'Reconnaître plutôt que se rappeler ; grand et proche du pouce pour l’action fréquente.',
      },
    ],
    retenir: [
      'Une erreur que tout le monde fait vient de l’écran, jamais de la personne.',
      'L’utilisabilité mesure trois choses : j’y arrive, sans effort, sans m’énerver.',
      'Montrer où agir (signifiant) et confirmer tout de suite ce qui s’est passé (retour).',
      'Respecter les limites humaines : 4 à 7 éléments en mémoire, boutons larges sous le pouce.',
    ],
  },
  {
    id: 2,
    code: 'CM 2',
    stageLabel: 'Étape 1 · Comprendre',
    title: 'Pour qui conçoit-on, et pour faire quoi ?',
    question: 'Comment savoir ce dont les utilisateurs ont vraiment besoin avant de dessiner le moindre écran ?',
    accentHex: '#7fd1ae',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#13795b',
    ideas: [
      {
        title: '1. On conçoit en boucle (CCU & Itération)',
        summary:
          'La Conception Centrée Utilisateur (ISO 9241-210) répète quatre étapes : Comprendre → Donner forme → Inspecter → Tester.',
        points: [
          {
            label: 'Corriger tôt coûte 10× moins cher',
            detail:
              'Quelques minutes sur un croquis, quelques heures sur une maquette, quelques jours dans le code, des semaines + des clients perdus en service.',
          },
          {
            label: 'Avant Cascade ou Agile',
            detail:
              'Ces cycles fabriquent et livrent le produit ; la CCU garantit d’abord qu’on fabrique le bon produit pour les bonnes personnes.',
          },
          {
            label: 'Itérer',
            detail:
              'On n’a jamais bon du premier coup. Chaque boucle élimine les défauts majeurs avant d’écrire du code.',
          },
        ],
        takeaway: 'Écouter et tester avant de coder économise des semaines de correction.',
      },
      {
        title: '2. Aller voir les utilisateurs et créer un Persona',
        summary:
          'Il faut distinguer le Client (qui paie), l’Équipe (qui fabrique) et les Utilisateurs (qui s’en servent vraiment).',
        points: [
          {
            label: 'Observer sans interrompre',
            detail:
              'Aller sur le terrain voir ce que les gens font réellement (gestes, hésitations, papiers utilisés), pas ce qu’ils disent faire.',
          },
          {
            label: 'Entretiens (5 à 8 personnes, 15-20 min)',
            detail:
              'Poser des questions ouvertes sur le passé vécu (« Racontez-moi la dernière fois… », « Montrez-moi… »), jamais « Est-ce que vous aimeriez… ? ».',
          },
          {
            label: 'Persona vs « utilisateur moyen »',
            detail:
              'Un portrait fictif fondé sur les entretiens (ex. Rosine HOUNSOU, 55 ans, marché, soleil, une main) qui guide toute l’équipe.',
          },
        ],
        takeaway: 'Un « utilisateur moyen » n’existe pas : concevoir pour Rosine aide aussi les autres.',
      },
      {
        title: '3. Du besoin à l’écran : Scénario, Tâches et Parcours',
        summary:
          'Une chaîne claire relie la vie réelle aux premiers écrans sans jamais inventer de fonctionnalités inutiles.',
        points: [
          {
            label: 'Scénario & Tâche',
            detail:
              'Le scénario raconte une scène de vie complète ; la tâche nomme ce que la personne cherche à accomplir (sans citer de boutons).',
          },
          {
            label: 'Parcours (user flow)',
            detail:
              'La suite des écrans étape par étape, avec une seule question simple par écran : Accueil → À qui ? → Combien ? → Vérifier → C’est parti.',
          },
          {
            label: 'Trier avant de dessiner',
            detail:
              'Classer chaque idée en trois colonnes : Indispensable (sur l’écran d’accueil), Utile (dans un menu), Plus tard (hors version 1).',
          },
        ],
        takeaway: 'Un écran par question, et seuls les éléments indispensables restent au premier plan.',
      },
    ],
    retenir: [
      'Un défaut corrigé sur croquis coûte quelques minutes ; en service, il coûte des semaines.',
      'Observer les faits sur le terrain et mener 5 à 8 entretiens sur des cas vécus.',
      'Le persona donne un visage concret aux contraintes réelles (soleil, réseau, une main).',
      'Construire le parcours : une question simple par écran avant tout choix de couleur.',
    ],
  },
  {
    id: 3,
    code: 'CM 3',
    stageLabel: 'Étape 2 · Donner forme',
    title: 'Comment donner forme à une idée ?',
    question: 'Comment passer d’une idée et d’un parcours à des écrans clairs, sans perdre de temps ni piéger la critique ?',
    accentHex: '#8ab4f8',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#1e5bb8',
    ideas: [
      {
        title: '1. Commencer par un brouillon : Croquis → Fil de fer → Prototype',
        summary:
          'Plus une maquette a l’air terminée tôt, moins les gens osent critiquer sa structure. On progresse en trois paliers.',
        points: [
          {
            label: 'Croquis (sketch, ~5 min)',
            detail:
              'Au crayon sur papier, pour comparer plusieurs idées (ex. A : tout en un, B : liste d’actions, C : contacts favoris) sans s’attacher à un dessin.',
          },
          {
            label: 'Maquette fil de fer (wireframe, ~1 h)',
            detail:
              'En noir et gris, sans couleurs ni logo, mais avec les vrais mots et vrais chiffres (pas de faux texte). On règle le rangement.',
          },
          {
            label: 'Prototype (~1 jour)',
            detail:
              'Écrans reliés et cliquables sans code. En largeur (tout le parcours) puis en profondeur (détails et cas d’erreur).',
          },
        ],
        takeaway: 'La structure d’abord, le style ensuite : jamais de couleur avant que le fil de fer ne soit clair.',
      },
      {
        title: '2. Les briques d’un écran (Composants & Guide de style)',
        summary:
          'Chaque composant a un rôle précis. Le détourner casse les habitudes de l’utilisateur.',
        points: [
          {
            label: 'Choix & Actions',
            detail:
              'Bouton (1 seul principal par écran, verbe d’action), Case à cocher (carrée, plusieurs choix), Bouton radio (rond, 1 seul choix parmi ≤5), Liste déroulante (>6 choix).',
          },
          {
            label: 'Réglages & Navigation',
            detail:
              'Interrupteur (agit tout de suite sans Enregistrer), Barre de navigation (3 à 5 destinations, icône + mot), Boîte de dialogue (décision grave uniquement).',
          },
          {
            label: 'Guide de style & WIMP',
            detail:
              'Rassembler couleurs, polices et composants (Material, HIG ou charte du projet). Sur PC : fenêtres, icônes, menus, pointeur ; sur téléphone : grand bouton au pouce.',
          },
        ],
        takeaway: 'À chaque besoin son composant reconnu ; toujours un mot sous les icônes de navigation.',
      },
      {
        title: '3. Ranger l’écran : les 4 principes et le test des yeux plissés',
        summary:
          'Quatre règles simples suffisent pour transformer un écran confus en écran lisible au premier regard.',
        points: [
          {
            label: 'Rapprocher & Aligner',
            detail:
              'Coller chaque libellé à sa valeur, laisser du vide entre groupes ; aligner les textes à gauche et les montants en colonne à droite.',
          },
          {
            label: 'Faire ressortir (Hiérarchie visuelle)',
            detail:
              'Par la taille, la graisse et la couleur, guider l’œil vers l’essentiel (ex. « 15 150 F » et le bouton principal en un coup d’œil).',
          },
          {
            label: 'Répéter & Tester les yeux plissés',
            detail:
              'Même rôle = même forme partout. En plissant les yeux, les 3 informations vitales doivent rester visibles dans le flou.',
          },
        ],
        takeaway: 'Un écran bien rangé se comprend même en plissant les yeux.',
      },
    ],
    retenir: [
      'Croquis (5 min) → Maquette fil de fer en gris (1 h) → Prototype cliquable (1 j).',
      'Utiliser de vrais libellés et montants dès le fil de fer, jamais de faux texte.',
      'Respecter le rôle de chaque composant : carré = plusieurs choix, rond = un seul.',
      'Quatre règles : rapprocher, aligner, faire ressortir, répéter.',
    ],
  },
  {
    id: 4,
    code: 'CM 4',
    stageLabel: 'Étape 3 · Inspecter',
    title: 'Comment repérer les défauts d’une interface ?',
    question: 'Comment passer une maquette ou un écran au peigne fin avec méthode, avant même de rencontrer des utilisateurs ?',
    accentHex: '#f08a6c',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#b93e22',
    ideas: [
      {
        title: '1. Huit questions à poser à un écran (Bastien & Scapin, 1993)',
        summary:
          'L’ergonomie (discipline), l’utilisabilité (qualité mesurable) et l’UX (ressenti global) s’inspectent grâce à 8 critères en 3 familles.',
        points: [
          {
            label: 'Famille « Je comprends »',
            detail:
              '1. Guidage (incitation, groupement, retour immédiat, lisibilité) · 2. Signifiance des codes (mots et icônes clairs) · 3. Homogénéité (mêmes choix partout).',
          },
          {
            label: 'Famille « Je ne me fatigue pas »',
            detail:
              '4. Charge de travail (concision, peu d’actions) · 5. Adaptabilité (selon l’utilisateur) · 6. Compatibilité (accord avec les habitudes réelles).',
          },
          {
            label: 'Famille « Je garde la main »',
            detail:
              '7. Contrôle explicite (rien ne part sans moi, je peux annuler) · 8. Gestion des erreurs (prévenir, expliquer où/quoi/comment, laisser corriger).',
          },
        ],
        takeaway: 'Les 8 critères forment une liste d’inspection complète sans rien oublier.',
      },
      {
        title: '2. Inspecter avec méthode et noter la gravité',
        summary:
          'Une inspection (audit ergonomique) suit un protocole rigoureux avant tout test utilisateur.',
        points: [
          {
            label: 'Suivre le scénario + provoquer l’erreur',
            detail:
              'Parcourir l’écran dans la peau du persona, puis laisser vide, taper faux, revenir en arrière et insister.',
          },
          {
            label: '3 à 5 évaluateurs',
            detail:
              '1 personne ne trouve qu’environ 35 % des défauts ; 5 personnes travaillant d’abord seules puis en commun en trouvent ~75 %.',
          },
          {
            label: 'Échelle de gravité (Nielsen, 1 à 4)',
            detail:
              '1 Mineur (esthétique) · 2 Modéré (ralentit) · 3 Majeur (bloque souvent) · 4 Critique (empêche l’usage ou fait perdre de l’argent).',
          },
        ],
        takeaway: 'Toujours corriger les gravités 4 puis 3 avant de toucher aux détails cosmétiques.',
      },
      {
        title: '3. Convaincre le concepteur avec le constat SUP3RS',
        summary:
          'Critiquer sèchement braque l’équipe. Le constat SUP3RS décrit les faits et apporte la solution.',
        points: [
          {
            label: 'S · U · P · 3E · R · S',
            detail:
              'Situation (qui veut faire quoi), URL ou écran, Problème observé, Explication de l’Erreur Ergonomique (critère), Risques (+ gravité), Solution concrète.',
          },
          {
            label: 'Capture annotée',
            detail:
              'Écran entier non déformé, numéros placés à côté des éléments (jamais dessus) et légende numérotée.',
          },
          {
            label: 'Ton factuel et constructif',
            detail:
              'Décrire ce que subit la personne plutôt qu’accuser le développeur, et signaler aussi ce qui est déjà réussi.',
          },
        ],
        takeaway: 'Un bon constat montre la preuve, cite le critère et propose le correctif.',
      },
    ],
    retenir: [
      '8 critères en 3 familles : Comprendre (1-3), Économiser l’effort (4-6), Garder la main (7-8).',
      'Inspecter d’abord chacun seul en jouant le persona, puis mettre en commun (5 personnes ≈ 75 %).',
      'Noter la gravité de 1 à 4 et corriger les 4 et 3 en priorité.',
      'Rédiger chaque défaut au format SUP3RS avec une capture annotée propre.',
    ],
  },
  {
    id: 5,
    code: 'CM 5',
    stageLabel: 'Étape 4 · Tester',
    title: 'Comment savoir si ça marche vraiment ?',
    question: 'Comment vérifier avec de vraies personnes que l’interface fonctionne sur le terrain ?',
    accentHex: '#c6a3f0',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#6b3fb5',
    ideas: [
      {
        title: '1. Évaluer, c’est une démarche',
        summary:
          'On ne teste pas « pour voir si c’est joli », mais pour améliorer pendant le projet (évaluation formative) selon l’ISO 9241.',
        points: [
          {
            label: 'Quoi évaluer ?',
            detail:
              'Utilité (sert-il le bon besoin ?), Utilisabilité (y arrive-t-on facilement ?) et Usages / UX (comment est-ce vécu en vrai ?).',
          },
          {
            label: 'Analytique vs Expérimentale',
            detail:
              'Analytique = sans utilisateurs (audit, GOMS). Expérimentale = avec de vraies personnes qui utilisent l’interface.',
          },
          {
            label: 'Quantitatif vs Qualitatif',
            detail:
              'Le quantitatif dit combien (taux de succès, temps, score SUS) ; le qualitatif explique pourquoi (hésitations, commentaires).',
          },
        ],
        takeaway: 'Les chiffres repèrent où ça bloque ; l’observation explique pourquoi.',
      },
      {
        title: '2. Sept techniques selon le moment du projet',
        summary:
          'Chaque outil répond à une question précise et demande un nombre adapté de participants.',
        points: [
          {
            label: 'Avant ou sur maquette',
            detail:
              'Test de perception (ce que la personne comprend sans cliquer) et Test des 5 secondes (ce qu’elle retient au premier regard).',
          },
          {
            label: 'Le cœur : Test utilisateur (≥ 5 personnes)',
            detail:
              '5 participants révèlent ~84 % des problèmes (Nielsen). Mieux vaut 3 séries de 5 avec corrections entre chaque série qu’un test géant tardif.',
          },
          {
            label: 'À grande échelle ou en labo',
            detail:
              'Questionnaire (Likert, SUS /100, moyenne 68), Entretien post-test, Oculométrie (carte de chaleur, ≥ 40 pers.) et Test A/B (en ligne, milliers de pers.).',
          },
        ],
        takeaway: 'Une tâche de test donne un but en situation, jamais un mode d’emploi (« cliquez sur… »).',
      },
      {
        title: '3. Conduire un test sans biais',
        summary:
          'Le déroulement en 5 temps garantit des observations sincères et exploitables.',
        points: [
          {
            label: 'Les 5 temps du test',
            detail:
              '1. Accueillir (« ce n’est pas vous qu’on teste ») · 2. Donner la tâche · 3. Observer en silence (penser à voix haute) · 4. Questionner · 5. Remercier.',
          },
          {
            label: 'Noter objectivement',
            detail:
              'Réussie sans aide · Réussie avec difficulté · Échouée (ou aide donnée), puis analyser par thèmes récurrents et entonnoir d’abandon.',
          },
          {
            label: '4 biais à éviter',
            detail:
              'Tester une partie seulement, un seul environnement idéal, soi-même (biais du créateur) ou des participants qui ne ressemblent pas au persona.',
          },
        ],
        takeaway: 'Pendant le test, se taire et noter : aider le participant fausse le résultat.',
      },
    ],
    retenir: [
      'Combiner qualitatif (pourquoi) et quantitatif (combien) tout au long du projet.',
      '5 participants trouvent l’essentiel (~84 %) s’ils correspondent aux vrais utilisateurs.',
      'Répéter au participant : « C’est l’écran que l’on teste, jamais vous. »',
      'Donner un but réaliste, pas les étapes ; observer en silence puis questionner.',
    ],
  },
  {
    id: 6,
    code: 'CM 6',
    stageLabel: 'Le monde réel',
    title: 'Et pour tout le monde, partout ?',
    question: 'Comment faire fonctionner notre interface sur le Web, sur un téléphone modeste au marché et pour chaque personne ?',
    accentHex: '#9be15d',
    accentDarkBg: '#0f2f28',
    accentTextLight: '#2d7a22',
    ideas: [
      {
        title: '1. Sur le Web (12 règles d’Amélie Boucher & Responsive)',
        summary:
          'Sur le Web, l’internaute est libre, peut partir en un clic et utilise le bouton Précédent du navigateur.',
        points: [
          {
            label: 'Architecture & Conventions',
            detail:
              'Menus larges et peu profonds (cible en 2 clics), rubriques exclusives et respect des conventions (logo → accueil, panier en haut à droite).',
          },
          {
            label: 'Liberté sans pièges',
            detail:
              'Interdire les interfaces truquées (dark patterns : cases précochées, bouton « Refuser » caché, faux compte à rebours).',
          },
          {
            label: 'Affichage réactif (responsive)',
            detail:
              'S’adapter à toute largeur d’écran sans barre de défilement horizontale ni besoin de zoomer.',
          },
        ],
        takeaway: 'Sur le Web, respecter les conventions et ne jamais piéger le visiteur.',
      },
      {
        title: '2. Sur le téléphone (Zone du pouce & 12 facettes EMERAUDE)',
        summary:
          'On utilise son téléphone partout, souvent à une main, en marchant, parfois avec peu de batterie et un réseau instable.',
        points: [
          {
            label: 'Mobile d’abord & Zone du pouce',
            detail:
              'Concevoir d’abord pour le petit écran (mobile first), placer l’action principale en bas sous le pouce et viser des cibles tactiles ≥ 48×48 px (~9 mm).',
          },
          {
            label: 'Économiser saisie et données',
            detail:
              'Pavé numérique adapté, valeurs par défaut, listes à toucher plutôt qu’à taper, images légères, brouillon gardé localement.',
          },
          {
            label: 'Mode dégradé & Contraintes terrain',
            detail:
              'Fonctionner sans réseau ou sur réseau lent, sans son, en plein soleil (fort contraste) et sur un écran modeste ou fissuré.',
          },
        ],
        takeaway: 'Cibles ≥ 48 px dans la zone du pouce, saisie minimale et mode dégradé prévu.',
      },
      {
        title: '3. Pour tous : Accessibilité numérique (WCAG)',
        summary:
          '1 personne sur 6 vit avec un handicap, et chacun connaît des situations de handicap (bras cassé, soleil, bruit, nuit).',
        points: [
          {
            label: 'Les 4 vérifications simples',
            detail:
              '1. Contraste ≥ 4,5:1 (texte courant) et 3:1 (grand texte/icône) · 2. Jamais la couleur seule · 3. Étiquettes permanentes + alt · 4. Tout au clavier (Tab + focus visible).',
          },
          {
            label: 'Lecteur d’écran & Rédaction',
            detail:
              'Des liens explicites (« Voir le reçu de 15 000 F », pas « Cliquez ici »), texte court, aéré et aligné à gauche.',
          },
          {
            label: 'L’ordre des 6 étages',
            detail:
              '1. Guide de style → 2. Théories (Fitts, mémoire) → 3. 8 critères → 4. 12 règles Web → 5. 12 facettes mobile → 6. Accessibilité pour tous.',
          },
        ],
        takeaway: 'Rendre une interface accessible aux personnes en difficulté la rend meilleure pour tout le monde.',
      },
    ],
    retenir: [
      'Respecter les conventions Web, bannir les interfaces truquées et assurer l’affichage réactif.',
      'Sur mobile : zone du pouce, cibles ≥ 48 px, éviter le clavier et prévoir le mode dégradé.',
      '4 contrôles d’accessibilité : contraste ≥ 4,5:1, pas la couleur seule, tout nommé, tout au clavier.',
      'Les 6 étages de conception s’appliquent du guide de style jusqu’à l’accessibilité.',
    ],
  },
];

export const BASTIEN_SCAPIN_CRITERIA: CriterionInfo[] = [
  {
    id: 1,
    family: 'Je comprends',
    name: 'Guidage',
    question: 'L’écran me dit-il où je suis, quoi faire, et ce qui vient de se passer ?',
    subcriteria: ['Incitation', 'Groupement et distinction', 'Retour immédiat', 'Lisibilité'],
    whatToLookFor: 'Les formats et les exemples ; ce qui est obligatoire ; l’étape où l’on est ; ce qui se touche ; la réponse à chaque action ; la lisibilité.',
    typicalDefects: 'Un champ sans format ni exemple. Aucun signe après un clic. Un texte minuscule et pâle. Un bouton qui n’en a pas l’air.',
    akweExample: 'Bouton vert « Envoyer 15 150 F » clair + indicateur d’étape + message « Envoi en cours… ».',
  },
  {
    id: 2,
    family: 'Je comprends',
    name: 'Signifiance des codes',
    question: 'Les mots et les symboles ont-ils un sens pour moi, sans que j’aie à les apprendre ?',
    subcriteria: ['Vocabulaire utilisateur', 'Icônes accompagnées d’un mot'],
    whatToLookFor: 'Les titres, les libellés, les abréviations, les icônes, les messages.',
    typicalDefects: 'Un sigle interne. Un état en code (« INSTR-2 »). Une icône sans mot.',
    akweExample: '« Envoyer » plutôt que « Initier un virement » ; jamais « REF_TX_402 ».',
  },
  {
    id: 3,
    family: 'Je comprends',
    name: 'Homogénéité / Cohérence',
    question: 'Ce qui était vrai sur l’écran précédent l’est-il encore ici ?',
    subcriteria: ['Même rôle = même forme et place', 'Mêmes termes sur tous les écrans'],
    whatToLookFor: 'Le nom, la place et l’aspect d’un même élément d’un écran à l’autre ; le menu ; le vocabulaire.',
    typicalDefects: 'Un bouton qui change de nom ou de côté. Une même chose appelée de trois façons.',
    akweExample: 'Le bouton principal est toujours en bas, plein et vert ; ne pas alterner « Valider », « OK » et « Continuer ».',
  },
  {
    id: 4,
    family: 'Je ne me fatigue pas',
    name: 'Charge de travail',
    question: 'Me demande-t-on de lire, de retenir ou de taper plus que nécessaire ?',
    subcriteria: ['Concision', 'Actions minimales', 'Densité de l’information'],
    whatToLookFor: 'La quantité de texte ; ce qu’il faut mémoriser ; ce qu’il faut saisir, et ressaisir.',
    typicalDefects: 'Une information à retaper. Un code à retenir. Un pavé de dix lignes. Un champ inutile.',
    akweExample: 'Choisir Sika dans les contacts récents au lieu de retenir 10 chiffres ; 1 question par écran.',
  },
  {
    id: 5,
    family: 'Je ne me fatigue pas',
    name: 'Adaptabilité',
    question: 'Puis-je faire à ma façon, que je débute ou que je sois un habitué ?',
    subcriteria: ['Flexibilité', 'Expérience de l’utilisateur'],
    whatToLookFor: 'Les raccourcis ; ce que l’on peut passer ; plusieurs façons d’arriver au même résultat.',
    typicalDefects: 'Une introduction impossible à passer. Une seule façon de saisir une valeur.',
    akweExample: 'Proposer les 3 contacts fréquents pour Rosine et un raccourci rapide pour les habitués.',
  },
  {
    id: 6,
    family: 'Je ne me fatigue pas',
    name: 'Compatibilité',
    question: 'L’écran suit-il mes habitudes, ou dois-je suivre les siennes ?',
    subcriteria: ['Accord avec les habitudes réelles', 'Formats locaux attendus'],
    whatToLookFor: 'Les formats de date, de téléphone, d’adresse, de monnaie ; l’ordre des étapes ; les usages du pays.',
    typicalDefects: 'Un numéro refusé alors qu’il est écrit comme on l’écrit. Un champ sans objet ici.',
    akweExample: 'Montants en « 15 000 F », dates en jour/mois/année, numéros béninois à 10 chiffres.',
  },
  {
    id: 7,
    family: 'Je garde la main',
    name: 'Contrôle explicite',
    question: 'Est-ce bien moi qui décide de ce qui se passe, et à quel moment ?',
    subcriteria: ['Actions explicites', 'Contrôle utilisateur'],
    whatToLookFor: 'Ce qui se déclenche seul ; ce qui défile ; les délais ; la possibilité d’annuler, de revenir, d’interrompre.',
    typicalDefects: 'Une action qui part sans qu’on l’ait demandée. Un contenu qui défile. Une session qui expire sans prévenir.',
    akweExample: 'Rien ne s’envoie avant d’appuyer sur « Envoyer » ; possibilité claire de revenir en arrière.',
  },
  {
    id: 8,
    family: 'Je garde la main',
    name: 'Gestion des erreurs',
    question: 'Puis-je me tromper sans dégâts, comprendre mon erreur et la réparer ?',
    subcriteria: ['Protection', 'Qualité des messages', 'Correction'],
    whatToLookFor: 'Ce qui empêche l’erreur ; ce que dit le message ; ce qu’il reste de la saisie après une erreur.',
    typicalDefects: 'Une saisie absurde acceptée. Un message en code. Tout à ressaisir. Un effacement sans confirmation.',
    akweExample: 'Afficher « Solde insuffisant (12 000 F disponibles). Baissez le montant » au lieu de « Erreur 503 ».',
  },
];

export const TRF_B2_DEFECTS: Sup3rsDefect[] = [
  {
    id: 1,
    xPercent: 14,
    yPercent: 11,
    title: 'Bouton retour ambigu (« < »)',
    situation: 'Rosine veut corriger le montant saisi sur l’écran de récapitulatif avant d’envoyer.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Validation transfert)',
    problem: 'La flèche « < » sans mot ni étiquette reste discrète et ne précise pas si elle annule tout ou revient d’un pas.',
    criterion: '1. Guidage (Incitation & Lisibilité) + 2. Signifiance des codes',
    explanation: 'Une icône isolée oblige à deviner la destination. L’utilisateur hésite de peur de perdre sa saisie.',
    gravity: 2,
    gravityLabel: 'Modéré',
    risk: 'Rosine n’ose pas toucher la flèche et valide un mauvais montant par crainte de tout recommencer.',
    solution: 'Afficher « ← Modifier » ou un bouton texte explicite « Modifier le montant ».',
  },
  {
    id: 2,
    xPercent: 52,
    yPercent: 25,
    title: 'Libellé trop technique (« BÉNÉFICIAIRE » & numéro nu)',
    situation: 'Rosine vérifie à qui elle envoie l’argent.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Bloc destinataire)',
    problem: 'Le titre « BÉNÉFICIAIRE » est administratif et le numéro « 01 97 45 21 08 » apparaît sans le nom du contact.',
    criterion: '2. Signifiance des codes + 4. Charge de travail',
    explanation: 'Un numéro de 10 chiffres dépasse la mémoire immédiate (4 à 7 éléments). La personne ne reconnaît pas son contact.',
    gravity: 4,
    gravityLabel: 'Critique',
    risk: 'Envoyer 15 000 F à un inconnu suite à une faute de frappe impossible à repérer sur un numéro seul.',
    solution: 'Afficher en grand « Vous envoyez à Sika HOUNSOU » avec photo/initiale et le numéro juste en dessous.',
  },
  {
    id: 3,
    xPercent: 80,
    yPercent: 39,
    title: 'Montants illisibles et non hiérarchisés',
    situation: 'Rosine veut vérifier combien va lui coûter l’envoi au total.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Bloc Montant / Frais)',
    problem: 'Montant (15 000), frais (150) et total (15 150) ont presque la même taille et sont dispersés sans alignement.',
    criterion: '1. Guidage (Groupement & Lisibilité)',
    explanation: 'Sans hiérarchie visuelle, l’œil ne sait pas où lire le total débité, surtout en plein soleil.',
    gravity: 3,
    gravityLabel: 'Majeur',
    risk: 'Confusion entre le montant reçu par Sika et le total prélevé sur le compte de Rosine.',
    solution: 'Aligner les montants à droite en colonne et agrandir le « Total débité : 15 150 F ».',
  },
  {
    id: 4,
    xPercent: 28,
    yPercent: 52,
    title: 'Code interne affiché (« REF_TX_402 »)',
    situation: 'Rosine parcourt l’écran de confirmation avant de valider.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Zone centrale)',
    problem: 'Un identifiant technique « REF_TX_402_AKW » est affiché au milieu des informations importantes.',
    criterion: '2. Signifiance des codes + 4. Charge de travail (Concision)',
    explanation: 'Ce code n’a aucun sens pour Rosine avant l’envoi et ajoute du bruit visuel inutile.',
    gravity: 2,
    gravityLabel: 'Modéré',
    risk: 'Inquiétude (« est-ce une erreur ? ») et surcharge de lecture pour une personne qui lit peu le français.',
    solution: 'Supprimer la référence technique avant l’envoi et ne la ranger que dans le reçu détaillé.',
  },
  {
    id: 5,
    xPercent: 72,
    yPercent: 63,
    title: 'Option d’assurance précochée par défaut',
    situation: 'Rosine relit rapidement l’écran avant de confirmer.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Case « Assurance +200 F »)',
    problem: 'Une case « Protéger mon transfert (+200 F) » est précochée sans action volontaire de Rosine.',
    criterion: '7. Contrôle explicite + Règle Web 10 (Pas d’interface truquée)',
    explanation: 'L’utilisateur paie un supplément sans l’avoir demandé explicitement.',
    gravity: 3,
    gravityLabel: 'Majeur',
    risk: 'Prélèvement imprévu et perte de confiance immédiate envers l’application.',
    solution: 'Laisser toute option payante décochée par défaut ou la retirer du flux principal.',
  },
  {
    id: 6,
    xPercent: 25,
    yPercent: 77,
    title: 'Bouton « ANNULER » plus visible ou collé au bouton d’envoi',
    situation: 'Rosine tient son téléphone d’une seule main et veut confirmer le transfert.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Bas de page gauche)',
    problem: 'Le bouton « ANNULER » est de même largeur/style et collé juste à côté de « CONFIRMER ».',
    criterion: '1. Guidage + 8. Gestion des erreurs (Protection)',
    explanation: 'Deux actions opposées côte à côte avec la même apparence provoquent des erreurs de pouce.',
    gravity: 3,
    gravityLabel: 'Majeur',
    risk: 'Rosine annule par mégarde son envoi ou appuie sur Valider alors qu’elle voulait annuler.',
    solution: 'Garder un seul bouton plein en bas (« Envoyer 15 150 F ») et mettre « Modifier » en lien secondaire bien espacé.',
  },
  {
    id: 7,
    xPercent: 74,
    yPercent: 77,
    title: 'Libellé générique « OK » et cible trop petite',
    situation: 'Rosine veut déclencher l’envoi définitif de l’argent.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Bouton principal)',
    problem: 'Le bouton dit simplement « OK » avec une hauteur de 34 px et un texte gris clair sur vert pâle.',
    criterion: '1. Guidage + 7. Contrôle explicite + Mobile (Cible ≥ 48 px)',
    explanation: '« OK » ne dit pas que l’argent part tout de suite, le bouton est difficile à toucher d’une main et illisible au soleil.',
    gravity: 4,
    gravityLabel: 'Critique',
    risk: 'Envoi involontaire ou impossible à déclencher au marché en plein soleil.',
    solution: 'Pleine largeur, hauteur ≥ 52 px, fort contraste (≥ 4,5:1) et verbe précis : « Envoyer 15 150 F à Sika ».',
  },
  {
    id: 8,
    xPercent: 50,
    yPercent: 90,
    title: 'Absence d’indication réseau / solde après envoi',
    situation: 'Rosine vérifie si son forfait et son solde lui permettent l’opération.',
    urlOrScreen: 'Akwè Mobile · Écran TRF-B2 (Pied d’écran)',
    problem: 'Le nouveau solde restant après l’opération n’est pas affiché et aucune alerte n’apparaît si le réseau coupe.',
    criterion: '8. Gestion des erreurs + Mobile (Mode dégradé)',
    explanation: 'Sans voir le solde restant ni l’état d’envoi, l’utilisateur appuie deux fois si la connexion ralentit.',
    gravity: 3,
    gravityLabel: 'Majeur',
    risk: 'Double transfert accidentel en cas de coupure réseau au marché.',
    solution: 'Afficher « Nouveau solde après envoi : 34 850 F » et verrouiller le bouton pendant l’envoi (« Envoi en cours… »).',
  },
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // Séance 1
  { term: 'Interface', en: 'user interface', definition: 'Tout ce qui se trouve entre la personne et la machine (écrans, boutons, textes, sons).', session: 1 },
  { term: 'Interaction', en: 'interaction', definition: 'L’aller-retour continu entre l’action de la personne et la réponse de la machine.', session: 1 },
  { term: 'Utilisabilité', en: 'usability', definition: 'Mesure de ce qu’on peut faire avec un outil : efficacité, efficience et satisfaction (ISO 9241-11).', session: 1 },
  { term: 'Signifiant', en: 'signifier', definition: 'Indice visible sur l’écran qui montre où agir et de quelle façon (bouton, champ, mot-clé).', session: 1 },
  { term: 'Retour', en: 'feedback', definition: 'Réponse immédiate et claire de l’interface après chaque action de l’utilisateur.', session: 1 },
  { term: 'Modèle mental', en: 'mental model', definition: 'L’idée que l’utilisateur se fait du fonctionnement du système dans sa tête.', session: 1 },
  { term: 'Charge mentale', en: 'cognitive load', definition: 'Effort de réflexion et de mémoire immédiate (limitée à 4–7 éléments) exigé par l’écran.', session: 1 },
  { term: 'Loi de Fitts', en: 'Fitts’s law', definition: 'Plus une cible est petite et loin du doigt ou du curseur, plus elle est lente et difficile à toucher.', session: 1 },

  // Séance 2
  { term: 'Conception centrée utilisateur', en: 'user-centered design', definition: 'Méthode qui place les besoins et contraintes des vrais utilisateurs au cœur de chaque étape (ISO 9241-210).', session: 2 },
  { term: 'Itération', en: 'iteration', definition: 'Répétition en boucle (comprendre, dessiner, inspecter, tester) pour améliorer avant de figer.', session: 2 },
  { term: 'Entretien', en: 'user interview', definition: 'Échange individuel (5 à 8 personnes, 15-20 min) basé sur des récits vécus sur le terrain.', session: 2 },
  { term: 'Persona', en: 'persona', definition: 'Portrait fictif mais réaliste tiré des entretiens, résumant buts, habitudes et contraintes terrain.', session: 2 },
  { term: 'Scénario', en: 'scenario', definition: 'Courte histoire réaliste décrivant dans quel contexte le persona utilise le service.', session: 2 },
  { term: 'Tâche', en: 'task', definition: 'Ce que l’utilisateur cherche à accomplir concrètement, formulé sans citer l’interface.', session: 2 },
  { term: 'Parcours', en: 'user flow', definition: 'Suite ordonnée des écrans traversés pour accomplir une tâche, une question simple par écran.', session: 2 },

  // Séance 3
  { term: 'Croquis', en: 'sketch', definition: 'Dessin rapide sur papier (5 min) pour explorer et comparer plusieurs pistes sans s’y attacher.', session: 3 },
  { term: 'Maquette fil de fer', en: 'wireframe', definition: 'Plan de l’écran en noir et gris avec les vrais mots, centré uniquement sur la structure et le rangement.', session: 3 },
  { term: 'Prototype', en: 'prototype', definition: 'Maquette reliée et cliquable simulant le parcours réel sans écrire le code final.', session: 3 },
  { term: 'Composant', en: 'UI component', definition: 'Brique interactive standard d’un écran (bouton, case à cocher, bouton radio, liste, interrupteur).', session: 3 },
  { term: 'Guide de style', en: 'style guide', definition: 'Document rassemblant couleurs, polices, règles d’espacement et composants du produit.', session: 3 },
  { term: 'Hiérarchie visuelle', en: 'visual hierarchy', definition: 'Organisation par taille, graisse et contraste qui fait ressortir l’information prioritaire en premier.', session: 3 },
  { term: 'WIMP', en: 'windows, icons, menus, pointer', definition: 'Modèle classique d’interface de bureau (fenêtres, icônes, menus, souris) différent du tactile mobile.', session: 3 },

  // Séance 4
  { term: 'Ergonomie', en: 'ergonomics', definition: 'Discipline scientifique visant à adapter le travail et les outils aux capacités humaines.', session: 4 },
  { term: 'Expérience utilisateur (UX)', en: 'user experience', definition: 'Ressenti global de la personne avant, pendant et après l’utilisation d’un produit.', session: 4 },
  { term: 'Critère ergonomique', en: 'ergonomic criterion', definition: 'Règle de vérification précise (ex. les 8 critères de Bastien & Scapin) pour inspecter un écran.', session: 4 },
  { term: 'Inspection', en: 'heuristic evaluation', definition: 'Examen méthodique de l’interface par des évaluateurs, sans utilisateurs, selon des critères.', session: 4 },
  { term: 'Gravité', en: 'severity', definition: 'Note de 1 (mineur) à 4 (critique) mesurant la fréquence et l’impact d’un défaut pour l’utilisateur.', session: 4 },
  { term: 'Constat (SUP3RS)', en: 'usability finding', definition: 'Fiche factuelle décrivant Situation, URL/écran, Problème, Explication, Risques et Solution.', session: 4 },

  // Séance 5
  { term: 'Évaluation formative', en: 'formative evaluation', definition: 'Évaluation menée pendant la conception dans le but précis de repérer quoi améliorer.', session: 5 },
  { term: 'Approche analytique', en: 'analytical evaluation', definition: 'Évaluation sans utilisateurs fondée sur des critères, modèles ou inspections expertes.', session: 5 },
  { term: 'Approche expérimentale', en: 'empirical evaluation', definition: 'Évaluation avec de vrais utilisateurs accomplissant des tâches sur l’interface.', session: 5 },
  { term: 'Quantitatif / Qualitatif', en: 'quantitative / qualitative', definition: 'Mesurer « combien » (taux, temps, score SUS) et observer « pourquoi » (blocages, ressentis).', session: 5 },
  { term: 'Échelle de Likert', en: 'Likert scale', definition: 'Question à 5 ou 7 niveaux allant de « Pas du tout d’accord » à « Tout à fait d’accord ».', session: 5 },
  { term: 'Test de perception / 5 secondes', en: '5-second test', definition: 'Montrer un écran 5 secondes puis le cacher pour vérifier ce que la personne a compris et retenu.', session: 5 },
  { term: 'Oculométrie', en: 'eye tracking', definition: 'Mesure des fixations et du trajet du regard produisant une carte de chaleur sur l’écran.', session: 5 },
  { term: 'Test utilisateur', en: 'usability test', definition: 'Observation silencieuse d’au moins 5 participants réalisant des tâches réalistes sur le produit.', session: 5 },
  { term: 'Penser à voix haute', en: 'think aloud', definition: 'Consigne demandant au participant de dire ce qu’il cherche et comprend pendant qu’il agit.', session: 5 },
  { term: 'Test A/B', en: 'A/B testing', definition: 'Comparaison en ligne de deux versions d’un même écran auprès de milliers d’utilisateurs réels.', session: 5 },
  { term: 'Biais', en: 'bias', definition: 'Erreur de méthode (tester soi-même, aider, mauvais panel) qui fausse les résultats d’un test.', session: 5 },

  // Séance 6
  { term: 'Convention', en: 'web convention', definition: 'Habitude partagée sur le Web (logo en haut à gauche = accueil, panier en haut à droite).', session: 6 },
  { term: 'Interface truquée', en: 'dark pattern', definition: 'Astuce trompeuse poussant à payer ou accepter contre son gré (case précochée, bouton caché).', session: 6 },
  { term: 'Affichage réactif', en: 'responsive design', definition: 'Mise en page qui se réorganise automatiquement selon la largeur d’écran sans zoom ni défilement latéral.', session: 6 },
  { term: 'Mobile d’abord', en: 'mobile first', definition: 'Concevoir d’abord pour le petit écran contraint avant d’élargir pour la tablette ou l’ordinateur.', session: 6 },
  { term: 'Cible tactile', en: 'touch target', definition: 'Zone cliquable d’au moins 48×48 px (~9 mm) afin d’éviter les erreurs de doigt.', session: 6 },
  { term: 'Mode dégradé', en: 'graceful degradation', definition: 'Capacité de l’interface à rester utilisable sans son, sans couleur, en plein soleil ou hors ligne.', session: 6 },
  { term: 'Situation de handicap', en: 'situational disability', definition: 'Gêne permanente, temporaire (bras cassé) ou situationnelle (soleil fort, bruit, une main prise).', session: 6 },
  { term: 'Accessibilité numérique', en: 'accessibility (WCAG)', definition: 'Rendre les services perceptibles, utilisables, compréhensibles et robustes pour tout le monde.', session: 6 },
  { term: 'Lecteur d’écran', en: 'screen reader', definition: 'Logiciel qui lit à voix haute ou en braille les éléments nommés d’une page pour les personnes aveugles ou malvoyantes.', session: 6 },
  { term: 'Texte de remplacement', en: 'alt text', definition: 'Description courte associée à une image pour qu’un lecteur d’écran ou une connexion coupée transmette son sens.', session: 6 },
  { term: 'Contraste', en: 'color contrast', definition: 'Écart de luminosité entre texte et fond : au moins 4,5:1 pour le texte courant et 3:1 pour les grands titres/icônes.', session: 6 },
];

export const S1_FIVE_QUESTIONS = [
  '1. Où ?',
  '2. Que se passe-t-il ?',
  '3. Quelle notion ?',
  '4. Quelle conséquence ? (efficacité, efficience, satisfaction)',
  '5. Quelle piste ?',
];

export const S2_INTERVIEW_QA_TYPES = [
  {
    type: 'Question fermée',
    kind: 'bad' as const,
    example: '« Utilisez-vous votre téléphone pour payer ? »',
    why: 'On n’obtient qu’un oui ou un non.',
  },
  {
    type: 'Question orientée',
    kind: 'bad' as const,
    example: '« Ce menu est compliqué, non ? »',
    why: 'La réponse est soufflée dans la question.',
  },
  {
    type: 'Sur l’avenir',
    kind: 'bad' as const,
    example: '« Utiliseriez-vous une option de cagnotte ? »',
    why: 'Personne ne sait prédire ce qu’il fera vraiment.',
  },
  {
    type: 'Bonne question',
    kind: 'good' as const,
    example: '« Racontez-moi la dernière fois que… », « Comment faites-vous quand… », « Montrez-moi… »',
    why: 'On recueille des faits vécus et observables, mot pour mot.',
  },
];

export const S3_COMPONENT_MATRIX = [
  { need: 'Écrire un nom, un montant', component: 'Champ de saisie' },
  { need: 'Choisir une réponse parmi quelques-unes', component: 'Boutons radio (ronds), tous visibles' },
  { need: 'Choisir plusieurs réponses', component: 'Cases à cocher (carrées)' },
  { need: 'Choisir une réponse parmi beaucoup', component: 'Liste déroulante, avec recherche' },
  { need: 'Activer ou désactiver, tout de suite', component: 'Interrupteur, sans « Enregistrer »' },
  { need: 'Choisir une date ; ajuster une quantité', component: 'Sélecteur de date ; compteur + / −' },
  { need: 'Lancer une action', component: 'Bouton : un seul principal par écran, avec un verbe' },
  { need: 'Aller ailleurs', component: 'Barre de navigation : 3 à 5 destinations, icône et mot' },
  { need: 'Prendre une décision grave', component: 'Boîte de dialogue, qui nomme l’action' },
  { need: 'Comprendre ce qui ne va pas', component: 'Message d’erreur : quoi, où, que faire' },
];

export const S5_WELCOME_SCRIPT =
  '« Merci de m’aider. Ce n’est pas vous que je teste, c’est notre application. Si quelque chose ne marche pas, c’est elle qui est en cause, et c’est exactement ce que je cherche. Dites tout haut ce que vous pensez. Je ne pourrai pas vous aider pendant que vous essayez. Vous pouvez arrêter quand vous voulez. »';

export const S5_MODERATOR_PHRASES: ModeratorPhraseRow[] = [
  { situation: 'Il cherche, il hésite.', temptation: '« Non, pas là : plus bas. »', instead: 'Rien. (Observer en silence)' },
  { situation: 'Il se tait depuis un moment.', temptation: '« Vous êtes perdu ? »', instead: '« Que cherchez-vous ? »' },
  { situation: 'Il demande : « C’est ce bouton ? »', temptation: '« Oui, le bleu. »', instead: '« Que feriez-vous si je n’étais pas là ? »' },
  { situation: 'Il touche un élément qui ne mène nulle part.', temptation: '« C’est normal, c’est une maquette. »', instead: '« Que pensiez-vous qu’il allait se passer ? »' },
  { situation: 'Il s’excuse de ne pas y arriver.', temptation: '« Ce n’est pas grave. »', instead: '« Vous n’y êtes pour rien : c’est l’écran que je teste. »' },
  { situation: 'Il est bloqué depuis trois minutes.', temptation: '« Je vous montre. »', instead: '« Merci, c’est très utile. Passons à la suite. »' },
];

export const S5_OUTCOMES = [
  { code: 'R', label: 'Réussie', detail: 'Il arrive à l’écran de réussite, seul, sans erreur ni longue hésitation.' },
  { code: 'D', label: 'Réussie avec difficulté', detail: 'Il y arrive, mais après une erreur, un détour, plus de 15 s d’hésitation, ou avec aide.' },
  { code: 'É', label: 'Échouée', detail: 'Il abandonne, reste bloqué 3 minutes, ou croit avoir fini alors que ce n’est pas le cas.' },
];

export const S6_AMELIE_BOUCHER_12 = [
  { num: 1, name: 'Architecture', desc: 'Rangé pour l’utilisateur ; peu profond (2 clics).' },
  { num: 2, name: 'Organisation visuelle', desc: 'Logo, menu, chemin, blocs, du blanc.' },
  { num: 3, name: 'Cohérence', desc: 'Même place, même nom partout.' },
  { num: 4, name: 'Conventions', desc: 'Ce que font les autres sites vaut ici.' },
  { num: 5, name: 'Information', desc: 'Dire où l’on en est, répondre.' },
  { num: 6, name: 'Compréhension', desc: 'Les mots de l’internaute.' },
  { num: 7, name: 'Guidage', desc: 'Ce qui se clique en a l’air.' },
  { num: 8, name: 'Erreurs', desc: 'Protéger, expliquer, garder la saisie.' },
  { num: 9, name: 'Rapidité', desc: 'Cibles faciles, rien d’inutile.' },
  { num: 10, name: 'Liberté', desc: 'On ne force pas, on ne trompe pas.' },
  { num: 11, name: 'Accessibilité', desc: 'Toutes les personnes, tous les appareils.' },
  { num: 12, name: 'Satisfaction', desc: 'Utile, fiable, rapide, agréable.' },
];

export const S6_EMERAUDE_12 = [
  { num: 1, name: 'Adapter l’affichage', desc: 'Textes et composants assez grands.' },
  { num: 2, name: 'Faciliter le toucher', desc: 'Cibles d’au moins 48×48, espacées (8 px).' },
  { num: 3, name: 'Limiter l’information', desc: 'L’essentiel, sur une colonne.' },
  { num: 4, name: 'Éviter le clavier', desc: 'Une liste plutôt qu’un champ.' },
  { num: 5, name: 'Composants adaptés', desc: 'Faits pour le doigt (pas de survol).' },
  { num: 6, name: 'Gérer les erreurs', desc: 'Annuler, confirmer ce qui est risqué.' },
  { num: 7, name: 'Exploiter le téléphone', desc: 'Capteurs proposés, jamais imposés.' },
  { num: 8, name: 'Continuité', desc: 'Mêmes données, mêmes mots partout.' },
  { num: 9, name: 'Navigation', desc: 'Dire où l’on est ; retour possible.' },
  { num: 10, name: 'Accessibilité', desc: 'Compatible avec les outils d’assistance.' },
  { num: 11, name: 'Mode dégradé', desc: 'Sans son, dans le noir, sans réseau.' },
  { num: 12, name: 'Autorisations', desc: 'Nécessaires et expliquées.' },
];

export const S6_VERIFICATION_GRID: VerificationGridRow[] = [
  { id: 1, group: 'Sur un téléphone, d’une seule main', label: 'Les cibles tactiles', question: 'Chaque élément qui se touche est-il assez grand, et assez loin de son voisin ?', howTo: 'Dans Figma : lire W et H. Sur un site : essayer du pouce.', threshold: '48×48 min ; 8 px d’écart' },
  { id: 2, group: 'Sur un téléphone, d’une seule main', label: 'La taille du texte', question: 'Lit-on sans approcher le téléphone, sans zoomer ?', howTo: 'Dans Figma : vérifier la taille du texte à droite.', threshold: '16 px texte ; 14 px mention' },
  { id: 3, group: 'Sur un téléphone, d’une seule main', label: 'La zone du pouce', question: 'L’action principale est-elle sous le pouce ?', howTo: 'Tenir le téléphone d’une main et dérouler la tâche.', threshold: 'Bouton principal en bas ; risqué hors de portée' },
  { id: 4, group: 'Sur un téléphone, d’une seule main', label: 'Le clavier', question: 'Faut-il vraiment saisir ? Si oui, quel clavier s’ouvre ?', howTo: 'Vérifier si une liste suffit ; noter le type de clavier.', threshold: 'Pavé numérique pour un nombre ; zéro saisie évitable' },
  { id: 5, group: 'Sur un téléphone, d’une seule main', label: 'La largeur', question: 'La page tient-elle sans défilement horizontal ?', howTo: 'Ouvrir sur un téléphone ou réduire la fenêtre.', threshold: 'Une seule colonne ; aucun zoom obligé' },
  { id: 6, group: 'Sur le terrain', label: 'Sans réseau', question: 'Que se passe-t-il si le réseau coupe au milieu de la tâche ?', howTo: 'Dessiner l’écran prévu ou couper le Wi-Fi.', threshold: 'Saisie gardée ; message clair sur la suite' },
  { id: 7, group: 'Sur le terrain', label: 'Le poids', question: 'La page charge-t-elle des images ou vidéos trop lourdes ?', howTo: 'Lighthouse, catégorie « Performances ».', threshold: 'Aucune image plus grande que son cadre ; rien en lecture auto' },
  { id: 8, group: 'Sur le terrain', label: 'Sans son, en plein soleil', question: 'L’essentiel passe-t-il sans le son ? Se lit-il dehors ?', howTo: 'Couper le son ; baisser la luminosité au minimum.', threshold: 'Aucune information transmise par le son seul' },
  { id: 9, group: 'Pour tous', label: 'Le contraste', question: 'Le texte se détache-t-il de son fond ?', howTo: 'Tester les deux couleurs sur WebAIM Contrast Checker.', threshold: '4,5:1 texte courant ; 3:1 grand texte et icône' },
  { id: 10, group: 'Pour tous', label: 'Pas la couleur seule', question: 'Sans les couleurs, l’information est-elle encore là ?', howTo: 'Plisser les yeux ; imaginer l’écran en niveaux de gris.', threshold: 'Un symbole ou un mot en plus de la couleur' },
  { id: 11, group: 'Pour tous', label: 'Des noms pour tout', question: 'Chaque champ, bouton, lien, image dit-il ce qu’il est ?', howTo: 'Lire les liens hors phrase ; chercher chaque étiquette ; Lighthouse.', threshold: 'Étiquette visible ; lien explicite ; alt sur chaque image' },
  { id: 12, group: 'Pour tous', label: 'Tout au clavier', question: 'Peut-on tout faire sans souris ? Voit-on où l’on est ?', howTo: 'Poser la souris : Tab, Maj+Tab, Entrée.', threshold: 'Tout s’atteint dans l’ordre ; focus toujours visible' },
  { id: 13, group: 'Pour tous', label: 'Un texte lisible', question: 'Le texte est-il court, aéré, agrandissable ?', howTo: 'Agrandir à 200 % (Ctrl +) ; essayer de sélectionner le texte.', threshold: 'Pas de texte dans une image ; rien de coupé à 200 %' },
  { id: 14, group: 'Sur le Web, en plus', label: 'Les conventions', question: 'Le logo ramène-t-il à l’accueil ? Les liens en ont-ils l’air ?', howTo: 'Tester logo, liens et bouton Retour du navigateur.', threshold: 'Comme sur les autres sites' },
  { id: 15, group: 'Sur le Web, en plus', label: 'La liberté', question: 'Une case est-elle cochée d’avance ? Un refus est-il caché ?', howTo: 'Relire chaque bandeau et formulaire jusqu’au bout.', threshold: 'Aucune interface truquée (dark pattern)' },
];

export const S6_LIGHTHOUSE_STEPS = [
  '1. Ouvrir la page dans Chrome ou Edge.',
  '2. Touche F12, ou clic droit puis Inspecter.',
  '3. Onglet Lighthouse (parfois derrière »).',
  '4. Appareil Mobile ; une seule catégorie cochée.',
  '5. Analyser le chargement de la page.',
  '6. Déplier chaque ligne rouge du rapport.',
];

