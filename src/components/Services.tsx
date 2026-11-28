import React from 'react';
import { motion } from 'motion/react';
import {
  Armchair,
  ArrowUpRight,
  Droplets,
  Gem,
  Layers,
  ShieldCheck,
  SunMedium,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/studioData';
import { SectionHeading } from './GoldRule';
import { ResilientImage } from './ResilientImage';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceItem['iconName'], React.ReactNode> = {
  shield: <ShieldCheck className="w-5 h-5" />,
  layers: <Layers className="w-5 h-5" />,
  armchair: <Armchair className="w-5 h-5" />,
  droplets: <Droplets className="w-5 h-5" />,
  sun: <SunMedium className="w-5 h-5" />,
  gem: <Gem className="w-5 h-5" />,
};

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="py-24 sm:py-32 bg-[#0C0D10] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <SectionHeading
            kicker="SIGNATURE CAPABILITIES"
            title="BESPOKE AUTOMOTIVE CARE."
            subtitle="Six specialized studio treatments engineered to restore optical paint clarity, elevate cabin refinement, and protect your vehicle across every season."
          />

          <p className="text-xs tracking-[0.16em] text-[#BFC3C9] lg:pb-2 shrink-0">
            SELECT ANY SERVICE TO RESERVE A CONSULTATION
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: (idx % 3) * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative flex flex-col bg-[#151515] border border-white/10 rounded-sm overflow-hidden hover:border-[#C8A96A]/55 transition-colors duration-300"
            >
              {/* Animated gold accent hairline along top edge */}
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-[#C8A96A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-20"
              />

              {/* Service Imagery with Hover Zoom */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#08090B]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackTitle={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151515] via-[#151515]/25 to-transparent" />

                {/* Clean corner index & icon */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-mono-tabular tracking-[0.18em] text-white/90 bg-[#08090B]/75 backdrop-blur-sm px-2.5 py-1 border border-white/10">
                    {service.number}
                  </span>
                  <span className="w-10 h-10 rounded-sm bg-[#08090B]/80 backdrop-blur-sm border border-[#C8A96A]/35 flex items-center justify-center text-[#C8A96A] group-hover:bg-[#C8A96A] group-hover:text-[#08090B] transition-colors duration-300">
                    {SERVICE_ICONS[service.iconName]}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-[#C8A96A] font-medium">
                    {service.subtitle.toUpperCase()}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-white tracking-tight">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#BFC3C9] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10">
                  {/* Unboxed dot-separated metadata */}
                  <p className="text-xs text-[#BFC3C9]/85 leading-relaxed mb-5">
                    {service.highlights.join(' · ')}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="w-full inline-flex items-center justify-between px-4 py-3 text-xs font-semibold tracking-[0.14em] text-white bg-[#08090B] border border-white/12 group-hover:border-[#C8A96A]/60 hover:bg-[#C8A96A] hover:text-[#08090B] transition-colors duration-200 rounded-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
                  >
                    <span>BOOK {service.title.toUpperCase()}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
