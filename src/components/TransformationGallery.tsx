import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  MoveHorizontal,
  X,
} from 'lucide-react';
import {
  GALLERY_ITEMS,
  GalleryItem,
  TRANSFORMATIONS,
  TransformationCase,
} from '../data/studioData';
import { SectionHeading } from './GoldRule';
import { ResilientImage } from './ResilientImage';

type CategoryFilter = 'All' | 'Paint Correction' | 'Ceramic & PPF' | 'Interior Craft';

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Paint Correction',
  'Ceramic & PPF',
  'Interior Craft',
];

export const TransformationGallery: React.FC = () => {
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const sliderContainerRef = useRef<HTMLDivElement>(null);
  const activeCase: TransformationCase = TRANSFORMATIONS[activeCaseIndex];

  const filteredGallery =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const updatePositionFromClientX = (clientX: number) => {
    if (!sliderContainerRef.current) return;
    const rect = sliderContainerRef.current.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPercent));
    setSliderPos(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    }
  };

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightboxItem) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxItem(null);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
        if (idx === -1) return;
        const nextIdx =
          e.key === 'ArrowRight'
            ? (idx + 1) % filteredGallery.length
            : (idx - 1 + filteredGallery.length) % filteredGallery.length;
        setLightboxItem(filteredGallery[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxItem, filteredGallery]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem) return;
    const idx = filteredGallery.findIndex((i) => i.id === lightboxItem.id);
    if (idx === -1) return;
    const nextIdx =
      (idx + direction + filteredGallery.length) % filteredGallery.length;
    setLightboxItem(filteredGallery[nextIdx]);
  };

  const swirlOpacity =
    activeCase.swirlIntensity === 'high'
      ? 0.65
      : activeCase.swirlIntensity === 'medium'
      ? 0.45
      : 0.35;

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 bg-[#08090B] border-t border-white/8"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            kicker="BEFORE & AFTER COMPARISON"
            title="SEE THE TRANSFORMATION."
            subtitle="Drag the optical divider across our sample paint-correction and ceramic gloss studies. All visuals below are demonstration samples prepared to preview studio presentation."
          />

          <p className="text-xs text-[#BFC3C9]/80 border border-white/10 bg-[#151515] px-4 py-2.5 rounded-sm shrink-0">
            Sample Demonstration Imagery · Not Client Vehicles
          </p>
        </div>

        {/* Interactive Before / After Comparison Showcase */}
        <div className="bg-[#151515] border border-white/10 rounded-sm p-4 sm:p-6 lg:p-8">
          {/* Case Selector Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2">
              {TRANSFORMATIONS.map((item, idx) => {
                const active = idx === activeCaseIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveCaseIndex(idx);
                      setSliderPos(50);
                    }}
                    className={`px-4 py-2.5 text-xs font-medium tracking-[0.1em] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
                      active
                        ? 'bg-[#C8A96A] text-[#08090B] font-semibold'
                        : 'bg-[#08090B] text-[#BFC3C9] border border-white/10 hover:border-[#C8A96A]/50 hover:text-white'
                    }`}
                  >
                    {item.title}
                  </button>
                );
              })}
            </div>

            <span className="text-xs text-[#BFC3C9] font-mono-tabular">
              DRAG SLIDER · {Math.round(sliderPos)}% REVEAL
            </span>
          </div>

          {/* Pixel-Aligned Draggable Comparison Viewport */}
          <div
            ref={sliderContainerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after detailing comparison slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleSliderKeyDown}
            className="relative mt-6 aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-sm select-none touch-none cursor-ew-resize border border-white/10 bg-[#08090B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
          >
            {/* AFTER Layer (Pristine Corrected Finish) */}
            <ResilientImage
              src={activeCase.image}
              alt={activeCase.imageAlt}
              fallbackTitle={activeCase.title}
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* BEFORE Layer (Clipped to left of sliderPos; pixel-aligned optical dullness + micro-swirl texture) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <ResilientImage
                src={activeCase.image}
                alt={`${activeCase.imageAlt} before treatment`}
                fallbackTitle="Before Treatment"
                className="w-full h-full object-cover filter brightness-[0.68] contrast-[0.82] saturate-[0.55] blur-[0.6px]"
              />
              {/* Simulated wash-swirl / oxidation haze overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 mix-blend-screen"
                style={{
                  opacity: swirlOpacity,
                  backgroundImage: `repeating-radial-gradient(circle at 38% 46%, rgba(255,255,255,0.28) 0px, transparent 2px, transparent 14px),
                    repeating-radial-gradient(circle at 62% 52%, rgba(255,255,255,0.22) 0px, transparent 1.5px, transparent 11px),
                    linear-gradient(125deg, rgba(190,195,205,0.18) 0%, rgba(120,125,135,0.08) 50%, rgba(200,205,215,0.16) 100%)`,
                }}
              />
            </div>

            {/* Corner Labels */}
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
              <span className="inline-block bg-[#08090B]/85 backdrop-blur-sm border border-white/15 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#BFC3C9]">
                {activeCase.beforeLabel.toUpperCase()}
              </span>
            </div>
            <div className="absolute top-4 right-4 z-10 pointer-events-none">
              <span className="inline-block bg-[#08090B]/85 backdrop-blur-sm border border-[#C8A96A]/50 px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] text-[#C8A96A]">
                {activeCase.afterLabel.toUpperCase()}
              </span>
            </div>

            {/* Draggable Gold Seam Line & Handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="absolute inset-y-0 -translate-x-1/2 z-20 pointer-events-none flex items-center justify-center"
            >
              <div className="w-[2px] h-full bg-[#C8A96A] shadow-[0_0_16px_rgba(200,169,106,0.75)]" />
              <div className="absolute w-11 h-11 rounded-full bg-[#08090B] border-2 border-[#C8A96A] flex items-center justify-center text-[#C8A96A] shadow-xl">
                <MoveHorizontal className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Active Study Metadata */}
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-white">
                {activeCase.vehicleSample}
              </p>
              <p className="mt-1 text-sm text-[#BFC3C9]">{activeCase.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setSliderPos(20)}
                className="px-3 py-1.5 text-xs text-[#BFC3C9] hover:text-white border border-white/10 rounded-sm cursor-pointer"
              >
                Show After
              </button>
              <button
                type="button"
                onClick={() => setSliderPos(80)}
                className="px-3 py-1.5 text-xs text-[#BFC3C9] hover:text-white border border-white/10 rounded-sm cursor-pointer"
              >
                Show Before
              </button>
            </div>
          </div>
        </div>

        {/* Filterable Sample Gallery Grid */}
        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                Studio Showcase Gallery
              </h3>
              <p className="mt-1 text-sm text-[#BFC3C9]">
                Filter sample detailing finishes or click any frame to inspect full-screen.
              </p>
            </div>

            {/* Category Filters */}
            <div
              role="tablist"
              aria-label="Gallery category filter"
              className="flex flex-wrap items-center gap-2"
            >
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-xs font-medium tracking-[0.1em] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A] ${
                      isSelected
                        ? 'bg-[#C8A96A] text-[#08090B] font-semibold'
                        : 'bg-[#151515] text-[#BFC3C9] border border-white/10 hover:border-[#C8A96A]/50 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredGallery.map((item) => (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setLightboxItem(item)}
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-white/10 bg-[#151515] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A96A]"
                >
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-107"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08090B]/90 via-[#08090B]/25 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-sm bg-[#08090B]/75 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4 text-[#C8A96A]" />
                  </div>

                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <span className="text-[11px] tracking-[0.18em] text-[#C8A96A] font-medium">
                      {item.category.toUpperCase()}
                    </span>
                    <h4 className="mt-1 text-base font-medium text-white">
                      {item.title}
                    </h4>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Full-Screen Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 bg-[#08090B]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-[#151515] border border-white/15 rounded-sm overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-sm bg-[#08090B]/85 border border-white/15 flex items-center justify-center text-white hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] bg-[#08090B]">
                <ResilientImage
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fallbackTitle={lightboxItem.title}
                  className="w-full h-full object-cover"
                />

                {filteredGallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(-1)}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#08090B]/80 border border-white/15 flex items-center justify-center text-white hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => navigateLightbox(1)}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-sm bg-[#08090B]/80 border border-white/15 flex items-center justify-center text-white hover:border-[#C8A96A] hover:text-[#C8A96A] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <span className="text-[11px] tracking-[0.18em] text-[#C8A96A] font-medium">
                    {lightboxItem.category.toUpperCase()} · SAMPLE SHOWCASE
                  </span>
                  <h4 className="mt-1 font-display text-2xl font-semibold text-white">
                    {lightboxItem.title}
                  </h4>
                  <p className="mt-1 text-sm text-[#BFC3C9]">
                    {lightboxItem.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
