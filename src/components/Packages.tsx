import React from 'react';
import { motion } from 'motion/react';
import { Check, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';
import { PACKAGES } from '../data/studioData';
import { SectionHeading } from './GoldRule';
import { MagneticButton } from './MagneticButton';

interface PackagesProps {
  onSelectPackage: (packageTitle: string) => void;
}

export const Packages: React.FC<PackagesProps> = ({ onSelectPackage }) => {
  return (
    <section
      id="packages"
      className="py-24 sm:py-32 bg-[#0C0D10] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          align="center"
          kicker="CURATED STUDIO TIERS"
          title="PREMIUM PACKAGES."
          subtitle="Structured around vehicle size, paint sensitivity, and protection goals. Every package is tailored following a brief walk-around consultation."
        />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
          {PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative flex flex-col justify-between p-8 sm:p-9 rounded-sm transition-colors duration-300 ${
                pkg.featured
                  ? 'bg-[#151515] border border-[#C8A96A]/70 shadow-2xl shadow-black/50'
                  : 'bg-[#121316] border border-white/10 hover:border-white/25'
              }`}
            >
              {pkg.featured && (
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent"
                />
              )}

              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium">
                  {pkg.tier.toUpperCase()}
                </p>

                <h3 className="mt-3 font-display text-3xl font-semibold text-white tracking-tight">
                  {pkg.title}
                </h3>

                <p className="mt-3 text-sm text-[#BFC3C9] leading-relaxed">
                  {pkg.subtitle}
                </p>

                <div className="my-7 h-px bg-white/10" />

                <p className="text-xs tracking-[0.18em] text-[#BFC3C9]/80 font-medium mb-4">
                  INCLUDED TREATMENTS
                </p>

                <ul className="space-y-3.5">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-white/95"
                    >
                      <Check className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10">
                <div className="mb-5">
                  <span className="block text-[11px] tracking-[0.18em] text-[#BFC3C9]/75">
                    INVESTMENT
                  </span>
                  <span className="mt-1 block text-base font-semibold tracking-[0.12em] text-[#C8A96A]">
                    {pkg.priceLabel}
                  </span>
                </div>

                <div className="space-y-3">
                  <MagneticButton
                    href={buildWhatsAppUrl(pkg.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full px-5 py-3.5 text-xs font-semibold tracking-[0.14em] rounded-sm ${
                      pkg.featured
                        ? 'bg-[#C8A96A] text-[#08090B] hover:bg-[#DFC58E]'
                        : 'bg-[#08090B] text-white border border-[#C8A96A]/50 hover:bg-[#C8A96A] hover:text-[#08090B]'
                    }`}
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>BOOK ON WHATSAPP</span>
                  </MagneticButton>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg.title)}
                    className="w-full py-2.5 text-xs tracking-[0.12em] text-[#BFC3C9] hover:text-[#C8A96A] transition-colors cursor-pointer"
                  >
                    Pre-fill in Booking Form
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
