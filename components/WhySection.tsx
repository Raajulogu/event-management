"use client";

import React from "react";
import { SITE_CONFIG } from "@/data/site-config";
import { EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";

export function WhySection() {
  return (
    <section
      id="why-ag-infinity"
      className="bg-ivory text-ink py-24 sm:py-32 border-t hairline-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left sticky editorial thesis */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <EditorialHeading
                eyebrow={SITE_CONFIG.whyAgInfinity.sectionLabel}
                title={SITE_CONFIG.whyAgInfinity.heading}
                description={SITE_CONFIG.whyAgInfinity.subtext}
                theme="light"
              />

              <Reveal delay={0.2} className="mt-8 p-6 bg-ivory-muted border-l-2 border-bronze-dark">
                <p className="font-serif text-xl sm:text-2xl text-ink leading-snug italic">
                  &ldquo;Why should a company trust AG Infinity with an important event?&rdquo;
                </p>
                <p className="mt-3 text-sm text-ink-muted leading-relaxed">
                  Because high-stakes corporate and private occasions depend less on loud promises and more on preparation, clear timelines, and composed execution on the day itself.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right architectural ledger — avoids generic icon-card grids */}
          <div className="lg:col-span-7">
            <div className="border-t border-ink/15 divide-y divide-ink/15">
              {SITE_CONFIG.whyAgInfinity.pillars.map((pillar, idx) => (
                <Reveal key={pillar.index} delay={idx * 0.05}>
                  <div className="group py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-6 items-baseline transition-colors duration-300 hover:bg-ivory-muted/60 px-2 sm:px-4 -mx-2 sm:-mx-4">
                    <div className="sm:col-span-2 flex items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.2em] text-bronze-dark">
                        {pillar.index}
                      </span>
                      <span className="hidden sm:block h-px flex-1 bg-ink/15 group-hover:bg-bronze-dark transition-colors duration-300" />
                    </div>

                    <div className="sm:col-span-10">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-2xl sm:text-[1.75rem] text-ink font-normal group-hover:text-bronze-dark transition-colors">
                          {pillar.title}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                          {pillar.detail}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm sm:text-base text-ink-muted leading-relaxed max-w-xl">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
