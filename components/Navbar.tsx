"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandMark, EDITORIAL_EASE } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";
import { SITE_CONFIG } from "@/data/site-config";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "services", label: "Services", href: "#services" },
  { id: "our-work", label: "Our Work", href: "#our-work" },
  { id: "corporate", label: "Corporate Events", href: "#corporate" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export function Navbar() {
  const { jumpToEnquiry } = useEnquiryContext();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const targetId = href.replace("#", "");
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-obsidian/94 backdrop-blur-md border-b border-ivory/10 py-3.5"
            : "bg-gradient-to-b from-obsidian/80 via-obsidian/40 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#home");
            }}
            className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze"
            aria-label="AG Infinity Event Management Home"
          >
            <BrandMark className="w-9 h-9 transition-transform duration-500 group-hover:scale-[1.03]" />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-xl sm:text-[22px] tracking-[0.04em] text-ivory">
                {SITE_CONFIG.brand.name}
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-bronze-light mt-1">
                Event Management
              </span>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`relative py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                    isActive
                      ? "text-ivory"
                      : "text-ivory-ink-muted hover:text-ivory"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-px bg-bronze"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => jumpToEnquiry()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-bronze text-obsidian text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors duration-300 cursor-pointer"
            >
              <span>Request a Quote</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-ivory/20 text-ivory hover:border-bronze transition-colors cursor-pointer"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height navigation drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-lg lg:hidden flex flex-col justify-between pt-24 pb-8 px-6 overflow-y-auto"
          >
            <nav className="flex flex-col border-t border-ivory/10" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.4, ease: EDITORIAL_EASE }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`flex items-center justify-between py-4 border-b border-ivory/10 ${
                      isActive ? "text-bronze-light" : "text-ivory"
                    }`}
                  >
                    <span className="font-serif text-2xl tracking-wide">{item.label}</span>
                    <span className="font-mono text-[11px] text-ivory-ink-muted">
                      0{idx + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.45, ease: EDITORIAL_EASE }}
              className="mt-8 space-y-4"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  jumpToEnquiry();
                }}
                className="w-full flex items-center justify-center gap-2 py-4 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.2em] cursor-pointer"
              >
                <span>Request a Quote</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="font-mono text-[11px] text-center text-ivory-ink-muted">
                {SITE_CONFIG.brand.locationFull}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
