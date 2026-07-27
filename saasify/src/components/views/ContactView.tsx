import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Sales Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20 pb-16">
      <section className="max-w-[1280px] mx-auto px-4 md:px-6 py-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-semibold text-[#004ac6] bg-[#dae2fd]/60 px-3 py-1 rounded-full uppercase tracking-wider font-mono">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#191c1e] tracking-tight mt-3 mb-4">
            We'd love to hear from you.
          </h1>
          <p className="text-base text-[#565e74]">
            Have a question about SaaSify features, enterprise deployment, or security whitepapers? Drop us a message below.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-[#e2e8fo] shadow-xs space-y-4">
              <h3 className="font-bold text-lg text-[#191c1e]">SaaSify Global HQ</h3>

              <div className="flex items-start gap-3 text-sm text-[#434655]">
                <MapPin className="text-[#2563eb] shrink-0 mt-1" size={18} />
                <span>500 Howard Street, Suite 800<br />San Francisco, CA 94105, USA</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#434655]">
                <Mail className="text-[#2563eb] shrink-0" size={18} />
                <span>support@saasify.io / sales@saasify.io</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-[#434655]">
                <Phone className="text-[#2563eb] shrink-0" size={18} />
                <span>+1 (800) 555-SAAS (7227)</span>
              </div>
            </div>

            <div className="bg-[#dae2fd]/30 p-6 rounded-2xl border border-[#2563eb]/20 text-xs text-[#004ac6] space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm">
                <MessageSquare size={16} /> Live Response SLA
              </div>
              <p>
                Our enterprise architecture support team averages a <strong>12-minute response time</strong> for technical inquiries during global business hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-6 md:p-8 rounded-2xl border border-[#e2e8fo] shadow-md relative">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Jordan Lee"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="jordan@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                    Subject / Topic
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb] bg-white"
                  >
                    <option value="Sales Inquiry">Sales & Pricing Inquiry</option>
                    <option value="Technical Support">Technical Architecture Question</option>
                    <option value="Security Whitepaper">Security Whitepaper / Compliance</option>
                    <option value="Partnership">Partnership & Integration</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How can we assist your team?"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm rounded-lg shadow-md transition cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send size={16} />
                  <span>Send Message</span>
                </button>
              </form>
            ) : (
              <div className="text-center py-12 animate-in fade-in">
                <div className="w-12 h-12 bg-[#dae2fd] text-[#2563eb] rounded-full flex items-center justify-center mx-auto mb-3">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-xl font-bold text-[#191c1e] mb-2">Message Sent!</h3>
                <p className="text-xs text-[#565e74] mb-6">
                  Thank you, <span className="font-semibold">{formData.name}</span>. A SaaSify solution architect will get back to <span className="underline">{formData.email}</span> shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: 'Sales Inquiry', message: '' });
                  }}
                  className="px-4 py-2 bg-[#2563eb] text-white text-xs font-medium rounded-lg"
                >
                  Send Another Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
