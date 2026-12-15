"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-config";
import {
  EDITORIAL_EASE,
  EditorialButton,
  EditorialHeading,
  Reveal,
} from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

export function CorporateSection() {
  const { jumpToEnquiry } = useEnquiryContext();

  return (
    <section
      id="corporate"
      className="bg-charcoal text-ivory py-24 sm:py-32 border-t hairline-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Narrative & Illustrative Corporate Requirements */}
          <div className="lg:col-span-7">
            <EditorialHeading
              eyebrow={SITE_CONFIG.corporate.sectionLabel}
              title={SITE_CONFIG.corporate.headline}
              description={SITE_CONFIG.corporate.subheadline}
              theme="dark"
            />

            <Reveal delay={0.16}>
              <p className="mt-6 text-ivory-ink-muted text-base leading-relaxed max-w-2xl">
                {SITE_CONFIG.corporate.description}
              </p>
            </Reveal>

            <Reveal delay={0.22} className="mt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bronze-light mb-4">
                Illustrative Corporate Event Requirements (Not Confirmed Service Claims)
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-ivory/12 border border-ivory/12">
                {SITE_CONFIG.corporate.illustrativeRequirements.map((req) => (
                  <div
                    key={req.title}
                    className="bg-obsidian/90 p-5 sm:p-6 transition-colors duration-300 hover:bg-charcoal-soft"
                  >
                    <h3 className="font-serif text-xl text-ivory font-normal">
                      {req.title}
                    </h3>
                    <p className="mt-2 text-xs text-ivory-ink-muted leading-relaxed">
                      {req.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.28} className="mt-10 flex flex-wrap items-center gap-5">
              <EditorialButton
                variant="primary"
                onClick={() =>
                  jumpToEnquiry({
                    category: "Corporate Events",
                    supportOption: "End-to-End Event Planning",
                    note: "Corporate event consultation request from Corporate Solutions section.",
                  })
                }
              >
                {SITE_CONFIG.corporate.ctaLabel}
              </EditorialButton>
              <span className="font-mono text-[11px] text-ivory-ink-muted">
                Preselects Corporate Events in the quotation brief
              </span>
            </Reveal>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
              className="relative aspect-[3/4] w-full overflow-hidden border border-ivory/15 bg-obsidian"
            >
              <Image
                src={SITE_CONFIG.corporate.image}
                alt={SITE_CONFIG.corporate.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent pointer-events-none"
                aria-hidden="true"
              />
              <div className="absolute bottom-6 left-6 right-6 border-t border-ivory/20 pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                  For HR, Admin & Leadership Teams
                </p>
                <p className="mt-1.5 font-serif text-xl text-ivory">
                  Dedicated single-point coordination in Salem & Tamil Nadu
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
