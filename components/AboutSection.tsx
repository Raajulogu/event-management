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

export function AboutSection() {
  const { jumpToEnquiry } = useEnquiryContext();

  return (
    <section id="about" className="bg-ivory text-ink py-24 sm:py-32 border-t hairline-light">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left editorial photograph with subtle clip reveal */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }}
              whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
              className="relative aspect-[3/4] w-full overflow-hidden bg-ivory-muted"
            >
              <Image
                src={SITE_CONFIG.about.image}
                alt={SITE_CONFIG.about.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 border border-ink/10 pointer-events-none"
                aria-hidden="true"
              />
            </motion.div>
            <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Editorial Presentation • Kannankurichi, Salem
            </p>
          </div>

          {/* Right narrative & editable business facts */}
          <div className="lg:col-span-7">
            <EditorialHeading
              eyebrow={SITE_CONFIG.about.sectionLabel}
              title={SITE_CONFIG.about.statement}
              theme="light"
            />

            <Reveal delay={0.18} className="mt-8 space-y-5 text-ink-muted text-base sm:text-[17px] leading-relaxed">
              <p>{SITE_CONFIG.about.leadParagraph}</p>
              <p>{SITE_CONFIG.about.bodyParagraph}</p>
            </Reveal>

            {/* Editable profile parameters — intentionally transparent about placeholders */}
            <Reveal delay={0.24} className="mt-10 border-t border-ink/15">
              <dl className="divide-y divide-ink/10">
                {SITE_CONFIG.about.editableDetails.map((item) => (
                  <div
                    key={item.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
                      {item.label}
                    </dt>
                    <dd className="flex items-center gap-3 text-sm sm:text-[15px] text-ink font-medium">
                      <span>{item.value}</span>
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 border ${
                          item.status === "Placeholder"
                            ? "border-bronze-dark/40 text-bronze-dark bg-ivory-muted"
                            : "border-ink/20 text-ink-muted"
                        }`}
                      >
                        {item.status}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center gap-5">
              <EditorialButton
                variant="outline-dark"
                onClick={() => jumpToEnquiry()}
              >
                Start a Conversation
              </EditorialButton>
              <a
                href="#brochure"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("brochure")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="font-mono text-xs uppercase tracking-[0.18em] text-ink-muted hover:text-bronze-dark underline underline-offset-8 decoration-ink/25 transition-colors"
              >
                Preview Company Brochure
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
