import React, { useState } from 'react';
import { X, ShieldCheck, FileText, Lock, CheckCircle, Download, ExternalLink, KeyRound, Server } from 'lucide-react';

interface SecurityWhitepaperModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityWhitepaperModal: React.FC<SecurityWhitepaperModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'encryption' | 'compliance' | 'infrastructure'>('overview');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-3xl w-full p-6 md:p-8 shadow-2xl border border-[#e2e8fo] max-h-[90vh] flex flex-col relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#565e74] hover:text-[#191c1e] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 bg-[#dae2fd] text-[#004ac6] rounded-xl">
            <ShieldCheck size={28} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase font-bold tracking-wider text-[#004ac6] bg-[#dae2fd]/60 px-2 py-0.5 rounded-full">
                Security & Trust Whitepaper
              </span>
              <span className="text-xs text-[#565e74]">v2024.3</span>
            </div>
            <h3 className="text-2xl font-bold text-[#191c1e]">
              Enterprise-Grade Protection Architecture
            </h3>
          </div>
        </div>

        {/* Sub Tabs */}
        <div className="flex border-b border-[#e2e8fo] space-x-4 mb-4 text-sm font-medium">
          <button
            onClick={() => setActiveTab('overview')}
            className={`pb-2.5 px-1 border-b-2 transition cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#2563eb] text-[#2563eb] font-semibold'
                : 'border-transparent text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('encryption')}
            className={`pb-2.5 px-1 border-b-2 transition cursor-pointer ${
              activeTab === 'encryption'
                ? 'border-[#2563eb] text-[#2563eb] font-semibold'
                : 'border-transparent text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            Encryption & Key Mgmt
          </button>
          <button
            onClick={() => setActiveTab('compliance')}
            className={`pb-2.5 px-1 border-b-2 transition cursor-pointer ${
              activeTab === 'compliance'
                ? 'border-[#2563eb] text-[#2563eb] font-semibold'
                : 'border-transparent text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            Certifications (SOC2 & ISO)
          </button>
          <button
            onClick={() => setActiveTab('infrastructure')}
            className={`pb-2.5 px-1 border-b-2 transition cursor-pointer ${
              activeTab === 'infrastructure'
                ? 'border-[#2563eb] text-[#2563eb] font-semibold'
                : 'border-transparent text-[#565e74] hover:text-[#191c1e]'
            }`}
          >
            Zero-Trust Infra
          </button>
        </div>

        {/* Content body */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-4 text-sm text-[#434655]">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <p className="leading-relaxed">
                At SaaSify, security is not an afterthought or add-on feature—it is the foundational core of our multi-tenant architecture. Every database read/write operation is governed by cryptographically verified zero-trust authorization barriers.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 bg-[#f7f9fb] border border-[#e2e8fo] rounded-xl flex items-start gap-3">
                  <Lock className="text-[#2563eb] shrink-0 mt-0.5" size={20} />
                  <div>
                    <h5 className="font-semibold text-[#191c1e]">End-to-End AES-256</h5>
                    <p className="text-xs text-[#565e74] mt-0.5">
                      Data in transit is encrypted using TLS 1.3; data at rest utilizes FIPS 140-2 validated AES-256 keys.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#f7f9fb] border border-[#e2e8fo] rounded-xl flex items-start gap-3">
                  <CheckCircle className="text-[#2563eb] shrink-0 mt-0.5" size={20} />
                  <div>
                    <h5 className="font-semibold text-[#191c1e]">SOC 2 Type II Certified</h5>
                    <p className="text-xs text-[#565e74] mt-0.5">
                      Independently audited by top-tier third party firms covering Security, Availability, and Confidentiality.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#f7f9fb] border border-[#e2e8fo] rounded-xl flex items-start gap-3">
                  <KeyRound className="text-[#2563eb] shrink-0 mt-0.5" size={20} />
                  <div>
                    <h5 className="font-semibold text-[#191c1e]">SAML 2.0 & Okta SSO</h5>
                    <p className="text-xs text-[#565e74] mt-0.5">
                      Enforce enterprise domain single sign-on with SCIM user provisioning and role-based access control.
                    </p>
                  </div>
                </div>

                <div className="p-3.5 bg-[#f7f9fb] border border-[#e2e8fo] rounded-xl flex items-start gap-3">
                  <Server className="text-[#2563eb] shrink-0 mt-0.5" size={20} />
                  <div>
                    <h5 className="font-semibold text-[#191c1e]">Continuous Vulnerability Auditing</h5>
                    <p className="text-xs text-[#565e74] mt-0.5">
                      Automated daily dynamic application security testing (DAST) and biannual manual penetration tests.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'encryption' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-[#191c1e]">Cryptographic Key Management</h4>
              <p className="leading-relaxed">
                SaaSify employs dedicated Hardware Security Modules (HSMs) for customer key isolation. Customers on our Enterprise tier can choose Customer-Managed Encryption Keys (CMEK), allowing instant key revocation at any time.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-xs text-[#434655]">
                <li>Transit Protocol: Mandatory TLS 1.3 with Perfect Forward Secrecy (PFS).</li>
                <li>At Rest Storage: AES-256 key rotation automated every 90 days.</li>
                <li>Database Column Level Encryption for Sensitive Operational Fields.</li>
              </ul>
            </div>
          )}

          {activeTab === 'compliance' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-[#191c1e]">Compliance Frameworks & Attestations</h4>
              <div className="space-y-2">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-[#191c1e] text-xs">SOC 2 Type II Report</span>
                    <p className="text-xs text-[#565e74]">Period: Jan 1, 2024 - Dec 31, 2024</p>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded">Verified Clean</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-[#191c1e] text-xs">ISO/IEC 27001:2022</span>
                    <p className="text-xs text-[#565e74]">Information Security Management System</p>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded">Certified</span>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center">
                  <div>
                    <span className="font-semibold text-[#191c1e] text-xs">GDPR & CCPA Compliant</span>
                    <p className="text-xs text-[#565e74]">Full EU-US Data Privacy Framework Compliance</p>
                  </div>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2 py-1 rounded">Compliant</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'infrastructure' && (
            <div className="space-y-3">
              <h4 className="font-semibold text-[#191c1e]">Multi-Region Cloud Redundancy</h4>
              <p className="leading-relaxed">
                Infrastructure spans Google Cloud Platform and AWS availability zones with real-time replication. Active-active failover guarantees an SLA uptime of 99.99% with under 50ms global latency.
              </p>
              <div className="bg-[#191c1e] text-white p-3 rounded-lg font-mono text-xs overflow-x-auto">
                <div className="text-emerald-400">$ saasify status --security-check</div>
                <div className="text-slate-300">✓ Edge Proxy: Active TLS 1.3 (0ms drop)</div>
                <div className="text-slate-300">✓ Firewall: Cloud Armor DDoS Protection Active</div>
                <div className="text-slate-300">✓ Auth Mesh: Zero-Trust Peer-to-Peer Verified</div>
                <div className="text-slate-300">✓ SLA Monitor: 99.998% Uptime Current Month</div>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="mt-6 pt-4 border-t border-[#e2e8fo] flex flex-col sm:flex-row justify-between items-center gap-3">
          <span className="text-xs text-[#565e74]">
            Document Ref: Whitepaper-SEC-2024.pdf (2.4 MB)
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => alert('Downloading SaaSify Security Whitepaper PDF...')}
              className="px-4 py-2 bg-[#2563eb] text-white rounded-lg text-xs font-semibold hover:bg-[#1d4ed8] transition cursor-pointer flex items-center gap-1.5"
            >
              <Download size={14} />
              <span>Download Full Whitepaper</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 border border-[#c3c6d7] text-[#191c1e] rounded-lg text-xs font-semibold hover:bg-slate-100 transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
