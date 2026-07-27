import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, HelpCircle, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS } from '../data/saasifyData';
import { PageTab } from '../types';

interface FaqPageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onSelectTab, onOpenBookDemo }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const categories = ['All', 'General', 'Billing', 'Technical', 'Security'];

  const filteredFaqs = FAQ_ITEMS.filter(item => {
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  return (
    <div className="space-y-16 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5" />
          Knowledge Base & Support
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
          Frequently Asked Questions
        </h1>
        <p className="text-lg text-slate-600">
          Everything you need to know about SaaSify workflow engine, pricing, security, and integrations.
        </p>
      </div>

      {/* Search & Category Filter Controls */}
      <div className="space-y-4">
        <div className="relative max-w-xl mx-auto">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search questions (e.g., tasks, Gemini AI, security, custom code)..."
            id="faq-search-input"
            className="w-full text-sm pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-xs focus:outline-none focus:border-blue-500 transition-all"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-200/60 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordions */}
      <div className="space-y-3">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isExpanded = expandedId === faq.id;

            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-blue-50 text-blue-700 border border-blue-200/60 shrink-0">
                      {faq.category}
                    </span>
                    <span className="text-base font-['Plus_Jakarta_Sans']">{faq.question}</span>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-blue-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>

                {isExpanded && (
                  <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-slate-500 space-y-2">
            <p className="font-semibold">No questions matching "{searchQuery}".</p>
            <p className="text-xs">Try searching for broader keywords like "security", "pricing", or "AI".</p>
          </div>
        )}
      </div>

      {/* Still Have Questions CTA */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans']">
            Still have questions?
          </h3>
          <p className="text-slate-400 text-sm max-w-md mx-auto">
            Our support engineers are ready to walk you through your specific integration setup.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={() => onSelectTab('contact')}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 font-bold text-sm transition-colors flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Contact Support</span>
          </button>

          <button
            onClick={onOpenBookDemo}
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-sm border border-slate-700 transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Book 1-on-1 Walkthrough</span>
          </button>
        </div>
      </div>

    </div>
  );
};
