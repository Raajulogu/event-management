"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

export function BrandMark({
  className = "w-9 h-9",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const strokePrimary = tone === "light" ? "#f7f4ee" : "#181614";
  const strokeAccent = "#b8945e";

  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="42"
        height="42"
        stroke={strokeAccent}
        strokeOpacity="0.45"
        strokeWidth="1"
      />
      {/* Architectural A + Infinity ribbon */}
      <path
        d="M11 31L18.5 13L24.5 27.5"
        stroke={strokePrimary}
        strokeWidth="1.5"
        strokeLinecap="square"
      />
      <path d="M13.8 24.5H21.8" stroke={strokeAccent} strokeWidth="1.25" />
      <path
        d="M23.5 21.5C23.5 18.46 25.96 16 29 16C31.76 16 33.5 17.85 33.5 20.5C33.5 23.85 30.85 26 27.9 26C25.95 26 24.6 25.05 23.85 23.95"
        stroke={strokeAccent}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function EditorialHeading({
  eyebrow,
  title,
  description,
  theme = "dark",
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "dark" | "light";
  align?: "left" | "center";
}) {
  const isDark = theme === "dark";

  return (
    <div className={align === "center" ? "text-center max-w-3xl mx-auto" : "max-w-3xl"}>
      <Reveal y={14}>
        <p
          className={`font-mono text-[11px] uppercase tracking-[0.24em] mb-4 ${
            isDark ? "text-bronze-light" : "text-bronze-dark"
          }`}
        >
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.08} y={18}>
        <h2
          className={`font-serif text-3xl sm:text-4xl lg:text-[3.25rem] font-normal leading-[1.08] tracking-[-0.015em] ${
            isDark ? "text-ivory" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.14} y={16}>
          <p
            className={`mt-5 text-base sm:text-[17px] leading-relaxed max-w-2xl ${
              align === "center" ? "mx-auto" : ""
            } ${isDark ? "text-ivory-ink-muted" : "text-ink-muted"}`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function EditorialButton({
  children,
  onClick,
  href,
  variant = "primary",
  className = "",
  showArrow = true,
  type = "button",
  download,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "outline-light" | "outline-dark" | "ghost-light";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
  download?: string;
}) {
  const base =
    "group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze";

  const variants: Record<NonNullable<typeof variant>, string> = {
    primary:
      "bg-bronze text-obsidian hover:bg-bronze-light active:translate-y-px",
    "outline-light":
      "border border-ivory/30 text-ivory hover:border-bronze hover:text-bronze-light bg-transparent",
    "outline-dark":
      "border border-ink/25 text-ink hover:border-bronze-dark hover:bg-ink hover:text-ivory bg-transparent",
    "ghost-light":
      "text-ivory-ink-muted hover:text-bronze-light px-0 py-2",
  };

  const content = (
    <>
      <span>{children}</span>
      {showArrow ? (
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      ) : null}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        download={download}
        className={`${base} ${variants[variant]} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {content}
    </button>
  );
}
