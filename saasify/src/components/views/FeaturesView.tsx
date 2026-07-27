import React, { useState } from 'react';
import {
  Zap,
  Layers,
  Shield,
  CheckCircle2,
  ArrowRight,
  MessageSquare,
  Code2,
  MessagesSquare,
  Cloud,
  Database,
  LayoutGrid,
  Search,
  Check,
  Play,
  Sliders
} from 'lucide-react';
import { IntegrationTool } from '../../types';

interface FeaturesViewProps {
  onOpenWhitepaper: () => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

const INTEGRATION_TOOLS: IntegrationTool[] = [
  { id: 'slack', name: 'Slack', category: 'Communication', iconName: 'chat', description: 'Instant alert triggers & automated channel updates' },
  { id: 'github', name: 'GitHub', category: 'Development', iconName: 'code', description: 'CI/CD pipeline hooks and code PR tracking' },
  { id: 'teams', name: 'MS Teams', category: 'Communication', iconName: 'forum', description: 'Sync team notifications and task assignments' },
  { id: 'aws', name: 'AWS Cloud', category: 'Cloud', iconName: 'cloud', description: 'Direct telemetry ingestion & serverless deployment' },
  { id: 'postgres', name: 'PostgreSQL', category: 'Cloud', iconName: 'storage', description: 'Real-time database sync and row-level security' },
  { id: 'jira', name: 'Jira / Boards', category: 'Productivity', iconName: 'dashboard', description: 'Automated sprint backlog and status updates' },
];

export const FeaturesView: React.FC<FeaturesViewProps> = ({
  onOpenWhitepaper,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeWorkflowDemo, setActiveWorkflowDemo] = useState(false);
  const [simulatedAutomationProgress, setSimulatedAutomationProgress] = useState(78);

  const filteredIntegrations = INTEGRATION_TOOLS.filter((tool) => {
    const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 pb-16">
      {/* Feature Hero */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-16 text-center">
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#191c1e] tracking-tight mb-4 leading-tight">
          Powerful features for<br />modern teams.
        </h1>
        <p className="text-lg md:text-xl text-[#565e74] max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
          Everything you need to scale your operations, secure your data, and streamline your workflow. Built for speed, designed for clarity.
        </p>

        {/* Quick Quick interactive metrics pill */}
        <div className="inline-flex items-center gap-3 bg-white border border-[#e2e8fo] rounded-full px-4 py-2 shadow-xs text-xs md:text-sm text-[#434655]">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563eb] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563eb]"></span>
          </span>
          <span className="font-semibold text-[#191c1e]">Active Engine:</span> 2.4M automated triggers executed today across 12,000+ workspaces.
        </div>
      </section>

      {/* Detailed Features */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-8 space-y-20 md:space-y-28">
        {/* Efficiency (Image Right) */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-[#dae2fd]/40 px-3 py-1 rounded-full">
              <Zap className="text-[#004ac6] w-4 h-4" />
              <span className="text-xs font-semibold text-[#004ac6] tracking-wider uppercase font-mono">
                Efficiency
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#191c1e] tracking-tight">
              Accelerate your workflow.
            </h2>
            <p className="text-base text-[#565e74] leading-relaxed">
              Reduce manual tasks with our intelligent automation engine. Connect your favorite tools and let SaaSify handle the heavy lifting while you focus on strategic growth.
            </p>

            <ul className="space-y-2.5 mt-4 text-sm text-[#434655]">
              <li className="flex items-start">
                <CheckCircle2 className="text-[#004ac6] mr-2 w-5 h-5 shrink-0 mt-0.5" />
                <span>Automated reporting and analytics.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-[#004ac6] mr-2 w-5 h-5 shrink-0 mt-0.5" />
                <span>Custom trigger-based workflows.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="text-[#004ac6] mr-2 w-5 h-5 shrink-0 mt-0.5" />
                <span>Real-time collaboration spaces.</span>
              </li>
            </ul>

            <div className="pt-2">
              <button
                onClick={() => setActiveWorkflowDemo(!activeWorkflowDemo)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563eb] bg-[#f2f4f6] hover:bg-[#dae2fd]/60 px-3.5 py-2 rounded-lg transition cursor-pointer border border-[#c3c6d7]/40"
              >
                <Sliders size={14} />
                <span>{activeWorkflowDemo ? 'Hide Workflow Simulator' : 'Test Automation Trigger'}</span>
              </button>

              {activeWorkflowDemo && (
                <div className="mt-4 p-4 bg-white border border-[#2563eb]/30 rounded-xl shadow-md text-xs space-y-3 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-[#191c1e]">Simulated Automation Flow:</span>
                    <span className="text-[#2563eb] font-bold">Progress: {simulatedAutomationProgress}%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#2563eb] h-full transition-all duration-300"
                      style={{ width: `${simulatedAutomationProgress}%` }}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setSimulatedAutomationProgress(Math.min(100, simulatedAutomationProgress + 10))}
                      className="px-2.5 py-1 bg-[#2563eb] text-white rounded font-medium hover:bg-[#1d4ed8]"
                    >
                      Step +10%
                    </button>
                    <button
                      onClick={() => setSimulatedAutomationProgress(0)}
                      className="px-2.5 py-1 border border-slate-300 rounded font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="glass-card rounded-2xl overflow-hidden aspect-[4/3] relative group shadow-lg border border-[#e2e8fo]">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                alt="SaaSify Workflow Automation Dashboard"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrph17lY5F5udq55i6jtRyjEa2-rO0aFIQ25WCzEIyWo-WsX_1pYvc1mtIkdVPYyC_g3h8UaYdi6nC9dFp0a3_vxC_vHfVFPErgCXbMU-y0pmZOsiXOObgynM4L8jCHyR0Eb4FLT5K-xkN-pQhtniVzvTgB-TykelSW1DH5j1aZ-JpvBvlJnIHYmQaU_3e8Ip_YNkPeI0uR3_pnb5zy1E5kiYhzFYadjMGNj1jhx-v59hIw-JN09C9fqOwI1fUGSqCNQhQ9MEyxk8"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-xs text-white bg-slate-900/80 px-3 py-1.5 rounded-lg backdrop-blur-md">
                  Dashboard Analytics & Workflow Automation Preview
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scalability (Image Left) */}
        <div className="flex flex-col md:flex-row-reverse items-center gap-8 md:gap-16">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-[#dae2fd]/40 px-3 py-1 rounded-full">
              <Layers className="text-[#004ac6] w-4 h-4" />
              <span className="text-xs font-semibold text-[#004ac6] tracking-wider uppercase font-mono">
                Scalability
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#191c1e] tracking-tight">
              Built to grow with you.
            </h2>
            <p className="text-base text-[#565e74] leading-relaxed">
              Our cloud-native architecture ensures your performance remains stellar whether you have ten users or ten thousand. Scale resources dynamically without downtime.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="border border-[#c3c6d7]/50 rounded-xl p-4 bg-white shadow-xs hover:border-[#2563eb] transition-colors">
                <span className="text-2xl font-bold text-[#004ac6] block mb-1">
                  99.99%
                </span>
                <span className="text-xs font-medium text-[#565e74]">Uptime SLA</span>
              </div>
              <div className="border border-[#c3c6d7]/50 rounded-xl p-4 bg-white shadow-xs hover:border-[#2563eb] transition-colors">
                <span className="text-2xl font-bold text-[#004ac6] block mb-1">
                  &lt;50ms
                </span>
                <span className="text-xs font-medium text-[#565e74]">Global Latency</span>
              </div>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="glass-card rounded-2xl overflow-hidden aspect-[4/3] relative group shadow-lg border border-[#e2e8fo]">
              <img
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                alt="Cloud Infrastructure & Scalable Nodes"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT-fLAsAr1SFwsKCWS54O1P6F13YF6MdzzTmqfy5p2fMbfX7Xyl3R5mPGrzhTYwVdXQdhVPArVB4NLk0jZrOdFMm31HNrTvvCV6RKJ5daUAG5KopewJFDbk0yGULM03W8EK8yb54rL7lrTFIPUm7U0pOyalNSW-zIIh4-fXEoSY0XL_LI1Lhi754d2pDcW1wAqP-37tUT3X1a7-Xbwd1D5B0KGPIvsk0mZI7bFpp_LAERIc320D2Xgc-h9KSw3NYGr5gG0FzTdvUA"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-xs text-white bg-slate-900/80 px-3 py-1.5 rounded-lg backdrop-blur-md">
                  Distributed Multi-Region Node Topology
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Security (Image Right) */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-16">
          <div className="flex-1 space-y-4">
            <div className="inline-flex items-center space-x-2 bg-[#dae2fd]/40 px-3 py-1 rounded-full">
              <Shield className="text-[#004ac6] w-4 h-4" />
              <span className="text-xs font-semibold text-[#004ac6] tracking-wider uppercase font-mono">
                Security
              </span>
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-[#191c1e] tracking-tight">
              Enterprise-grade protection.
            </h2>
            <p className="text-base text-[#565e74] leading-relaxed">
              Your data's security is our foundational priority. We employ end-to-end encryption, regular third-party audits, and strict compliance measures to keep your information safe.
            </p>

            <div className="pt-2">
              <button
                onClick={onOpenWhitepaper}
                className="inline-flex items-center text-[#004ac6] font-semibold text-sm hover:underline cursor-pointer group"
              >
                <span>View our Security Whitepaper</span>
                <ArrowRight className="ml-1.5 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="flex-1 w-full">
            <div className="glass-card rounded-2xl overflow-hidden aspect-[4/3] relative p-8 flex items-center justify-center bg-[#f7f9fb] border border-[#e2e8fo]">
              {/* Abstract Security Graphic */}
              <div className="relative w-48 h-48 flex items-center justify-center">
                <div className="absolute inset-0 border-4 border-[#2563eb]/20 rounded-full animate-spin [animation-duration:12s]"></div>
                <div className="absolute inset-4 border-4 border-[#2563eb]/40 border-t-[#2563eb] rounded-full animate-spin [animation-duration:5s] [animation-direction:reverse]"></div>
                <div className="relative z-10 w-20 h-20 bg-white rounded-full border border-[#2563eb]/30 shadow-md flex items-center justify-center">
                  <span className="material-symbols-outlined text-[48px] text-[#2563eb]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    lock
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integration Grid Section */}
      <section className="bg-[#f2f4f6] py-16 md:py-20 border-y border-[#c3c6d7]/30 my-16">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-[#191c1e] mb-2">
              Integrates with your existing stack
            </h3>
            <p className="text-sm md:text-base text-[#565e74]">
              Connect SaaSify seamlessly with the tools your team already uses every day.
            </p>
          </div>

          {/* Integration Tool Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-center">
            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <MessageSquare size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">Slack</span>
              <span className="text-[10px] text-[#565e74]">Real-time alerts</span>
            </div>

            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <Code2 size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">GitHub</span>
              <span className="text-[10px] text-[#565e74]">CI/CD Sync</span>
            </div>

            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <MessagesSquare size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">MS Teams</span>
              <span className="text-[10px] text-[#565e74]">Channel Bot</span>
            </div>

            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <Cloud size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">AWS Cloud</span>
              <span className="text-[10px] text-[#565e74]">Lambda Hooks</span>
            </div>

            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <Database size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">PostgreSQL</span>
              <span className="text-[10px] text-[#565e74]">Direct DB Engine</span>
            </div>

            <div className="w-full bg-white rounded-xl shadow-xs border border-[#c3c6d7]/40 p-5 text-center hover:scale-105 hover:border-[#2563eb] transition-all cursor-pointer group">
              <div className="w-12 h-12 bg-[#dae2fd]/40 text-[#004ac6] rounded-xl flex items-center justify-center mx-auto mb-2 group-hover:bg-[#2563eb] group-hover:text-white transition-colors">
                <LayoutGrid size={24} />
              </div>
              <span className="font-semibold text-xs text-[#191c1e] block">Jira</span>
              <span className="text-[10px] text-[#565e74]">Task Sync</span>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 text-center">
        <div className="glass-card rounded-2xl p-8 md:p-16 bg-white relative overflow-hidden border border-[#e2e8fo]">
          {/* Decorative background gradients */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#2563eb]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#dae2fd]/40 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

          <h2 className="text-2xl md:text-4xl font-bold text-[#191c1e] mb-4 relative z-10 tracking-tight">
            Ready to transform your operations?
          </h2>
          <p className="text-base text-[#565e74] mb-8 max-w-xl mx-auto relative z-10 leading-relaxed">
            Join thousands of high-performing teams already using SaaSify to scale faster and smarter.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <button
              onClick={onOpenLogin}
              className="w-full sm:w-auto bg-[#2563eb] text-white border border-[#2563eb]/20 rounded-md font-semibold text-sm px-6 py-3 shadow-[0_2px_4px_rgba(37,99,235,0.2)] hover:bg-[#1d4ed8] transition-colors cursor-pointer"
            >
              Start Free Trial
            </button>
            <button
              onClick={onOpenDemo}
              className="w-full sm:w-auto bg-transparent text-[#565e74] border border-[#c3c6d7] rounded-md font-semibold text-sm px-6 py-3 hover:bg-[#e0e3e5]/50 hover:text-[#004ac6] transition-colors cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
