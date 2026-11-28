import React from 'react';
import { motion } from 'motion/react';

interface GoldRuleProps {
  className?: string;
  origin?: 'left' | 'center';
}

export const GoldRule: React.FC<GoldRuleProps> = ({
  className = '',
  origin = 'left',
}) => {
  return (
    <motion.div
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      style={{ transformOrigin: origin === 'center' ? 'center' : 'left' }}
      className={`h-px bg-gradient-to-r from-[#C8A96A] via-[#C8A96A]/60 to-transparent ${className}`}
    />
  );
};

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  subtitle,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <div className={isCentered ? 'text-center max-w-3xl mx-auto' : 'max-w-3xl'}>
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="text-xs tracking-[0.22em] text-[#C8A96A] font-medium mb-3"
      >
        {kicker}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-[1.08]"
      >
        {title}
      </motion.h2>

      <GoldRule
        origin={isCentered ? 'center' : 'left'}
        className={`mt-5 ${isCentered ? 'w-28 mx-auto' : 'w-28'}`}
      />

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 text-[15px] sm:text-base text-[#BFC3C9] leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};
