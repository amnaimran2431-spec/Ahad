import React from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CalendarCheck,
  Eye,
  HeartHandshake,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { DifferenceFeature, WHY_CHOOSE_US } from '../data/studioData';
import { SectionHeading } from './GoldRule';

const FEATURE_ICONS: Record<DifferenceFeature['iconName'], React.ReactNode> = {
  eye: <Eye className="w-5 h-5" />,
  award: <Award className="w-5 h-5" />,
  wrench: <Wrench className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  heart: <HeartHandshake className="w-5 h-5" />,
  calendar: <CalendarCheck className="w-5 h-5" />,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#08090B] border-t border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeading
          kicker="WHY CHOOSE ZEENAT"
          title="THE ZEENAT DIFFERENCE."
          subtitle="Built on discipline rather than shortcuts—every appointment follows studio-grade inspection, clean tools, and transparent communication."
        />

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-white/10">
          {WHY_CHOOSE_US.map((feature, idx) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative p-7 sm:p-9 border-r border-b border-white/10 bg-[#08090B] hover:bg-[#121316] transition-colors duration-300"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-11 h-11 rounded-sm border border-[#C8A96A]/35 bg-[#151515] flex items-center justify-center text-[#C8A96A] group-hover:bg-[#C8A96A] group-hover:text-[#08090B] transition-colors duration-300">
                  {FEATURE_ICONS[feature.iconName]}
                </div>
                <span className="text-xs font-mono-tabular text-[#BFC3C9]/60 group-hover:text-[#C8A96A] transition-colors">
                  {feature.number}
                </span>
              </div>

              <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
                {feature.title}
              </h3>

              <p className="mt-3 text-sm text-[#BFC3C9] leading-relaxed">
                {feature.description}
              </p>

              <div
                aria-hidden="true"
                className="mt-6 h-px w-12 bg-[#C8A96A]/40 group-hover:w-full group-hover:bg-[#C8A96A] transition-all duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
