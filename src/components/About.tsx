import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { STUDIO_IMAGES } from '../data/studioData';
import { GoldRule } from './GoldRule';
import { ResilientImage } from './ResilientImage';

const PILLARS = [
  {
    word: 'PRECISION',
    detail: 'Measured clear-coat correction and edge-wrapped film alignment under calibrated studio LEDs.',
  },
  {
    word: 'QUALITY',
    detail: 'pH-neutral chemistry, soft microfiber protocols, and proven high-solids ceramic formulations.',
  },
  {
    word: 'PERFECTION',
    detail: 'Unhurried finishing standards designed so every reflection, seam, and cabin surface feels bespoke.',
  },
];

export const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-24, 24]);

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative py-24 sm:py-32 bg-[#08090B] border-t border-white/8 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left Column: Editorial Story & Animated Highlights */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55 }}
                className="text-xs tracking-[0.22em] text-[#C8A96A] font-medium mb-3"
              >
                THE STUDIO PHILOSOPHY
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
              >
                WE DON&apos;T JUST CLEAN CARS.{' '}
                <span className="text-[#C8A96A]">WE PERFECT THEM.</span>
              </motion.h2>

              <GoldRule className="mt-6 w-28" />

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.12 }}
                className="mt-7 space-y-5 text-[15px] sm:text-base text-[#BFC3C9] leading-relaxed"
              >
                <p>
                  At <strong className="text-white font-medium">Zeenat Car Detailing</strong>,
                  automotive care is treated as surface restoration rather than a routine wash.
                  Driving through Lahore exposes paintwork and interiors to harsh ultraviolet heat,
                  fine airborne dust, and abrasive roadside washes that quietly dull factory clear coat.
                </p>
                <p>
                  Our studio combines controlled multi-angle inspection lighting, disciplined
                  decontamination, and patient machine polishing to restore true optical clarity—then
                  preserves that finish with ceramic protection and self-healing films built to endure.
                </p>
              </motion.div>
            </div>

            {/* Animated Highlights: PRECISION · QUALITY · PERFECTION */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.word}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + index * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-mono-tabular text-[#C8A96A]">
                      0{index + 1}
                    </span>
                    <span className="h-px flex-1 bg-white/10 group-hover:bg-[#C8A96A]/60 transition-colors duration-300" />
                  </div>
                  <h3 className="text-sm font-semibold tracking-[0.18em] text-white group-hover:text-[#C8A96A] transition-colors">
                    {pillar.word}
                  </h3>
                  <p className="mt-2 text-xs text-[#BFC3C9]/85 leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Parallax Studio Photography */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative min-h-[380px] lg:min-h-full"
          >
            <div className="relative h-full w-full overflow-hidden rounded-sm border border-white/10 bg-[#151515]">
              <motion.div
                style={prefersReducedMotion ? undefined : { y: imageY, scale: 1.08 }}
                className="w-full h-full"
              >
                <ResilientImage
                  src={STUDIO_IMAGES.aboutBay}
                  alt="Zeenat Car Detailing technician performing machine paint correction in studio"
                  fallbackTitle="Studio Paint Correction Bay"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/85 via-transparent to-transparent pointer-events-none" />

              {/* Subtle architectural caption */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium">
                    CONTROLLED STUDIO ENVIRONMENT
                  </p>
                  <p className="mt-1 text-sm text-white font-medium">
                    Calibrated defect-inspection lighting &amp; dust-managed bay
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-[#BFC3C9]">
                  LAHORE STUDIO
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
