"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, type ServiceCategory } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

function ServiceCard({
  service,
  index,
}: {
  service: ServiceCategory;
  index: number;
}) {
  const { jumpToEnquiry } = useEnquiryContext();
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <Reveal delay={index * 0.06}>
      <article className="group border border-ivory/12 bg-charcoal-soft/50 transition-colors duration-500 hover:border-bronze/45">
        {/* Large image-led presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div
            className={`lg:col-span-6 relative aspect-[16/10] overflow-hidden bg-obsidian ${
              index % 2 === 1 ? "lg:order-2" : ""
            }`}
          >
            <Image
              src={service.image}
              alt={service.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-obsidian/20 pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="font-mono text-[11px] bg-obsidian/85 backdrop-blur-sm text-bronze-light px-2.5 py-1 border border-bronze/30">
                {service.index}
              </span>
              {service.isPlaceholderCategory ? (
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] bg-obsidian/85 backdrop-blur-sm text-ivory-ink-muted px-2.5 py-1 border border-ivory/15">
                  {service.tag}
                </span>
              ) : null}
            </div>
          </div>

          <div
            className={`lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between ${
              index % 2 === 1 ? "lg:order-1" : ""
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-serif text-3xl sm:text-4xl text-ivory font-normal tracking-[-0.01em]">
                  {service.name}
                </h3>
              </div>

              <p className="mt-4 text-ivory-ink-muted text-base leading-relaxed">
                {service.summary}
              </p>

              {/* Ideal for tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {service.idealFor.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[10px] uppercase tracking-[0.14em] text-ivory/80 border border-ivory/15 px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Expandable details */}
              <div className="mt-6 border-t border-ivory/10 pt-4">
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  aria-expanded={expanded}
                  className="w-full flex items-center justify-between py-1 text-left font-mono text-[11px] uppercase tracking-[0.18em] text-bronze-light hover:text-ivory transition-colors cursor-pointer"
                >
                  <span>{expanded ? "Hide Scope Details" : "Explore Scope & Structure"}</span>
                  {expanded ? (
                    <Minus className="w-4 h-4 shrink-0" />
                  ) : (
                    <Plus className="w-4 h-4 shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden"
                    >
                      <div className="pt-4 space-y-4">
                        <p className="text-sm text-ivory/85 leading-relaxed">
                          {service.editorialLead}
                        </p>
                        <ul className="space-y-2">
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-sm text-ivory-ink-muted"
                            >
                              <span
                                className="w-1.5 h-1.5 rounded-full bg-bronze mt-2 shrink-0"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-ivory/10 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() =>
                  jumpToEnquiry({
                    category: service.enquiryCategoryValue,
                    note: `Enquiry initiated from ${service.name} capability section.`,
                  })
                }
                className="group/btn inline-flex items-center gap-2.5 px-5 py-3 bg-bronze text-obsidian text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors cursor-pointer"
              >
                <span>Enquire About {service.name}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-charcoal text-ivory py-24 sm:py-32 border-t hairline-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 sm:mb-16">
          <EditorialHeading
            eyebrow={SITE_CONFIG.servicesIntro.sectionLabel}
            title={SITE_CONFIG.servicesIntro.heading}
            description={SITE_CONFIG.servicesIntro.note}
            theme="dark"
          />
          <Reveal delay={0.15}>
            <div className="border border-bronze/30 bg-obsidian/60 px-4 py-3 max-w-xs">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light">
                Modular Architecture
              </p>
              <p className="mt-1 text-xs text-ivory-ink-muted leading-relaxed">
                Categories are data-driven in <code className="text-ivory">data/site-config.ts</code> for effortless updates once final service offerings are confirmed.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="space-y-8 sm:space-y-10">
          {SITE_CONFIG.services.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
