"use client";

import React from "react";
import { Mail, MapPin, MessageCircle, Phone, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { EditorialButton, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

export function ContactSection() {
  const { jumpToEnquiry } = useEnquiryContext();

  const whatsappDirect = `https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}?text=${encodeURIComponent(
    "Hello AG Infinity Event Management, we would like to discuss an upcoming event."
  )}`;

  return (
    <section
      id="contact"
      className="bg-ivory text-ink py-24 sm:py-32 border-t hairline-light"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <EditorialHeading
            eyebrow="10 / Contact & Location"
            title="Connect With AG Infinity in Salem."
            description="All contact endpoints below use clearly marked editable placeholders ready for verified business phone, WhatsApp, email, and street coordinates."
            theme="light"
          />

          <Reveal delay={0.14}>
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1.5 border border-bronze-dark/40 text-bronze-dark bg-ivory-muted">
              Editable Contact Directory
            </span>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-6 border-t border-ink/15 divide-y divide-ink/15">
            <Reveal delay={0.05} className="py-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-bronze-dark mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Business Phone (Placeholder)
                  </p>
                  <a
                    href={SITE_CONFIG.contact.phoneHref}
                    className="mt-1 block font-serif text-2xl text-ink hover:text-bronze-dark transition-colors"
                  >
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                </div>
              </div>
              <a
                href={SITE_CONFIG.contact.phoneHref}
                className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-2 border border-ink/20 hover:border-bronze-dark hover:bg-ink hover:text-ivory transition-colors"
              >
                Call Now
              </a>
            </Reveal>

            <Reveal delay={0.1} className="py-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <MessageCircle className="w-5 h-5 text-bronze-dark mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    WhatsApp Desk (Placeholder)
                  </p>
                  <a
                    href={whatsappDirect}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block font-serif text-2xl text-ink hover:text-bronze-dark transition-colors"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </div>
              </div>
              <a
                href={whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] uppercase tracking-[0.16em] px-3 py-2 bg-obsidian text-ivory hover:bg-bronze hover:text-obsidian transition-colors"
              >
                WhatsApp
              </a>
            </Reveal>

            <Reveal delay={0.15} className="py-6 flex items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-bronze-dark mt-1 shrink-0" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                    Business Email (Placeholder)
                  </p>
                  <a
                    href={SITE_CONFIG.contact.emailHref}
                    className="mt-1 block font-serif text-xl sm:text-2xl text-ink hover:text-bronze-dark transition-colors break-all"
                  >
                    {SITE_CONFIG.contact.emailDisplay}
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2} className="py-6 flex items-start gap-4">
              <MapPin className="w-5 h-5 text-bronze-dark mt-1 shrink-0" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted">
                  Office Location (Kannankurichi, Salem)
                </p>
                <p className="mt-1 text-base text-ink leading-relaxed">
                  {SITE_CONFIG.contact.streetAddressPlaceholder}
                </p>
                <p className="mt-2 font-mono text-[11px] text-ink-muted">
                  {SITE_CONFIG.contact.officeHoursPlaceholder}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="pt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4">
                {SITE_CONFIG.contact.socialLinks.map((soc) => (
                  <span
                    key={soc.label}
                    className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted border border-ink/15 px-3 py-1.5"
                    title={soc.note}
                  >
                    {soc.label} • Placeholder
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right: Architectural Location & Map Placeholder */}
          <div className="lg:col-span-6">
            <Reveal delay={0.15} className="h-full">
              <div className="h-full min-h-[380px] bg-obsidian text-ivory border border-ink/15 p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                {/* Subtle architectural coordinate grid decoration */}
                <div
                  className="absolute inset-0 opacity-15 pointer-events-none"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(184,148,94,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(184,148,94,0.35) 1px, transparent 1px)",
                    backgroundSize: "44px 44px",
                  }}
                  aria-hidden="true"
                />

                <div className="relative z-10">
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                    Google Maps Integration Placeholder
                  </p>
                  <h3 className="mt-3 font-serif text-3xl sm:text-4xl text-ivory font-normal">
                    Kannankurichi, Salem
                  </h3>
                  <p className="mt-2 font-mono text-xs text-ivory-ink-muted">
                    Tamil Nadu, India • Serving Salem & Surrounding Regions
                  </p>
                </div>

                <div className="relative z-10 my-8 p-5 bg-charcoal/90 border border-ivory/15">
                  <p className="font-mono text-[11px] text-ivory">
                    Map Embed Ready
                  </p>
                  <p className="mt-1.5 text-xs text-ivory-ink-muted leading-relaxed">
                    Once the exact Google Business Profile pin and verified street address are confirmed, an interactive Google Maps embed or direct directions pin can be connected here cleanly without layout shift.
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap items-center gap-4">
                  <a
                    href={SITE_CONFIG.contact.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors"
                  >
                    <span>View Kannankurichi on Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <EditorialButton
                    variant="outline-light"
                    onClick={() => jumpToEnquiry()}
                  >
                    Open Event Enquiry
                  </EditorialButton>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
