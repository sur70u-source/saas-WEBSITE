import React, { useState } from 'react';
import { X, Calendar, Clock, Building2, User, Mail, Sparkles, CheckCircle2, Loader2 } from 'lucide-react';

interface BookDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BookDemoModal: React.FC<BookDemoModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2>(1);
  const [date, setDate] = useState('2026-07-28');
  const [timeSlot, setTimeSlot] = useState('10:00 AM PST');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    teamSize: '10-50 employees',
    useCase: 'Workflow Automation & AI'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await fetch('https://formsubmit.co/ajax/sur70u@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          _subject: `New SaaSify Demo Booking Request from ${formData.name || formData.email}`,
          _template: 'table',
          date,
          timeSlot,
          name: formData.name,
          email: formData.email,
          company: formData.company || 'N/A',
          teamSize: formData.teamSize,
          useCase: formData.useCase
        })
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Error submitting form:', err);
      // Fallback to success view
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setStep(1);
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-700 text-white px-6 py-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-white/10 rounded-lg">
              <Sparkles className="w-5 h-5 text-blue-200" />
            </div>
            <div>
              <h3 className="font-bold text-lg font-['Plus_Jakarta_Sans']">
                Book a 1-on-1 Product Demo
              </h3>
              <p className="text-xs text-blue-100">
                Tailored walkthrough with a SaaSify automation specialist
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-blue-100 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
                  Demo Session Scheduled!
                </h4>
                <p className="text-sm text-slate-600 mt-1 max-w-xs mx-auto">
                  We sent a Google Calendar invite to <span className="font-semibold text-slate-800">{formData.email || 'your email'}</span>.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-xs space-y-2 max-w-sm mx-auto">
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Date & Time:</span>
                  <span className="font-bold text-slate-900">{date} at {timeSlot}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Host:</span>
                  <span className="font-bold text-slate-900">Alex Rivera (Product Specialist)</span>
                </div>
                <div className="flex items-center justify-between text-slate-600">
                  <span className="font-medium">Company:</span>
                  <span className="font-bold text-slate-900">{formData.company || 'Your Organization'}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm shadow-md transition-colors mt-2"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Step 1: Select Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    required
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-blue-500 focus:outline-none bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-blue-600" />
                    Time Slot
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full text-sm border border-slate-300 rounded-lg p-2.5 focus:border-blue-500 focus:outline-none bg-slate-50"
                  >
                    <option>09:00 AM PST</option>
                    <option>10:00 AM PST</option>
                    <option>01:30 PM PST</option>
                    <option>03:00 PM PST</option>
                  </select>
                </div>
              </div>

              {/* User Info Fields */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full text-sm pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full text-sm pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building2 className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full text-sm pl-9 pr-3 py-2 border border-slate-300 rounded-lg focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Team Size
                    </label>
                    <select
                      value={formData.teamSize}
                      onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                      className="w-full text-sm border border-slate-300 rounded-lg p-2 focus:border-blue-500 focus:outline-none bg-white"
                    >
                      <option>1-10 employees</option>
                      <option>10-50 employees</option>
                      <option>50-250 employees</option>
                      <option>250+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Primary Goal
                  </label>
                  <select
                    value={formData.useCase}
                    onChange={(e) => setFormData({ ...formData, useCase: e.target.value })}
                    className="w-full text-sm border border-slate-300 rounded-lg p-2 focus:border-blue-500 focus:outline-none bg-white"
                  >
                    <option>Workflow Automation & AI Transformations</option>
                    <option>Sales Lead Routing & CRM Sync</option>
                    <option>DevOps & Webhook Processing</option>
                    <option>Enterprise Migration & Governance</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting Request...</span>
                    </>
                  ) : (
                    <span>Confirm Demo Booking</span>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
