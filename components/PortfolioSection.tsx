"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Expand, MapPin, X } from "lucide-react";
import { SITE_CONFIG, type PortfolioItem } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

const CATEGORIES = [
  "All",
  "Corporate Events",
  "Private Celebrations",
  "Event Production",
] as const;

type FilterCategory = (typeof CATEGORIES)[number];

export function PortfolioSection() {
  const { jumpToEnquiry } = useEnquiryContext();
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return SITE_CONFIG.portfolio.items;
    return SITE_CONFIG.portfolio.items.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  const currentIndex = useMemo(() => {
    if (!lightboxItem) return -1;
    return filteredItems.findIndex((i) => i.id === lightboxItem.id);
  }, [filteredItems, lightboxItem]);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
      } else if (e.key === "ArrowRight" && filteredItems.length > 1) {
        const nextIdx = (currentIndex + 1) % filteredItems.length;
        setLightboxItem(filteredItems[nextIdx]);
      } else if (e.key === "ArrowLeft" && filteredItems.length > 1) {
        const prevIdx =
          (currentIndex - 1 + filteredItems.length) % filteredItems.length;
        setLightboxItem(filteredItems[prevIdx]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxItem, currentIndex, filteredItems]);

  return (
    <section
      id="our-work"
      className="bg-obsidian text-ivory py-24 sm:py-32 border-t hairline-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <EditorialHeading
            eyebrow={SITE_CONFIG.portfolio.sectionLabel}
            title={SITE_CONFIG.portfolio.heading}
            description={SITE_CONFIG.portfolio.disclaimer}
            theme="dark"
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-5 border-b border-ivory/10"
          role="tablist"
          aria-label="Filter portfolio by event category"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isActive
                    ? "text-obsidian"
                    : "text-ivory-ink-muted hover:text-ivory border border-ivory/12"
                }`}
              >
                {isActive ? (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute inset-0 bg-bronze"
                  />
                ) : null}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Gallery Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              // Asymmetrical layout spans on desktop
              const colSpanClass =
                idx % 5 === 0
                  ? "md:col-span-8"
                  : idx % 5 === 1
                  ? "md:col-span-4"
                  : idx % 5 === 2
                  ? "md:col-span-5"
                  : idx % 5 === 3
                  ? "md:col-span-7"
                  : "md:col-span-6";

              const aspectClass =
                idx % 5 === 1
                  ? "aspect-[4/5] md:aspect-auto md:h-full min-h-[340px]"
                  : "aspect-[16/10] sm:aspect-[16/9] md:min-h-[340px]";

              return (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className={`${colSpanClass} group relative overflow-hidden bg-charcoal border border-ivory/10`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className={`relative block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze ${aspectClass}`}
                    aria-label={`Inspect ${item.title} demo portfolio item`}
                  >
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 60vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-obsidian/15 opacity-90 group-hover:opacity-95 transition-opacity duration-500"
                      aria-hidden="true"
                    />

                    {/* Top Demo Tag */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-obsidian/80 backdrop-blur-sm text-bronze-light px-2.5 py-1 border border-bronze/35">
                        {item.formatLabel}
                      </span>
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-obsidian/75 backdrop-blur-sm border border-ivory/20 text-ivory opacity-85 group-hover:border-bronze group-hover:text-bronze-light transition-colors">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    {/* Bottom Editorial Caption */}
                    <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light mb-2">
                        {item.category}
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-normal leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-ivory-ink-muted line-clamp-2 max-w-xl">
                        {item.shortDescription}
                      </p>
                      <div className="mt-4 flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-ivory/75">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-bronze" />
                          {item.location}
                        </span>
                        <span className="text-bronze-light group-hover:underline underline-offset-4">
                          View Study
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal delay={0.1} className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-ivory/10 pt-6">
          <p className="font-mono text-[11px] text-ivory-ink-muted">
            Note: Gallery items above are clearly labeled demo concepts using placeholder editorial photography.
          </p>
          <button
            type="button"
            onClick={() => jumpToEnquiry()}
            className="font-mono text-[11px] uppercase tracking-[0.18em] text-bronze-light hover:text-ivory transition-colors cursor-pointer self-start sm:self-auto"
          >
            Request Concept Proposal →
          </button>
        </Reveal>
      </div>

      {/* Full-Screen Editorial Lightbox */}
      <AnimatePresence>
        {lightboxItem ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-obsidian/96 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxItem.title}
            onClick={() => setLightboxItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-charcoal border border-ivory/15 overflow-hidden max-h-[90vh] flex flex-col lg:grid lg:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close gallery lightbox"
                className="absolute top-4 right-4 z-20 w-10 h-10 bg-obsidian/85 border border-ivory/20 text-ivory hover:border-bronze hover:text-bronze-light flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] lg:min-h-[520px] bg-obsidian">
                <Image
                  src={lightboxItem.image}
                  alt={lightboxItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light border border-bronze/40 px-2.5 py-1">
                      {lightboxItem.formatLabel}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-ink-muted">
                      {lightboxItem.category}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl text-ivory font-normal">
                    {lightboxItem.title}
                  </h3>

                  <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-ivory-ink-muted">
                    <MapPin className="w-3.5 h-3.5 text-bronze" />
                    {lightboxItem.location}
                  </p>

                  <p className="mt-5 text-sm sm:text-base text-ivory/85 leading-relaxed">
                    {lightboxItem.shortDescription}
                  </p>

                  <div className="mt-6 pt-5 border-t border-ivory/10">
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light mb-3">
                      Production Notes
                    </p>
                    <ul className="space-y-2">
                      {lightboxItem.productionNotes.map((note) => (
                        <li
                          key={note}
                          className="text-xs sm:text-sm text-ivory-ink-muted flex items-start gap-2"
                        >
                          <span className="w-1 h-1 rounded-full bg-bronze mt-2 shrink-0" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (currentIndex - 1 + filteredItems.length) %
                          filteredItems.length;
                        setLightboxItem(filteredItems[prevIdx]);
                      }}
                      aria-label="Previous study"
                      className="w-9 h-9 border border-ivory/20 flex items-center justify-center text-ivory hover:border-bronze cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (currentIndex + 1) % filteredItems.length;
                        setLightboxItem(filteredItems[nextIdx]);
                      }}
                      aria-label="Next study"
                      className="w-9 h-9 border border-ivory/20 flex items-center justify-center text-ivory hover:border-bronze cursor-pointer transition-colors"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const cat = lightboxItem.category;
                      const title = lightboxItem.title;
                      setLightboxItem(null);
                      jumpToEnquiry({
                        category: cat,
                        note: `Interested in an event concept similar to "${title}" (Demo Study).`,
                      });
                    }}
                    className="px-4 py-2.5 bg-bronze text-obsidian font-mono text-[11px] uppercase tracking-[0.16em] font-medium hover:bg-bronze-light transition-colors cursor-pointer"
                  >
                    Enquire Similar Format
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
