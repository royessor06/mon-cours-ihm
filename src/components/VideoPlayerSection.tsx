import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import {
  ITEM_DURATION_S,
  TITLE_DELAY_S,
  VIDEO_CHAPTERS,
  getChapterDurationS,
} from '../data/videoChapters';

interface VideoPlayerSectionProps {
  onOpenSession?: (sessionId: 1 | 2 | 3 | 4 | 5 | 6) => void;
}

export default function VideoPlayerSection({ onOpenSession }: VideoPlayerSectionProps) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [elapsedS, setElapsedS] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageWrapperRef = useRef<HTMLDivElement | null>(null);
  const lastTimestampRef = useRef<number | null>(null);

  const currentChapter = VIDEO_CHAPTERS[chapterIndex];
  const currentDuration = getChapterDurationS(currentChapter);

  const goToChapter = useCallback((idx: number, autoPlay?: boolean) => {
    const clamped = Math.max(0, Math.min(VIDEO_CHAPTERS.length - 1, idx));
    setChapterIndex(clamped);
    setElapsedS(0);
    lastTimestampRef.current = null;
    if (autoPlay !== undefined) {
      setIsPlaying(autoPlay);
    }
  }, []);

  const handleTogglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      if (!prev && chapterIndex === VIDEO_CHAPTERS.length - 1 && elapsedS >= currentDuration - 0.1) {
        setChapterIndex(0);
        setElapsedS(0);
      }
      lastTimestampRef.current = null;
      return !prev;
    });
  }, [chapterIndex, elapsedS, currentDuration]);

  const handleReplay = useCallback(() => {
    goToChapter(0, true);
  }, [goToChapter]);

  const handleToggleFullscreen = useCallback(async () => {
    const el = stageWrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframes
    }
  }, []);

  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;

    let frameId = 0;
    const step = (now: number) => {
      if (lastTimestampRef.current === null) {
        lastTimestampRef.current = now;
      }
      const deltaS = (now - lastTimestampRef.current) / 1000;
      lastTimestampRef.current = now;

      setElapsedS((prev) => {
        const next = prev + deltaS;
        if (next >= currentDuration) {
          if (chapterIndex < VIDEO_CHAPTERS.length - 1) {
            setChapterIndex((c) => c + 1);
            return 0;
          }
          setIsPlaying(false);
          return currentDuration;
        }
        return next;
      });

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, chapterIndex, currentDuration]);

  // Keyboard shortcuts matching original HTML (Space / ArrowLeft / ArrowRight)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.code === 'Space' && stageWrapperRef.current?.contains(document.activeElement)) {
        e.preventDefault();
        handleTogglePlay();
      } else if (
        e.code === 'ArrowLeft' &&
        stageWrapperRef.current?.contains(document.activeElement)
      ) {
        e.preventDefault();
        goToChapter(chapterIndex - 1);
      } else if (
        e.code === 'ArrowRight' &&
        stageWrapperRef.current?.contains(document.activeElement)
      ) {
        e.preventDefault();
        goToChapter(chapterIndex + 1);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [chapterIndex, goToChapter, handleTogglePlay]);

  // Calculate active row index
  let activeRow = -1;
  if (elapsedS >= TITLE_DELAY_S) {
    activeRow = Math.min(
      currentChapter.r.length - 1,
      Math.floor((elapsedS - TITLE_DELAY_S) / ITEM_DURATION_S)
    );
  }

  const progressPercent = Math.min(100, (elapsedS / currentDuration) * 100);
  const totalTimeFormatted = `${Math.floor(currentDuration)}s`;
  const elapsedFormatted = `${Math.floor(elapsedS)}s`;

  return (
    <section id="video" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#4d5f58] uppercase">
            Synthèse animée en 6 chapitres
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-[#0f2f28] sm:text-3xl">
            IHM en vidéo : les 6 séances
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#4d5f58]">
          Regardez le résumé complet comme un diaporama animé ou cliquez directement sur un chapitre
          de 1 à 6.
        </p>
      </div>

      <div
        ref={stageWrapperRef}
        tabIndex={0}
        className={`rounded-2xl border border-[#cfd8d4] bg-white p-3 shadow-xs outline-none sm:p-4 ${
          isFullscreen ? 'flex flex-col justify-center bg-[#0a1a16] p-6' : ''
        }`}
      >
        {/* 16:9 Motion Stage */}
        <div
          className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#0f2f28] text-[#f1efe6]"
          style={{ ['--stage-accent' as string]: currentChapter.c }}
        >
          {/* Ambient corner glow */}
          <div
            className="pointer-events-none absolute inset-0 transition-all duration-700"
            style={{
              background: `radial-gradient(60% 55% at 100% 0%, ${currentChapter.c}33, transparent 70%)`,
            }}
          />

          {/* Large background chapter numeral */}
          {currentChapter.n > 0 && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-5 -bottom-6 font-[Bricolage_Grotesque] text-[130px] leading-none font-extrabold opacity-15 transition-colors duration-700 select-none sm:text-[210px] lg:text-[260px]"
              style={{ color: currentChapter.c }}
            >
              {currentChapter.n}
            </div>
          )}

          {/* Stage content */}
          <div className="relative flex h-full flex-col justify-between p-5 sm:p-8 lg:p-10">
            <div>
              <p
                className="text-xs font-bold tracking-wide transition-colors duration-500 sm:text-sm"
                style={{ color: currentChapter.c }}
              >
                {currentChapter.k}
              </p>
              <h3 className="mt-1.5 max-w-3xl font-[Bricolage_Grotesque] text-xl leading-[1.08] font-extrabold tracking-tight text-[#f7f6f0] sm:text-3xl lg:text-4xl">
                {currentChapter.t}
              </h3>
              <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#d7e2dd] sm:text-sm lg:text-base">
                {currentChapter.s}
              </p>
            </div>

            {/* Staggered Rows */}
            <div className="my-auto grid gap-2.5 pt-3 sm:gap-3.5">
              {currentChapter.r.map((row, idx) => {
                // When paused at 0s, show rows lightly so user can preview; when playing, reveal progressively
                const isRevealed = isPlaying
                  ? idx <= activeRow
                  : elapsedS === 0
                  ? true
                  : idx <= activeRow;
                const isCurrent = isPlaying ? idx === activeRow : elapsedS > 0 && idx === activeRow;

                return (
                  <div
                    key={row.label}
                    className={`grid grid-cols-1 gap-1 border-l-2 py-1 pl-3.5 transition-all duration-500 sm:grid-cols-[175px_1fr] sm:items-baseline sm:gap-4 ${
                      isCurrent
                        ? 'opacity-100'
                        : isRevealed
                        ? 'opacity-80'
                        : 'translate-x-2 opacity-15'
                    }`}
                    style={{
                      borderColor: isCurrent ? currentChapter.c : 'rgba(255,255,255,0.18)',
                    }}
                  >
                    <strong
                      className="text-xs font-bold sm:text-sm lg:text-base"
                      style={{ color: currentChapter.c }}
                    >
                      {row.label}
                    </strong>
                    <span className="text-xs leading-snug text-[#f1efe6] sm:text-sm lg:text-[15px]">
                      {row.text}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Subtle footer inside stage */}
            <div className="flex items-center justify-between text-[11px] text-[#b4c7bf]">
              <span>
                Séquence {chapterIndex + 1} / {VIDEO_CHAPTERS.length}
              </span>
              <div className="flex items-center gap-3">
                {currentChapter.n >= 1 && currentChapter.n <= 6 && onOpenSession && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenSession(currentChapter.n as 1 | 2 | 3 | 4 | 5 | 6)
                    }
                    className="rounded border border-white/25 px-2.5 py-1 text-xs font-semibold text-white hover:bg-white/10"
                  >
                    Ouvrir la séance {currentChapter.n}
                  </button>
                )}
                <span className="font-mono tabular-nums">
                  {elapsedFormatted} / {totalTimeFormatted}
                </span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div
            className="absolute bottom-0 left-0 h-1.5 transition-[width] duration-150 ease-linear"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: currentChapter.c,
            }}
          />
        </div>

        {/* Controls Bar */}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex min-h-[44px] min-w-[116px] items-center justify-center gap-2 rounded-lg bg-[#14532d] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#0f2f28]"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            {isPlaying ? 'Pause' : elapsedS > 0 && elapsedS < currentDuration ? 'Reprendre' : 'Lire'}
          </button>

          <button
            type="button"
            aria-label="Séquence précédente"
            disabled={chapterIndex === 0}
            onClick={() => goToChapter(chapterIndex - 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm font-semibold text-[#14231e] hover:bg-[#f3f6f4] disabled:opacity-40"
          >
            <SkipBack className="h-4 w-4" />
            <span className="hidden sm:inline">Précédent</span>
          </button>

          <button
            type="button"
            aria-label="Séquence suivante"
            disabled={chapterIndex === VIDEO_CHAPTERS.length - 1}
            onClick={() => goToChapter(chapterIndex + 1)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm font-semibold text-[#14231e] hover:bg-[#f3f6f4] disabled:opacity-40"
          >
            <span className="hidden sm:inline">Suivant</span>
            <SkipForward className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm font-semibold text-[#14231e] hover:bg-[#f3f6f4]"
          >
            <RotateCcw className="h-4 w-4" />
            <span className="hidden sm:inline">Revoir</span>
          </button>

          <button
            type="button"
            aria-label={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
            onClick={handleToggleFullscreen}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#cfd8d4] bg-white px-3 py-2 text-sm font-semibold text-[#14231e] hover:bg-[#f3f6f4]"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          {/* Chapter Jump Buttons */}
          <div className="ml-auto flex flex-wrap items-center gap-1.5">
            {VIDEO_CHAPTERS.map((chap, idx) => {
              const active = idx === chapterIndex;
              const shortLabel =
                chap.n === 0 ? (idx === 0 ? 'Intro' : 'Fin') : `${chap.n}`;
              return (
                <button
                  key={chap.id}
                  type="button"
                  onClick={() => goToChapter(idx, isPlaying)}
                  aria-current={active ? 'step' : undefined}
                  className={`min-h-[44px] min-w-[44px] rounded-lg border px-2.5 text-sm font-bold transition-colors ${
                    active
                      ? 'border-[#0f2f28] bg-[#0f2f28] text-white'
                      : 'border-[#cfd8d4] bg-white text-[#14231e] hover:bg-[#eef3f0]'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
