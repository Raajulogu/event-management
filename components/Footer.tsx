"use client";

import React from "react";
import { ArrowUp, MessageCircle, Phone, FileEdit } from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { BrandMark } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

export function Footer() {
  const { jumpToEnquiry } = useEnquiryContext();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-obsidian text-ivory border-t hairline-dark pb-20 lg:pb-0">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-20 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-ivory/12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <div className="flex items-center gap-3.5">
              <BrandMark className="w-9 h-9" />
              <div>
                <p className="font-serif text-2xl text-ivory">
                  {SITE_CONFIG.brand.fullName}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
                  {SITE_CONFIG.brand.locationShort}
                </p>
              </div>
            </div>
            <p className="text-sm text-ivory-ink-muted leading-relaxed max-w-sm">
              {SITE_CONFIG.brand.tagline} Dedicated planning, coordination, and visual execution for corporate gatherings and curated private celebrations in Salem, Tamil Nadu.
            </p>
            <div>
              <button
                type="button"
                onClick={() => jumpToEnquiry()}
                className="px-5 py-3 bg-bronze text-obsidian font-mono text-[11px] uppercase tracking-[0.18em] font-medium hover:bg-bronze-light transition-colors cursor-pointer"
              >
                Request a Quotation
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-ivory-ink-muted">
              {[
                { label: "Home", id: "home" },
                { label: "About", id: "about" },
                { label: "Services", id: "services" },
                { label: "Our Work", id: "our-work" },
                { label: "Corporate Events", id: "corporate" },
                { label: "Brochure", id: "brochure" },
                { label: "Contact", id: "contact" },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.id);
                    }}
                    className="hover:text-ivory transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Categories */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
              Capabilities (Placeholders)
            </p>
            <ul className="space-y-2.5 text-sm text-ivory-ink-muted">
              {SITE_CONFIG.services.map((srv) => (
                <li key={srv.id}>
                  <button
                    type="button"
                    onClick={() =>
                      jumpToEnquiry({ category: srv.enquiryCategoryValue })
                    }
                    className="hover:text-ivory transition-colors text-left cursor-pointer"
                  >
                    {srv.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-2 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-bronze-light">
              Salem Office
            </p>
            <div className="space-y-2 text-sm text-ivory-ink-muted">
              <p>{SITE_CONFIG.brand.locationFull}</p>
              <p className="font-mono text-xs">{SITE_CONFIG.contact.phoneDisplay}</p>
              <p className="font-mono text-xs break-all">
                {SITE_CONFIG.contact.emailDisplay}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-[11px] text-ivory-ink-muted">
            © 2026 {SITE_CONFIG.brand.fullName}. Frontend Proposal & Demo Experience.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-ink-muted hover:text-bronze-light transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

export function FloatingActions() {
  const { jumpToEnquiry } = useEnquiryContext();

  const whatsappQuickUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}?text=${encodeURIComponent(
    "Hello AG Infinity Event Management, we would like to enquire about an event."
  )}`;

  return (
    <>
      {/* Desktop Floating WhatsApp Action */}
      <a
        href={whatsappQuickUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="hidden lg:inline-flex fixed bottom-7 right-7 z-40 items-center gap-2.5 px-4 py-3 bg-obsidian/95 border border-bronze/60 text-ivory shadow-xl hover:bg-bronze hover:text-obsidian transition-colors duration-300"
      >
        <MessageCircle className="w-4 h-4 text-bronze-light group-hover:text-obsidian" />
        <span className="font-mono text-[11px] uppercase tracking-[0.16em]">
          WhatsApp
        </span>
      </a>

      {/* Mobile Sticky Quick Contact Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-obsidian/96 backdrop-blur-md border-t border-ivory/15 grid grid-cols-3 divide-x divide-ivory/15">
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="flex items-center justify-center gap-1.5 py-3.5 text-ivory font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          <Phone className="w-3.5 h-3.5 text-bronze-light" />
          <span>Call</span>
        </a>
        <a
          href={whatsappQuickUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 py-3.5 text-ivory font-mono text-[10px] uppercase tracking-[0.14em]"
        >
          <MessageCircle className="w-3.5 h-3.5 text-bronze-light" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={() => jumpToEnquiry()}
          className="flex items-center justify-center gap-1.5 py-3.5 bg-bronze text-obsidian font-mono text-[10px] font-medium uppercase tracking-[0.14em] cursor-pointer"
        >
          <FileEdit className="w-3.5 h-3.5" />
          <span>Quote</span>
        </button>
      </div>
    </>
  );
}
