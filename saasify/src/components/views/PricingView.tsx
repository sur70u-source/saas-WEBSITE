import React, { useState } from 'react';
import { Check, Sparkles, HelpCircle, ArrowRight } from 'lucide-react';
import { NavTab } from '../../types';

interface PricingViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  onNavigate,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [annualBilling, setAnnualBilling] = useState(true);
  const [seats, setSeats] = useState(15);

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 text-center">
        <span className="text-xs font-semibold text-[#004ac6] bg-[#dae2fd]/60 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
          Transparent Pricing
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#191c1e] tracking-tight mt-3 mb-4">
          Simple plans built for teams of any size.
        </h1>
        <p className="text-base md:text-lg text-[#565e74] max-w-xl mx-auto mb-8">
          Start with our 14-day free trial. Upgrade or adjust seat capacity at any time without hidden migration fees.
        </p>

        {/* Annual / Monthly Billing Toggle */}
        <div className="inline-flex items-center bg-white p-1.5 rounded-full border border-[#c3c6d7] shadow-xs mb-12">
          <button
            onClick={() => setAnnualBilling(false)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
              !annualBilling ? 'bg-[#2563eb] text-white shadow-xs' : 'text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setAnnualBilling(true)}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              annualBilling ? 'bg-[#2563eb] text-white shadow-xs' : 'text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            <span>Annual Billing</span>
            <span className="bg-[#dae2fd] text-[#004ac6] text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              Save 20%
            </span>
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-6xl mx-auto">
          {/* Starter Plan */}
          <div className="bg-white border border-[#e2e8fo] rounded-2xl p-6 md:p-8 shadow-xs hover:border-[#2563eb] transition-all flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#191c1e] mb-1">Starter</h3>
              <p className="text-xs text-[#565e74] mb-6">For small teams getting started with automation.</p>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-[#191c1e]">
                  ${annualBilling ? '24' : '29'}
                </span>
                <span className="text-xs text-[#565e74]"> / user / month</span>
              </div>

              <ul className="space-y-3 text-xs text-[#434655] mb-8">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Up to 10 active team seats</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>10,000 automated triggers / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Standard Slack & Email integrations</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>99.9% Uptime SLA</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenLogin}
              className="w-full py-2.5 border border-[#2563eb] text-[#2563eb] font-semibold text-xs rounded-lg hover:bg-[#2563eb] hover:text-white transition cursor-pointer"
            >
              Start Free Trial
            </button>
          </div>

          {/* Pro Plan */}
          <div className="bg-white border-2 border-[#2563eb] rounded-2xl p-6 md:p-8 shadow-xl relative flex flex-col justify-between transform md:-translate-y-2">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#2563eb] text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Most Popular
            </div>

            <div>
              <h3 className="text-xl font-bold text-[#191c1e] mb-1">Professional</h3>
              <p className="text-xs text-[#565e74] mb-6">Designed for scaling teams requiring high throughput.</p>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-[#191c1e]">
                  ${annualBilling ? '64' : '79'}
                </span>
                <span className="text-xs text-[#565e74]"> / user / month</span>
              </div>

              <ul className="space-y-3 text-xs text-[#434655] mb-8">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Unlimited team seats</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>500,000 automated triggers / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Full API & Webhook suite (GitHub, AWS, Jira)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Real-time collaboration spaces</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Priority 24/7 Support</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenLogin}
              className="w-full py-2.5 bg-[#2563eb] text-white font-semibold text-xs rounded-lg hover:bg-[#1d4ed8] shadow-md transition cursor-pointer"
            >
              Get Started with Pro
            </button>
          </div>

          {/* Enterprise Plan */}
          <div className="bg-white border border-[#e2e8fo] rounded-2xl p-6 md:p-8 shadow-xs hover:border-[#2563eb] transition-all flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-[#191c1e] mb-1">Enterprise</h3>
              <p className="text-xs text-[#565e74] mb-6">Custom architecture, CMEK keys, and SOC2 SLAs.</p>

              <div className="mb-6">
                <span className="text-4xl font-extrabold text-[#191c1e]">Custom</span>
              </div>

              <ul className="space-y-3 text-xs text-[#434655] mb-8">
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Unlimited triggers & custom latency SLAs</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Dedicated Customer Success Manager</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>Okta / SAML SSO & SCIM provisioning</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check size={16} className="text-[#2563eb]" />
                  <span>SOC2 Type II & Security Whitepaper SLA</span>
                </li>
              </ul>
            </div>

            <button
              onClick={onOpenDemo}
              className="w-full py-2.5 border border-[#c3c6d7] text-[#191c1e] font-semibold text-xs rounded-lg hover:bg-slate-100 transition cursor-pointer"
            >
              Schedule Enterprise Review
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
