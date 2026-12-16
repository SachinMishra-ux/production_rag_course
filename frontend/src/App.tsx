import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CourseSalesVideo } from './components/CourseSalesVideo';
import { VideoPlayer } from './components/VideoPlayer';
import { Curriculum } from './components/Curriculum';
import { CareerMonetization } from './components/CareerMonetization';
import { Mentor } from './components/Mentor';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { PaymentModal } from './components/PaymentModal';
import { MessageCircle } from 'lucide-react';
import { fetchCohortStats, CohortStats } from './api';

const WHATSAPP_DIRECT_URL =
  'https://wa.me/918928450584?text=' +
  encodeURIComponent(
    "Hi Sachin! I saw your Production RAG Live Cohort page. I'd like to know more about the syllabus, 1-on-1 mock interviews, and if this fits my experience."
  );

export default function App() {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [stats, setStats] = useState<CohortStats>({
    registeredCount: 0,
    seatsRemaining: 35,
    database: 'MongoDB Atlas',
    totalRevenueInr: 0,
  });

  useEffect(() => {
    fetchCohortStats().then(setStats).catch(() => {});
  }, [isPaymentModalOpen]);

  const handleScrollToVideo = () => {
    const el = document.getElementById('video-overview');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 selection:bg-teal-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        onOpenPayment={() => setIsPaymentModalOpen(true)}
        seatsRemaining={stats.seatsRemaining}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onOpenPayment={() => setIsPaymentModalOpen(true)}
          whatsappUrl={WHATSAPP_DIRECT_URL}
          onScrollToVideo={handleScrollToVideo}
        />

        {/* Official Course Sales & Overview Video */}
        <CourseSalesVideo
          onOpenPayment={() => setIsPaymentModalOpen(true)}
        />

        {/* System Architecture Video Walkthrough */}
        <VideoPlayer />

        {/* Comprehensive 4-Week Live Curriculum */}
        <Curriculum />

        {/* The Career & Monetization Playbook */}
        <CareerMonetization />

        {/* Meet Your Mentor: Sachin Mishra */}
        <Mentor />

        {/* Transparent Pricing & Guarantees */}
        <Pricing
          onOpenPayment={() => setIsPaymentModalOpen(true)}
          seatsRemaining={stats.seatsRemaining}
        />

        {/* Frequently Asked Questions */}
        <FAQ />
      </main>

      {/* Footer */}
      <Footer
        onOpenPayment={() => setIsPaymentModalOpen(true)}
      />

      {/* Checkout & Payment Modal */}
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
      />

      {/* Floating Sticky 1-Tap Direct "Talk to Sachin on WhatsApp" Link */}
      <a
        href={WHATSAPP_DIRECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => {
          if (typeof (window as any).fbq === 'function') {
            (window as any).fbq('track', 'Lead', {
              content_name: 'Direct WhatsApp Chat with Sachin',
            });
          }
        }}
        className="fixed bottom-24 sm:bottom-20 right-5 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#16a34a] hover:bg-[#15803d] text-white shadow-xl hover:shadow-2xl border border-emerald-400/40 transition-all hover:-translate-y-0.5"
        aria-label="Talk to Sachin on WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-80"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
        </span>
        <MessageCircle className="w-5 h-5 fill-white/20 shrink-0" />
        <div className="text-left leading-tight">
          <div className="text-xs font-extrabold tracking-tight">Talk to Sachin on WhatsApp</div>
          <div className="text-[10px] text-emerald-100 font-medium">Free 1:1 Career Guidance</div>
        </div>
      </a>
    </div>
  );
}
