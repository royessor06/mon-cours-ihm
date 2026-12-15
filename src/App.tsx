/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import Navbar, { NavSection } from './components/Navbar';
import CourseMapHero from './components/CourseMapHero';
import VideoPlayerSection from './components/VideoPlayerSection';
import SessionExplorer from './components/SessionExplorer';
import LiveLabsSection from './components/LiveLabsSection';
import GlossarySection from './components/GlossarySection';
import QuizSection from './components/QuizSection';
import { QUIZ_QUESTIONS } from './data/quizData';

const STORAGE_COMPLETED_KEY = 'ihm_completed_sessions_v1';
const STORAGE_QUIZ_KEY = 'ihm_quiz_answers_v1';

export default function App() {
  const [activeNav, setActiveNav] = useState<NavSection>('parcours');
  const [activeSessionId, setActiveSessionId] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);

  const [completedSessions, setCompletedSessions] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_COMPLETED_KEY);
      return saved ? (JSON.parse(saved) as number[]) : [];
    } catch {
      return [];
    }
  });

  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_QUIZ_KEY);
      return saved ? (JSON.parse(saved) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(completedSessions));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedSessions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_QUIZ_KEY, JSON.stringify(quizAnswers));
    } catch {
      // Ignore storage quota errors
    }
  }, [quizAnswers]);

  const scrollToSection = (sectionId: NavSection) => {
    setActiveNav(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenSession = (sessionId: 1 | 2 | 3 | 4 | 5 | 6) => {
    setActiveSessionId(sessionId);
    scrollToSection('seances');
  };

  const handleToggleComplete = (sessionId: 1 | 2 | 3 | 4 | 5 | 6) => {
    setCompletedSessions((prev) =>
      prev.includes(sessionId) ? prev.filter((id) => id !== sessionId) : [...prev, sessionId]
    );
  };

  const handleSelectQuizAnswer = (questionId: string, optionIndex: number) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
  };

  const answeredCount = Object.keys(quizAnswers).length;
  const quizScorePercent =
    answeredCount > 0
      ? Math.round(
          (QUIZ_QUESTIONS.filter((q) => quizAnswers[q.id] === q.correctIndex).length /
            QUIZ_QUESTIONS.length) *
            100
        )
      : null;

  return (
    <div className="min-h-screen bg-[#f3f6f4] text-[#14231e]">
      <Navbar activeSection={activeNav} onNavigate={scrollToSection} />

      <main>
        <CourseMapHero
          completedSessions={completedSessions}
          quizScorePercent={quizScorePercent}
          onSelectSession={handleOpenSession}
          onWatchVideo={() => scrollToSection('video')}
          onOpenAtelier={() => scrollToSection('atelier')}
        />

        <VideoPlayerSection onOpenSession={handleOpenSession} />

        <SessionExplorer
          activeSessionId={activeSessionId}
          completedSessions={completedSessions}
          onSelectSession={setActiveSessionId}
          onToggleComplete={handleToggleComplete}
        />

        <LiveLabsSection />

        <GlossarySection />

        <QuizSection
          answers={quizAnswers}
          onSelectAnswer={handleSelectQuizAnswer}
          onResetQuiz={handleResetQuiz}
        />
      </main>

      <footer className="border-t border-[#cfd8d4] bg-white py-8 text-center text-xs text-[#4d5f58]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="font-semibold text-[#0f2f28]">
            Cours d’Interface Homme-Machine (IHM) · Master 1 GL / SIRI / IA · IFRI
          </p>
          <p className="mt-1">
            Synthèse interactive des séances 1 à 6 · Fil conducteur Akwè Mobile &amp; Rosine HOUNSOU
          </p>
        </div>
      </footer>
    </div>
  );
}
