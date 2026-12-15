import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Hand,
  Layers,
  Smartphone,
  Sun,
  Volume2,
} from 'lucide-react';
import {
  BASTIEN_SCAPIN_CRITERIA,
  COURSE_SESSIONS,
  GLOSSARY_TERMS,
  S1_FIVE_QUESTIONS,
  S2_INTERVIEW_QA_TYPES,
  S3_COMPONENT_MATRIX,
  S5_MODERATOR_PHRASES,
  S5_OUTCOMES,
  S5_WELCOME_SCRIPT,
  S6_AMELIE_BOUCHER_12,
  S6_EMERAUDE_12,
  S6_LIGHTHOUSE_STEPS,
  S6_VERIFICATION_GRID,
  TRF_B2_DEFECTS,
} from '../data/courseData';

interface SessionExplorerProps {
  activeSessionId: 1 | 2 | 3 | 4 | 5 | 6;
  completedSessions: number[];
  onSelectSession: (id: 1 | 2 | 3 | 4 | 5 | 6) => void;
  onToggleComplete: (id: 1 | 2 | 3 | 4 | 5 | 6) => void;
}

export default function SessionExplorer({
  activeSessionId,
  completedSessions,
  onSelectSession,
  onToggleComplete,
}: SessionExplorerProps) {
  const session = COURSE_SESSIONS.find((s) => s.id === activeSessionId) ?? COURSE_SESSIONS[0];
  const sessionTerms = GLOSSARY_TERMS.filter((g) => g.session === activeSessionId);
  const isCompleted = completedSessions.includes(activeSessionId);

  // Interactive states per session visual stage
  const [cm1Screen, setCm1Screen] = useState<'A' | 'B'>('A');
  const [cm2Persona, setCm2Persona] = useState<'rosine' | 'afi'>('rosine');
  const [cm2FlowStep, setCm2FlowStep] = useState<number>(0);
  const [cm3Stage, setCm3Stage] = useState<'croquis' | 'wireframe' | 'proto'>('wireframe');
  const [cm3Squint, setCm3Squint] = useState<boolean>(false);
  const [cm3OrderMode, setCm3OrderMode] = useState<'avant' | 'apres'>('apres');
  const [cm4SelectedDefectId, setCm4SelectedDefectId] = useState<number>(2);
  const [cm5Participants, setCm5Participants] = useState<number>(5);
  const [cm6Mode, setCm6Mode] = useState<'normal' | 'soleil' | 'daltonien' | 'lecteur'>('normal');
  const [cm6Layer, setCm6Layer] = useState<'web' | 'mobile' | 'access'>('mobile');

  const selectedDefect =
    TRF_B2_DEFECTS.find((d) => d.id === cm4SelectedDefectId) ?? TRF_B2_DEFECTS[0];

  // Nielsen discovery formula: 1 - (1 - 0.31)^n
  const nielsenDiscoveryPercent = Math.round((1 - Math.pow(1 - 0.31, cm5Participants)) * 100);

  return (
    <section id="seances" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#4d5f58] uppercase">
            Explorateur de cours · Akwè Mobile &amp; Rosine
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0f2f28] sm:text-3xl">
            Les 6 séances en détail
          </h2>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(activeSessionId)}
          className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-bold transition-colors ${
            isCompleted
              ? 'border-[#13795b] bg-[#e9f5ef] text-[#0f5132]'
              : 'border-[#cfd8d4] bg-white text-[#14231e] hover:bg-[#eef3f0]'
          }`}
        >
          <CheckCircle2 className="h-4 w-4" />
          {isCompleted ? `Séance ${activeSessionId} lue` : `Marquer la séance ${activeSessionId} lue`}
        </button>
      </div>

      {/* Session Selector Tabs */}
      <div
        role="tablist"
        aria-label="Choisir une séance"
        className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {COURSE_SESSIONS.map((s) => {
          const active = s.id === activeSessionId;
          const done = completedSessions.includes(s.id);
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => onSelectSession(s.id)}
              className={`flex min-h-[58px] flex-col justify-between rounded-xl border p-3 text-left transition-colors ${
                active
                  ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
                  : 'border-[#cfd8d4] bg-white text-[#14231e] hover:border-[#0f2f28]'
              }`}
            >
              <div className="flex items-center justify-between gap-1 text-xs font-bold">
                <span style={{ color: active ? s.accentHex : s.accentTextLight }}>{s.code}</span>
                {done && <Check className="h-3.5 w-3.5 text-[#7fd1ae]" />}
              </div>
              <span className="mt-1 line-clamp-1 text-xs font-semibold opacity-95">
                {s.stageLabel.replace(/^Étape \d · /, '')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Two-Column Session Workspace */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Structured Curriculum Content (7 cols) */}
        <div className="space-y-5 lg:col-span-7">
          {/* Header Card */}
          <div className="rounded-2xl border border-[#cfd8d4] bg-white p-5 sm:p-6">
            <p
              className="text-xs font-bold tracking-wide uppercase"
              style={{ color: session.accentTextLight }}
            >
              {session.code} · {session.stageLabel}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#0f2f28]">{session.title}</h3>
            <p className="mt-2 rounded-lg bg-[#f4f7f5] px-4 py-3 text-sm font-medium text-[#1e352d]">
              Question du jour : « {session.question} »
            </p>
          </div>

          {/* 3 Key Ideas */}
          {session.ideas.map((idea) => (
            <article
              key={idea.title}
              className="rounded-2xl border border-[#cfd8d4] bg-white p-5 sm:p-6"
            >
              <h4 className="text-lg font-extrabold text-[#0f2f28]">{idea.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#33463f]">{idea.summary}</p>
              <dl className="mt-4 space-y-2.5">
                {idea.points.map((pt) => (
                  <div
                    key={pt.label}
                    className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] px-4 py-3"
                  >
                    <dt className="text-sm font-bold text-[#0f2f28]">{pt.label}</dt>
                    <dd className="mt-0.5 text-sm leading-relaxed text-[#33463f]">{pt.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-xs font-bold text-[#13795b]">
                Point clé : {idea.takeaway}
              </p>
            </article>
          ))}

          {/* Outil pratique & Grille officielle de la séance */}
          <div className="rounded-2xl border border-[#cfd8d4] bg-white p-5 sm:p-6">
            {activeSessionId === 1 && (
              <div>
                <h4 className="text-lg font-extrabold text-[#0f2f28]">
                  Pour décrire un problème d’interface : 5 questions dans l’ordre
                </h4>
                <ol className="mt-3 grid gap-2 sm:grid-cols-5">
                  {S1_FIVE_QUESTIONS.map((q) => (
                    <li
                      key={q}
                      className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3 text-xs font-bold text-[#0f2f28]"
                    >
                      {q}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {activeSessionId === 2 && (
              <div>
                <h4 className="text-lg font-extrabold text-[#0f2f28]">
                  Mener un entretien (5 à 8 personnes, 15 à 20 min sur leur terrain)
                </h4>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {S2_INTERVIEW_QA_TYPES.map((qa) => (
                    <div
                      key={qa.type}
                      className={`rounded-xl border p-3.5 text-xs ${
                        qa.kind === 'good'
                          ? 'border-[#b9dec0] bg-[#f1f8f2]'
                          : 'border-[#e7c5bd] bg-[#fdf7f5]'
                      }`}
                    >
                      <p
                        className={`font-extrabold ${
                          qa.kind === 'good' ? 'text-[#0f5132]' : 'text-[#8f2614]'
                        }`}
                      >
                        {qa.type}
                      </p>
                      <p className="mt-1 font-medium text-[#14231e]">{qa.example}</p>
                      <p className="mt-1 text-[#4d5f58]">{qa.why}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSessionId === 3 && (
              <div>
                <h4 className="text-lg font-extrabold text-[#0f2f28]">
                  À chaque question son composant
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#cfd8d4] text-[#4d5f58]">
                        <th className="py-2 pr-3 font-bold">Ce que l’écran demande</th>
                        <th className="py-2 font-bold">Le composant</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e3eae6]">
                      {S3_COMPONENT_MATRIX.map((row) => (
                        <tr key={row.need}>
                          <td className="py-2 pr-3 text-[#33463f]">{row.need}</td>
                          <td className="py-2 font-bold text-[#0f2f28]">{row.component}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSessionId === 4 && (
              <div>
                <h4 className="text-lg font-extrabold text-[#0f2f28]">
                  Grille complète d’inspection (S4-4 · Bastien &amp; Scapin)
                </h4>
                <p className="mt-1 text-xs text-[#4d5f58]">
                  Un défaut d’ergonomie, c’est un « non » à l’une de ces huit questions.
                </p>
                <div className="mt-3 space-y-2.5">
                  {BASTIEN_SCAPIN_CRITERIA.map((c) => (
                    <div
                      key={c.id}
                      className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3.5 text-xs"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <strong className="text-sm text-[#0f2f28]">
                          {c.id}. {c.name}
                        </strong>
                        <span className="font-semibold text-[#b93e22]">{c.family}</span>
                      </div>
                      <p className="mt-1 font-semibold text-[#14231e]">{c.question}</p>
                      <p className="mt-1 text-[#33463f]">
                        <strong>À regarder :</strong> {c.whatToLookFor}
                      </p>
                      <p className="mt-0.5 text-[#4d5f58]">
                        <strong>Défauts typiques :</strong> {c.typicalDefects}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSessionId === 5 && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-extrabold text-[#0f2f28]">
                    Guide de l’animateur : faire passer un test utilisateur
                  </h4>
                  <p className="mt-2 rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-3.5 text-xs leading-relaxed text-[#14231e]">
                    <strong className="block text-[#6b3fb5]">Phrase d’accueil officielle :</strong>
                    {S5_WELCOME_SCRIPT}
                  </p>
                </div>

                <div>
                  <h5 className="text-sm font-extrabold text-[#0f2f28]">
                    Se taire : que dire quand on a envie d’aider
                  </h5>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#cfd8d4] text-[#4d5f58]">
                          <th className="py-2 pr-2 font-bold">Ce qui se passe</th>
                          <th className="py-2 pr-2 font-bold">À éviter</th>
                          <th className="py-2 font-bold text-[#13795b]">Dire à la place</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e3eae6]">
                        {S5_MODERATOR_PHRASES.map((row) => (
                          <tr key={row.situation}>
                            <td className="py-2 pr-2 font-medium text-[#14231e]">{row.situation}</td>
                            <td className="py-2 pr-2 text-[#8f2614]">{row.temptation}</td>
                            <td className="py-2 font-bold text-[#0f5132]">{row.instead}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-3">
                  {S5_OUTCOMES.map((o) => (
                    <div
                      key={o.code}
                      className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3 text-xs"
                    >
                      <span className="font-mono font-extrabold text-[#0f2f28]">
                        {o.code} · {o.label}
                      </span>
                      <p className="mt-1 text-[#33463f]">{o.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeSessionId === 6 && (
              <div className="space-y-4">
                <div>
                  <h4 className="text-lg font-extrabold text-[#0f2f28]">
                    Les 12 règles Web (Amélie Boucher) &amp; 12 facettes mobile (EMERAUDE)
                  </h4>
                  <div className="mt-3 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3.5 text-xs">
                      <p className="font-extrabold text-[#0f2f28]">12 règles Web</p>
                      <ul className="mt-2 space-y-1 text-[#33463f]">
                        {S6_AMELIE_BOUCHER_12.map((r) => (
                          <li key={r.num}>
                            <strong>
                              {r.num}. {r.name} :
                            </strong>{' '}
                            {r.desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3.5 text-xs">
                      <p className="font-extrabold text-[#0f2f28]">12 facettes EMERAUDE</p>
                      <ul className="mt-2 space-y-1 text-[#33463f]">
                        {S6_EMERAUDE_12.map((f) => (
                          <li key={f.num}>
                            <strong>
                              {f.num}. {f.name} :
                            </strong>{' '}
                            {f.desc}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h5 className="text-sm font-extrabold text-[#0f2f28]">
                    Grille de vérification (15 seuils concrets)
                  </h5>
                  <div className="mt-2 overflow-x-auto">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#cfd8d4] text-[#4d5f58]">
                          <th className="py-2 pr-2 font-bold">Point vérifié</th>
                          <th className="py-2 pr-2 font-bold">Comment s’y prendre</th>
                          <th className="py-2 font-bold text-[#13795b]">Seuil</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e3eae6]">
                        {S6_VERIFICATION_GRID.map((row) => (
                          <tr key={row.id}>
                            <td className="py-2 pr-2 font-bold text-[#0f2f28]">
                              {row.id}. {row.label}
                            </td>
                            <td className="py-2 pr-2 text-[#33463f]">{row.howTo}</td>
                            <td className="py-2 font-semibold text-[#0f5132]">{row.threshold}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-xl border border-[#d6dfdb] bg-[#f4f7f5] p-3.5 text-xs">
                  <p className="font-extrabold text-[#0f2f28]">Lighthouse en six clics</p>
                  <p className="mt-1 text-[#33463f]">{S6_LIGHTHOUSE_STEPS.join(' · ')}</p>
                  <p className="mt-1.5 text-[#4d5f58]">
                    <strong>Attention :</strong> Lighthouse ne voit pas si un texte a du sens, si
                    un parcours se comprend ni si le bouton est sous le pouce.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* À retenir + Vocabulary */}
          <div className="rounded-2xl border border-[#cfd8d4] bg-[#0f2f28] p-5 text-[#f1efe6] sm:p-6">
            <h4 className="text-lg font-extrabold text-[#f2c14e]">
              À retenir — {session.code}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#e1ebe6]">
              {session.retenir.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7fd1ae]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 border-t border-white/15 pt-4">
              <p className="text-xs font-bold tracking-wide text-[#f2c14e] uppercase">
                Les {sessionTerms.length} mots nouveaux de la séance
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2 text-xs">
                {sessionTerms.map((t) => (
                  <span
                    key={t.term}
                    className="rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[#f1efe6]"
                    title={t.definition}
                  >
                    <strong>{t.term}</strong>{' '}
                    <span className="opacity-75">({t.en})</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Interactive Visual Lab per Session (5 cols) */}
        <aside className="lg:col-span-5">
          <div className="sticky top-20 rounded-2xl border border-[#cfd8d4] bg-white p-5 shadow-xs">
            {/* CM 1 INTERACTIVE STAGE */}
            {activeSessionId === 1 && (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-extrabold text-[#0f2f28]">
                    Akwè Mobile : Écran A vs Écran B
                  </h4>
                  <div className="inline-flex rounded-lg border border-[#cfd8d4] bg-[#f3f6f4] p-0.5">
                    <button
                      type="button"
                      onClick={() => setCm1Screen('A')}
                      className={`min-h-[36px] rounded-md px-3 text-xs font-bold ${
                        cm1Screen === 'A'
                          ? 'bg-[#b93e22] text-white'
                          : 'text-[#4d5f58] hover:text-[#14231e]'
                      }`}
                    >
                      Écran A (Piège)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCm1Screen('B')}
                      className={`min-h-[36px] rounded-md px-3 text-xs font-bold ${
                        cm1Screen === 'B'
                          ? 'bg-[#13795b] text-white'
                          : 'text-[#4d5f58] hover:text-[#14231e]'
                      }`}
                    >
                      Écran B (Clair)
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-xs text-[#4d5f58]">
                  Comparez comment le signifiant, le retour immédiat et la proximité changent la
                  compréhension de Rosine.
                </p>

                {/* Simulated Phone Frame */}
                <div className="mx-auto mt-4 max-w-[290px] rounded-[26px] border-4 border-[#14231e] bg-[#f8faf9] p-4 shadow-sm">
                  {cm1Screen === 'A' ? (
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between border-b border-[#d6dfdb] pb-2 text-[11px] text-[#6d7f77]">
                        <span>TRF-01</span>
                        <span>Solde : ***</span>
                      </div>
                      <p className="text-[11px] text-[#7c8c85]">BÉNÉFICIAIRE_MSISDN</p>
                      <div className="rounded border border-[#cfd8d4] bg-white px-2.5 py-2 font-mono text-[#7c8c85]">
                        0197452108
                      </div>
                      <div className="mt-4 flex justify-between gap-2">
                        <span className="rounded border border-[#b93e22] px-2 py-1 text-[11px] font-bold text-[#b93e22]">
                          ANNULER
                        </span>
                        <span className="rounded bg-[#a8c5b8] px-3 py-1 text-[11px] font-bold text-white">
                          OK
                        </span>
                      </div>
                      <p className="rounded bg-[#fdecea] p-2 text-[11px] text-[#8f2614]">
                        Défauts : aucun nom de contact, libellé technique, bouton « OK » pâle et
                        petit, aucun retour quand on appuie.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between border-b border-[#d6dfdb] pb-2">
                        <span className="font-bold text-[#0f2f28]">← Modifier</span>
                        <span className="font-semibold text-[#13795b]">Étape 4/4</span>
                      </div>
                      <div className="rounded-xl border border-[#b9dec0] bg-white p-3">
                        <p className="text-[11px] font-semibold text-[#4d5f58]">Vous envoyez à</p>
                        <p className="mt-0.5 text-sm font-extrabold text-[#0f2f28]">
                          Sika HOUNSOU
                        </p>
                        <p className="font-mono text-[11px] text-[#4d5f58]">01 97 45 21 08</p>
                      </div>
                      <div className="rounded-xl border border-[#d6dfdb] bg-white p-3">
                        <div className="flex justify-between text-[#4d5f58]">
                          <span>Montant</span>
                          <span className="font-mono">15 000 F</span>
                        </div>
                        <div className="mt-1 flex justify-between text-[#4d5f58]">
                          <span>Frais</span>
                          <span className="font-mono">150 F</span>
                        </div>
                        <div className="mt-2 flex justify-between border-t border-[#e3eae6] pt-2 text-sm font-extrabold text-[#0f2f28]">
                          <span>Total débité</span>
                          <span className="font-mono">15 150 F</span>
                        </div>
                      </div>
                      <div className="rounded-xl bg-[#13795b] py-3 text-center text-sm font-bold text-white">
                        Envoyer 15 150 F
                      </div>
                      <p className="rounded bg-[#e9f5ef] p-2 text-[11px] text-[#0f5132]">
                        Signifiant clair, reconnaissance du nom, total visible et grand bouton sous le
                        pouce.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* CM 2 INTERACTIVE STAGE */}
            {activeSessionId === 2 && (
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-base font-extrabold text-[#0f2f28]">
                    Personas &amp; Parcours Akwè
                  </h4>
                  <div className="inline-flex rounded-lg border border-[#cfd8d4] bg-[#f3f6f4] p-0.5">
                    <button
                      type="button"
                      onClick={() => setCm2Persona('rosine')}
                      className={`min-h-[36px] rounded-md px-3 text-xs font-bold ${
                        cm2Persona === 'rosine'
                          ? 'bg-[#0f2f28] text-white'
                          : 'text-[#4d5f58]'
                      }`}
                    >
                      Rosine (55 ans)
                    </button>
                    <button
                      type="button"
                      onClick={() => setCm2Persona('afi')}
                      className={`min-h-[36px] rounded-md px-3 text-xs font-bold ${
                        cm2Persona === 'afi' ? 'bg-[#0f2f28] text-white' : 'text-[#4d5f58]'
                      }`}
                    >
                      Afi (22 ans)
                    </button>
                  </div>
                </div>

                {/* Persona Dossier */}
                <div className="mt-3 rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-4 text-xs">
                  {cm2Persona === 'rosine' ? (
                    <div className="space-y-2">
                      <p className="text-sm font-extrabold text-[#0f2f28]">
                        Rosine HOUNSOU · Persona principal
                      </p>
                      <p className="text-[#33463f]">
                        Vendeuse de tissus au marché · 55 ans · Envoie à sa fille Sika, à son
                        fournisseur Koffi et à Maman.
                      </p>
                      <ul className="space-y-1 text-[#4d5f58]">
                        <li>• Terrain : debout, plein soleil, une seule main libre</li>
                        <li>• Appareil : Android d’entrée de gamme, écran fissuré, réseau instable</li>
                        <li>• Besoin clé : voir le nom exact, lire le total sans hésiter</li>
                      </ul>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="text-sm font-extrabold text-[#0f2f28]">
                        Afi DOSSOU · Persona secondaire
                      </p>
                      <p className="text-[#33463f]">
                        Étudiante en licence · 22 ans · Fait des transferts rapides entre cours
                        (Jean KOSSI / remboursements).
                      </p>
                      <ul className="space-y-1 text-[#4d5f58]">
                        <li>• Risque terrain : pressée, confirme parfois sans relire un chiffre</li>
                        <li>• Besoin clé : un récapitulatif net avant validation irréversible</li>
                      </ul>
                    </div>
                  )}
                </div>

                {/* 5-Screen Parcours Stepper */}
                <div className="mt-4">
                  <p className="text-xs font-bold text-[#0f2f28]">
                    Parcours en 5 écrans (1 question par écran) :
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {['1. Accueil', '2. À qui ?', '3. Combien ?', '4. Vérifier', '5. Reçu'].map(
                      (stepLabel, idx) => (
                        <button
                          key={stepLabel}
                          type="button"
                          onClick={() => setCm2FlowStep(idx)}
                          className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-bold ${
                            cm2FlowStep === idx
                              ? 'border-[#13795b] bg-[#13795b] text-white'
                              : 'border-[#cfd8d4] bg-white text-[#14231e]'
                          }`}
                        >
                          {stepLabel}
                        </button>
                      )
                    )}
                  </div>
                  <div className="mt-3 rounded-xl border border-[#b9dec0] bg-[#f1f8f2] p-3.5 text-xs text-[#14231e]">
                    {cm2FlowStep === 0 && (
                      <>
                        <strong>1. Accueil :</strong> Solde visible + gros bouton{' '}
                        <em>« Envoyer de l’argent »</em> + contacts rapides (Sika, Koffi).
                      </>
                    )}
                    {cm2FlowStep === 1 && (
                      <>
                        <strong>2. À qui ? :</strong> Liste avec noms et photos (« Sika HOUNSOU »)
                        avant de demander de taper 10 chiffres.
                      </>
                    )}
                    {cm2FlowStep === 2 && (
                      <>
                        <strong>3. Combien ? :</strong> Pavé numérique simple, montants fréquents
                        et calcul direct des frais (15 000 F + 150 F).
                      </>
                    )}
                    {cm2FlowStep === 3 && (
                      <>
                        <strong>4. Vérifier (« C’est bien cela ? ») :</strong> Nom complet, total
                        15 150 F en gros et bouton unique en bas.
                      </>
                    )}
                    {cm2FlowStep === 4 && (
                      <>
                        <strong>5. C’est parti :</strong> Retour immédiat, reçu lisible et bouton
                        « Retour à l’accueil ».
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* CM 3 INTERACTIVE STAGE */}
            {activeSessionId === 3 && (
              <div>
                <h4 className="text-base font-extrabold text-[#0f2f28]">
                  Niveaux de maquette &amp; Test des yeux plissés
                </h4>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {[
                    { id: 'croquis' as const, label: '1. Croquis (5 min)' },
                    { id: 'wireframe' as const, label: '2. Fil de fer (1 h)' },
                    { id: 'proto' as const, label: '3. Prototype (1 j)' },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setCm3Stage(lvl.id)}
                      className={`min-h-[36px] rounded-lg border px-2.5 text-xs font-bold ${
                        cm3Stage === lvl.id
                          ? 'border-[#1e5bb8] bg-[#1e5bb8] text-white'
                          : 'border-[#cfd8d4] bg-white text-[#14231e]'
                      }`}
                    >
                      {lvl.label}
                    </button>
                  ))}
                </div>

                <p className="mt-2 rounded-lg bg-[#f4f7f5] p-2.5 text-xs text-[#33463f]">
                  {cm3Stage === 'croquis' &&
                    'Au crayon : comparer 3 idées (tout-en-un, liste, favoris) en 5 minutes sans s’attacher au dessin.'}
                  {cm3Stage === 'wireframe' &&
                    'En gris avec les vrais libellés (« 15 150 F », « Sika HOUNSOU ») pour valider la structure et le rangement.'}
                  {cm3Stage === 'proto' &&
                    'Écrans reliés cliquables (largeur + profondeur) pour simuler le parcours avant de coder.'}
                </p>

                {/* Squint Test Controls */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e3eae6] pt-3">
                  <div className="inline-flex rounded-lg border border-[#cfd8d4] bg-[#f3f6f4] p-0.5">
                    <button
                      type="button"
                      onClick={() => setCm3OrderMode('avant')}
                      className={`min-h-[34px] rounded px-2.5 text-xs font-bold ${
                        cm3OrderMode === 'avant' ? 'bg-[#b93e22] text-white' : 'text-[#4d5f58]'
                      }`}
                    >
                      Désordonné
                    </button>
                    <button
                      type="button"
                      onClick={() => setCm3OrderMode('apres')}
                      className={`min-h-[34px] rounded px-2.5 text-xs font-bold ${
                        cm3OrderMode === 'apres' ? 'bg-[#13795b] text-white' : 'text-[#4d5f58]'
                      }`}
                    >
                      4 Principes
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCm3Squint((v) => !v)}
                    className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 text-xs font-bold ${
                      cm3Squint
                        ? 'border-[#0f2f28] bg-[#0f2f28] text-[#f2c14e]'
                        : 'border-[#cfd8d4] bg-white text-[#14231e]'
                    }`}
                  >
                    {cm3Squint ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                    {cm3Squint ? 'Rétablir la vue' : 'Plisser les yeux'}
                  </button>
                </div>

                {/* Live Blur Screen Demo */}
                <div
                  className={`mt-3 rounded-2xl border-2 border-[#14231e] p-4 transition-all ${
                    cm3Stage === 'croquis'
                      ? 'border-dashed bg-[#fffdf7]'
                      : cm3Stage === 'wireframe'
                      ? 'bg-[#efefef] grayscale'
                      : 'bg-white'
                  }`}
                >
                  <div className={`transition-all duration-300 ${cm3Squint ? 'blur-[2.8px]' : ''}`}>
                    {cm3OrderMode === 'avant' ? (
                      <div className="space-y-2 text-xs text-[#4d5f58]">
                        <p className="text-center">Transfert</p>
                        <p>Destinataire : Sika 15000 F</p>
                        <p className="text-right">Frais : 150 F Total : 15 150 F</p>
                        <div className="flex justify-between pt-2">
                          <span className="rounded border px-2 py-1">Retour</span>
                          <span className="rounded border px-2 py-1">Envoyer</span>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-3 text-xs">
                        <div>
                          <span className="text-[11px] font-semibold text-[#4d5f58]">
                            Destinataire
                          </span>
                          <p className="text-sm font-extrabold text-[#0f2f28]">Sika HOUNSOU</p>
                        </div>
                        <div className="space-y-1 border-y border-[#d6dfdb] py-2">
                          <div className="flex justify-between">
                            <span>Montant</span>
                            <span className="font-mono">15 000 F</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Frais</span>
                            <span className="font-mono">150 F</span>
                          </div>
                          <div className="flex items-baseline justify-between pt-1">
                            <span className="font-bold text-[#0f2f28]">Total débité</span>
                            <span className="font-mono text-lg font-extrabold text-[#0f2f28]">
                              15 150 F
                            </span>
                          </div>
                        </div>
                        <div className="rounded-xl bg-[#13795b] py-2.5 text-center text-sm font-extrabold text-white">
                          Envoyer 15 150 F
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-2 text-[11px] text-[#4d5f58]">
                  Activez « Plisser les yeux » pour voir qu’avec les 4 principes, le total et
                  l’action principale restent visibles même dans le flou.
                </p>
              </div>
            )}

            {/* CM 4 INTERACTIVE STAGE */}
            {activeSessionId === 4 && (
              <div>
                <h4 className="text-base font-extrabold text-[#0f2f28]">
                  Audit interactif TRF-B2 (Constats SUP3RS)
                </h4>
                <p className="mt-1 text-xs text-[#4d5f58]">
                  Cliquez sur un repère numéroté (1 à 8) à côté de l’écran défaillant pour lire sa
                  fiche SUP3RS.
                </p>

                {/* Annotated screen mockup with side markers */}
                <div className="mt-3 grid grid-cols-[1fr_auto] gap-3 rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-3">
                  <div className="relative rounded-xl border-2 border-[#14231e] bg-white p-3 text-[11px]">
                    <div className="flex items-center justify-between border-b border-[#e3eae6] pb-1.5">
                      <span className="font-bold text-[#4d5f58]">&lt;</span>
                      <span className="font-mono text-[10px] text-[#6d7f77]">TRF-B2</span>
                    </div>
                    <div className="mt-2 rounded bg-[#f4f7f5] p-2">
                      <span className="text-[10px] text-[#6d7f77]">BÉNÉFICIAIRE</span>
                      <p className="font-mono font-bold text-[#14231e]">01 97 45 21 08</p>
                    </div>
                    <div className="mt-2 flex justify-between text-[#4d5f58]">
                      <span>15 000 F · Frais 150</span>
                      <span className="font-bold">15 150 F</span>
                    </div>
                    <p className="mt-1.5 font-mono text-[10px] text-[#7c8c85]">REF_TX_402_AKW</p>
                    <label className="mt-2 flex items-center gap-1.5 text-[10px] text-[#33463f]">
                      <input type="checkbox" checked readOnly className="h-3 w-3" />
                      Protéger mon transfert (+200 F)
                    </label>
                    <div className="mt-3 grid grid-cols-2 gap-1.5">
                      <span className="rounded border border-[#b93e22] py-1 text-center font-bold text-[#b93e22]">
                        ANNULER
                      </span>
                      <span className="rounded bg-[#b5d4c5] py-1 text-center font-bold text-white">
                        OK
                      </span>
                    </div>
                    <p className="mt-2 text-center text-[10px] text-[#7c8c85]">
                      Conditions générales applicables
                    </p>
                  </div>

                  {/* Clean numbered list beside capture (never overlapping text!) */}
                  <div className="flex flex-col justify-between gap-1">
                    {TRF_B2_DEFECTS.map((defect) => {
                      const active = defect.id === cm4SelectedDefectId;
                      return (
                        <button
                          key={defect.id}
                          type="button"
                          onClick={() => setCm4SelectedDefectId(defect.id)}
                          aria-label={`Défaut ${defect.id} : ${defect.title}`}
                          className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                            active
                              ? 'bg-[#b93e22] text-white'
                              : 'border border-[#cfd8d4] bg-white text-[#14231e] hover:border-[#b93e22]'
                          }`}
                        >
                          {defect.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Selected SUP3RS Report */}
                <div className="mt-3 rounded-xl border border-[#e7c5bd] bg-[#fdf7f5] p-3.5 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#0f2f28]">
                      #{selectedDefect.id} · {selectedDefect.title}
                    </span>
                    <span className="font-mono font-bold text-[#b93e22]">
                      Gravité {selectedDefect.gravity}/4 ({selectedDefect.gravityLabel})
                    </span>
                  </div>
                  <dl className="mt-2 space-y-1 text-[#33463f]">
                    <div>
                      <dt className="inline font-bold text-[#0f2f28]">S · Situation : </dt>
                      <dd className="inline">{selectedDefect.situation}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-[#0f2f28]">P · Problème : </dt>
                      <dd className="inline">{selectedDefect.problem}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-[#0f2f28]">3E · Critère : </dt>
                      <dd className="inline">{selectedDefect.criterion}</dd>
                    </div>
                    <div>
                      <dt className="inline font-bold text-[#0f2f28]">R · Risque : </dt>
                      <dd className="inline">{selectedDefect.risk}</dd>
                    </div>
                    <div className="pt-1 font-semibold text-[#13795b]">
                      <dt className="inline font-bold">S · Solution : </dt>
                      <dd className="inline">{selectedDefect.solution}</dd>
                    </div>
                  </dl>
                </div>

                {/* Quick 8 criteria recap */}
                <div className="mt-3 border-t border-[#e3eae6] pt-3">
                  <p className="text-xs font-bold text-[#0f2f28]">
                    Les 8 critères (Bastien &amp; Scapin)
                  </p>
                  <div className="mt-1.5 grid grid-cols-2 gap-1.5 text-[11px]">
                    {BASTIEN_SCAPIN_CRITERIA.map((c) => (
                      <div key={c.id} className="rounded border border-[#e3eae6] bg-[#f8faf9] px-2 py-1">
                        <strong className="text-[#0f2f28]">
                          {c.id}. {c.name}
                        </strong>
                        <span className="block text-[10px] text-[#4d5f58]">{c.family}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* CM 5 INTERACTIVE STAGE */}
            {activeSessionId === 5 && (
              <div>
                <h4 className="text-base font-extrabold text-[#0f2f28]">
                  Courbe de Nielsen : combien d’utilisateurs tester ?
                </h4>
                <p className="mt-1 text-xs text-[#4d5f58]">
                  Formule empirique (Nielsen &amp; Landauer, 1993) : chaque participant découvre en
                  moyenne 31 % des problèmes restants.
                </p>

                <div className="mt-3 rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-[#0f2f28]">
                    <label htmlFor="nielsen-slider">
                      Participants : <span className="font-mono">{cm5Participants}</span>
                    </label>
                    <span className="font-mono text-sm text-[#6b3fb5] tabular-nums">
                      ~{nielsenDiscoveryPercent} % des défauts trouvés
                    </span>
                  </div>
                  <input
                    id="nielsen-slider"
                    type="range"
                    min={1}
                    max={15}
                    value={cm5Participants}
                    onChange={(e) => setCm5Participants(Number(e.target.value))}
                    className="mt-2 w-full accent-[#6b3fb5]"
                  />

                  {/* SVG Curve Chart */}
                  <svg
                    viewBox="0 0 300 130"
                    className="mt-3 w-full overflow-visible rounded-lg bg-white p-2"
                    role="img"
                    aria-label={`Courbe de découverte des défauts : ${nielsenDiscoveryPercent} pour cent pour ${cm5Participants} participants`}
                  >
                    {/* Grid lines */}
                    <line x1="28" y1="20" x2="285" y2="20" stroke="#e3eae6" strokeDasharray="3 3" />
                    <line x1="28" y1="62" x2="285" y2="62" stroke="#e3eae6" strokeDasharray="3 3" />
                    <line x1="28" y1="105" x2="285" y2="105" stroke="#cfd8d4" />
                    <line x1="28" y1="15" x2="28" y2="105" stroke="#cfd8d4" />

                    <text x="4" y="24" fontSize="8" fill="#4d5f58">
                      100%
                    </text>
                    <text x="8" y="65" fontSize="8" fill="#4d5f58">
                      50%
                    </text>
                    <text x="14" y="107" fontSize="8" fill="#4d5f58">
                      0%
                    </text>

                    {/* Curve polyline */}
                    <polyline
                      fill="none"
                      stroke="#6b3fb5"
                      strokeWidth="2.5"
                      points={Array.from({ length: 15 }, (_, i) => {
                        const n = i + 1;
                        const x = 28 + ((n - 1) / 14) * 252;
                        const pct = 1 - Math.pow(1 - 0.31, n);
                        const y = 105 - pct * 85;
                        return `${x.toFixed(1)},${y.toFixed(1)}`;
                      }).join(' ')}
                    />

                    {/* Marker at n=5 */}
                    <line
                      x1={28 + (4 / 14) * 252}
                      y1="20"
                      x2={28 + (4 / 14) * 252}
                      y2="105"
                      stroke="#13795b"
                      strokeDasharray="2 2"
                    />

                    {/* Current point */}
                    <circle
                      cx={28 + ((cm5Participants - 1) / 14) * 252}
                      cy={105 - (1 - Math.pow(1 - 0.31, cm5Participants)) * 85}
                      r="5"
                      fill="#0f2f28"
                      stroke="#f2c14e"
                      strokeWidth="2"
                    />
                  </svg>

                  <p className="mt-2 text-xs text-[#33463f]">
                    {cm5Participants < 5 &&
                      'Trop peu de personnes : des blocages évidents passent encore à travers.'}
                    {cm5Participants === 5 &&
                      'Le point d’équilibre idéal : ~84 % des problèmes repérés, puis on corrige et on relance une série.'}
                    {cm5Participants > 5 &&
                      'Au-delà de 5, on revoit surtout les mêmes défauts : mieux vaut faire 3 séries de 5 après correction !'}
                  </p>
                </div>

                {/* 5 temps du test */}
                <div className="mt-4 space-y-1.5 text-xs">
                  <p className="font-bold text-[#0f2f28]">Les 5 temps d’une session de test :</p>
                  {[
                    '1. Accueillir : « C’est l’écran qu’on teste, jamais vous. »',
                    '2. Donner la tâche : un but réel, aucun nom de bouton.',
                    '3. Observer en silence : noter sans aider (penser à voix haute).',
                    '4. Questionner après : éclaircir ce qui a surpris.',
                    '5. Remercier : noter Réussie / Avec difficulté / Échouée.',
                  ].map((step) => (
                    <div key={step} className="rounded-lg bg-[#f4f7f5] px-3 py-2 text-[#14231e]">
                      {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CM 6 INTERACTIVE STAGE */}
            {activeSessionId === 6 && (
              <div>
                <h4 className="text-base font-extrabold text-[#0f2f28]">
                  Simulateur terrain &amp; accessibilité
                </h4>
                <p className="mt-1 text-xs text-[#4d5f58]">
                  Testez Akwè Mobile dans les conditions réelles de Rosine ou d’une personne en
                  situation de handicap.
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {[
                    { id: 'normal' as const, label: 'Normal', icon: Smartphone },
                    { id: 'soleil' as const, label: 'Plein soleil', icon: Sun },
                    { id: 'daltonien' as const, label: 'Sans couleur', icon: Eye },
                    { id: 'lecteur' as const, label: 'Lecteur d’écran', icon: Volume2 },
                  ].map((mode) => {
                    const Icon = mode.icon;
                    const active = cm6Mode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setCm6Mode(mode.id)}
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-2.5 text-xs font-bold ${
                          active
                            ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
                            : 'border-[#cfd8d4] bg-white text-[#14231e]'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        {mode.label}
                      </button>
                    );
                  })}
                </div>

                {/* Simulated Phone with Environmental/Accessibility Filters */}
                <div
                  className={`relative mt-3 overflow-hidden rounded-2xl border-2 border-[#14231e] bg-white p-4 transition-all ${
                    cm6Mode === 'daltonien' ? 'grayscale' : ''
                  }`}
                >
                  {cm6Mode === 'soleil' && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/75 via-white/30 to-transparent"
                    />
                  )}

                  {cm6Mode === 'lecteur' ? (
                    <div className="space-y-2 text-xs">
                      <p className="font-bold text-[#0f2f28]">
                        Sortie vocale (TalkBack / VoiceOver) :
                      </p>
                      <div className="rounded-lg border border-[#13795b] bg-[#f1f8f2] p-2.5 font-mono text-[11px] text-[#0f2f28]">
                        « En-tête : Vérifier l’envoi. Bouton : Modifier le montant. Texte : Sika
                        HOUNSOU, 01 97 45 21 08. Total débité : 15 150 francs. Bouton principal :
                        Envoyer 15 150 francs. »
                      </div>
                      <p className="text-[11px] text-[#4d5f58]">
                        Si un bouton s’appelle juste icône sans texte alternatif, le lecteur d’écran
                        dit « bouton sans nom » !
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-3 text-xs">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[#0f2f28]">Contraste 12,6 : 1</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-[#13795b]">
                          <Check className="h-3.5 w-3.5" /> Réseau prêt
                        </span>
                      </div>
                      <div className="rounded-lg border border-[#d6dfdb] bg-[#f8faf9] p-2.5">
                        <span className="text-[11px] text-[#4d5f58]">Destinataire</span>
                        <p className="text-sm font-extrabold text-[#0f2f28]">Sika HOUNSOU</p>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="font-bold text-[#14231e]">Total à payer</span>
                        <span className="font-mono text-lg font-extrabold text-[#0f2f28]">
                          15 150 F
                        </span>
                      </div>
                      {/* Thumb-zone CTA */}
                      <div className="flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#0f2f28] text-sm font-extrabold text-white">
                        <Hand className="h-4 w-4 text-[#9be15d]" />
                        Envoyer 15 150 F (zone du pouce)
                      </div>
                    </div>
                  )}
                </div>

                {/* 3 context checklists */}
                <div className="mt-4">
                  <div className="flex gap-1.5">
                    {[
                      { id: 'mobile' as const, label: 'Mobile (EMERAUDE)' },
                      { id: 'web' as const, label: 'Web (12 règles)' },
                      { id: 'access' as const, label: '6 étages' },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setCm6Layer(tab.id)}
                        className={`min-h-[34px] rounded-lg border px-2.5 text-xs font-bold ${
                          cm6Layer === tab.id
                            ? 'border-[#2d7a22] bg-[#f1f8f2] text-[#14231e]'
                            : 'border-[#cfd8d4] bg-white text-[#4d5f58]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                  <div className="mt-2 rounded-xl border border-[#e3eae6] bg-[#f8faf9] p-3 text-[11px] leading-relaxed text-[#33463f]">
                    {cm6Layer === 'mobile' && (
                      <span>
                        Zone du pouce en bas · Cibles ≥ 48×48 px · Pavé numérique adapté · Mode
                        dégradé (hors réseau, soleil, sans son) · Expliquer les autorisations.
                      </span>
                    )}
                    {cm6Layer === 'web' && (
                      <span>
                        Menus larges (2 clics max) · Conventions (logo → accueil) · Bouton Précédent
                        respecté · Pas d’interfaces truquées · Affichage réactif sans zoom.
                      </span>
                    )}
                    {cm6Layer === 'access' && (
                      <span className="flex items-start gap-1.5">
                        <Layers className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2d7a22]" />
                        1. Guide de style → 2. Théories → 3. 8 critères → 4. 12 règles Web → 5. 12
                        facettes mobile → 6. Accessibilité (WCAG).
                      </span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
