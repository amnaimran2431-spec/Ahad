import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Minus, Plus, Quote } from 'lucide-react';
import { FAQS, SAMPLE_TESTIMONIALS } from '../data/studioData';
import { SectionHeading } from './GoldRule';

export const TestimonialsAndFaq: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0].id);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentTestimonial = SAMPLE_TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length);
  };

  return (
    <section className="py-24 sm:py-32 bg-[#0C0D10] border-t border-white/8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-24">
        {/* Animated Sample Testimonial Carousel */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              kicker="CLIENT EXPERIENCE PREVIEW"
              title="WORDS FROM THE STUDIO."
              subtitle="Sample testimonial showcase layout prepared for genuine client feedback upon studio launch."
            />

            <span className="text-xs text-[#C8A96A] border border-[#C8A96A]/35 bg-[#151515] px-4 py-2.5 rounded-sm shrink-0">
              Sample Feedback Placeholders · Replace with Real Reviews
            </span>
          </div>

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative bg-[#151515] border border-white/10 rounded-sm p-7 sm:p-12 overflow-hidden"
          >
            <div className="flex items-start justify-between gap-6 mb-8">
              <Quote className="w-9 h-9 text-[#C8A96A]/65 shrink-0" />
              <span className="text-[11px] font-mono-tabular tracking-[0.16em] text-[#BFC3C9]/80">
                0{activeIndex + 1} / 0{SAMPLE_TESTIMONIALS.length}
              </span>
            </div>

            <div className="min-h-[170px] sm:min-h-[140px] flex items-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <p className="font-display text-2xl sm:text-3xl text-white leading-snug max-w-4xl">
                    &ldquo;{currentTestimonial.quote}&rdquo;
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {currentTestimonial.author}
                      </p>
                      <p className="mt-1 text-xs text-[#BFC3C9]">
                        {currentTestimonial.vehicle}
                        <span aria-hidden="true" className="mx-2 text-[#C8A96A]">
                          ·
                        </span>
                        {currentTestimonial.serviceUsed}
                      </p>
                    </div>

                    <p className="text-[11px] tracking-[0.14em] text-[#C8A96A]/85">
                      {currentTestimonial.sampleLabel.toUpperCase()}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Controls */}
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {SAMPLE_TESTIMONIALS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`View sample testimonial ${idx + 1}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeIndex
                        ? 'w-10 bg-[#C8A96A]'
                        : 'w-4 bg-white/20 hover:bg-white/40'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  className="w-10 h-10 rounded-sm border border-white/15 bg-[#08090B] flex items-center justify-center text-white hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  className="w-10 h-10 rounded-sm border border-white/15 bg-[#08090B] flex items-center justify-center text-white hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Studio FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <SectionHeading
              kicker="CLIENT QUESTIONS"
              title="STUDIO INSIGHTS & FAQ."
              subtitle="Clear guidance on paint correction safety, ceramic vs. PPF protection, and appointment turnaround in Lahore."
            />
          </div>

          <div className="lg:col-span-7 border-t border-white/10">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="border-b border-white/10">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-6 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
                  >
                    <span
                      className={`text-base sm:text-lg font-medium transition-colors ${
                        isOpen ? 'text-[#C8A96A]' : 'text-white group-hover:text-[#C8A96A]'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span className="w-8 h-8 rounded-sm border border-white/15 flex items-center justify-center text-[#C8A96A] shrink-0 group-hover:border-[#C8A96A]/60">
                      {isOpen ? (
                        <Minus className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 pr-12 text-sm sm:text-[15px] text-[#BFC3C9] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
