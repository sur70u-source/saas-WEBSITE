import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, ThumbsUp, ThumbsDown, Check } from 'lucide-react';
import { FaqItem } from '../../types';

const FAQ_DATA: FaqItem[] = [
  {
    id: '1',
    category: 'General',
    question: 'What is SaaSify and how does it help modern teams?',
    answer: 'SaaSify is a cloud-native workflow automation and telemetry operating system. It connects your tools (Slack, GitHub, AWS, Jira, PostgreSQL), automates reporting, and scales your team operations with sub-50ms latency.',
  },
  {
    id: '2',
    category: 'General',
    question: 'How long does it take to deploy SaaSify?',
    answer: 'Deployment takes under 5 minutes. You can connect your existing tools using pre-built webhooks and OAuth connectors or integrate via our REST and GraphQL APIs.',
  },
  {
    id: '3',
    category: 'Security',
    question: 'How does SaaSify protect our sensitive data?',
    answer: 'SaaSify employs zero-trust architecture, end-to-end AES-256 encryption for data at rest, TLS 1.3 in transit, and customer-managed encryption keys (CMEK) on Enterprise tiers. We are SOC 2 Type II certified and ISO 27001 compliant.',
  },
  {
    id: '4',
    category: 'Security',
    question: 'Can I access the SaaSify Security Whitepaper?',
    answer: 'Yes! You can view and download our comprehensive Security & Compliance Whitepaper directly inside the app under the Features section.',
  },
  {
    id: '5',
    category: 'Billing',
    question: 'Is there a free trial available?',
    answer: 'Yes, we offer a 14-day unrestricted trial with full access to all Pro features. No credit card is required to sign up.',
  },
  {
    id: '6',
    category: 'Billing',
    question: 'What happens if we add more team members mid-cycle?',
    answer: 'SaaSify automatically prorates seat billing. You only pay for active seats added during the remaining billing period.',
  },
  {
    id: '7',
    category: 'Integrations',
    question: 'Which third-party tools are supported out-of-the-box?',
    answer: 'SaaSify supports Slack, GitHub, MS Teams, AWS Cloud, PostgreSQL, Jira, PagerDuty, Datadog, Hubspot, and generic Webhooks out of the box.',
  },
];

export const FaqView: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string | null>('1');
  const [feedback, setFeedback] = useState<Record<string, boolean>>({});

  const categories = ['All', 'General', 'Security', 'Billing', 'Integrations'];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  const handleFeedback = (id: string, positive: boolean) => {
    setFeedback({ ...feedback, [id]: positive });
  };

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-semibold text-[#004ac6] bg-[#dae2fd]/60 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
            Frequently Asked Questions
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#191c1e] tracking-tight mt-3 mb-4">
            Everything you need to know about SaaSify.
          </h1>
          <p className="text-base text-[#565e74]">
            Have a question? Search below or filter by topic.
          </p>

          {/* Search bar */}
          <div className="relative max-w-md mx-auto mt-6">
            <Search className="absolute left-3.5 top-3.5 text-[#565e74]" size={18} />
            <input
              type="text"
              placeholder="Search FAQ questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-full border border-[#c3c6d7] text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#2563eb] shadow-xs"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#2563eb] text-white shadow-xs'
                  : 'bg-white border border-[#c3c6d7] text-[#565e74] hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Accordion list */}
        <div className="max-w-3xl mx-auto space-y-3">
          {filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            const hasFeedback = feedback[faq.id] !== undefined;

            return (
              <div
                key={faq.id}
                className="bg-white border border-[#e2e8fo] rounded-xl overflow-hidden shadow-xs transition"
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left p-5 flex justify-between items-center hover:bg-slate-50/50 transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <span className="text-[10px] bg-[#dae2fd] text-[#004ac6] font-bold px-2 py-0.5 rounded-full uppercase">
                      {faq.category}
                    </span>
                    <span className="font-semibold text-sm md:text-base text-[#191c1e]">
                      {faq.question}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="text-[#2563eb] shrink-0" size={20} />
                  ) : (
                    <ChevronDown className="text-[#565e74] shrink-0" size={20} />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-xs md:text-sm text-[#434655] leading-relaxed border-t border-[#f2f4f6] animate-in fade-in duration-150">
                    <p className="mb-4">{faq.answer}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs text-[#565e74]">
                      <span>Was this answer helpful?</span>
                      {!hasFeedback ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleFeedback(faq.id, true)}
                            className="p-1.5 border border-slate-200 rounded hover:bg-emerald-50 hover:text-emerald-600 transition flex items-center gap-1 cursor-pointer"
                          >
                            <ThumbsUp size={14} /> Yes
                          </button>
                          <button
                            onClick={() => handleFeedback(faq.id, false)}
                            className="p-1.5 border border-slate-200 rounded hover:bg-rose-50 hover:text-rose-600 transition flex items-center gap-1 cursor-pointer"
                          >
                            <ThumbsDown size={14} /> No
                          </button>
                        </div>
                      ) : (
                        <span className="text-emerald-600 font-semibold flex items-center gap-1">
                          <Check size={14} /> Thank you for your feedback!
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
