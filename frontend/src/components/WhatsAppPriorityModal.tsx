import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  User,
  Briefcase,
  Target,
} from 'lucide-react';

interface WhatsAppPriorityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSTRUCTOR_WHATSAPP = '918928450584';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export const WhatsAppPriorityModal: React.FC<WhatsAppPriorityModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [experience, setExperience] = useState('Fresher / 0–1 Yr');
  const [goal, setGoal] = useState('AI Engineer Job Switch');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    const msg = [
      `Hi Sachin! I checked your Production RAG Live Cohort page and would like to know more.`,
      ``,
      `• Name: ${name.trim()}`,
      `• Experience: ${experience}`,
      `• Primary Goal: ${goal}`,
      ``,
      `Could you share the syllabus & details about the 1-on-1 mock interviews?`,
    ].join('\n');
    return `https://wa.me/${INSTRUCTOR_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };

  const handleOpenWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your name so Sachin knows who is messaging.');
      return;
    }

    if (typeof window.fbq === 'function') {
      window.fbq('track', 'Lead', {
        content_name: 'Free WhatsApp Chat with Sachin',
      });
    }

    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 px-6 py-5 text-white relative">
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold tracking-wide mb-2">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>FREE 1-ON-1 GUIDANCE</span>
          </div>

          <h3 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span>Talk to Sachin on WhatsApp</span>
          </h3>
          <p className="text-xs text-emerald-50 mt-1 leading-relaxed">
            Have questions about the syllabus, 1-on-1 mock interviews, or your AI transition? Message Sachin Mishra directly on WhatsApp — completely free.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          <form onSubmit={handleOpenWhatsApp} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-emerald-600" />
                Your Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Rahul Sharma"
                className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                  Experience
                </label>
                <select
                  value={experience}
                  onChange={(e) => setExperience(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                >
                  <option value="Fresher / 0–1 Yr">Fresher / 0–1 Yr</option>
                  <option value="1–2 Years">1–2 Years</option>
                  <option value="3–4 Years">3–4 Years</option>
                  <option value="4+ Years">4+ Years</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-emerald-600" />
                  Primary Goal
                </label>
                <select
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                >
                  <option value="AI Engineer Job Switch">Job Switch</option>
                  <option value="Freelancing Projects">Freelancing</option>
                  <option value="Both Job & Freelancing">Both</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-5 rounded-xl bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white/20" />
              <span>Chat with Sachin on WhatsApp (Free)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Direct WhatsApp chat with Sachin Mishra • 100% Free</span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};
