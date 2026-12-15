import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_TERMS } from '../data/courseData';

export default function GlossarySection() {
  const [query, setQuery] = useState('');
  const [sessionFilter, setSessionFilter] = useState<number | 'all'>('all');

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesSession = sessionFilter === 'all' || item.session === sessionFilter;
      if (!matchesSession) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.en.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [query, sessionFilter]);

  return (
    <section id="memo" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#4d5f58] uppercase">
            Fiche Mémo · Vocabulaire officiel du cours
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0f2f28] sm:text-3xl">
            Les mots du cours ({GLOSSARY_TERMS.length} définitions)
          </h2>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4d5f58]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Chercher un mot (FR ou EN)…"
            aria-label="Chercher un terme dans le glossaire"
            className="min-h-[44px] w-full rounded-lg border border-[#cfd8d4] bg-white pr-3 pl-9 text-sm text-[#14231e] placeholder:text-[#6d7f77]"
          />
        </div>
      </div>

      {/* Session Filter Tabs */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setSessionFilter('all')}
          className={`min-h-[40px] rounded-lg border px-3.5 text-xs font-bold ${
            sessionFilter === 'all'
              ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
              : 'border-[#cfd8d4] bg-white text-[#14231e] hover:bg-[#eef3f0]'
          }`}
        >
          Tout ({GLOSSARY_TERMS.length})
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
            Séance {s}
          </button>
        ))}
      </div>

      {/* Clean Term Grid */}
      {filteredTerms.length === 0 ? (
        <div className="rounded-2xl border border-[#cfd8d4] bg-white p-8 text-center text-sm text-[#4d5f58]">
          Aucun terme ne correspond à « {query} ».
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredTerms.map((item) => (
            <article
              key={`${item.session}-${item.term}`}
              className="flex flex-col justify-between rounded-xl border border-[#cfd8d4] bg-white p-4"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="text-base font-extrabold text-[#0f2f28]">{item.term}</h3>
                  <span className="shrink-0 font-mono text-xs font-semibold text-[#4d5f58]">
                    CM {item.session}
                  </span>
                </div>
                <p className="mt-0.5 text-xs font-medium italic text-[#4d5f58]">{item.en}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#33463f]">{item.definition}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
