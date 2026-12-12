import React, { useState } from 'react';
import {
  X,
  MessageCircle,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Copy,
  Check,
  Sparkles,
  Smartphone,
  User,
  Briefcase,
  Target,
} from 'lucide-react';
import { submitStudentRegistration } from '../api';

interface WhatsAppPriorityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INSTRUCTOR_WHATSAPP = '918928450584';
const INSTRUCTOR_UPI_ID = 'sm2157982-1@okhdfcbank';
const PRIORITY_FEE_INR = 9;
const RAZORPAY_PRIORITY_LINK =
  (import.meta as any).env?.VITE_RAZORPAY_PRIORITY_LINK || '';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export const WhatsAppPriorityModal: React.FC<WhatsAppPriorityModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [step, setStep] = useState<'details' | 'pay' | 'unlocked'>('details');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState('1–2 Years');
  const [goal, setGoal] = useState('AI Engineer Job Switch');
  const [utr, setUtr] = useState('');
  const [error, setError] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const upiUri = `upi://pay?pa=${encodeURIComponent(
    INSTRUCTOR_UPI_ID
  )}&pn=${encodeURIComponent(
    'Sachin Mishra - Production RAG'
  )}&am=${PRIORITY_FEE_INR}&cu=INR&tn=${encodeURIComponent(
    'Priority WhatsApp Chat Rs9'
  )}`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=8&data=${encodeURIComponent(
    upiUri
  )}`;

  const buildWhatsAppUrl = (refId: string) => {
    const msg = [
      `Hi Sachin! I just completed the ₹${PRIORITY_FEE_INR} Priority Booking on your Production RAG Live Cohort page.`,
      ``,
      `• Name: ${name.trim()}`,
      `• Experience: ${experience}`,
      `• Primary Goal: ${goal}`,
      `• UPI UTR / Ref: ${refId}`,
      ``,
      `I'd love to discuss the syllabus, 1-on-1 mock interviews, and whether this cohort is the right fit for me.`,
    ].join('\n');
    return `https://wa.me/${INSTRUCTOR_WHATSAPP}?text=${encodeURIComponent(msg)}`;
  };

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(INSTRUCTOR_UPI_ID);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleContinueToPay = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        value: PRIORITY_FEE_INR,
        currency: 'INR',
        content_name: 'Priority WhatsApp Chat with Sachin',
      });
    }
    if (RAZORPAY_PRIORITY_LINK) {
      window.open(RAZORPAY_PRIORITY_LINK, '_blank', 'noopener,noreferrer');
    }
    setStep('pay');
  };

  const handleUnlockWhatsApp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const cleanUtr = utr.trim();
    if (!/^\d{12}$/.test(cleanUtr)) {
      setError(
        'Please enter the exact 12-digit UPI UTR / Reference number from your GPay, PhonePe, or Paytm receipt.'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      // Non-blocking lead log to backend (if active)
      await submitStudentRegistration({
        name: name.trim(),
        email: `${phone.replace(/\D/g, '').slice(-10)}@whatsapp-lead.locdata.in`,
        phone: phone.trim(),
        amount_inr: PRIORITY_FEE_INR,
        currency: 'INR',
        promo_code: 'WHATSAPP9',
        payment_method: 'upi_qr',
        utr_number: cleanUtr,
        notes: `₹9 Priority WhatsApp Lead | Exp: ${experience} | Goal: ${goal}`,
      }).catch(() => {
        // Keep user experience smooth even if backend cold-starts
      });

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Purchase', {
          value: PRIORITY_FEE_INR,
          currency: 'INR',
          content_name: 'Priority WhatsApp Chat with Sachin',
        });
      }

      setStep('unlocked');
      window.open(buildWhatsAppUrl(cleanUtr), '_blank', 'noopener,noreferrer');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm animate-fadeIn"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 px-6 py-5 text-white relative">
          <button
            onClick={handleResetAndClose}
            aria-label="Close modal"
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold tracking-wide mb-2">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>PRIORITY 1-ON-1 GUIDANCE</span>
          </div>

          <h3 className="text-xl font-extrabold tracking-tight flex items-center gap-2">
            <MessageCircle className="w-5 h-5 fill-white/20" />
            <span>Talk to Sachin on WhatsApp</span>
          </h3>
          <p className="text-xs text-emerald-50 mt-1 leading-relaxed">
            A ₹{PRIORITY_FEE_INR} micro-filter ensures serious learners get direct 1-on-1 career &amp; cohort guidance from Sachin Mishra. Adjusted in cohort fee.
          </p>
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 'details' && (
            <form onSubmit={handleContinueToPay} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  Your Full Name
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

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                  Your WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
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
                className="w-full py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Proceed to ₹{PRIORITY_FEE_INR} UPI Verification</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Includes Free Production RAG Interview Checklist on WhatsApp</span>
              </p>
            </form>
          )}

          {step === 'pay' && (
            <form onSubmit={handleUnlockWhatsApp} className="space-y-4">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-center">
                <div className="text-xs font-semibold text-slate-600 mb-2">
                  Scan &amp; Pay <span className="text-emerald-700 font-extrabold text-sm">₹{PRIORITY_FEE_INR}</span> via GPay / PhonePe / Paytm
                </div>

                <div className="inline-block bg-white p-2.5 rounded-xl border border-slate-200 shadow-sm">
                  <img
                    src={qrImageUrl}
                    alt="UPI QR Code for ₹9 Priority WhatsApp Chat"
                    className="w-44 h-44 mx-auto"
                  />
                </div>

                <div className="mt-3 flex items-center justify-center gap-2">
                  <code className="text-xs bg-white border border-slate-200 px-2.5 py-1 rounded-lg text-slate-700 font-mono">
                    {INSTRUCTOR_UPI_ID}
                  </code>
                  <button
                    type="button"
                    onClick={handleCopyUpi}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-800 px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200"
                  >
                    {copiedUpi ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" /> Copy UPI
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={upiUri}
                  className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-lg transition-colors sm:hidden"
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Tap to Pay ₹{PRIORITY_FEE_INR} in UPI App</span>
                </a>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Enter 12-Digit UPI UTR / Reference Number
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={12}
                  required
                  value={utr}
                  onChange={(e) => setUtr(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g., 434512345678"
                  className="w-full px-3.5 py-2.5 text-sm font-mono tracking-wider rounded-xl border border-slate-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                />
              </div>

              {error && (
                <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                  {error}
                </div>
              )}

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('details')}
                  className="px-4 py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isSubmitting ? 'Unlocking...' : 'Verify & Open WhatsApp'}</span>
                </button>
              </div>
            </form>
          )}

          {step === 'unlocked' && (
            <div className="text-center py-3 space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-900">
                  Priority WhatsApp Unlocked!
                </h4>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  Your details &amp; UTR (<span className="font-mono font-semibold">{utr}</span>) are pre-filled. Tap below if WhatsApp didn&apos;t open automatically.
                </p>
              </div>

              <a
                href={buildWhatsAppUrl(utr)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1fb85a] text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>Chat with Sachin on WhatsApp Now</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
