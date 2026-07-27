import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight, Calculator } from 'lucide-react';
import { PRICING_TIERS } from '../data/saasifyData';
import { PageTab } from '../types';

interface PricingPageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
}

export const PricingPage: React.FC<PricingPageProps> = ({
  onSelectTab,
  onOpenBookDemo,
  onOpenAuth,
}) => {
  const [isAnnual, setIsAnnual] = useState(true);
  const [taskVolume, setTaskVolume] = useState<number>(50000);

  // Calculate estimated cost comparison
  const calculatedSaaSifyPrice = taskVolume <= 10000 ? 15 : taskVolume <= 50000 ? 63 : 199;
  const legacyPrice = Math.round(taskVolume * 0.0035);
  const monthlySavings = Math.max(0, legacyPrice - calculatedSaaSifyPrice);

  return (
    <div className="space-y-20 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
          Predictable plans for every stage of growth
        </h1>
        <p className="text-lg text-slate-600">
          Transparent pricing with zero hidden task execution fees. Upgrade, downgrade, or cancel anytime.
        </p>

        {/* Monthly / Annual Toggle Switch */}
        <div className="pt-4 flex items-center justify-center gap-3">
          <span className={`text-sm font-bold ${!isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
            Monthly Billing
          </span>

          <button
            onClick={() => setIsAnnual(!isAnnual)}
            id="pricing-billing-toggle"
            className="w-14 h-8 rounded-full bg-blue-600 p-1 transition-colors relative focus:outline-none"
            aria-label="Toggle Annual Billing"
          >
            <div
              className={`w-6 h-6 rounded-full bg-white shadow-md transform transition-transform ${
                isAnnual ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>

          <div className="flex items-center gap-1.5">
            <span className={`text-sm font-bold ${isAnnual ? 'text-slate-900' : 'text-slate-500'}`}>
              Annual Billing
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-700 border border-emerald-200">
              Save 20%
            </span>
          </div>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {PRICING_TIERS.map((tier) => {
          const price = isAnnual ? tier.annualPrice : tier.monthlyPrice;

          return (
            <div
              key={tier.id}
              className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-200 relative ${
                tier.popular
                  ? 'bg-slate-900 text-white shadow-2xl border-2 border-blue-500 ring-4 ring-blue-500/20'
                  : 'bg-white text-slate-900 border border-slate-200 shadow-sm hover:shadow-md'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-blue-600 text-white text-xs font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" /> Most Popular Tier
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className={`text-2xl font-extrabold font-['Plus_Jakarta_Sans'] ${tier.popular ? 'text-white' : 'text-slate-900'}`}>
                    {tier.name}
                  </h3>
                  <p className={`text-xs mt-1 leading-relaxed ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                    {tier.tagline}
                  </p>
                </div>

                <div className="border-b border-slate-200/20 pb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl sm:text-5xl font-extrabold font-['Plus_Jakarta_Sans']">
                      ${price}
                    </span>
                    <span className={`text-sm font-semibold ${tier.popular ? 'text-slate-400' : 'text-slate-500'}`}>
                      / month
                    </span>
                  </div>
                  <span className={`text-xs font-mono block mt-1 ${tier.popular ? 'text-blue-400' : 'text-blue-600'}`}>
                    {tier.taskLimit} • {isAnnual ? 'Billed annually' : 'Billed monthly'}
                  </span>
                </div>

                <ul className="space-y-3 text-sm">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <Check className={`w-4 h-4 shrink-0 mt-0.5 ${tier.popular ? 'text-emerald-400' : 'text-blue-600'}`} />
                      <span className={tier.popular ? 'text-slate-300' : 'text-slate-700'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => tier.id === 'enterprise' ? onOpenBookDemo() : onOpenAuth('signup')}
                  className={`w-full py-3.5 rounded-xl font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2 ${
                    tier.popular
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/30'
                      : 'bg-slate-900 hover:bg-slate-800 text-white'
                  }`}
                >
                  <span>{tier.ctaText}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Task Cost Calculator */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-xl space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600/30 text-blue-400 rounded-xl border border-blue-500/30">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-bold font-['Plus_Jakarta_Sans']">
              ROI & Task Cost Calculator
            </h3>
            <p className="text-xs text-slate-400">
              Estimate your monthly savings compared to traditional per-task legacy pricing
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center pt-2">
          
          {/* Slider Control */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300">
                Monthly Task Volume
              </label>
              <span className="text-xl font-extrabold text-blue-400 font-mono">
                {taskVolume.toLocaleString()} tasks/mo
              </span>
            </div>

            <input
              type="range"
              min="5000"
              max="200000"
              step="5000"
              value={taskVolume}
              onChange={(e) => setTaskVolume(Number(e.target.value))}
              id="task-volume-slider"
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />

            <div className="flex justify-between text-[11px] text-slate-500 font-mono">
              <span>5,000 tasks</span>
              <span>100,000 tasks</span>
              <span>200,000 tasks</span>
            </div>
          </div>

          {/* Savings Calculation Box */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-3 text-center md:text-left">
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Estimated Monthly Cost Savings
            </div>
            <div className="text-4xl font-extrabold text-emerald-400 font-['Plus_Jakarta_Sans']">
              ${monthlySavings.toLocaleString()} / mo
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Based on ${calculatedSaaSifyPrice}/mo SaaSify tier vs. ~${legacyPrice}/mo on legacy metering.
            </p>
          </div>

        </div>
      </div>

      {/* Feature Comparison Matrix Table */}
      <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs space-y-6">
        <h3 className="text-2xl font-bold text-slate-900 font-['Plus_Jakarta_Sans']">
          Detailed Feature Comparison
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-bold uppercase text-slate-500">
                <th className="py-3 px-4">Feature</th>
                <th className="py-3 px-4">Starter</th>
                <th className="py-3 px-4 text-blue-600">Pro</th>
                <th className="py-3 px-4">Enterprise</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Active Workflows</td>
                <td className="py-3 px-4">10 Workflows</td>
                <td className="py-3 px-4 font-bold text-blue-600">Unlimited</td>
                <td className="py-3 px-4">Unlimited</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Sync Frequency</td>
                <td className="py-3 px-4">15 mins</td>
                <td className="py-3 px-4 font-bold text-blue-600">Real-Time (&lt;1s)</td>
                <td className="py-3 px-4">Instant Edge Sync</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">Gemini AI Transformations</td>
                <td className="py-3 px-4 text-slate-400">Basic</td>
                <td className="py-3 px-4 font-bold text-blue-600">Full Access</td>
                <td className="py-3 px-4">Custom AI Fine-Tuning</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">SLA Guarantee</td>
                <td className="py-3 px-4">99.9%</td>
                <td className="py-3 px-4 font-bold text-blue-600">99.95%</td>
                <td className="py-3 px-4">99.99% Custom SLA</td>
              </tr>
              <tr>
                <td className="py-3 px-4 font-semibold text-slate-900">SSO & SAML 2.0</td>
                <td className="py-3 px-4 text-slate-400">—</td>
                <td className="py-3 px-4 text-slate-400">—</td>
                <td className="py-3 px-4 font-bold text-slate-900">Included</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
