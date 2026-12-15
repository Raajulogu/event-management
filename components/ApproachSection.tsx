"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";

export function ApproachSection() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const stages = SITE_CONFIG.approach.stages;
  const currentStage = stages[activeStageIndex];

  return (
    <section
      id="approach"
      className="bg-ivory-muted text-ink py-24 sm:py-32 border-t hairline-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <EditorialHeading
            eyebrow={SITE_CONFIG.approach.sectionLabel}
            title={SITE_CONFIG.approach.heading}
            description={SITE_CONFIG.approach.subtext}
            theme="light"
          />
          <Reveal delay={0.15}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">
              Stage 0{activeStageIndex + 1} of 0{stages.length}
            </p>
          </Reveal>
        </div>

        {/* Interactive Stage Selector Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 border border-ink/15 bg-ivory divide-y sm:divide-y-0 sm:divide-x divide-ink/15">
          {stages.map((stage, idx) => {
            const isActive = idx === activeStageIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setActiveStageIndex(idx)}
                className={`relative p-5 sm:p-6 text-left transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze-dark ${
                  isActive ? "bg-obsidian text-ivory" : "hover:bg-ivory-muted/70 text-ink"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.22em] block ${
                    isActive ? "text-bronze-light" : "text-bronze-dark"
                  }`}
                >
                  {stage.step}
                </span>
                <span className="font-serif text-xl sm:text-2xl block mt-1.5">
                  {stage.title}
                </span>
                <span
                  className={`block mt-1 text-xs ${
                    isActive ? "text-ivory-ink-muted" : "text-ink-muted"
                  }`}
                >
                  {stage.subtitle}
                </span>
                {isActive ? (
                  <motion.span
                    layoutId="approach-stage-bar"
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-bronze"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Active Stage Spotlight Panel */}
        <motion.div
          key={currentStage.step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
          className="mt-6 bg-ivory border border-ink/15 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-3 flex items-baseline gap-4">
            <span className="font-serif text-6xl sm:text-7xl text-bronze-dark/80 leading-none">
              {currentStage.step}
            </span>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                Active Phase
              </p>
              <p className="font-serif text-2xl text-ink mt-0.5">
                {currentStage.title}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-base sm:text-lg text-ink leading-relaxed">
              {currentStage.description}
            </p>
          </div>

          <div className="lg:col-span-3 lg:border-l lg:border-ink/12 lg:pl-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">
              Primary Deliverable
            </p>
            <p className="mt-1.5 font-medium text-sm sm:text-base text-ink">
              {currentStage.outputLabel}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
