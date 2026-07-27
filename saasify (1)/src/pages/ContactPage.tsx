import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, Globe, Loader2 } from 'lucide-react';
import { PageTab } from '../types';

interface ContactPageProps {
  onSelectTab: (tab: PageTab) => void;
  onOpenBookDemo: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onSelectTab, onOpenBookDemo }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    category: 'Sales & Enterprise',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
          _subject: `New SaaSify Contact Form Message from ${formData.firstName} ${formData.lastName}`,
          _template: 'table',
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          company: formData.company || 'N/A',
          category: formData.category,
          message: formData.message
        })
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Error submitting form:', err);
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-['Plus_Jakarta_Sans']">
          Get in touch with our team
        </h1>
        <p className="text-lg text-slate-600">
          Have a question about SaaSify, enterprise pricing, or custom integrations? We're here to help.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        
        {/* Contact Information & HQ Bento Cards */}
        <div className="space-y-6">
          
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-lg text-slate-900 font-['Plus_Jakarta_Sans']">
              Direct Contact
            </h3>
            
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-blue-50 text-blue-600 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-xs">Sales Inquiries</div>
                  <a href="mailto:sales@saasify.io" className="text-blue-600 font-bold hover:underline">
                    sales@saasify.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
                  <MessageSquare className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-xs">Technical Support</div>
                  <a href="mailto:support@saasify.io" className="text-blue-600 font-bold hover:underline">
                    support@saasify.io
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="font-semibold text-slate-800 text-xs">Response SLA</div>
                  <div className="text-slate-600 text-xs">&lt; 1 hour for Pro & Enterprise</div>
                </div>
              </div>
            </div>
          </div>

          {/* HQ Card with Graphic Map Preview */}
          <div className="p-6 rounded-2xl bg-slate-900 text-white shadow-md space-y-4">
            <div className="flex items-center gap-2 text-blue-400 font-bold text-xs uppercase tracking-wider">
              <MapPin className="w-4 h-4" />
              Global Headquarters
            </div>
            
            <div>
              <div className="font-extrabold text-lg font-['Plus_Jakarta_Sans']">San Francisco, CA</div>
              <div className="text-xs text-slate-400 mt-1 leading-relaxed">
                500 Market Street, Suite 1200 <br />
                San Francisco, CA 94105, United States
              </div>
            </div>

            {/* Simulated Map Graphic */}
            <div className="h-32 rounded-xl bg-slate-950 border border-slate-800 relative overflow-hidden flex items-center justify-center p-4">
              <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>
              <div className="relative z-10 text-center space-y-1">
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto shadow-lg animate-bounce">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-mono text-slate-300 block">37.789° N, 122.401° W</span>
              </div>
            </div>
          </div>

          <button
            onClick={onOpenBookDemo}
            className="w-full py-3.5 rounded-2xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-sm border border-blue-200 transition-colors flex items-center justify-center gap-2"
          >
            <span>Prefer a live video call? Book Demo</span>
          </button>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
          {isSubmitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
                Message Received!
              </h3>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Thank you for contacting SaaSify. Our enterprise team will respond to <span className="font-semibold text-slate-900">{formData.email}</span> within 2 hours.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="px-6 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800 transition-colors mt-2"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 font-['Plus_Jakarta_Sans']">
                  Send us a message
                </h3>
                <p className="text-xs text-slate-500">
                  Fill out the details below and we'll connect you with the right team.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    First Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Last Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Smith"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Work Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Inquiry Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none bg-white"
                  >
                    <option>Sales & Enterprise Plans</option>
                    <option>Technical & API Integration</option>
                    <option>Partnership & Reseller</option>
                    <option>General Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  How can we help? *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us about your team size, workflow requirements, or integration needs..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full text-sm p-3 border border-slate-300 rounded-xl focus:border-blue-500 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-bold text-sm shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Message...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>

    </div>
  );
};
