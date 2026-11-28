import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowUpRight, ChevronRight } from 'lucide-react';
import { STUDIO_IMAGES } from '../data/studioData';
import { MagneticButton } from './MagneticButton';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onBookClick: () => void;
  onExploreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookClick, onExploreClick }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden flex items-end lg:items-center pt-28 pb-20 sm:pb-24 bg-[#08090B]"
    >
      {/* Slow Cinematic Background Zoom */}
      <motion.div
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.09, opacity: 0.7 }}
        animate={prefersReducedMotion ? { scale: 1 } : { scale: 1.0, opacity: 1 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: [1, 1.055, 1] }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full"
        >
          <ResilientImage
            src={STUDIO_IMAGES.heroPorsche}
            alt="Obsidian black Porsche 911 GT3 inside Zeenat Car Detailing luxury studio"
            loading="eager"
            fallbackTitle="Luxury Studio Showcase"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </motion.div>

      {/* Measured Atmospheric Scrims for >= 4.5:1 Contrast */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#08090B]/92 via-[#08090B]/55 to-[#08090B]/25 pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#08090B] via-transparent to-[#08090B]/60 pointer-events-none" />

      {/* Subtle Champagne Gold Light Sweep */}
      <div
        aria-hidden="true"
        className="absolute inset-y-0 left-0 w-1/3 z-10 pointer-events-none bg-gradient-to-r from-transparent via-[#C8A96A]/14 to-transparent animate-gold-sweep"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 text-xs tracking-[0.24em] text-[#C8A96A] font-medium mb-5"
          >
            <span>ZEENAT CAR DETAILING</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-[#BFC3C9]">LAHORE, PAKISTAN</span>
          </motion.div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.5rem] font-semibold tracking-tight text-white leading-[1.03]">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              YOUR CAR.
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[#C8A96A]"
            >
              OUR MASTERPIECE.
            </motion.span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 h-px w-32 bg-gradient-to-r from-[#C8A96A] to-transparent origin-left"
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base sm:text-lg text-[#BFC3C9] max-w-xl leading-relaxed"
          >
            Experience premium automotive detailing and exceptional finishing in Lahore.
            Bespoke ceramic protection, paint correction, and studio-grade preservation
            crafted for discerning owners.
          </motion.p>

          {/* Primary & Secondary Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.64, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <MagneticButton
              onClick={onBookClick}
              className="px-7 py-4 bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E] text-xs font-semibold tracking-[0.16em] rounded-sm shadow-lg shadow-[#C8A96A]/10"
            >
              <span>BOOK YOUR DETAILING</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              onClick={onExploreClick}
              className="px-7 py-4 border border-white/25 bg-[#08090B]/60 backdrop-blur-sm text-white hover:border-[#C8A96A] hover:text-[#C8A96A] text-xs font-semibold tracking-[0.16em] rounded-sm"
            >
              <span>EXPLORE SERVICES</span>
              <ChevronRight className="w-4 h-4" />
            </MagneticButton>
          </motion.div>

          {/* Clean unboxed studio standards line */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs tracking-[0.14em] text-[#BFC3C9]/85"
          >
            <span>9H CERAMIC PROTECTION</span>
            <span aria-hidden="true" className="text-[#C8A96A]">/</span>
            <span>SELF-HEALING PPF</span>
            <span aria-hidden="true" className="text-[#C8A96A]">/</span>
            <span>MULTI-STAGE PAINT CORRECTION</span>
          </motion.div>
        </div>
      </div>

      {/* Smooth Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          const el = document.getElementById('about');
          el?.scrollIntoView({ behavior: 'smooth' });
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.6 }}
        aria-label="Scroll to About section"
        className="hidden sm:flex flex-col items-center gap-2 absolute bottom-7 left-1/2 -translate-x-1/2 z-20 text-[11px] tracking-[0.22em] text-[#BFC3C9] hover:text-[#C8A96A] transition-colors"
      >
        <span>SCROLL</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-[#C8A96A]" />
        </motion.span>
      </motion.a>
    </section>
  );
};
