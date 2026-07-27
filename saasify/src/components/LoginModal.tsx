import React, { useState } from 'react';
import { X, Lock, Mail, ShieldCheck, ArrowRight, UserCheck } from 'lucide-react';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess,
}) => {
  const [email, setEmail] = useState('demo.user@saasify.io');
  const [password, setPassword] = useState('••••••••••••');
  const [isSignUp, setIsSignUp] = useState(false);

  if (!isOpen) return null;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(email || 'demo.user@saasify.io');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 md:p-8 shadow-2xl border border-[#e2e8fo] relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#565e74] hover:text-[#191c1e] hover:bg-slate-100 rounded-full transition-colors cursor-pointer"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <span className="bg-[#2563eb] text-white p-1.5 rounded-lg text-sm font-black flex items-center justify-center w-7 h-7">
            S
          </span>
          <span className="text-xl font-bold text-[#191c1e]">SaaSify Account</span>
        </div>

        <h3 className="text-2xl font-bold text-[#191c1e] mb-1">
          {isSignUp ? 'Create your SaaSify Workspace' : 'Welcome back'}
        </h3>
        <p className="text-sm text-[#565e74] mb-6">
          {isSignUp
            ? 'Start your 14-day full feature trial with zero credit card required.'
            : 'Access your team workflow automation dashboard and metrics.'}
        </p>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail size={16} className="absolute left-3 top-3 text-[#565e74]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#191c1e] uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Lock size={16} className="absolute left-3 top-3 text-[#565e74]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-lg border border-[#c3c6d7] text-sm focus:outline-none focus:ring-2 focus:ring-[#2563eb]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-medium text-sm rounded-lg shadow-md transition cursor-pointer flex items-center justify-center gap-2 mt-2"
          >
            <span>{isSignUp ? 'Get Started Free' : 'Sign In to Workspace'}</span>
            <ArrowRight size={18} />
          </button>
        </form>

        <div className="mt-4 pt-4 border-t border-[#e2e8fo] flex justify-between items-center text-xs">
          <button
            type="button"
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-[#2563eb] font-semibold hover:underline cursor-pointer"
          >
            {isSignUp ? 'Already have an account? Sign In' : 'New to SaaSify? Create account'}
          </button>
          <span className="text-[#565e74] flex items-center gap-1">
            <ShieldCheck size={14} className="text-[#004ac6]" /> 256-bit SSL
          </span>
        </div>
      </div>
    </div>
  );
};
