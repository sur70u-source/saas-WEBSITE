import React, { useState } from 'react';
import { X, CheckCircle2, Calendar, Clock, Building, Users, Sparkles, ArrowRight } from 'lucide-react';
import { DemoBookingData } from '../types';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookDemoModal: React.FC<BookDemoModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<DemoBookingData>({
    fullName: '',
    email: '',
    companyName: '',
    teamSize: '10-50',
    interest: 'Workflow Automation & Analytics',
    preferredDate: '2026-08-05',
    preferredTime: '10:00 AM EST',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 md:p-8 shadow-2xl border border-[#e2e8fo] relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background glow accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-[#2563eb]/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        <button
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 text-[#565e74] hover:text-[#191c1e] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 bg-[#dae2fd]/60 text-[#004ac6] text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                <Sparkles size={14} /> VIP Product Tour
              </span>
              <h3 className="text-2xl font-bold text-[#191c1e]">
                Schedule a SaaSify Demo
              </h3>
              <p className="text-sm text-[#565e74] mt-1">
                See how SaaSify accelerates operations and scales enterprise infrastructure for teams like yours.
              </p>
            </div>

            {/* Step indicator */}
            <div className="flex items-center gap-2 mb-6">
              <div
                onClick={() => setStep(1)}
                className={`flex-1 h-1.5 rounded-full cursor-pointer transition-all ${
                  step >= 1 ? 'bg-[#2563eb]' : 'bg-slate-200'
                }`}
              />
              <div
                onClick={() => setStep(2)}
                className={`flex-1 h-1.5 rounded-full cursor-pointer transition-all ${
                  step >= 2 ? 'bg-[#2563eb]' : 'bg-slate-200'
                }`}
              />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {step === 1 ? (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
                  <div>
                    <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Alex Taylor"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] focus:border-transparent transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building size={16} className="absolute left-3 top-3 text-[#565e74]" />
                        <input
                          type="text"
                          placeholder="Acme Inc."
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                        Team Size
                      </label>
                      <div className="relative">
                        <Users size={16} className="absolute left-3 top-3 text-[#565e74]" />
                        <select
                          value={formData.teamSize}
                          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white"
                        >
                          <option value="1-10">1-10 seats</option>
                          <option value="10-50">10-50 seats</option>
                          <option value="50-250">50-250 seats</option>
                          <option value="250+">250+ Enterprise</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (formData.fullName && formData.email) {
                        setStep(2);
                      } else {
                        alert('Please enter your name and email to proceed.');
                      }
                    }}
                    className="w-full mt-2 py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium rounded-lg shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Next: Select Slot & Topic</span>
                    <ArrowRight size={18} />
                  </button>
                </div>
              ) : (
                <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-200">
                  <div>
                    <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                      Primary Interest
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white"
                    >
                      <option value="Workflow Automation & Analytics">Workflow Automation & Analytics</option>
                      <option value="Cloud Scalability & Edge Architecture">Cloud Scalability & Edge Architecture</option>
                      <option value="Enterprise Security & Compliance Whitepaper">Enterprise Security & Compliance</option>
                      <option value="API Stack Integration">API Stack Integration (Slack, GitHub, AWS)</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                        Preferred Date
                      </label>
                      <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-[#565e74]" />
                        <input
                          type="date"
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                        Preferred Time
                      </label>
                      <div className="relative">
                        <Clock size={16} className="absolute left-3 top-3 text-[#565e74]" />
                        <select
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white"
                        >
                          <option value="10:00 AM EST">10:00 AM EST</option>
                          <option value="01:30 PM EST">01:30 PM EST</option>
                          <option value="04:00 PM EST">04:00 PM EST</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#f2f4f6] p-3 rounded-lg text-xs text-[#565e74] flex gap-2 items-start">
                    <Sparkles size={16} className="text-[#2563eb] shrink-0 mt-0.5" />
                    <p>
                      You will be paired with a Senior SaaSify Solutions Engineer. Calendar invite & Google Meet link will be dispatched immediately.
                    </p>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="w-1/3 py-2.5 text-sm font-medium border border-[#c3c6d7] hover:bg-slate-50 text-[#191c1e] rounded-lg transition"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      className="w-2/3 py-2.5 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm rounded-lg shadow-md transition cursor-pointer"
                    >
                      Confirm Demo Schedule
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        ) : (
          <div className="text-center py-6 animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 bg-[#dae2fd] text-[#2563eb] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 size={36} />
            </div>
            <h3 className="text-2xl font-bold text-[#191c1e] mb-2">
              Demo Confirmed!
            </h3>
            <p className="text-sm text-[#565e74] max-w-sm mx-auto mb-6">
              Thank you, <span className="font-semibold text-[#191c1e]">{formData.fullName}</span>. We sent a calendar invitation for{' '}
              <span className="font-semibold text-[#2563eb]">{formData.preferredDate} at {formData.preferredTime}</span> to <span className="underline">{formData.email}</span>.
            </p>

            <div className="bg-[#f7f9fb] border border-[#e2e8fo] rounded-xl p-4 text-left text-xs text-[#434655] space-y-2 mb-6">
              <div className="flex justify-between">
                <span className="font-medium text-[#191c1e]">Topic:</span>
                <span>{formData.interest}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-[#191c1e]">Team Size:</span>
                <span>{formData.teamSize}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-[#191c1e]">Host:</span>
                <span>SaaSify Enterprise Architecture Team</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="px-6 py-2.5 bg-[#2563eb] text-white font-medium text-sm rounded-lg hover:bg-[#1d4ed8] transition cursor-pointer"
            >
              Done & Return to App
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
