import React from 'react';
import { TEAM_MEMBERS } from '../data/saasifyData';
import { 
  Building2, 
  Users, 
  ShieldCheck, 
  Globe2, 
  Award, 
  Linkedin, 
  Twitter, 
  ArrowRight,
  Heart,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { PageTab } from '../types';

interface AboutPageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onSelectTab, onOpenBookDemo }) => {
  return (
    <div className="space-y-20 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          <Building2 className="w-3.5 h-3.5" />
          Our Mission & Team
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
          Building the foundation for the next generation of automated software
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          We believe that no human being should spend hours performing repetitive manual copy-paste work between software tools. SaaSify was built to give every business superpower-level automation.
        </p>
      </div>

      {/* Key Company Metrics Bar */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-8 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-800">
        <div className="space-y-1">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-['Plus_Jakarta_Sans']">
            100,000+
          </div>
          <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Active Workflows
          </div>
        </div>

        <div className="space-y-1 pt-4 lg:pt-0">
          <div className="text-3xl sm:text-4xl font-extrabold text-blue-400 font-['Plus_Jakarta_Sans']">
            50+
          </div>
          <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Global Team Members
          </div>
        </div>

        <div className="space-y-1 pt-4 lg:pt-0">
          <div className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-['Plus_Jakarta_Sans']">
            99.99%
          </div>
          <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Uptime SLA
          </div>
        </div>

        <div className="space-y-1 pt-4 lg:pt-0">
          <div className="text-3xl sm:text-4xl font-extrabold text-purple-400 font-['Plus_Jakarta_Sans']">
            $25M+
          </div>
          <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
            Series A Funding
          </div>
        </div>
      </div>

      {/* Core Company Values */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
            Our Core Values
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Principles that guide how we build products and serve our engineering community.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 font-['Plus_Jakarta_Sans']">
              Relentless Speed
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We optimize for low latency in software and fast execution in product releases.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center">
              <Heart className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 font-['Plus_Jakarta_Sans']">
              Customer Obsession
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Every feature request and bug report is reviewed directly by our core product engineers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 font-['Plus_Jakarta_Sans']">
              Uncompromising Safety
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Data privacy and enterprise security compliance are baked into every layer of our code.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
              <Globe2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg text-slate-900 font-['Plus_Jakarta_Sans']">
              Global Open Scale
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Designed to support developer teams across all continents with 24/7 reliability.
            </p>
          </div>

        </div>
      </div>

      {/* Leadership Team Grid */}
      <div className="space-y-8">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-3xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
            Meet Our Leadership Team
          </h2>
          <p className="text-slate-600 text-sm mt-1">
            Pioneers with deep expertise from Google, Stripe, Figma, and Stanford.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden group hover:shadow-md transition-shadow">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-5 space-y-2">
                <h3 className="font-bold text-base text-slate-900 font-['Plus_Jakarta_Sans']">
                  {member.name}
                </h3>
                <div className="text-xs font-semibold text-blue-600">
                  {member.role}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed pt-1">
                  {member.bio}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Backed By Industry Leaders */}
      <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 text-center space-y-6">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Backed by world-class venture investors & tech leaders
        </h3>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-80 text-slate-700 font-bold text-lg font-['Plus_Jakarta_Sans']">
          <span>Sequoia Capital</span>
          <span>•</span>
          <span>Index Ventures</span>
          <span>•</span>
          <span>Accel Partners</span>
          <span>•</span>
          <span>Y Combinator</span>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-blue-600 text-white rounded-3xl p-8 text-center space-y-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-['Plus_Jakarta_Sans']">
          Want to join us or learn more?
        </h2>
        <div className="flex justify-center gap-3">
          <button onClick={() => onSelectTab('contact')} className="px-6 py-2.5 rounded-xl bg-white text-blue-700 font-bold text-sm shadow-sm hover:bg-slate-100 transition-colors">
            Contact Team
          </button>
          <button onClick={onOpenBookDemo} className="px-6 py-2.5 rounded-xl bg-blue-700 text-white font-bold text-sm hover:bg-blue-800 transition-colors">
            Book Demo
          </button>
        </div>
      </div>

    </div>
  );
};
