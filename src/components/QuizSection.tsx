import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface QuizSectionProps {
  answers: Record<string, number>;
  onSelectAnswer: (questionId: string, optionIndex: number) => void;
  onResetQuiz: () => void;
}

export default function QuizSection({
  answers,
  onSelectAnswer,
  onResetQuiz,
}: QuizSectionProps) {
  const [sessionFilter, setSessionFilter] = useState<number | 'all'>('all');

  const visibleQuestions = useMemo(() => {
    if (sessionFilter === 'all') return QUIZ_QUESTIONS;
    return QUIZ_QUESTIONS.filter((q) => q.session === sessionFilter);
  }, [sessionFilter]);

  const answeredTotal = Object.keys(answers).length;
  const correctTotal = QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <section id="quiz" className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#4d5f58] uppercase">
            Questions éclair · Révision des 6 séances
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0f2f28] sm:text-3xl">
            Vérifiez votre maîtrise avant l’examen
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="rounded-lg border border-[#cfd8d4] bg-white px-4 py-2 text-sm font-bold text-[#0f2f28]">
            Score global :{' '}
            <span className="font-mono text-[#13795b] tabular-nums">
              {correctTotal} / {QUIZ_QUESTIONS.length}
            </span>{' '}
            <span className="text-xs font-normal text-[#4d5f58]">
              ({answeredTotal} répondues)
            </span>
          </div>

          {answeredTotal > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3.5 py-2 text-xs font-bold text-[#14231e] hover:bg-[#eef3f0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Réinitialiser
            </button>
          )}
        </div>
      </div>

      {/* Filter by session */}
      <div className="mb-6 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSessionFilter('all')}
          className={`min-h-[40px] rounded-lg border px-3.5 text-xs font-bold ${
            sessionFilter === 'all'
              ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
              : 'border-[#cfd8d4] bg-white text-[#14231e] hover:bg-[#eef3f0]'
          }`}
        >
          Toutes ({QUIZ_QUESTIONS.length})
        </button>
        {[1, 2, 3, 4, 5, 6].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSessionFilter(s)}
            className={`min-h-[40px] rounded-lg border px-3.5 text-xs font-bold ${
              sessionFilter === s
                ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
                : 'border-[#cfd8d4] bg-white text-[#14231e] hover:bg-[#eef3f0]'
            }`}
          >
            CM {s}
          </button>
        ))}
      </div>

      {/* Question Cards */}
      <div className="space-y-4">
        {visibleQuestions.map((q, index) => {
          const picked = answers[q.id];
          const hasAnswered = picked !== undefined;
          const isRight = picked === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-[#cfd8d4] bg-white p-5 shadow-xs sm:p-6"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#4d5f58]">
                <span>
                  Question {index + 1} · Séance {q.session}
                </span>
                {hasAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isRight ? 'text-[#13795b]' : 'text-[#b93e22]'
                    }`}
                  >
                    {isRight ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5" /> Exact
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3.5 w-3.5" /> À revoir
                      </>
                    )}
                  </span>
                )}
              </div>

              <h3 className="mt-1.5 text-base font-extrabold text-[#0f2f28] sm:text-lg">
                {q.question}
              </h3>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  const selected = picked === optIdx;
                  const correct = optIdx === q.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, optIdx)}
                      className={`flex min-h-[48px] items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                        !hasAnswered
                          ? 'border-[#cfd8d4] bg-[#f8faf9] text-[#14231e] hover:border-[#0f2f28] hover:bg-white'
                          : correct
                          ? 'border-[#13795b] bg-[#e9f5ef] text-[#0f5132]'
                          : selected
                          ? 'border-[#b93e22] bg-[#fdecea] text-[#8f2614]'
                          : 'border-[#e3eae6] bg-[#f8faf9] text-[#4d5f58] opacity-65'
                      }`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && correct && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#13795b]" />
                      )}
                      {hasAnswered && selected && !correct && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#b93e22]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <p className="mt-3 rounded-xl bg-[#f4f7f5] px-4 py-3 text-sm text-[#14231e]">
                  <strong>Pourquoi :</strong> {q.explanation}
                </p>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
