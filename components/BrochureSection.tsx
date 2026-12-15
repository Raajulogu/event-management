"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, FileText } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import {
  BrandMark,
  EDITORIAL_EASE,
  EditorialButton,
  EditorialHeading,
  Reveal,
} from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

export function BrochureSection() {
  const { jumpToEnquiry } = useEnquiryContext();
  const pages = SITE_CONFIG.brochure.pages;
  const [activePageIndex, setActivePageIndex] = useState(0);
  const currentPage = pages[activePageIndex];

  return (
    <section
      id="brochure"
      className="bg-obsidian text-ivory py-24 sm:py-32 border-t hairline-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Copy & Download CTA */}
          <div className="lg:col-span-5">
            <EditorialHeading
              eyebrow={SITE_CONFIG.brochure.sectionLabel}
              title={SITE_CONFIG.brochure.headline}
              description={SITE_CONFIG.brochure.description}
              theme="dark"
            />

            <Reveal delay={0.18} className="mt-6">
              <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light border border-bronze/35 px-3 py-1.5 bg-charcoal">
                <FileText className="w-3.5 h-3.5" />
                {SITE_CONFIG.brochure.badge}
              </span>
            </Reveal>

            <Reveal delay={0.24} className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={SITE_CONFIG.brochure.downloadPath}
                download={SITE_CONFIG.brochure.downloadFilename}
                className="group inline-flex items-center gap-3 px-6 py-3.5 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>Download Brochure (PDF)</span>
              </a>

              <EditorialButton
                variant="outline-light"
                onClick={() => jumpToEnquiry()}
              >
                Request Custom Proposal
              </EditorialButton>
            </Reveal>
          </div>

          {/* Right Interactive Digital Brochure Preview */}
          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <div className="border border-ivory/15 bg-charcoal shadow-2xl">
                {/* Brochure Folio Top Chrome */}
                <div className="px-5 sm:px-7 py-4 border-b border-ivory/12 flex flex-wrap items-center justify-between gap-4 bg-obsidian/50">
                  <div className="flex items-center gap-3">
                    <BrandMark className="w-7 h-7" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-ink-muted">
                      Interactive Profile Preview
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {pages.map((page, idx) => (
                      <button
                        key={page.tab}
                        type="button"
                        onClick={() => setActivePageIndex(idx)}
                        className={`px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                          idx === activePageIndex
                            ? "bg-bronze text-obsidian font-medium"
                            : "text-ivory-ink-muted hover:text-ivory border border-ivory/10"
                        }`}
                      >
                        {page.tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brochure Spread Canvas */}
                <div className="p-7 sm:p-10 min-h-[340px] flex flex-col justify-between bg-gradient-to-br from-charcoal via-charcoal to-obsidian">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentPage.tab}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                        {currentPage.subtitle}
                      </p>
                      <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-ivory font-normal">
                        {currentPage.title}
                      </h3>

                      <ul className="mt-7 space-y-3.5 border-t border-ivory/12 pt-6">
                        {currentPage.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3 text-sm sm:text-[15px] text-ivory/85 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 bg-bronze mt-2 shrink-0" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>

                  <div className="mt-8 pt-4 border-t border-ivory/10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-ink-muted">
                    <span>{SITE_CONFIG.brand.fullName}</span>
                    <span>Kannankurichi, Salem • Demo Folio</span>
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
