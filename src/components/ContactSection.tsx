import React from 'react';
import { motion } from 'motion/react';
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { getDefaultWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';
import { SectionHeading } from './GoldRule';

export const ContactSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 bg-[#0C0D10] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <SectionHeading
            kicker="STUDIO CONCIERGE & LOCATION"
            title="VISIT OR CONNECT."
            subtitle="All contact numbers, social profiles, and studio coordinates below are configurable placeholders ready to be updated with final business details."
          />

          <span className="text-xs text-[#BFC3C9]/80 border border-white/10 bg-[#151515] px-4 py-2.5 rounded-sm shrink-0">
            Configurable Demo Contact Placeholders
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 bg-[#151515] border border-white/10 rounded-sm p-7 sm:p-9 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              {/* WhatsApp */}
              <div className="pb-5 border-b border-white/10">
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium mb-2">
                  WHATSAPP CONCIERGE
                </p>
                <a
                  href={getDefaultWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-base font-medium text-white hover:text-[#C8A96A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C8A96A]" />
                  <span>Chat Directly on WhatsApp</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>

              {/* Phone Placeholder */}
              <div className="pb-5 border-b border-white/10">
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium mb-2">
                  PHONE NUMBER (PLACEHOLDER)
                </p>
                <div className="flex items-center gap-2.5 text-base text-white">
                  <Phone className="w-4 h-4 text-[#C8A96A]" />
                  <span className="font-mono-tabular">{SITE_CONFIG.displayPhone}</span>
                </div>
              </div>

              {/* Lahore Location Placeholder */}
              <div className="pb-5 border-b border-white/10">
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium mb-2">
                  LAHORE STUDIO LOCATION (PLACEHOLDER)
                </p>
                <div className="flex items-start gap-2.5 text-sm text-[#BFC3C9] leading-relaxed">
                  <MapPin className="w-4 h-4 text-[#C8A96A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium">{SITE_CONFIG.addressLine1}</p>
                    <p>{SITE_CONFIG.addressLine2}</p>
                  </div>
                </div>
              </div>

              {/* Hours Placeholder */}
              <div className="pb-5 border-b border-white/10">
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium mb-2">
                  STUDIO HOURS (PLACEHOLDER)
                </p>
                <div className="flex items-center gap-2.5 text-sm text-[#BFC3C9]">
                  <Clock className="w-4 h-4 text-[#C8A96A] shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              </div>

              {/* Instagram Placeholder */}
              <div>
                <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium mb-2">
                  INSTAGRAM (PLACEHOLDER)
                </p>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-white hover:text-[#C8A96A] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#C8A96A]" />
                  <span>{SITE_CONFIG.instagramHandle}</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Architectural Google Maps Embed Placeholder */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative min-h-[380px] bg-[#08090B] border border-white/10 rounded-sm overflow-hidden flex flex-col justify-between p-7 sm:p-9"
          >
            {/* Subtle Architectural Grid Background representing Lahore Street Canvas */}
            <svg
              aria-hidden="true"
              className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern
                  id="lahore-grid"
                  width="48"
                  height="48"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 48 0 L 0 0 0 48"
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="0.75"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#lahore-grid)" />
              {/* Subtle avenue lines */}
              <path
                d="M 0 210 Q 260 185 520 235 T 960 190"
                fill="none"
                stroke="rgba(200,169,106,0.35)"
                strokeWidth="1.5"
              />
              <path
                d="M 240 0 L 310 480"
                fill="none"
                stroke="rgba(255,255,255,0.18)"
                strokeWidth="1"
              />
              <path
                d="M 560 0 L 490 480"
                fill="none"
                stroke="rgba(200,169,106,0.22)"
                strokeWidth="1.2"
              />
            </svg>

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium bg-[#08090B]/90 border border-[#C8A96A]/35 px-3 py-1.5">
                GOOGLE MAPS EMBED PLACEHOLDER
              </span>
              <span className="text-xs font-mono-tabular text-[#BFC3C9]">
                31.5204° N, 74.3587° E · LAHORE
              </span>
            </div>

            {/* Center Studio Location Pin */}
            <div className="relative z-10 my-10 flex flex-col items-center text-center">
              <div className="w-14 h-14 rounded-full bg-[#C8A96A]/15 border border-[#C8A96A]/60 flex items-center justify-center text-[#C8A96A] shadow-[0_0_32px_rgba(200,169,106,0.25)]">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-semibold text-white">
                {SITE_CONFIG.brandName}
              </h3>
              <p className="mt-1 text-sm text-[#BFC3C9] max-w-md">
                {SITE_CONFIG.addressLine1} · {SITE_CONFIG.addressLine2}
              </p>
              <p className="mt-2 text-xs text-[#BFC3C9]/70">
                Drop your verified Google Maps iframe embed URL here when studio address is finalized.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/10">
              <span className="text-xs text-[#BFC3C9]">
                Complimentary covered inspection bay available upon appointment
              </span>
              <a
                href={SITE_CONFIG.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#151515] border border-[#C8A96A]/50 text-xs font-semibold tracking-[0.14em] text-[#C8A96A] hover:bg-[#C8A96A] hover:text-[#08090B] transition-colors rounded-sm"
              >
                <span>OPEN LAHORE MAP</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
