import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Zap, 
  Database, 
  MessageSquare, 
  FileText, 
  Users, 
  GitBranch, 
  Briefcase, 
  CreditCard, 
  CheckSquare, 
  Cpu, 
  Headphones, 
  Grid,
  CheckCircle2,
  Layers,
  ArrowRight
} from 'lucide-react';
import { INTEGRATION_APPS } from '../data/saasifyData';
import { WorkflowSimulator } from '../components/WorkflowSimulator';
import { PageTab } from '../types';

interface FeaturesPageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
}

export const FeaturesPage: React.FC<FeaturesPageProps> = ({ onSelectTab, onOpenBookDemo }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'CRM', 'Communication', 'Productivity', 'Database', 'DevOps', 'AI'];

  const filteredApps = INTEGRATION_APPS.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          app.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || app.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const getAppIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquare': return <MessageSquare className="w-5 h-5 text-emerald-600" />;
      case 'Users': return <Users className="w-5 h-5 text-blue-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-amber-600" />;
      case 'Database': return <Database className="w-5 h-5 text-indigo-600" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-sky-600" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-blue-800" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-purple-600" />;
      case 'CreditCard': return <CreditCard className="w-5 h-5 text-rose-600" />;
      case 'CheckSquare': return <CheckSquare className="w-5 h-5 text-cyan-600" />;
      case 'Cpu': return <Cpu className="w-5 h-5 text-slate-700" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-emerald-700" />;
      default: return <Grid className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-20 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          <Layers className="w-3.5 h-3.5" />
          Feature Overview
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
          Everything you need to automate your entire tech stack
        </h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          SaaSify pairs intuitive visual drag-and-drop workflows with serverless execution and Gemini AI capabilities.
        </p>
      </div>

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
            Visual Canvas & Drag-and-Drop Editor
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Construct complex operational graphs visually without writing boilerplate code. Connect webhooks, branch on logical conditions, and transform JSON data on the fly.
          </p>
          <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Conditional branching (If / Then / Else)
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Loop through array collections automatically
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              Real-time syntax validation and step testing
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
            Built-In Gemini AI Transformation Engine
          </h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Harness Google Gemini LLMs natively inside workflow steps to parse unstructured emails, generate natural language summaries, classify support tickets, and format output.
          </p>
          <ul className="space-y-2 text-xs text-slate-700 font-medium pt-2">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
              Structured JSON object extraction from raw text
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
              Sentiment analysis & intent categorization
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-500 shrink-0" />
              Sub-second response streaming
            </li>
          </ul>
        </div>

      </div>

      {/* Embedded Simulator Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
            Try the Interactive Sandbox
          </h2>
          <span className="text-xs text-slate-500">Live Simulation</span>
        </div>
        <WorkflowSimulator />
      </div>

      {/* Integration Ecosystem Search Section */}
      <div className="space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xs" id="integrations">
        
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
            Native Connectors & Integrations
          </h2>
          <p className="text-slate-600 text-sm">
            Plug into 500+ pre-built app integrations or connect any custom service via universal webhooks.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative max-w-md w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Slack, HubSpot, Gemini, PostgreSQL..."
              id="integration-search-input"
              className="w-full text-sm pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Integration Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {filteredApps.length > 0 ? (
            filteredApps.map((app) => (
              <div 
                key={app.id}
                className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-slate-300 hover:shadow-xs transition-all space-y-2 flex items-start gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs">
                  {getAppIcon(app.iconName)}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{app.name}</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200/70 text-slate-600 font-semibold">
                      {app.category}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-snug">
                    {app.description}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-slate-500 space-y-2">
              <p className="text-sm font-semibold">No integrations found matching "{searchQuery}".</p>
              <p className="text-xs">SaaSify also supports custom HTTP REST APIs & Webhooks out of the box.</p>
            </div>
          )}
        </div>

      </div>

      {/* CTA Section */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 text-center space-y-6">
        <h2 className="text-3xl font-extrabold font-['Plus_Jakarta_Sans']">
          Build your first AI workflow in under 2 minutes
        </h2>
        <p className="text-slate-400 text-sm max-w-xl mx-auto">
          Start with 10 free workflows on our Starter plan or test drive Pro features for 14 days.
        </p>
        <button
          onClick={onOpenBookDemo}
          className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm transition-colors inline-flex items-center gap-2"
        >
          <span>Schedule Demo Walkthrough</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
