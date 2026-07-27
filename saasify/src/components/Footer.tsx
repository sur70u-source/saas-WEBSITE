import React from 'react';
import { NavTab } from '../types';
import { Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenDemo }) => {
  return (
    <footer className="bg-white dark:bg-[#2d3133] text-[#004ac6] font-sans text-sm w-full pt-16 pb-8 border-t border-[#c3c6d7]/50">
      <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
        <div className="col-span-2 md:col-span-4 lg:col-span-2 mb-6 lg:mb-0">
          <button
            onClick={() => {
              onNavigate('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-xl font-bold text-[#191c1e] mb-2 inline-flex items-center gap-2 cursor-pointer hover:opacity-80"
          >
            <span className="bg-[#2563eb] text-white p-1 rounded-md text-xs font-black flex items-center justify-center w-6 h-6">
              S
            </span>
            SaaSify
          </button>
          <p className="text-[#434655] mt-2 pr-6 leading-relaxed">
            Empowering modern teams with precision tools for scalable growth. Built for speed, designed for clarity.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={onOpenDemo}
              className="text-xs bg-[#dae2fd] text-[#004ac6] font-semibold px-3 py-1.5 rounded-md hover:bg-[#2563eb] hover:text-white transition-colors cursor-pointer"
            >
              Request Live Demo
            </button>
          </div>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-[#191c1e] uppercase tracking-wider mb-4 font-mono">
            Product
          </h4>
          <ul className="space-y-2.5 text-[#434655]">
            <li>
              <button
                onClick={() => onNavigate('features')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Features
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('pricing')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Pricing
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('features')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Integrations
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-[#191c1e] uppercase tracking-wider mb-4 font-mono">
            Company
          </h4>
          <ul className="space-y-2.5 text-[#434655]">
            <li>
              <button
                onClick={() => onNavigate('about')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                About Us
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('about')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>Careers</span>
                <span className="text-[10px] bg-[#dae2fd] text-[#004ac6] px-1.5 py-0.5 rounded-full font-bold">
                  Hiring
                </span>
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('about')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Blog
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-[#191c1e] uppercase tracking-wider mb-4 font-mono">
            Resources
          </h4>
          <ul className="space-y-2.5 text-[#434655]">
            <li>
              <button
                onClick={() => onNavigate('faq')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Documentation
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('contact')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Help Center
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-xs text-[#191c1e] uppercase tracking-wider mb-4 font-mono">
            Legal
          </h4>
          <ul className="space-y-2.5 text-[#434655]">
            <li>
              <button
                onClick={() => onNavigate('faq')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                onClick={() => onNavigate('faq')}
                className="hover:text-[#004ac6] hover:underline transition-all cursor-pointer"
              >
                Terms of Service
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 mt-12 pt-6 border-t border-[#c3c6d7]/30 flex flex-col sm:flex-row justify-between items-center text-[#434655] gap-4">
        <p>© 2024 SaaSify Inc. All rights reserved.</p>
        <div className="flex items-center space-x-4">
          <span className="text-xs text-[#565e74]">Global Edge (US-East / EU-West)</span>
          <button
            title="Select Language"
            className="text-[#434655] hover:text-[#004ac6] transition-colors p-1 cursor-pointer flex items-center gap-1 text-xs"
          >
            <Globe size={18} />
            <span>EN (US)</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
