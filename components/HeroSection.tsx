"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialButton } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

export function HeroSection() {
  const { jumpToEnquiry } = useEnquiryContext();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const scrollToServices = () => {
    const el = document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-[100svh] flex items-end pb-16 sm:pb-24 pt-32 overflow-hidden bg-obsidian"
    >
      {/* Cinematic background photograph with controlled scroll parallax */}
      <motion.div
        style={{ y: imageY }}
        initial={{ scale: 1.07, opacity: 0.72 }}
        animate={{ scale: 1.01, opacity: 1 }}
        transition={{ duration: 1.4, ease: EDITORIAL_EASE }}
        className="absolute inset-0 -top-10 -bottom-10 pointer-events-none"
      >
        <Image
          src={SITE_CONFIG.hero.image}
          alt={SITE_CONFIG.hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Multi-layered editorial dark scrims for pristine legibility */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/45 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-obsidian/80 via-obsidian/30 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Main editorial composition */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8"
      >
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-bronze" aria-hidden="true" />
            <p className="font-mono text-[11px] uppercase tracking-[0.26em] text-bronze-light">
              {SITE_CONFIG.hero.eyebrow}
            </p>
          </motion.div>

          <h1 className="font-serif font-normal text-ivory text-[2.65rem] sm:text-6xl md:text-7xl lg:text-[5.25rem] leading-[1.02] tracking-[-0.02em]">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EDITORIAL_EASE }}
              className="block"
            >
              {SITE_CONFIG.hero.headlineLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.38, ease: EDITORIAL_EASE }}
              className="block text-ivory/95 italic font-light mt-1"
            >
              {SITE_CONFIG.hero.headlineLine2}
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.52, ease: EDITORIAL_EASE }}
            className="mt-7 text-base sm:text-xl text-ivory-ink-muted max-w-2xl leading-relaxed"
          >
            {SITE_CONFIG.hero.supportingCopy}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EDITORIAL_EASE }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <EditorialButton variant="primary" onClick={scrollToServices}>
              {SITE_CONFIG.hero.primaryCta}
            </EditorialButton>
            <EditorialButton
              variant="outline-light"
              onClick={() => jumpToEnquiry()}
            >
              {SITE_CONFIG.hero.secondaryCta}
            </EditorialButton>
          </motion.div>
        </div>

        {/* Bottom metadata strip + scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.85, ease: EDITORIAL_EASE }}
          className="mt-14 pt-6 border-t border-ivory/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ivory-ink-muted">
            Corporate Events • Private Celebrations • Technical Production
          </p>

          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-bronze-light hover:text-ivory transition-colors"
          >
            <span>Scroll to Explore</span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
