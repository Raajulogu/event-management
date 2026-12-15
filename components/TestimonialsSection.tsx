"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck, Star } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";

export function TestimonialsSection() {
  const slots = SITE_CONFIG.testimonials.slots;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = slots[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slots.length) % slots.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slots.length);
  };

  return (
    <section
      id="testimonials"
      className="bg-ivory text-ink py-24 sm:py-32 border-t hairline-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Provisional Google Rating Metric */}
          <div className="lg:col-span-5">
            <EditorialHeading
              eyebrow={SITE_CONFIG.testimonials.sectionLabel}
              title={SITE_CONFIG.testimonials.heading}
              theme="light"
            />

            <Reveal delay={0.18} className="mt-10 p-7 sm:p-8 bg-obsidian text-ivory border border-ink/15">
              <div className="flex items-center justify-between gap-4 border-b border-ivory/12 pb-5">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                    Google Rating (Provisional)
                  </p>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="font-serif text-5xl text-ivory">
                      {SITE_CONFIG.testimonials.provisionalRating}
                    </span>
                    <span className="font-mono text-xs text-ivory-ink-muted">
                      / 5.0
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1 text-bronze" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-bronze" />
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <p className="font-mono text-xs text-ivory">
                  Based on {SITE_CONFIG.testimonials.provisionalReviewCount} supplied Google reviews
                </p>
                <p className="text-xs text-ivory-ink-muted leading-relaxed">
                  {SITE_CONFIG.testimonials.provisionalNote}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: Editorial Carousel / Placeholder Review Showcase */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <div className="border border-ink/15 bg-ivory-muted/50 p-7 sm:p-11 min-h-[340px] flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-dark border border-bronze-dark/35 px-3 py-1 bg-ivory">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {current.label}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      0{activeIndex + 1} / 0{slots.length}
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    >
                      <blockquote className="font-serif text-2xl sm:text-3xl text-ink leading-snug">
                        {current.headline}
                      </blockquote>
                      <p className="mt-5 text-sm sm:text-base text-ink-muted leading-relaxed max-w-2xl">
                        {current.body}
                      </p>
                      <p className="mt-6 pt-5 border-t border-ink/12 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                        {current.meta}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Carousel Controls */}
                <div className="mt-8 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    {slots.map((slot, idx) => (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View review slot ${idx + 1}`}
                        className={`h-1.5 transition-all duration-300 cursor-pointer ${
                          idx === activeIndex
                            ? "w-8 bg-bronze-dark"
                            : "w-3 bg-ink/20 hover:bg-ink/40"
                        }`}
                      />
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous review slot"
                      className="w-10 h-10 border border-ink/20 flex items-center justify-center text-ink hover:border-bronze-dark hover:bg-ink hover:text-ivory transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next review slot"
                      className="w-10 h-10 border border-ink/20 flex items-center justify-center text-ink hover:border-bronze-dark hover:bg-ink hover:text-ivory transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
