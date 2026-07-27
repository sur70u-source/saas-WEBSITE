import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  Cpu, 
  CheckCircle2, 
  BarChart3, 
  Globe2, 
  Layers, 
  Play,
  Quote
} from 'lucide-react';
import { WorkflowSimulator } from '../components/WorkflowSimulator';
import { PageTab } from '../types';

interface HomePageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectTab,
  onOpenBookDemo,
  onOpenAuth,
}) => {
  return (
    <div className="space-y-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-8 md:pt-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        
        {/* Release Announcement Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold shadow-xs hover:bg-blue-100/60 cursor-pointer transition-colors"
             onClick={() => onSelectTab('features')}>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
          </span>
          <span>SaaSify 2.0 is Live</span>
          <span className="text-slate-300">•</span>
          <span className="font-medium text-slate-600 hover:text-blue-700 flex items-center gap-0.5">
            Explore Gemini AI Engines <ArrowRight className="w-3 h-3" />
          </span>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] font-['Plus_Jakarta_Sans']">
            Automate your workflows with <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600">
              AI precision and sub-second speed
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Connect your SaaS stack, eliminate manual tasks, and auto-transform data with Gemini AI. Built for modern product, engineering, and sales teams.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onOpenAuth('signup')}
            id="hero-cta-free-trial"
            className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 transition-all flex items-center justify-center gap-2"
          >
            Start 14-Day Free Trial
            <ArrowRight className="w-5 h-5" />
          </button>

          <button
            onClick={onOpenBookDemo}
            id="hero-cta-watch-demo"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-200/90 shadow-xs transition-all flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 text-blue-600 fill-current" />
            Watch Product Demo
          </button>
        </div>

        {/* Micro Guarantee Badges */}
        <div className="flex items-center justify-center gap-6 text-xs font-semibold text-slate-500 pt-1">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> Setup in 2 minutes
          </span>
          <span className="flex items-center gap-1.5 hidden sm:flex">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" /> SOC2 Type II Certified
          </span>
        </div>

        {/* Live Interactive Workflow Simulator Container */}
        <div className="pt-8">
          <WorkflowSimulator />
        </div>
      </section>

      {/* Trusted By Brand Logos */}
      <section className="border-y border-slate-200/80 bg-white/60 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">
            Powering mission-critical operations for 100,000+ teams worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 grayscale hover:grayscale-0 transition-all">
            {['Acme Corp', 'Apex Global', 'Nexus Tech', 'Quantum Systems', 'Pulse Media', 'Horizon Digital'].map((brand) => (
              <div key={brand} className="flex items-center gap-2 text-slate-700 font-extrabold text-lg font-['Plus_Jakarta_Sans']">
                <div className="w-7 h-7 rounded-lg bg-slate-200 flex items-center justify-center text-slate-800">
                  <Zap className="w-4 h-4" />
                </div>
                <span>{brand}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Value Proposition Bento Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
            Engineered for speed, built for enterprise scale
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Everything you need to automate workflows from simple trigger-actions to multi-stage AI reasoning loops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
              Gemini AI Transformation
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Auto-generate summaries, extract JSON metadata, translate unstructured email bodies, and perform intent classification inside your pipeline.
            </p>
            <button onClick={() => onSelectTab('features')} className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 pt-1">
              Learn about AI Nodes <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
              Sub-Second Execution
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Our lightweight compiler runs workflows on edge servers with less than 200ms latency, handling millions of webhook bursts cleanly.
            </p>
            <button onClick={() => onSelectTab('features')} className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 pt-1">
              Explore Engine Specs <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
              Bank-Grade Governance
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              SOC 2 Type II compliance, granular RBAC, single sign-on (SAML/SSO), and full audit logging for regulatory strictness.
            </p>
            <button onClick={() => onSelectTab('about')} className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1 pt-1">
              Read Security Portal <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </section>

      {/* Customer Review Spotlight */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-gradient-to-br from-blue-900 via-slate-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden space-y-6">
          <Quote className="w-12 h-12 text-blue-400/30 absolute right-8 top-8" />
          
          <div className="flex items-center gap-1 text-amber-400">
            {'★★★★★'.split('').map((star, i) => (
              <span key={i} className="text-lg">{star}</span>
            ))}
          </div>

          <blockquote className="text-lg sm:text-xl md:text-2xl font-medium leading-relaxed font-['Plus_Jakarta_Sans'] text-slate-100 max-w-3xl">
            "SaaSify allowed our operations team to replace 14 custom microservices with a single visual workflow. Our sales deal routing is now instant, and the built-in Gemini AI node saves us 30+ engineering hours every week."
          </blockquote>

          <div className="flex items-center gap-4 pt-2 border-t border-slate-800">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
              alt="Marcus Vance"
              className="w-12 h-12 rounded-full border-2 border-blue-400 object-cover"
            />
            <div>
              <div className="font-bold text-white text-base">Marcus Vance</div>
              <div className="text-xs text-blue-300">VP of Engineering at Horizon Systems</div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Conversion Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 rounded-3xl p-8 sm:p-12 text-white text-center space-y-6 shadow-xl shadow-blue-600/20">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-['Plus_Jakarta_Sans']">
            Ready to supercharge your business automation?
          </h2>
          <p className="text-blue-100 text-base max-w-2xl mx-auto">
            Join 100,000+ companies already building faster, smarter workflows with SaaSify. Start your 14-day free trial today.
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-2">
            <button
              onClick={() => onOpenAuth('signup')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-blue-700 font-bold text-base shadow-md transition-all"
            >
              Get Started Free
            </button>
            <button
              onClick={onOpenBookDemo}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-base border border-blue-500 transition-all"
            >
              Talk to Sales
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
