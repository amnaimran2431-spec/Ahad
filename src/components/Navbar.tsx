import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { getDefaultWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { label: 'HOME', id: 'home' },
  { label: 'ABOUT', id: 'about' },
  { label: 'SERVICES', id: 'services' },
  { label: 'GALLERY', id: 'gallery' },
  { label: 'PACKAGES', id: 'packages' },
  { label: 'CONTACT', id: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#08090B]/92 backdrop-blur-md border-b border-white/10 py-3.5'
            : 'bg-gradient-to-b from-[#08090B]/85 to-transparent py-5'
        }`}
      >
        {/* Top subtle scroll progress hairline */}
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[2px] bg-[#C8A96A] origin-left z-50 pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home');
            }}
            className="font-display text-lg sm:text-xl font-semibold tracking-[0.12em] text-white whitespace-nowrap shrink-0 hover:text-[#C8A96A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] rounded-sm"
          >
            {SITE_CONFIG.brandName}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className="group relative py-1 text-xs font-medium tracking-[0.16em] text-[#BFC3C9] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] rounded-sm"
              >
                {link.label}
                <span className="absolute left-0 -bottom-0.5 h-px w-full bg-[#C8A96A] scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary WhatsApp action + Mobile Menu Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={getDefaultWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold tracking-[0.12em] bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E] transition-colors duration-200 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WHATSAPP BOOKING</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-white/15 bg-[#151515]/80 text-white hover:border-[#C8A96A]/60 hover:text-[#C8A96A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Animated Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[68px] z-40 lg:hidden bg-[#08090B]/98 backdrop-blur-xl border-b border-white/10 px-6 py-8 shadow-2xl"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04, duration: 0.25 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  className="py-3.5 border-b border-white/8 text-sm font-medium tracking-[0.18em] text-[#BFC3C9] hover:text-[#C8A96A] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-[11px] font-mono-tabular text-[#C8A96A]/70">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="mt-6 pt-2">
              <a
                href={getDefaultWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-xs font-semibold tracking-[0.14em] bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E] transition-colors rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>BOOK VIA WHATSAPP</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
