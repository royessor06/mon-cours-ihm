import { ArrowRight, CheckCircle2, Play, RotateCw, User, Globe } from 'lucide-react';
import { COURSE_SESSIONS } from '../data/courseData';

interface CourseMapHeroProps {
  completedSessions: number[];
  quizScorePercent: number | null;
  onSelectSession: (sessionId: 1 | 2 | 3 | 4 | 5 | 6) => void;
  onWatchVideo: () => void;
  onOpenAtelier: () => void;
}

export default function CourseMapHero({
  completedSessions,
  quizScorePercent,
  onSelectSession,
  onWatchVideo,
  onOpenAtelier,
}: CourseMapHeroProps) {
  const s1 = COURSE_SESSIONS[0];
  const loopSessions = COURSE_SESSIONS.slice(1, 5); // S2, S3, S4, S5
  const s6 = COURSE_SESSIONS[5];

  return (
    <section id="parcours" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-6 lg:pt-10">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5">
          <p className="text-sm font-semibold tracking-wide text-[#4d5f58]">
            IFRI · Master 1 GL / SIRI / IA · Étude de cas Akwè Mobile
          </p>
          <h1 className="mt-2 text-3xl leading-[1.08] font-extrabold tracking-tight text-[#0f2f28] sm:text-4xl lg:text-[42px]">
            Concevoir des interfaces qui ne font pas échouer
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#33463f]">
            Six séances reliées en une seule démarche : partir de la personne réelle (Rosine au
            marché), comprendre avant de dessiner, donner forme, inspecter avec méthode, tester en
            silence, puis ouvrir au Web, au mobile et à l’accessibilité.
          </p>

          {/* Unboxed inline progress summary */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#cfd8d4] py-3 text-sm text-[#33463f]">
            <span className="font-semibold text-[#0f2f28]">
              Progression :{' '}
              <span className="font-mono tabular-nums">
                {completedSessions.length}/6
              </span>{' '}
              séances lues
            </span>
            <span aria-hidden="true" className="text-[#9cb0a7]">
              /
            </span>
            <span>
              Révision :{' '}
              <span className="font-mono font-semibold text-[#0f2f28] tabular-nums">
                {quizScorePercent !== null ? `${quizScorePercent} %` : 'À démarrer'}
              </span>
            </span>
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onWatchVideo}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0f2f28] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#19463c]"
            >
              <Play className="h-4 w-4 fill-current text-[#f2c14e]" />
              Voir la synthèse vidéo
            </button>
            <button
              type="button"
              onClick={onOpenAtelier}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#b9c7c0] bg-white px-5 py-2.5 text-sm font-bold text-[#14231e] transition-colors hover:border-[#0f2f28] hover:bg-[#eef3f0]"
            >
              Expériences en direct
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Interactive Architecture Map */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#cfd8d4] bg-white p-5 shadow-xs sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-extrabold text-[#0f2f28]">
                  La carte du cours en 6 séances
                </h2>
                <p className="text-xs text-[#4d5f58]">
                  Cliquez sur une étape pour ouvrir ses idées clés, ses schémas et ses mots nouveaux.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#13795b]">
                <RotateCw className="h-3.5 w-3.5" />
                Boucle itérative
              </span>
            </div>

            {/* Layer 1: La personne (S1) */}
            <button
              type="button"
              onClick={() => onSelectSession(1)}
              className="group mb-4 flex w-full items-center justify-between gap-4 rounded-xl border border-[#e3c87d] bg-[#fdf8e8] p-4 text-left transition-colors hover:border-[#9c7108]"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0f2f28] text-[#f2c14e]">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#9c7108] uppercase">
                    <span>Séance 1 · Le socle</span>
                    {completedSessions.includes(1) && (
                      <span className="inline-flex items-center gap-1 text-[#13795b]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Lue
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-[Bricolage_Grotesque] text-base font-bold text-[#14231e]">
                    {s1.stageLabel} — {s1.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4d5f58]">
                    Utilisabilité, signifiant &amp; retour, modèle mental, mémoire immédiate (4–7), loi de Fitts.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#4d5f58] transition-transform group-hover:translate-x-0.5" />
            </button>

            {/* Layer 2: 4-step loop (S2 -> S3 -> S4 -> S5) */}
            <div className="grid gap-3 sm:grid-cols-2">
              {loopSessions.map((session) => {
                const isDone = completedSessions.includes(session.id);
                return (
                  <button
                    key={session.id}
                    type="button"
                    onClick={() => onSelectSession(session.id)}
                    className="group flex flex-col justify-between rounded-xl border border-[#d6dfdb] bg-[#f8faf9] p-4 text-left transition-colors hover:border-[#0f2f28] hover:bg-white"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs font-bold">
                        <span style={{ color: session.accentTextLight }}>
                          {session.code} · {session.stageLabel.replace(/^Étape \d · /, 'Étape ' + (session.id - 1) + ' — ')}
                        </span>
                        {isDone && (
                          <span className="inline-flex items-center gap-1 text-[#13795b]">
                            <CheckCircle2 className="h-3.5 w-3.5" /> Lue
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm font-bold text-[#14231e]">{session.title}</h3>
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs text-[#4d5f58]">
                      <span>{session.ideas.length} idées clés</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Layer 3: Le monde réel (S6) */}
            <button
              type="button"
              onClick={() => onSelectSession(6)}
              className="group mt-4 flex w-full items-center justify-between gap-4 rounded-xl border border-[#b9dec0] bg-[#f1f8f2] p-4 text-left transition-colors hover:border-[#2d7a22]"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0f2f28] text-[#9be15d]">
                  <Globe className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-[#2d7a22] uppercase">
                    <span>Séance 6 · Déploiement</span>
                    {completedSessions.includes(6) && (
                      <span className="inline-flex items-center gap-1 text-[#13795b]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Lue
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-[Bricolage_Grotesque] text-base font-bold text-[#14231e]">
                    {s6.stageLabel} — {s6.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#4d5f58]">
                    Web (12 règles &amp; responsive), Téléphone (zone du pouce &amp; mode dégradé), Accessibilité WCAG.
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 shrink-0 text-[#4d5f58] transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
