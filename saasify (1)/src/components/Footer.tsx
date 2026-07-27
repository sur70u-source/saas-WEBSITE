import React, { useState } from 'react';
import { Zap, Send, CheckCircle2, ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import { PageTab } from '../types';

interface FooterProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenBookDemo }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info & Newsletter */}
          <div className="lg:col-span-2 space-y-4">
            <div 
              onClick={() => {
                onSelectTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3 cursor-pointer group w-fit"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/30">
                <Zap className="w-5 h-5 fill-current" />
              </div>
              <span className="font-extrabold text-2xl text-white tracking-tight font-['Plus_Jakarta_Sans']">
                SaaSify
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Next-generation visual workflow automation platform. Connect your operational stack, automate complex tasks with Gemini AI, and scale infinitely.
            </p>

            {/* Newsletter Subscription Card */}
            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                Subscribe to Product Updates
              </span>
              {subscribed ? (
                <div className="p-3 bg-emerald-950/80 border border-emerald-800 text-emerald-300 rounded-lg text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>You're subscribed! Check your inbox soon.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2 max-w-md">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email..."
                    required
                    id="footer-newsletter-email"
                    className="bg-slate-800 border border-slate-700 text-white placeholder-slate-500 px-3.5 py-2 rounded-lg text-sm focus:outline-none focus:border-blue-500 flex-1"
                  />
                  <button
                    type="submit"
                    id="footer-newsletter-submit"
                    className="bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 shrink-0"
                  >
                    <span>Join</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">
              Product
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => onSelectTab('features')}
                  className="hover:text-white transition-colors"
                >
                  Visual Workflow Builder
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('features')}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  Gemini AI Transformations
                  <span className="text-[10px] bg-blue-900/80 text-blue-300 px-1.5 py-0.5 rounded font-mono">AI</span>
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('pricing')}
                  className="hover:text-white transition-colors"
                >
                  Pricing & Plans
                </button>
              </li>
              <li>
                <button 
                  onClick={onOpenBookDemo}
                  className="hover:text-white transition-colors text-blue-400 font-semibold"
                >
                  Book Interactive Demo
                </button>
              </li>
              <li>
                <a href="#integrations" onClick={() => onSelectTab('features')} className="hover:text-white transition-colors">
                  500+ App Ecosystem
                </a>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button 
                  onClick={() => onSelectTab('about')}
                  className="hover:text-white transition-colors"
                >
                  About Our Mission
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact Sales & Support
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onSelectTab('faq')}
                  className="hover:text-white transition-colors"
                >
                  Knowledge Base & FAQ
                </button>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors flex items-center gap-1">
                  Careers <span className="text-xs text-emerald-400 font-semibold">(We're hiring)</span>
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Press & Media Kit
                </a>
              </li>
            </ul>
          </div>

          {/* Compliance & Status */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-wide uppercase mb-4">
              Trust & Compliance
            </h4>
            <div className="space-y-3 text-sm">
              <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700/80">
                <div className="flex items-center gap-2 mb-1 text-emerald-400 font-bold text-xs">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  System Status
                </div>
                <p className="text-slate-300 text-xs font-medium">
                  All Systems Operational • 99.99% Uptime
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-400">
                <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0" />
                <span>SOC 2 Type II Certified & GDPR Compliant</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} SaaSify Technologies Inc. All rights reserved.</p>
          
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Security Overview</a>
            <a href="#" className="hover:text-slate-400 transition-colors">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
