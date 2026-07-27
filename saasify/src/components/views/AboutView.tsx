import React from 'react';
import { NavTab } from '../../types';
import { Shield, Zap, Globe, HeartHandshake, Award } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemo: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onNavigate, onOpenDemo }) => {
  return (
    <div className="pt-20 pb-16">
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 text-center">
        <span className="text-xs font-semibold text-[#004ac6] bg-[#dae2fd]/60 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
          Our Mission
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-[#191c1e] tracking-tight mt-3 mb-4">
          Built for speed. Designed for clarity.
        </h1>
        <p className="text-base md:text-lg text-[#565e74] max-w-2xl mx-auto mb-12 leading-relaxed">
          SaaSify was founded in 2022 to eliminate repetitive operational friction. We believe software engineering and modern product teams should spend time innovating—not maintaining fragile glue scripts.
        </p>

        {/* Core Principles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-5xl mx-auto mb-16">
          <div className="bg-white p-6 rounded-2xl border border-[#e2e8fo] shadow-xs">
            <div className="w-10 h-10 bg-[#dae2fd] text-[#004ac6] rounded-xl flex items-center justify-center mb-4">
              <Zap size={20} />
            </div>
            <h3 className="font-bold text-lg text-[#191c1e] mb-2">Uncompromised Speed</h3>
            <p className="text-xs text-[#565e74] leading-relaxed">
              Every API, dashboard render, and automated trigger is optimized for sub-50ms execution.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e2e8fo] shadow-xs">
            <div className="w-10 h-10 bg-[#dae2fd] text-[#004ac6] rounded-xl flex items-center justify-center mb-4">
              <Shield size={20} />
            </div>
            <h3 className="font-bold text-lg text-[#191c1e] mb-2">Zero-Trust Security</h3>
            <p className="text-xs text-[#565e74] leading-relaxed">
              Enterprise customer data is isolated, encrypted with CMEK keys, and continuously audited.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#e2e8fo] shadow-xs">
            <div className="w-10 h-10 bg-[#dae2fd] text-[#004ac6] rounded-xl flex items-center justify-center mb-4">
              <Globe size={20} />
            </div>
            <h3 className="font-bold text-lg text-[#191c1e] mb-2">Global Redundancy</h3>
            <p className="text-xs text-[#565e74] leading-relaxed">
              Active-active edge instances deployed across North America, Europe, and Asia-Pacific.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
