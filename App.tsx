
import React, { useState, useCallback } from 'react';
import { Section, DiscussionPost } from './types';
import Navbar from './components/Navbar';
import HomeSection from './components/HomeSection';
import LearnSection from './components/LearnSection';
import QuizSection from './components/QuizSection';
import DiscussSection from './components/DiscussSection';
import AdminSection from './components/AdminSection';
import { QUIZ_QUESTIONS } from './constants';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.Home);
  const [discussions, setDiscussions] = useState<DiscussionPost[]>([]);
  const [quizStats, setQuizStats] = useState({ attempts: 0, totalScore: 0 });
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);

  const handleSetSection = (section: Section) => {
    setActiveSection(section);
  };

  const handleAddDiscussion = useCallback((post: Omit<DiscussionPost, 'id' | 'date'>) => {
    setDiscussions(prev => [
      { ...post, id: Date.now(), date: new Date().toLocaleString() },
      ...prev
    ]);
  }, []);

  const handleDeleteDiscussion = useCallback((id: number) => {
    if (window.confirm('Are you sure you want to delete this discussion?')) {
      setDiscussions(prev => prev.filter(p => p.id !== id));
    }
  }, []);

  const handleQuizCompletion = useCallback((score: number) => {
    setQuizStats(prev => ({
      attempts: prev.attempts + 1,
      totalScore: prev.totalScore + score,
    }));
  }, []);

  const handleAdminLogin = (success: boolean) => {
    if (success) {
      setIsAdminLoggedIn(true);
    } else {
      alert('Invalid credentials! Try: admin / admin123');
    }
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
  };

  const renderSection = () => {
    switch (activeSection) {
      case Section.Home:
        return <HomeSection onNavigate={handleSetSection} />;
      case Section.Learn:
        return <LearnSection />;
      case Section.Quiz:
        return <QuizSection onQuizComplete={handleQuizCompletion} />;
      case Section.Discuss:
        return <DiscussSection discussions={discussions} onAddDiscussion={handleAddDiscussion} />;
      case Section.Admin:
        return (
          <AdminSection
            isLoggedIn={isAdminLoggedIn}
            onLogin={handleAdminLogin}
            onLogout={handleAdminLogout}
            discussions={discussions}
            onDeleteDiscussion={handleDeleteDiscussion}
            quizStats={quizStats}
            quizQuestionCount={QUIZ_QUESTIONS.length}
          />
        );
      default:
        return <HomeSection onNavigate={handleSetSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <Navbar activeSection={activeSection} onNavClick={handleSetSection} />
      <main className="container mx-auto max-w-7xl px-4 py-8">
        <div className="animate-fade-in">
          {renderSection()}
        </div>
      </main>
    </div>
  );
};

export default App;
