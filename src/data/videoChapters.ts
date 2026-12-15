export interface VideoRow {
  label: string;
  text: string;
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

export const TITLE_DELAY_S = 3.5;
export const ITEM_DURATION_S = 5.5;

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
      { label: 'Le constat', text: 'Quand tout le monde se trompe au même endroit, la faute vient de l’écran.' },
      { label: 'Le fil conducteur', text: 'Rosine vend des tissus au marché et doit envoyer 15 000 F depuis son téléphone.' },
      { label: 'Le programme', text: 'Six séances pour comprendre, concevoir, vérifier, tester et ouvrir à tous.' },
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
      { label: 'Utilisabilité', text: 'Trois questions : j’y arrive (efficacité), sans effort (efficience), sans m’énerver (satisfaction).' },
      { label: 'Signifiant et retour', text: 'On doit voir où agir (signifiant) puis voir ce qui s’est passé (retour).' },
      { label: 'Nos limites', text: '4 à 7 éléments en mémoire immédiate ; une cible petite et loin du pouce est ratée.' },
    ],
  },
  {
    id: 'seance-2',
    n: 2,
    k: 'Séance 2 · Étape 1 — Comprendre',
    t: 'Pour qui conçoit-on, et pour faire quoi ?',
    s: 'On conçoit en boucle, et chaque défaut trouvé tôt coûte dix fois moins cher à réparer.',
    c: '#7fd1ae',
    cAccessibleLight: '#13795b',
    r: [
      { label: 'Aller voir', text: 'Observer sur le terrain, mener 5 à 8 entretiens en demandant des récits vécus.' },
      { label: 'Le persona', text: 'Un portrait utile avec les contraintes réelles : Rosine, 55 ans, soleil, une main libre.' },
      { label: 'Le parcours', text: 'Enchaîner un écran par question : à qui, combien, vérifier, confirmer.' },
    ],
  },
  {
    id: 'seance-3',
    n: 3,
    k: 'Séance 3 · Étape 2 — Donner forme',
    t: 'Comment donner forme à une idée ?',
    s: 'Plus un écran a l’air fini tôt, moins on ose le critiquer : on commence toujours au crayon.',
    c: '#8ab4f8',
    cAccessibleLight: '#1e5bb8',
    r: [
      { label: 'Trois niveaux', text: 'Croquis en cinq minutes, maquette fil de fer en gris, puis prototype cliquable.' },
      { label: 'Les composants', text: 'À chaque besoin son outil : case, bouton radio, liste ou interrupteur — pas au hasard.' },
      { label: 'Ranger l’écran', text: 'Rapprocher, aligner, faire ressortir, répéter ; un œil plissé doit lire l’essentiel.' },
    ],
  },
  {
    id: 'seance-4',
    n: 4,
    k: 'Séance 4 · Étape 3 — Inspecter',
    t: 'Comment repérer les défauts d’une interface ?',
    s: 'On relit sa maquette avec méthode, sans utilisateurs, avant de passer aux tests.',
    c: '#f08a6c',
    cAccessibleLight: '#b93e22',
    r: [
      { label: 'Huit critères', text: 'Comprendre (guidage, codes, homogénéité), économiser, garder la main et les erreurs.' },
      { label: 'La méthode', text: 'Cinq personnes inspectent seules et notent la gravité de 1 (mineur) à 4 (critique).' },
      { label: 'Le constat SUP3RS', text: 'Dire où, quoi, quel critère, le risque pour la personne et la solution concrète.' },
    ],
  },
  {
    id: 'seance-5',
    n: 5,
    k: 'Séance 5 · Étape 4 — Tester',
    t: 'Comment savoir si ça marche vraiment ?',
    s: 'L’inspection trouve les défauts évidents ; seule la rencontre avec de vraies personnes révèle le reste.',
    c: '#c6a3f0',
    cAccessibleLight: '#6b3fb5',
    r: [
      { label: 'Le test utilisateur', text: 'Cinq personnes suffisent pour trouver l’essentiel, si on observe sans aider.' },
      { label: 'Les règles d’or', text: 'Une tâche est un but, pas un mode d’emploi ; on teste l’écran, jamais la personne.' },
      { label: 'Sept outils', text: 'Test de cinq secondes, oculométrie, entretien, questionnaire ou test A/B selon le stade.' },
    ],
  },
  {
    id: 'seance-6',
    n: 6,
    k: 'Séance 6 · Le monde réel',
    t: 'Et pour tout le monde, partout ?',
    s: 'Une interface réussie marche sur le web, sur un téléphone au soleil et pour chaque personne.',
    c: '#9be15d',
    cAccessibleLight: '#2d7a22',
    r: [
      { label: 'Web et mobile', text: 'Respecter les conventions, concevoir pour le pouce, prévoir le mode dégradé sans réseau.' },
      { label: 'Accessibilité', text: 'Contraste lisible, pas la couleur seule, tout nommé pour le lecteur d’écran, tout au clavier.' },
      { label: 'Six étages', text: 'Du guide de style à l’accessibilité, chaque règle vérifie l’écran avant sa mise en ligne.' },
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
      { label: 'Règle 1', text: 'Partir de la personne réelle et de ses contraintes, jamais de son propre téléphone.' },
      { label: 'Règle 2', text: 'Corriger au crayon, vérifier avec les critères, observer cinq personnes en silence.' },
      { label: 'Règle 3', text: 'Une interface qui n’exclut personne est meilleure pour tout le monde.' },
    ],
  },
];

export function getChapterDurationS(chapter: VideoChapter): number {
  return TITLE_DELAY_S + chapter.r.length * ITEM_DURATION_S;
}
