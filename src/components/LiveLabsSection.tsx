import { useEffect, useState } from 'react';
import {
  Brain,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Hand,
  RotateCcw,
  SearchCheck,
  Timer,
} from 'lucide-react';
import { BASTIEN_SCAPIN_CRITERIA, S6_VERIFICATION_GRID } from '../data/courseData';

type LabId = 'memoire' | 'fitts' | 'cinq-secondes' | 'sup3rs' | 'checklist';
type AuditStatus = 'ok' | 'fix' | 'na';

const TARGET_DIGITS = '7 4 9 2 0 5 8 3 1 6';
const AUDIT_STORAGE_KEY = 'ihm_project_audit_v1';

export default function LiveLabsSection() {
  const [activeLab, setActiveLab] = useState<LabId>('memoire');

  // Lab 5: Interactive S4 + S6 Audit Checklist
  const [projectName, setProjectName] = useState<string>('UniVie (ou Akwè Mobile)');
  const [auditState, setAuditState] = useState<Record<string, AuditStatus>>(() => {
    try {
      const saved = localStorage.getItem(AUDIT_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, AuditStatus>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(auditState));
    } catch {
      // Ignore storage quota errors
    }
  }, [auditState]);

  const setCheckStatus = (key: string, status: AuditStatus) => {
    setAuditState((prev) => {
      if (prev[key] === status) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return { ...prev, [key]: status };
    });
  };

  const resetAudit = () => {
    setAuditState({});
  };

  // Lab 1: Memory 10-digit 5-second test (CM1)
  const [memPhase, setMemPhase] = useState<'idle' | 'showing' | 'input' | 'result'>('idle');
  const [memCountdown, setMemCountdown] = useState<number>(5);
  const [memAnswer, setMemAnswer] = useState<string>('');

  // Lab 2: Fitts Law / Thumb zone test (CM1 / CM6)
  const [fittsStage, setFittsStage] = useState<'A' | 'B' | 'done'>('A');
  const [fittsStartMs, setFittsStartMs] = useState<number | null>(null);
  const [fittsTimeA, setFittsTimeA] = useState<number | null>(null);
  const [fittsTimeB, setFittsTimeB] = useState<number | null>(null);
  const [fittsMissesA, setFittsMissesA] = useState<number>(0);
  const [fittsMissesB, setFittsMissesB] = useState<number>(0);

  // Lab 3: 5-second perception test (CM5)
  const [fivePhase, setFivePhase] = useState<'idle' | 'showing' | 'questions' | 'result'>('idle');
  const [fiveCountdown, setFiveCountdown] = useState<number>(5);
  const [fiveQ1, setFiveQ1] = useState<string>('');
  const [fiveQ2, setFiveQ2] = useState<string>('');

  // Lab 4: SUP3RS Criterion & Gravity picker (CM4)
  const [supCaseIdx, setSupCaseIdx] = useState<number>(0);
  const [supPickedCrit, setSupPickedCrit] = useState<string | null>(null);

  // Memory countdown effect
  useEffect(() => {
    if (memPhase !== 'showing') return;
    if (memCountdown <= 0) {
      setMemPhase('input');
      return;
    }
    const t = window.setTimeout(() => setMemCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [memPhase, memCountdown]);

  // 5-second perception countdown effect
  useEffect(() => {
    if (fivePhase !== 'showing') return;
    if (fiveCountdown <= 0) {
      setFivePhase('questions');
      return;
    }
    const t = window.setTimeout(() => setFiveCountdown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [fivePhase, fiveCountdown]);

  const startMemoryTest = () => {
    setMemAnswer('');
    setMemCountdown(5);
    setMemPhase('showing');
  };

  const evaluateMemory = () => {
    setMemPhase('result');
  };

  const normalizedTarget = TARGET_DIGITS.replace(/\s+/g, '');
  const normalizedUser = memAnswer.replace(/\s+/g, '');
  let correctDigitsInOrder = 0;
  for (let i = 0; i < normalizedTarget.length; i++) {
    if (normalizedUser[i] === normalizedTarget[i]) {
      correctDigitsInOrder++;
    }
  }

  const startFitts = () => {
    setFittsStage('A');
    setFittsTimeA(null);
    setFittsTimeB(null);
    setFittsMissesA(0);
    setFittsMissesB(0);
    setFittsStartMs(performance.now());
  };

  const handleFittsTargetHit = (which: 'A' | 'B') => {
    const now = performance.now();
    if (which === 'A' && fittsStartMs !== null) {
      setFittsTimeA(Math.round(now - fittsStartMs));
      setFittsStage('B');
      setFittsStartMs(performance.now());
    } else if (which === 'B' && fittsStartMs !== null) {
      setFittsTimeB(Math.round(now - fittsStartMs));
      setFittsStage('done');
      setFittsStartMs(null);
    }
  };

  const startFiveSecondTest = () => {
    setFiveQ1('');
    setFiveQ2('');
    setFiveCountdown(5);
    setFivePhase('showing');
  };

  const supCases = [
    {
      screen: 'Akwè · Écran d’envoi TRF-01',
      symptom:
        'Le message d’erreur après validation affiche uniquement : « Erreur_409_BAL ». Aucune piste n’est donnée à Rosine.',
      options: [
        'Signifiance des codes + Gestion des erreurs (Gravité 4)',
        'Adaptabilité (Gravité 1)',
        'Homogénéité (Gravité 2)',
      ],
      correct: 0,
      explanation:
        'Le code technique n’a aucun sens pour Rosine (Signifiance des codes) et ne l’aide pas à corriger (Gestion des erreurs). Gravité 4 car l’envoi reste bloqué.',
    },
    {
      screen: 'UniVie · Inscription événement',
      symptom:
        'Sur la fiche d’événement, la case « Recevoir toutes les alertes SMS payantes » est déjà cochée à l’ouverture.',
      options: [
        'Lisibilité (Gravité 1)',
        'Contrôle explicite + Interface truquée (Gravité 3)',
        'Compatibilité (Gravité 2)',
      ],
      correct: 1,
      explanation:
        'L’utilisateur risque de valider une option qu’il n’a pas choisie volontairement (Contrôle explicite) : c’est aussi une interface truquée (dark pattern).',
    },
    {
      screen: 'Akwè · Accueil Marchand',
      symptom:
        'Sur un téléphone tenu d’une main, le bouton « Envoyer » mesure 24×24 px tout en haut à gauche à côté de « Déconnexion ».',
      options: [
        'Guidage + Protection contre les erreurs + Cible tactile (Gravité 3)',
        'Oculométrie (Gravité 1)',
        'Affichage réactif (Gravité 2)',
      ],
      correct: 0,
      explanation:
        'La cible est trop petite (< 48 px), hors de la zone du pouce et collée à une action destructrice (protection contre les erreurs).',
    },
  ];
  const currentSupCase = supCases[supCaseIdx];

  return (
    <section id="atelier" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6">
        <p className="text-xs font-bold tracking-wider text-[#4d5f58] uppercase">
          Expériences en direct · Comme en amphithéâtre
        </p>
        <h2 className="mt-1 text-2xl font-extrabold text-[#0f2f28] sm:text-3xl">
          Atelier pratique : testez les lois de l’IHM sur vous-même
        </h2>
      </div>

      {/* Lab Selector */}
      <div className="mb-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { id: 'memoire' as const, label: '1. Mémoire (CM1)', icon: Brain },
          { id: 'fitts' as const, label: '2. Fitts & pouce', icon: Hand },
          { id: 'cinq-secondes' as const, label: '3. Test 5 s (CM5)', icon: Timer },
          { id: 'sup3rs' as const, label: '4. SUP3RS (CM4)', icon: SearchCheck },
          { id: 'checklist' as const, label: '5. Grille S4 + S6', icon: ClipboardCheck },
        ].map((lab) => {
          const Icon = lab.icon;
          const active = activeLab === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActiveLab(lab.id)}
              className={`flex min-h-[52px] items-center gap-2 rounded-xl border px-3.5 py-2.5 text-left text-sm font-bold transition-colors ${
                active
                  ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
                  : 'border-[#cfd8d4] bg-white text-[#14231e] hover:border-[#0f2f28]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#f2c14e]' : 'text-[#13795b]'}`} />
              <span>{lab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Lab Two-Zone Sandbox */}
      <div className="rounded-2xl border border-[#cfd8d4] bg-white p-5 shadow-xs sm:p-6">
        {/* LAB 1: MEMORY */}
        {activeLab === 'memoire' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3 className="text-xl font-extrabold text-[#0f2f28]">
                Expérience : retenir un numéro à 10 chiffres en 5 secondes
              </h3>
              <p className="mt-2 text-sm text-[#33463f]">
                Quand une application affiche « 01 97 45 21 08 » sans le nom du contact, elle force
                la mémoire immédiate. Voyons combien de chiffres vous retenez en 5 secondes.
              </p>

              <div className="mt-5 rounded-xl border border-[#d6dfdb] bg-[#0f2f28] p-6 text-center text-[#f1efe6]">
                {memPhase === 'idle' && (
                  <div>
                    <p className="text-sm text-[#c7d6cf]">
                      Prêt ? Vous aurez 5 secondes pour observer la suite de 10 chiffres.
                    </p>
                    <button
                      type="button"
                      onClick={startMemoryTest}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#f2c14e] px-5 py-2.5 text-sm font-extrabold text-[#14231e]"
                    >
                      Démarrer (5 s)
                    </button>
                  </div>
                )}

                {memPhase === 'showing' && (
                  <div>
                    <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#f2c14e]">
                      <Clock className="h-4 w-4" /> Disparaît dans{' '}
                      <span className="font-mono tabular-nums">{memCountdown}s</span>
                    </p>
                    <p className="mt-4 font-mono text-2xl font-extrabold tracking-widest text-white sm:text-3xl">
                      {TARGET_DIGITS}
                    </p>
                  </div>
                )}

                {memPhase === 'input' && (
                  <div className="mx-auto max-w-sm">
                    <label
                      htmlFor="mem-input"
                      className="block text-sm font-bold text-[#f2c14e]"
                    >
                      Saisissez les chiffres dont vous vous souvenez :
                    </label>
                    <input
                      id="mem-input"
                      type="text"
                      inputMode="numeric"
                      value={memAnswer}
                      onChange={(e) => setMemAnswer(e.target.value)}
                      placeholder="Ex: 74920..."
                      className="mt-3 w-full rounded-lg border border-white/30 bg-white px-4 py-2.5 text-center font-mono text-lg font-bold text-[#14231e]"
                    />
                    <button
                      type="button"
                      onClick={evaluateMemory}
                      className="mt-3 inline-flex min-h-[44px] items-center rounded-lg bg-[#7fd1ae] px-5 py-2 text-sm font-extrabold text-[#0f2f28]"
                    >
                      Vérifier ma mémoire
                    </button>
                  </div>
                )}

                {memPhase === 'result' && (
                  <div>
                    <p className="text-sm text-[#c7d6cf]">Suite affichée :</p>
                    <p className="mt-1 font-mono text-xl font-bold tracking-widest text-[#f2c14e]">
                      {TARGET_DIGITS}
                    </p>
                    <p className="mt-3 text-base font-bold text-white">
                      Score exact en position :{' '}
                      <span className="font-mono text-[#7fd1ae] tabular-nums">
                        {correctDigitsInOrder} / 10
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={startMemoryTest}
                      className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 px-4 py-2 text-xs font-bold text-white hover:bg-white/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Recommencer
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-5 lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-[#9c7108] uppercase">
                Enseignement du cours (CM 1)
              </p>
              <h4 className="mt-1 text-base font-extrabold text-[#0f2f28]">
                Pourquoi 4 à 7 éléments maximum ?
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#33463f]">
                La mémoire immédiate ne retient confortablement que 4 à 7 éléments pendant environ
                20 secondes. Obliger Rosine à vérifier « 01 97 45 21 08 » contre « 01 97 45 21 03 »
                provoque des erreurs coûteuses.
              </p>
              <p className="mt-3 text-sm font-bold text-[#13795b]">
                Règle : faire reconnaître (« Sika HOUNSOU ») plutôt que de faire se rappeler un
                numéro.
              </p>
            </div>
          </div>
        )}

        {/* LAB 2: FITTS & THUMB ZONE */}
        {activeLab === 'fitts' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="mx-auto max-w-[300px] rounded-[28px] border-4 border-[#14231e] bg-[#f8faf9] p-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#4d5f58]">
                  <span>Simulateur tactile</span>
                  <span>
                    {fittsStage === 'A'
                      ? 'Cible A (petite, loin)'
                      : fittsStage === 'B'
                      ? 'Cible B (grande, pouce)'
                      : 'Mesure terminée'}
                  </span>
                </div>

                {/* Phone canvas area */}
                <div
                  onClick={() => {
                    if (fittsStage === 'A') setFittsMissesA((m) => m + 1);
                    if (fittsStage === 'B') setFittsMissesB((m) => m + 1);
                  }}
                  className="relative mt-3 flex h-[340px] cursor-crosshair flex-col justify-between rounded-2xl border border-[#cfd8d4] bg-white p-3"
                >
                  {/* Top zone (hard to reach with thumb) */}
                  <div className="flex items-start justify-start">
                    {fittsStage === 'A' && fittsStartMs !== null ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFittsTargetHit('A');
                        }}
                        className="rounded bg-[#b93e22] px-1.5 py-0.5 text-[10px] font-bold text-white"
                      >
                        OK
                      </button>
                    ) : (
                      <span className="text-[11px] text-[#7c8c85]">Zone haute difficile</span>
                    )}
                  </div>

                  {/* Center prompt when idle or done */}
                  <div className="my-auto text-center">
                    {fittsStartMs === null && fittsStage !== 'done' && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          startFitts();
                        }}
                        className="inline-flex min-h-[44px] items-center rounded-lg bg-[#0f2f28] px-4 py-2 text-xs font-bold text-white"
                      >
                        Lancer le chrono
                      </button>
                    )}

                    {fittsStage === 'done' && (
                      <div className="space-y-2 text-xs">
                        <p className="font-bold text-[#0f2f28]">Résultats comparés :</p>
                        <p className="font-mono text-[#b93e22]">
                          Cible A (haut, petite) : {fittsTimeA} ms · {fittsMissesA} raté(s)
                        </p>
                        <p className="font-mono text-[#13795b]">
                          Cible B (pouce, ≥48px) : {fittsTimeB} ms · {fittsMissesB} raté(s)
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            startFitts();
                          }}
                          className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] px-3 py-1.5 font-bold text-[#14231e]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" /> Rejouer
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Bottom thumb zone */}
                  <div>
                    {fittsStage === 'B' ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleFittsTargetHit('B');
                        }}
                        className="min-h-[52px] w-full rounded-xl bg-[#13795b] text-sm font-extrabold text-white"
                      >
                        Envoyer 15 150 F
                      </button>
                    ) : (
                      <p className="text-center text-[11px] text-[#7c8c85]">Zone naturelle du pouce</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h3 className="text-xl font-extrabold text-[#0f2f28]">
                Loi de Fitts &amp; Zone du pouce
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#33463f]">
                Cliquez sur « Lancer le chrono », touchez d’abord le petit bouton « OK » en haut à
                gauche, puis le grand bouton vert en bas.
              </p>
              <div className="mt-4 space-y-2 rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-4 text-sm text-[#33463f]">
                <p>
                  • <strong>Cible petite et lointaine</strong> = geste lent, précision difficile,
                  ratés fréquents en marchant.
                </p>
                <p>
                  • <strong>Cible large (≥ 48×48 px) en bas</strong> = immédiatement sous le pouce,
                  même d’une seule main au marché.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* LAB 3: 5-SECOND TEST */}
        {activeLab === 'cinq-secondes' && (
          <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h3 className="text-xl font-extrabold text-[#0f2f28]">
                Test des 5 secondes (CM 5)
              </h3>
              <p className="mt-2 text-sm text-[#33463f]">
                Technique rapide d’évaluation : on montre un écran 5 secondes, on le cache, puis on
                vérifie ce que la personne a compris au premier coup d’œil.
              </p>

              <div className="mt-4 rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-5">
                {fivePhase === 'idle' && (
                  <div className="text-center">
                    <p className="text-sm text-[#33463f]">
                      Observez l’écran Akwè pendant 5 secondes, puis répondez sans le revoir.
                    </p>
                    <button
                      type="button"
                      onClick={startFiveSecondTest}
                      className="mt-4 inline-flex min-h-[44px] items-center rounded-lg bg-[#6b3fb5] px-5 py-2.5 text-sm font-bold text-white"
                    >
                      Afficher l’écran (5 s)
                    </button>
                  </div>
                )}

                {fivePhase === 'showing' && (
                  <div>
                    <p className="mb-2 text-center font-mono text-xs font-bold text-[#6b3fb5]">
                      Disparaît dans {fiveCountdown} s…
                    </p>
                    <div className="mx-auto max-w-[270px] rounded-2xl border-2 border-[#14231e] bg-white p-4 text-xs shadow-sm">
                      <p className="text-[11px] font-semibold text-[#4d5f58]">Akwè Mobile · Reçu</p>
                      <p className="mt-2 text-base font-extrabold text-[#0f2f28]">
                        15 000 F envoyés à Koffi
                      </p>
                      <p className="mt-1 text-[#4d5f58]">Frais : 150 F · Nouveau solde : 34 850 F</p>
                      <div className="mt-4 rounded-lg bg-[#13795b] py-2.5 text-center font-bold text-white">
                        Télécharger le reçu
                      </div>
                    </div>
                  </div>
                )}

                {fivePhase === 'questions' && (
                  <div className="space-y-3 text-sm">
                    <div>
                      <label htmlFor="five-q1" className="block font-bold text-[#0f2f28]">
                        1. À qui l’argent vient-il d’être envoyé ?
                      </label>
                      <input
                        id="five-q1"
                        type="text"
                        value={fiveQ1}
                        onChange={(e) => setFiveQ1(e.target.value)}
                        placeholder="Prénom du destinataire"
                        className="mt-1 w-full rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="five-q2" className="block font-bold text-[#0f2f28]">
                        2. Quel montant (hors frais) a été envoyé ?
                      </label>
                      <input
                        id="five-q2"
                        type="text"
                        value={fiveQ2}
                        onChange={(e) => setFiveQ2(e.target.value)}
                        placeholder="Ex: 15 000 F"
                        className="mt-1 w-full rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setFivePhase('result')}
                      className="min-h-[44px] rounded-lg bg-[#0f2f28] px-4 py-2 text-sm font-bold text-white"
                    >
                      Comparer avec l’écran
                    </button>
                  </div>
                )}

                {fivePhase === 'result' && (
                  <div className="space-y-2 text-sm">
                    <p className="font-bold text-[#0f2f28]">
                      Réponses attendues : <span className="text-[#13795b]">Koffi</span> et{' '}
                      <span className="font-mono text-[#13795b]">15 000 F</span>.
                    </p>
                    <p className="text-xs text-[#4d5f58]">
                      Vos réponses : « {fiveQ1 || '—'} » / « {fiveQ2 || '—'} ». Si la hiérarchie
                      visuelle est bonne, ces deux faits se lisent en moins de 5 secondes !
                    </p>
                    <button
                      type="button"
                      onClick={startFiveSecondTest}
                      className="mt-2 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-1.5 text-xs font-bold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Réessayer
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-5 lg:col-span-5">
              <p className="text-xs font-bold tracking-wide text-[#6b3fb5] uppercase">
                Pourquoi 5 secondes ?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#33463f]">
                Un utilisateur pressé décide en quelques secondes s’il comprend un écran ou s’il
                abandonne. Ce test valide directement le lien entre hiérarchie visuelle (CM 3) et
                compréhension immédiate (CM 5).
              </p>
            </div>
          </div>
        )}

        {/* LAB 4: SUP3RS DIAGNOSTIC */}
        {activeLab === 'sup3rs' && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-extrabold text-[#0f2f28]">
                Diagnostic SUP3RS express (CM 4)
              </h3>
              <div className="flex gap-1.5">
                {supCases.map((c, idx) => (
                  <button
                    key={c.screen}
                    type="button"
                    onClick={() => {
                      setSupCaseIdx(idx);
                      setSupPickedCrit(null);
                    }}
                    className={`min-h-[38px] rounded-lg border px-3 text-xs font-bold ${
                      supCaseIdx === idx
                        ? 'border-[#b93e22] bg-[#b93e22] text-white'
                        : 'border-[#cfd8d4] bg-white text-[#14231e]'
                    }`}
                  >
                    Cas {idx + 1}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-5">
              <p className="text-xs font-bold text-[#b93e22]">{currentSupCase.screen}</p>
              <p className="mt-1 text-base font-bold text-[#0f2f28]">{currentSupCase.symptom}</p>

              <p className="mt-4 text-xs font-bold text-[#4d5f58] uppercase">
                Quel critère et quelle gravité retenir pour le constat SUP3RS ?
              </p>
              <div className="mt-2 grid gap-2">
                {currentSupCase.options.map((opt, idx) => {
                  const picked = supPickedCrit === opt;
                  const isCorrect = idx === currentSupCase.correct;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSupPickedCrit(opt)}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                        supPickedCrit === null
                          ? 'border-[#cfd8d4] bg-white hover:border-[#0f2f28]'
                          : isCorrect
                          ? 'border-[#13795b] bg-[#e9f5ef] text-[#0f5132]'
                          : picked
                          ? 'border-[#b93e22] bg-[#fdecea] text-[#8f2614]'
                          : 'border-[#e3eae6] bg-white opacity-60'
                      }`}
                    >
                      <span>{opt}</span>
                      {supPickedCrit !== null && isCorrect && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#13795b]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {supPickedCrit !== null && (
                <p className="mt-3 rounded-lg bg-white p-3 text-sm text-[#14231e]">
                  <strong>Explication (3E) :</strong> {currentSupCase.explanation}
                </p>
              )}
            </div>
          </div>
        )}

        {/* LAB 5: INTERACTIVE S4 + S6 AUDIT CHECKLIST */}
        {activeLab === 'checklist' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#e3eae6] pb-4">
              <div>
                <h3 className="text-xl font-extrabold text-[#0f2f28]">
                  Grille d’audit interactive (S4-4 + S6)
                </h3>
                <p className="mt-1 text-sm text-[#33463f]">
                  Gardez cette grille ouverte pour inspecter votre maquette ou votre site écran par
                  écran (sauvegardé automatiquement).
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <label className="text-xs font-bold text-[#4d5f58]">
                  Projet inspecté :
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="ml-2 rounded-lg border border-[#cfd8d4] bg-[#f8faf9] px-3 py-1.5 text-xs font-bold text-[#0f2f28]"
                  />
                </label>
                <button
                  type="button"
                  onClick={resetAudit}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-1.5 text-xs font-bold text-[#14231e] hover:bg-[#eef3f0]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Vider
                </button>
              </div>
            </div>

            {/* Live summary strip */}
            {(() => {
              const allValues = Object.values(auditState).filter(Boolean);
              const okCount = allValues.filter((v) => v === 'ok').length;
              const fixCount = allValues.filter((v) => v === 'fix').length;
              return (
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl bg-[#0f2f28] px-4 py-3 text-xs font-bold text-[#f1efe6]">
                  <span>Projet : {projectName || 'Mon interface'}</span>
                  <span className="font-mono text-[#7fd1ae] tabular-nums">
                    Conformes : {okCount} / 23
                  </span>
                  <span className="font-mono text-[#f08a6c] tabular-nums">
                    À corriger : {fixCount}
                  </span>
                </div>
              );
            })()}

            {/* Part 1: 8 Critères S4-4 */}
            <div>
              <h4 className="text-base font-extrabold text-[#0f2f28]">
                Partie A · Les 8 critères ergonomiques (S4-4)
              </h4>
              <div className="mt-3 space-y-2">
                {BASTIEN_SCAPIN_CRITERIA.map((c) => {
                  const key = `s4-${c.id}`;
                  const status = auditState[key];
                  return (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3.5 text-xs"
                    >
                      <div className="max-w-2xl">
                        <p className="font-extrabold text-[#0f2f28]">
                          {c.id}. {c.name}{' '}
                          <span className="font-normal text-[#4d5f58]">— {c.question}</span>
                        </p>
                        <p className="mt-0.5 text-[#4d5f58]">{c.whatToLookFor}</p>
                      </div>
                      <div className="flex gap-1.5">
                        {(
                          [
                            { id: 'ok', label: 'OK' },
                            { id: 'fix', label: 'Défaut' },
                            { id: 'na', label: 'N/A' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCheckStatus(key, opt.id)}
                            className={`min-h-[34px] rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                              status === opt.id
                                ? opt.id === 'ok'
                                  ? 'border-[#13795b] bg-[#13795b] text-white'
                                  : opt.id === 'fix'
                                  ? 'border-[#b93e22] bg-[#b93e22] text-white'
                                  : 'border-[#4d5f58] bg-[#4d5f58] text-white'
                                : 'border-[#cfd8d4] bg-white text-[#14231e]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Part 2: 15 points S6 */}
            <div>
              <h4 className="text-base font-extrabold text-[#0f2f28]">
                Partie B · Web, mobile &amp; accessibilité (S6 · 15 vérifications)
              </h4>
              <div className="mt-3 space-y-2">
                {S6_VERIFICATION_GRID.map((row) => {
                  const key = `s6-${row.id}`;
                  const status = auditState[key];
                  return (
                    <div
                      key={key}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3.5 text-xs"
                    >
                      <div className="max-w-2xl">
                        <p className="font-extrabold text-[#0f2f28]">
                          {row.id}. {row.label}{' '}
                          <span className="font-semibold text-[#13795b]">
                            (Seuil : {row.threshold})
                          </span>
                        </p>
                        <p className="mt-0.5 text-[#33463f]">{row.question}</p>
                        <p className="mt-0.5 text-[#4d5f58]">{row.howTo}</p>
                      </div>
                      <div className="flex gap-1.5">
                        {(
                          [
                            { id: 'ok', label: 'OK' },
                            { id: 'fix', label: 'Défaut' },
                            { id: 'na', label: 'N/A' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setCheckStatus(key, opt.id)}
                            className={`min-h-[34px] rounded-lg border px-2.5 text-xs font-bold transition-colors ${
                              status === opt.id
                                ? opt.id === 'ok'
                                  ? 'border-[#13795b] bg-[#13795b] text-white'
                                  : opt.id === 'fix'
                                  ? 'border-[#b93e22] bg-[#b93e22] text-white'
                                  : 'border-[#4d5f58] bg-[#4d5f58] text-white'
                                : 'border-[#cfd8d4] bg-white text-[#14231e]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
