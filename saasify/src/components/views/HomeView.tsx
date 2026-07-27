import React, { useState } from 'react';
import { NavTab } from '../../types';
import { ArrowRight, CheckCircle, Zap, Shield, BarChart3, Users, Star, Play, Sparkles } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
  onOpenDemo: () => void;
  onOpenLogin: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenDemo,
  onOpenLogin,
}) => {
  const [teamSeats, setTeamSeats] = useState(25);
  const [hoursSavedPerWeek, setHoursSavedPerWeek] = useState(12);

  // ROI estimation calculation
  const monthlySavingsEstimate = Math.round(teamSeats * hoursSavedPerWeek * 45 * 4);

  return (
    <div className="pt-20 pb-16 space-y-16">
      {/* Hero */}
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12 md:py-20 text-center relative">
        <div className="inline-flex items-center gap-2 bg-[#dae2fd]/60 text-[#004ac6] text-xs font-semibold px-3.5 py-1.5 rounded-full mb-6 border border-[#2563eb]/20">
          <Sparkles size={14} />
          <span>Announcing SaaSify 3.0: Autonomous Workflow Engine</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-[#191c1e] tracking-tight mb-6 leading-tight max-w-4xl mx-auto">
          The operating system for high-growth tech & enterprise teams.
        </h1>

        <p className="text-lg md:text-xl text-[#565e74] max-w-2xl mx-auto mb-8 leading-relaxed">
          SaaSify unifies your workflow automation, real-time analytics, and cloud scalability into a single, high-performance platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onOpenLogin}
            className="w-full sm:w-auto px-8 py-3.5 bg-[#2563eb] text-white font-semibold rounded-lg shadow-md hover:bg-[#1d4ed8] transition cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Start Free Trial</span>
            <ArrowRight size={18} />
          </button>
          <button
            onClick={onOpenDemo}
            className="w-full sm:w-auto px-8 py-3.5 bg-white border border-[#c3c6d7] text-[#191c1e] font-semibold rounded-lg hover:bg-slate-50 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <span>Book Live Demo</span>
          </button>
        </div>

        {/* Feature Preview Card */}
        <div className="mt-12 max-w-5xl mx-auto glass-card rounded-2xl p-2 md:p-4 bg-white shadow-2xl border border-[#e2e8fo]">
          <div className="bg-[#191c1e] rounded-xl overflow-hidden p-4 md:p-6 text-left text-white space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-xs text-slate-400 font-mono ml-2">saasify-core-v3.0.4</span>
              </div>
              <span className="text-xs bg-[#2563eb] text-white font-semibold px-2.5 py-0.5 rounded-full">
                Live Cloud Instance
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 py-2">
              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Global Active Triggers</span>
                <span className="text-2xl font-bold text-white">1,482,920 / sec</span>
                <span className="text-[11px] text-emerald-400 font-semibold mt-1 block">↑ +14.2% vs last hour</span>
              </div>
              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Engine Latency</span>
                <span className="text-2xl font-bold text-white">18.4 ms</span>
                <span className="text-[11px] text-emerald-400 font-semibold mt-1 block">✓ SLA &lt;50ms Guaranteed</span>
              </div>
              <div className="bg-slate-900/80 p-4 rounded-lg border border-slate-800">
                <span className="text-xs text-slate-400 block mb-1">Data Security Status</span>
                <span className="text-2xl font-bold text-emerald-400">SOC2 Verified</span>
                <span className="text-[11px] text-slate-400 mt-1 block">AES-256 Multi-Tenant Shield</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ROI Calculator Section */}
      <section className="bg-white py-16 border-y border-[#e2e8fo]">
        <div className="max-w-[1280px] mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold text-[#004ac6] uppercase tracking-wider font-mono bg-[#dae2fd]/50 px-2.5 py-1 rounded-full">
                Interactive ROI Estimator
              </span>
              <h2 className="text-3xl font-bold text-[#191c1e] mt-3 mb-4">
                Calculate your team's monthly time & cost savings with SaaSify.
              </h2>
              <p className="text-[#565e74] text-sm leading-relaxed mb-6">
                By replacing fragmented tools and manual spreadsheet reporting with SaaSify's trigger-based engine, engineering and operations teams reclaim hundreds of hours every month.
              </p>

              <div className="space-y-6 bg-[#f7f9fb] p-6 rounded-2xl border border-[#e2e8fo]">
                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-[#191c1e]">Active Team Seats:</span>
                    <span className="text-[#2563eb]">{teamSeats} seats</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="150"
                    value={teamSeats}
                    onChange={(e) => setTeamSeats(Number(e.target.value))}
                    className="w-full accent-[#2563eb] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-sm font-semibold mb-2">
                    <span className="text-[#191c1e]">Hours Saved per Member / Week:</span>
                    <span className="text-[#2563eb]">{hoursSavedPerWeek} hrs/week</span>
                  </div>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    value={hoursSavedPerWeek}
                    onChange={(e) => setHoursSavedPerWeek(Number(e.target.value))}
                    className="w-full accent-[#2563eb] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-8 text-center bg-[#f7f9fb] border border-[#e2e8fo]">
              <span className="text-xs font-semibold text-[#565e74] uppercase tracking-wider block mb-2">
                Estimated Monthly Value Unlocked
              </span>
              <div className="text-4xl md:text-5xl font-extrabold text-[#004ac6] mb-2">
                ${monthlySavingsEstimate.toLocaleString()}
                <span className="text-sm font-normal text-[#565e74]">/ mo</span>
              </div>
              <p className="text-xs text-[#565e74] mb-6">
                Based on standard engineering/operations labor rate ($45/hr) across {teamSeats * hoursSavedPerWeek * 4} hours saved per month.
              </p>

              <button
                onClick={() => onNavigate('features')}
                className="w-full py-3 bg-[#2563eb] text-white font-semibold rounded-lg hover:bg-[#1d4ed8] transition cursor-pointer"
              >
                Explore All Features
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
