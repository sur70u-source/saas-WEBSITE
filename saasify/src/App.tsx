import React, { useState } from 'react';
import { NavTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookDemoModal } from './components/BookDemoModal';
import { LoginModal } from './components/LoginModal';
import { SecurityWhitepaperModal } from './components/SecurityWhitepaperModal';
import { FeaturesView } from './components/views/FeaturesView';
import { HomeView } from './components/views/HomeView';
import { PricingView } from './components/views/PricingView';
import { AboutView } from './components/views/AboutView';
import { ContactView } from './components/views/ContactView';
import { FaqView } from './components/views/FaqView';
import { CheckCircle2, User, LogOut } from 'lucide-react';

export default function App() {
  // Default tab set to 'features' to match the provided screenshot design exactly
  const [currentTab, setCurrentTab] = useState<NavTab>('features');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isWhitepaperModalOpen, setIsWhitepaperModalOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const handleLoginSuccess = (email: string) => {
    setUserEmail(email);
  };

  const handleLogout = () => {
    setUserEmail(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f7f9fb] text-[#191c1e] font-sans selection:bg-[#dae2fd] selection:text-[#004ac6]">
      {/* Top Session Banner if logged in */}
      {userEmail && (
        <div className="bg-[#2563eb] text-white text-xs py-1.5 px-4 flex justify-between items-center z-50 fixed top-0 w-full">
          <div className="flex items-center gap-2 max-w-[1280px] mx-auto w-full justify-between">
            <span className="flex items-center gap-1.5 font-medium">
              <CheckCircle2 size={14} className="text-emerald-300" />
              <span>Workspace Active: Logged in as <strong>{userEmail}</strong></span>
            </span>
            <button
              onClick={handleLogout}
              className="hover:underline flex items-center gap-1 font-semibold cursor-pointer"
            >
              <LogOut size={12} /> Sign Out
            </button>
          </div>
        </div>
      )}

      {/* Navigation Bar */}
      <div className={userEmail ? 'pt-7' : ''}>
        <Navbar
          currentTab={currentTab}
          onNavigate={setCurrentTab}
          onOpenDemo={() => setIsDemoModalOpen(true)}
          onOpenLogin={() => setIsLoginModalOpen(true)}
        />
      </div>

      {/* Main View Router */}
      <main className="flex-1">
        {currentTab === 'features' && (
          <FeaturesView
            onOpenWhitepaper={() => setIsWhitepaperModalOpen(true)}
            onOpenDemo={() => setIsDemoModalOpen(true)}
            onOpenLogin={() => setIsLoginModalOpen(true)}
          />
        )}
        {currentTab === 'home' && (
          <HomeView
            onNavigate={setCurrentTab}
            onOpenDemo={() => setIsDemoModalOpen(true)}
            onOpenLogin={() => setIsLoginModalOpen(true)}
          />
        )}
        {currentTab === 'pricing' && (
          <PricingView
            onNavigate={setCurrentTab}
            onOpenDemo={() => setIsDemoModalOpen(true)}
            onOpenLogin={() => setIsLoginModalOpen(true)}
          />
        )}
        {currentTab === 'about' && (
          <AboutView
            onNavigate={setCurrentTab}
            onOpenDemo={() => setIsDemoModalOpen(true)}
          />
        )}
        {currentTab === 'contact' && <ContactView />}
        {currentTab === 'faq' && <FaqView />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={setCurrentTab}
        onOpenDemo={() => setIsDemoModalOpen(true)}
      />

      {/* Modals */}
      <BookDemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
      />

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <SecurityWhitepaperModal
        isOpen={isWhitepaperModalOpen}
        onClose={() => setIsWhitepaperModalOpen(false)}
      />
    </div>
  );
}
