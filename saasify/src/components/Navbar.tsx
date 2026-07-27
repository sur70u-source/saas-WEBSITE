import React, { useState } from 'react';
import { NavTab } from '../types';
import { Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  currentTab: NavTab;
  onNavigate: (tab: NavTab) => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'features', label: 'Features' },
    { id: 'pricing', label: 'Pricing' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact' },
    { id: 'faq', label: 'FAQ' },
  ];

  const handleSelect = (tab: NavTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-[#f7f9fb]/90 dark:bg-[#191c1e]/90 backdrop-blur-xl text-[#004ac6] fixed top-0 w-full z-50 border-b border-[#c3c6d7]/30 shadow-xs transition-all">
      <div className="max-w-[1280px] mx-auto px-4 md:px-6 flex justify-between items-center h-16">
        {/* Brand Logo */}
        <button
          onClick={() => handleSelect('home')}
          className="text-xl md:text-2xl font-bold tracking-tight text-[#004ac6] hover:opacity-80 transition-opacity cursor-pointer flex items-center gap-2"
        >
          <span className="bg-[#2563eb] text-white p-1.5 rounded-lg text-sm font-black flex items-center justify-center w-7 h-7">
            S
          </span>
          SaaSify
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`transition-colors duration-200 cursor-pointer py-1 relative ${
                  isActive
                    ? 'text-[#004ac6] font-bold border-b-2 border-[#004ac6]'
                    : 'text-[#565e74] hover:text-[#004ac6]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center space-x-4">
          <button
            onClick={onOpenLogin}
            className="text-[#565e74] hover:text-[#004ac6] transition-colors duration-200 text-sm font-medium cursor-pointer px-3 py-1.5 rounded-md hover:bg-[#e0e3e5]/40"
          >
            Login
          </button>
          <button
            onClick={onOpenDemo}
            className="bg-[#2563eb] text-white border border-[#2563eb]/20 rounded-md font-medium text-sm px-4 py-2 hover:bg-[#1d4ed8] duration-150 ease-out shadow-[0_2px_4px_rgba(37,99,235,0.2)] cursor-pointer flex items-center gap-1.5 active:scale-98"
          >
            Book a Demo
          </button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex md:hidden items-center space-x-2">
          <button
            onClick={onOpenDemo}
            className="bg-[#2563eb] text-white rounded-md text-xs font-semibold px-3 py-1.5"
          >
            Demo
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#565e74] hover:text-[#004ac6] focus:outline-hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-[#e2e8fo] px-4 pt-3 pb-6 space-y-3 shadow-lg backdrop-blur-md">
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleSelect(item.id)}
                className={`text-left py-2.5 px-3 rounded-lg text-base font-medium transition-colors ${
                  currentTab === item.id
                    ? 'bg-[#dae2fd] text-[#004ac6] font-bold'
                    : 'text-[#191c1e] hover:bg-[#f2f4f6]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-[#e2e8fo] flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenLogin();
              }}
              className="w-full text-center py-2.5 text-[#565e74] font-medium border border-[#c3c6d7] rounded-lg"
            >
              Login to Workspace
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemo();
              }}
              className="w-full text-center py-2.5 bg-[#2563eb] text-white font-medium rounded-lg shadow-xs flex items-center justify-center gap-2"
            >
              <span>Book a Demo</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};
