import React, { useState, useEffect } from 'react';
import { PageTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookDemoModal } from './components/BookDemoModal';
import { AuthModal } from './components/AuthModal';

import { HomePage } from './pages/HomePage';
import { FeaturesPage } from './pages/FeaturesPage';
import { PricingPage } from './pages/PricingPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';

export default function App() {
  const [currentTab, setCurrentTab] = useState<PageTab>('home');
  const [isBookDemoOpen, setIsBookDemoOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || saved === 'light') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setAuthMode(mode);
    setIsAuthOpen(true);
  };

  const renderCurrentPage = () => {
    switch (currentTab) {
      case 'home':
        return (
          <HomePage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
            onOpenAuth={handleOpenAuth}
          />
        );
      case 'features':
        return (
          <FeaturesPage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
          />
        );
      case 'pricing':
        return (
          <PricingPage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
            onOpenAuth={handleOpenAuth}
          />
        );
      case 'about':
        return (
          <AboutPage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
          />
        );
      case 'contact':
        return (
          <ContactPage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
          />
        );
      case 'faq':
        return (
          <FaqPage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
          />
        );
      default:
        return (
          <HomePage
            onSelectTab={setCurrentTab}
            onOpenBookDemo={() => setIsBookDemoOpen(true)}
            onOpenAuth={handleOpenAuth}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-['Inter',sans-serif] transition-colors duration-300">
      {/* Top Glassmorphic Navigation Bar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenBookDemo={() => setIsBookDemoOpen(true)}
        onOpenAuth={handleOpenAuth}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Page View */}
      <main className="flex-1">
        {renderCurrentPage()}
      </main>

      {/* Global Multi-Column Footer */}
      <Footer
        onSelectTab={setCurrentTab}
        onOpenBookDemo={() => setIsBookDemoOpen(true)}
      />

      {/* Book a Demo Modal */}
      <BookDemoModal
        isOpen={isBookDemoOpen}
        onClose={() => setIsBookDemoOpen(false)}
      />

      {/* Auth Sign-In / Sign-Up Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        initialMode={authMode}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}
