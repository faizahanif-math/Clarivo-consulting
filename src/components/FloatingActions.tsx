import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {/* Scroll to Top */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] shadow-md transition-all duration-300 hover:bg-[#0F172A] hover:text-white ${
          showScrollTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-3 opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="h-4.5 w-4.5" />
      </button>

      {/* Floating Call Button */}
      <a
        href={siteConfig.phones[0].href}
        aria-label={`Call Clarivo Consulting at ${siteConfig.phones[0].display}`}
        title={`Call ${siteConfig.phones[0].display}`}
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#0F172A] text-white shadow-lg transition-all duration-300 hover:bg-[#1E293B] hover:-translate-y-0.5"
      >
        <Phone className="h-5 w-5" />
      </a>

      {/* Floating WhatsApp Button */}
      <a
        href={siteConfig.phones[0].whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Clarivo Consulting"
        title="WhatsApp Consultation"
        className="group flex h-12 items-center gap-2 rounded-full bg-[#059669] px-4 text-white shadow-lg transition-all duration-300 hover:bg-[#0F172A] hover:-translate-y-0.5"
      >
        <MessageCircle className="h-5 w-5 shrink-0" />
        <span className="hidden text-[13.5px] font-semibold sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
