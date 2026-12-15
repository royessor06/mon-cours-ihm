export interface VideoRow {
  label: string;
  text: string;
  spoken?: string;
}

export interface VideoChapter {
  id: string;
  n: number;
  k: string;
  t: string;
  s: string;
  c: string;
  cAccessibleLight: string;
  r: VideoRow[];
}

export const TITLE_DELAY_S = 5.5;
export const ITEM_DURATION_S = 7.5;

export const VIDEO_CHAPTERS: VideoChapter[] = [
  {
    id: 'intro',
    n: 0,
    k: "Master 1 · Cours d'interface homme-machine",
    t: 'Concevoir un écran qui ne fait pas échouer',
    s: 'Une personne au centre, quatre étapes en boucle, puis le monde réel tout autour.',
    c: '#f2c14e',
    cAccessibleLight: '#9c7108',
    r: [
      {
        label: 'Le constat',
        text: 'Quand beaucoup de personnes se trompent au même endroit, la faute vient de l’écran, jamais de l’utilisateur.',
      },
      {
        label: 'Le fil conducteur',
        text: 'Rosine vend des tissus au marché et doit envoyer 15 000 F à sa fille Sika depuis son téléphone.',
        spoken: 'Rosine vend des tissus au marché et doit envoyer quinze mille francs à sa fille Sika depuis son téléphone.',
      },
      {
        label: 'La méthode',
        text: 'Comprendre avant de dessiner, donner forme au crayon, inspecter avec grille, puis observer de vrais tests.',
      },
      {
        label: 'Le programme',
        text: 'Six séances pour passer d’un écran qui piège à une interface fiable sur le Web, sur mobile et accessible à tous.',
      },
    ],
  },
  {
    id: 'seance-1',
    n: 1,
    k: 'Séance 1 · La personne',
    t: 'Pourquoi certaines interfaces nous font-elles échouer ?',
    s: 'Avant de dessiner un écran, il faut comprendre comment notre œil, notre mémoire et notre main fonctionnent.',
    c: '#f2c14e',
    cAccessibleLight: '#9c7108',
    r: [
      {
        label: 'Utilisabilité',
        text: 'Trois mesures : efficacité (j’y arrive), efficience (sans effort) et satisfaction (sans m’énerver). Utilisable ne veut pas dire joli.',
      },
      {
        label: 'Signifiant et retour',
        text: 'On agit en boucle : je veux, je fais, je regarde. Le signifiant montre où agir ; le retour confirme ce qui vient de se passer.',
      },
      {
        label: 'Modèle mental',
        text: 'Chacun se fait une idée du fonctionnement : si l’écran parle un jargon machine (« une opération »), il induit en erreur.',
      },
      {
        label: 'Nos trois limites',
        text: 'L’œil regroupe le proche et le semblable ; la mémoire retient 4 à 7 éléments ; une cible petite et loin du pouce est ratée.',
      },
    ],
  },
  {
    id: 'seance-2',
    n: 2,
    k: 'Séance 2 · Étape 1 — Comprendre',
    t: 'Pour qui conçoit-on, et pour faire quoi ?',
    s: 'On conçoit en boucle, et chaque défaut trouvé tôt sur un croquis coûte dix fois moins cher à réparer.',
    c: '#7fd1ae',
    cAccessibleLight: '#13795b',
    r: [
      {
        label: 'Coût de l’itération',
        text: 'Une erreur corrigée sur croquis prend quelques minutes ; en service, elle demande des semaines et fait perdre des clients.',
      },
      {
        label: 'Observer et écouter',
        text: 'Aller sur le terrain, mener 5 à 8 entretiens en posant des questions ouvertes sur des récits vécus (« Racontez-moi… »).',
      },
      {
        label: 'Le persona',
        text: 'Oublier l’utilisateur moyen : Rosine, 55 ans, debout au soleil, une main libre, lit peu le français et redoute l’erreur.',
      },
      {
        label: 'Du scénario à l’écran',
        text: 'Chaîne à suivre : scénario, tâches, tri (indispensable / utile / plus tard), puis parcours avec une seule question par écran.',
      },
    ],
  },
  {
    id: 'seance-3',
    n: 3,
    k: 'Séance 3 · Étape 2 — Donner forme',
    t: 'Comment donner forme à une idée ?',
    s: 'Plus un écran a l’air fini tôt, moins on ose le critiquer : la structure passe toujours avant le style.',
    c: '#8ab4f8',
    cAccessibleLight: '#1e5bb8',
    r: [
      {
        label: 'Trois paliers',
        text: 'Croquis papier en 5 minutes, maquette fil de fer en gris avec les vrais mots en 1 heure, puis prototype cliquable.',
      },
      {
        label: 'Les composants',
        text: 'À chaque question sa brique : boutons radio ronds pour un choix, cases carrées pour plusieurs, un seul bouton principal.',
      },
      {
        label: 'Guide de style',
        text: 'S’appuyer sur les conventions du téléphone (icône + mot en barre de navigation) pour ne rien faire réapprendre.',
      },
      {
        label: 'Ranger et plisser',
        text: 'Quatre principes : rapprocher, aligner, faire ressortir, répéter. En plissant les yeux, « 15 150 F » doit rester lisible.',
        spoken: 'Quatre principes : rapprocher, aligner, faire ressortir, répéter. En plissant les yeux, quinze mille cent cinquante francs doit rester lisible.',
      },
    ],
  },
  {
    id: 'seance-4',
    n: 4,
    k: 'Séance 4 · Étape 3 — Inspecter',
    t: 'Comment repérer les défauts d’une interface ?',
    s: 'On relit sa maquette avec méthode et des critères précis, sans utilisateurs, avant de passer aux tests.',
    c: '#f08a6c',
    cAccessibleLight: '#b93e22',
    r: [
      {
        label: 'Huit critères',
        text: 'Bastien et Scapin : Comprendre (guidage, codes, homogénéité), Économiser (charge, adaptabilité, compatibilité), Garder la main.',
      },
      {
        label: 'Méthode d’audit',
        text: 'Suivre le scénario du persona en provoquant des erreurs. Un évaluateur trouve un tiers des défauts ; à cinq, près des trois quarts.',
      },
      {
        label: 'Gravité de 1 à 4',
        text: 'De 1 (mineur) à 4 (critique : l’argent part chez la mauvaise personne). On corrige toujours les gravités 4 puis 3 en premier.',
      },
      {
        label: 'Constat SUP3RS',
        text: 'Situation, URL ou écran, Problème subi, Explication du critère, Risques et gravité, Solution concrète avec capture annotée.',
      },
    ],
  },
  {
    id: 'seance-5',
    n: 5,
    k: 'Séance 5 · Étape 4 — Tester',
    t: 'Comment savoir si ça marche vraiment ?',
    s: 'L’inspection trouve les défauts évidents ; seule l’observation silencieuse de vraies personnes révèle le reste.',
    c: '#c6a3f0',
    cAccessibleLight: '#6b3fb5',
    r: [
      {
        label: 'Cinq participants',
        text: 'Cinq personnes proches du public visé trouvent environ 84 % des problèmes ; mieux vaut faire trois séries de cinq itérations.',
      },
      {
        label: 'Une tâche réaliste',
        text: 'Donner un but concret (« votre fille a besoin de 15 000 F »), jamais un mode d’emploi ni le nom des boutons.',
      },
      {
        label: 'Se taire pour voir',
        text: 'Accueillir (« c’est l’écran qu’on teste, jamais vous »), faire penser à voix haute et ne jamais aider pendant la tâche.',
      },
      {
        label: 'Sept outils et biais',
        text: 'Combiner 5 secondes, perception, oculométrie, entretien, questionnaire SUS ou test A/B, sans tester sur soi-même.',
      },
    ],
  },
  {
    id: 'seance-6',
    n: 6,
    k: 'Séance 6 · Le monde réel',
    t: 'Et pour tout le monde, partout ?',
    s: 'Une interface réussie fonctionne sur le Web, sur un téléphone au soleil et pour chaque personne.',
    c: '#9be15d',
    cAccessibleLight: '#2d7a22',
    r: [
      {
        label: 'Sur le Web',
        text: 'Douze règles d’Amélie Boucher : architecture peu profonde, conventions respectées, affichage réactif et aucune interface truquée.',
      },
      {
        label: 'Sur le téléphone',
        text: 'Grille EMERAUDE : action clé dans la zone du pouce, cibles d’au moins 48 sur 48, saisie minimale et mode dégradé sans réseau.',
      },
      {
        label: 'Quatre vérifications',
        text: 'Contraste d’au moins 4,5 pour 1, jamais la couleur seule, des noms et textes alternatifs pour tout, et tout utilisable au clavier.',
      },
      {
        label: 'Six étages dans l’ordre',
        text: 'Guide de style, théories humaines, huit critères, règles Web, facettes mobile puis accessibilité pour tous dès la conception.',
      },
    ],
  },
  {
    id: 'conclusion',
    n: 0,
    k: 'À retenir',
    t: 'La boucle ne s’arrête pas à la mise en ligne',
    s: 'Comprendre, donner forme, inspecter, tester — pour tout le monde, partout.',
    c: '#f2c14e',
    cAccessibleLight: '#9c7108',
    r: [
      {
        label: 'Règle 1 · La personne',
        text: 'Partir de la personne réelle et de ses contraintes terrain, jamais de son propre téléphone ni de son propre confort.',
      },
      {
        label: 'Règle 2 · La méthode',
        text: 'Corriger au crayon, vérifier avec les grilles S4 et S6, et observer cinq utilisateurs en silence.',
      },
      {
        label: 'Règle 3 · L’inclusion',
        text: 'Une interface conçue pour Rosine ou une personne en situation de handicap devient plus claire et plus sûre pour tout le monde.',
      },
    ],
  },
];

export function getChapterDurationS(chapter: VideoChapter): number {
  return TITLE_DELAY_S + chapter.r.length * ITEM_DURATION_S;
}

export function getTotalVideoDurationS(): number {
  return VIDEO_CHAPTERS.reduce((sum, ch) => sum + getChapterDurationS(ch), 0);
}
