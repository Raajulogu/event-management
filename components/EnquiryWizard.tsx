"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site-config";
import { EDITORIAL_EASE, EditorialHeading, Reveal } from "@/components/ui/SectionPrimitives";
import { useEnquiryContext } from "@/components/EnquiryContext";

interface EnquiryFormState {
  // Step 1
  eventCategory: string;
  eventName: string;
  expectedDate: string;
  eventLocation: string;
  attendees: string;
  // Step 2
  supportTypes: string[];
  eventObjectives: string;
  additionalRequirements: string;
  budgetRange: string;
  // Step 3
  contactName: string;
  companyName: string;
  phone: string;
  email: string;
  additionalMessage: string;
}

const INITIAL_FORM: EnquiryFormState = {
  eventCategory: "Corporate Events",
  eventName: "",
  expectedDate: "",
  eventLocation: "Salem, Tamil Nadu",
  attendees: "",
  supportTypes: ["End-to-End Event Planning"],
  eventObjectives: "",
  additionalRequirements: "",
  budgetRange: SITE_CONFIG.enquiry.budgetRanges[0],
  contactName: "",
  companyName: "",
  phone: "",
  email: "",
  additionalMessage: "",
};

const STEPS = [
  { id: 1, title: "Event Information" },
  { id: 2, title: "Requirements" },
  { id: 3, title: "Contact Information" },
  { id: 4, title: "Review & Send" },
];

export function EnquiryWizard() {
  const { preselectedCategory, preselectedSupport, preselectedNote, preselectNonce } =
    useEnquiryContext();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedDemo, setSubmittedDemo] = useState(false);
  const [copied, setCopied] = useState(false);

  // Sync context pre-selections into the form without losing already typed contact info
  useEffect(() => {
    if (preselectNonce === 0) return;
    setSubmittedDemo(false);
    setStep(1);
    setForm((prev) => ({
      ...prev,
      eventCategory: preselectedCategory ?? prev.eventCategory,
      supportTypes:
        preselectedSupport && !prev.supportTypes.includes(preselectedSupport)
          ? [...prev.supportTypes, preselectedSupport]
          : prev.supportTypes,
      additionalMessage:
        preselectedNote && !prev.additionalMessage
          ? preselectedNote
          : prev.additionalMessage,
    }));
  }, [preselectNonce, preselectedCategory, preselectedSupport, preselectedNote]);

  const updateField = <K extends keyof EnquiryFormState>(
    key: K,
    value: EnquiryFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleSupportType = (option: string) => {
    setForm((prev) => {
      const exists = prev.supportTypes.includes(option);
      const next = exists
        ? prev.supportTypes.filter((o) => o !== option)
        : [...prev.supportTypes, option];
      return { ...prev, supportTypes: next };
    });
    setErrors((prev) => {
      if (!prev.supportTypes) return prev;
      const next = { ...prev };
      delete next.supportTypes;
      return next;
    });
  };

  const validateStep = (targetStep: number): boolean => {
    const nextErrors: Record<string, string> = {};
    if (targetStep === 1) {
      if (!form.eventCategory.trim()) {
        nextErrors.eventCategory = "Please select an event category.";
      }
      if (!form.expectedDate.trim()) {
        nextErrors.expectedDate = "Please provide an expected or tentative date.";
      }
      if (!form.eventLocation.trim()) {
        nextErrors.eventLocation = "Please enter the planned city or venue area.";
      }
      if (!form.attendees.trim()) {
        nextErrors.attendees = "Please enter an approximate attendee count.";
      }
    } else if (targetStep === 2) {
      if (form.supportTypes.length === 0) {
        nextErrors.supportTypes = "Select at least one area of support.";
      }
      if (!form.eventObjectives.trim()) {
        nextErrors.eventObjectives = "Briefly describe your event objectives.";
      }
    } else if (targetStep === 3) {
      if (!form.contactName.trim()) {
        nextErrors.contactName = "Please enter your name.";
      }
      if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 8) {
        nextErrors.phone = "Please enter a valid contact phone number.";
      }
      if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
        nextErrors.email = "Please enter a valid email address.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep((s) => Math.min(4, s + 1));
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
  };

  const formattedBriefText = useMemo(() => {
    return [
      "AG INFINITY EVENT MANAGEMENT — EVENT ENQUIRY BRIEF",
      "--------------------------------------------------",
      `Category: ${form.eventCategory}`,
      `Event Name: ${form.eventName || "Not specified yet"}`,
      `Expected Date: ${form.expectedDate || "TBD"}`,
      `Location: ${form.eventLocation || "TBD"}`,
      `Approx. Attendees: ${form.attendees || "TBD"}`,
      "",
      `Support Required: ${form.supportTypes.join(", ") || "TBD"}`,
      `Objectives: ${form.eventObjectives || "Not specified"}`,
      `Additional Requirements: ${form.additionalRequirements || "None"}`,
      `Estimated Budget: ${form.budgetRange || "Not specified"}`,
      "",
      `Contact Name: ${form.contactName}`,
      `Company: ${form.companyName || "Individual / Not specified"}`,
      `Phone: ${form.phone}`,
      `Email: ${form.email}`,
      `Message: ${form.additionalMessage || "None"}`,
    ].join("\n");
  }, [form]);

  const whatsappUrl = useMemo(() => {
    const encoded = encodeURIComponent(formattedBriefText);
    return `https://wa.me/${SITE_CONFIG.contact.whatsappNumberRaw}?text=${encoded}`;
  }, [formattedBriefText]);

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(formattedBriefText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmitDemo = () => {
    setSubmittedDemo(true);
  };

  const inputBase =
    "w-full bg-obsidian border border-ivory/20 px-4 py-3 text-sm text-ivory placeholder:text-ivory-ink-muted/60 focus:outline-none focus:border-bronze transition-colors";
  const labelBase =
    "block font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-ink-muted mb-2";

  return (
    <section
      id="enquiry"
      className="bg-charcoal text-ivory py-24 sm:py-32 border-t hairline-dark"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Context & Progress Rail */}
          <div className="lg:col-span-4">
            <EditorialHeading
              eyebrow={SITE_CONFIG.enquiry.sectionLabel}
              title={SITE_CONFIG.enquiry.heading}
              description={SITE_CONFIG.enquiry.subtext}
              theme="dark"
            />

            <Reveal delay={0.18} className="mt-10 border-t border-ivory/12 pt-6 space-y-3">
              {STEPS.map((s) => {
                const isCurrent = step === s.id && !submittedDemo;
                const isDone = step > s.id || submittedDemo;
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={s.id > step && !submittedDemo}
                    onClick={() => {
                      if (s.id < step || submittedDemo) {
                        setSubmittedDemo(false);
                        setStep(s.id);
                      }
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 border text-left transition-colors ${
                      isCurrent
                        ? "border-bronze bg-obsidian text-ivory"
                        : isDone
                        ? "border-ivory/20 bg-obsidian/40 text-ivory cursor-pointer hover:border-bronze/50"
                        : "border-ivory/10 text-ivory-ink-muted/60 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-mono text-xs ${
                          isCurrent || isDone ? "text-bronze-light" : "text-ivory-ink-muted/50"
                        }`}
                      >
                        0{s.id}
                      </span>
                      <span className="text-xs font-mono uppercase tracking-[0.16em]">
                        {s.title}
                      </span>
                    </div>
                    {isDone ? <Check className="w-4 h-4 text-bronze-light" /> : null}
                  </button>
                );
              })}
            </Reveal>

            <p className="mt-6 font-mono text-[10px] leading-relaxed text-ivory-ink-muted">
              Frontend Demo Notice: Form state stays locally in your browser and is structured for seamless future API/CRM integration.
            </p>
          </div>

          {/* Right Multi-Step Wizard Surface */}
          <div className="lg:col-span-8">
            <div className="bg-obsidian/90 border border-ivory/15 p-6 sm:p-10">
              {submittedDemo ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-3 text-bronze-light">
                    <span className="w-9 h-9 border border-bronze flex items-center justify-center">
                      <Check className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em]">
                        Frontend Enquiry Preview Prepared
                      </p>
                      <h3 className="font-serif text-3xl text-ivory">
                        Your Event Brief Is Ready
                      </h3>
                    </div>
                  </div>

                  <div className="p-4 border border-bronze/40 bg-charcoal-soft/70 text-xs sm:text-sm text-ivory/90 leading-relaxed">
                    <strong>Demo Mode Notice:</strong> This is a frontend demonstration project, so no details were saved to a database or transmitted automatically to a backend server. Use WhatsApp below or copy your formatted brief to share directly.
                  </div>

                  <div className="bg-charcoal border border-ivory/12 p-5 font-mono text-xs text-ivory-ink-muted whitespace-pre-wrap leading-relaxed">
                    {formattedBriefText}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex items-center gap-2 px-5 py-3.5 border border-ivory/25 text-ivory text-xs font-mono uppercase tracking-[0.16em] hover:border-bronze transition-colors cursor-pointer"
                    >
                      <Copy className="w-4 h-4" />
                      <span>{copied ? "Copied Brief" : "Copy Brief"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedDemo(false);
                        setStep(1);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-3.5 text-ivory-ink-muted hover:text-ivory text-xs font-mono uppercase tracking-[0.16em] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit Details</span>
                    </button>
                  </div>
                </motion.div>
              ) : (
                <AnimatePresence mode="wait">
                  {step === 1 ? (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="space-y-6"
                    >
                      <div className="border-b border-ivory/12 pb-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                          Step 01 of 04
                        </p>
                        <h3 className="font-serif text-3xl text-ivory mt-1">
                          Event Information
                        </h3>
                      </div>

                      <div>
                        <label className={labelBase}>Event Category *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {SITE_CONFIG.enquiry.categories.map((cat) => {
                            const selected = form.eventCategory === cat;
                            return (
                              <button
                                key={cat}
                                type="button"
                                onClick={() => updateField("eventCategory", cat)}
                                className={`px-4 py-3 text-left text-sm border transition-colors cursor-pointer ${
                                  selected
                                    ? "border-bronze bg-bronze/15 text-ivory"
                                    : "border-ivory/15 bg-charcoal/50 text-ivory-ink-muted hover:border-ivory/35"
                                }`}
                              >
                                {cat}
                              </button>
                            );
                          })}
                        </div>
                        {errors.eventCategory ? (
                          <p className="mt-1.5 text-xs text-bronze-light">{errors.eventCategory}</p>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="eventName" className={labelBase}>
                            Event Name (Optional)
                          </label>
                          <input
                            id="eventName"
                            type="text"
                            value={form.eventName}
                            onChange={(e) => updateField("eventName", e.target.value)}
                            placeholder="e.g. Annual Leadership Meet"
                            className={inputBase}
                          />
                        </div>

                        <div>
                          <label htmlFor="expectedDate" className={labelBase}>
                            Expected Event Date *
                          </label>
                          <input
                            id="expectedDate"
                            type="date"
                            value={form.expectedDate}
                            onChange={(e) => updateField("expectedDate", e.target.value)}
                            className={inputBase}
                          />
                          {errors.expectedDate ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.expectedDate}</p>
                          ) : null}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="eventLocation" className={labelBase}>
                            Event Location *
                          </label>
                          <input
                            id="eventLocation"
                            type="text"
                            value={form.eventLocation}
                            onChange={(e) => updateField("eventLocation", e.target.value)}
                            placeholder="e.g. Salem, Tamil Nadu"
                            className={inputBase}
                          />
                          {errors.eventLocation ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.eventLocation}</p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="attendees" className={labelBase}>
                            Approximate Attendees *
                          </label>
                          <input
                            id="attendees"
                            type="text"
                            value={form.attendees}
                            onChange={(e) => updateField("attendees", e.target.value)}
                            placeholder="e.g. 150 – 250 guests"
                            className={inputBase}
                          />
                          {errors.attendees ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.attendees}</p>
                          ) : null}
                        </div>
                      </div>
                    </motion.div>
                  ) : null}

                  {step === 2 ? (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="space-y-6"
                    >
                      <div className="border-b border-ivory/12 pb-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                          Step 02 of 04
                        </p>
                        <h3 className="font-serif text-3xl text-ivory mt-1">
                          Event Requirements
                        </h3>
                      </div>

                      <div>
                        <label className={labelBase}>
                          Type of Support Required * (Select all that apply)
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {SITE_CONFIG.enquiry.supportOptions.map((option) => {
                            const selected = form.supportTypes.includes(option);
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => toggleSupportType(option)}
                                className={`px-4 py-3 text-left text-sm border flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                  selected
                                    ? "border-bronze bg-bronze/15 text-ivory"
                                    : "border-ivory/15 bg-charcoal/50 text-ivory-ink-muted hover:border-ivory/35"
                                }`}
                              >
                                <span>{option}</span>
                                {selected ? (
                                  <Check className="w-4 h-4 text-bronze-light shrink-0" />
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                        {errors.supportTypes ? (
                          <p className="mt-1.5 text-xs text-bronze-light">{errors.supportTypes}</p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="eventObjectives" className={labelBase}>
                          Event Objectives *
                        </label>
                        <textarea
                          id="eventObjectives"
                          rows={3}
                          value={form.eventObjectives}
                          onChange={(e) => updateField("eventObjectives", e.target.value)}
                          placeholder="Share the purpose, audience tone, or primary outcome you want to achieve..."
                          className={inputBase}
                        />
                        {errors.eventObjectives ? (
                          <p className="mt-1.5 text-xs text-bronze-light">{errors.eventObjectives}</p>
                        ) : null}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="budgetRange" className={labelBase}>
                            Estimated Budget Range (Optional)
                          </label>
                          <select
                            id="budgetRange"
                            value={form.budgetRange}
                            onChange={(e) => updateField("budgetRange", e.target.value)}
                            className={inputBase}
                          >
                            {SITE_CONFIG.enquiry.budgetRanges.map((range) => (
                              <option key={range} value={range} className="bg-obsidian text-ivory">
                                {range}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label htmlFor="additionalRequirements" className={labelBase}>
                            Additional Requirements (Optional)
                          </label>
                          <input
                            id="additionalRequirements"
                            type="text"
                            value={form.additionalRequirements}
                            onChange={(e) =>
                              updateField("additionalRequirements", e.target.value)
                            }
                            placeholder="e.g. Outdoor marquee, AV recording, stage"
                            className={inputBase}
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : null}

                  {step === 3 ? (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="space-y-6"
                    >
                      <div className="border-b border-ivory/12 pb-4">
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                          Step 03 of 04
                        </p>
                        <h3 className="font-serif text-3xl text-ivory mt-1">
                          Contact Information
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="contactName" className={labelBase}>
                            Contact Person&apos;s Name *
                          </label>
                          <input
                            id="contactName"
                            type="text"
                            value={form.contactName}
                            onChange={(e) => updateField("contactName", e.target.value)}
                            placeholder="Full name"
                            className={inputBase}
                          />
                          {errors.contactName ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.contactName}</p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="companyName" className={labelBase}>
                            Company / Organization (Optional)
                          </label>
                          <input
                            id="companyName"
                            type="text"
                            value={form.companyName}
                            onChange={(e) => updateField("companyName", e.target.value)}
                            placeholder="Organization name"
                            className={inputBase}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="phone" className={labelBase}>
                            Phone Number *
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            value={form.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            placeholder="+91 98XXX XXXXX"
                            className={inputBase}
                          />
                          {errors.phone ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.phone}</p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="email" className={labelBase}>
                            Email Address *
                          </label>
                          <input
                            id="email"
                            type="email"
                            value={form.email}
                            onChange={(e) => updateField("email", e.target.value)}
                            placeholder="name@company.com"
                            className={inputBase}
                          />
                          {errors.email ? (
                            <p className="mt-1.5 text-xs text-bronze-light">{errors.email}</p>
                          ) : null}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="additionalMessage" className={labelBase}>
                          Additional Message (Optional)
                        </label>
                        <textarea
                          id="additionalMessage"
                          rows={3}
                          value={form.additionalMessage}
                          onChange={(e) => updateField("additionalMessage", e.target.value)}
                          placeholder="Preferred callback timing or venue notes..."
                          className={inputBase}
                        />
                      </div>
                    </motion.div>
                  ) : null}

                  {step === 4 ? (
                    <motion.div
                      key="step-4"
                      initial={{ opacity: 0, x: 14 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -14 }}
                      transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                      className="space-y-6"
                    >
                      <div className="border-b border-ivory/12 pb-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bronze-light">
                            Step 04 of 04
                          </p>
                          <h3 className="font-serif text-3xl text-ivory mt-1">
                            Review Enquiry Summary
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-bronze-light hover:text-ivory cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Edit Details</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
                        <div className="p-4 bg-charcoal/70 border border-ivory/10 space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light">
                            Event Scope
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Category:</span>{" "}
                            {form.eventCategory}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Name:</span>{" "}
                            {form.eventName || "Not specified"}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Date:</span>{" "}
                            {form.expectedDate}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Location:</span>{" "}
                            {form.eventLocation}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Attendees:</span>{" "}
                            {form.attendees}
                          </p>
                        </div>

                        <div className="p-4 bg-charcoal/70 border border-ivory/10 space-y-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light">
                            Contact & Support
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Contact:</span>{" "}
                            {form.contactName}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Company:</span>{" "}
                            {form.companyName || "Individual / Not specified"}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Phone:</span>{" "}
                            {form.phone}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Email:</span>{" "}
                            {form.email}
                          </p>
                          <p>
                            <span className="text-ivory-ink-muted">Budget:</span>{" "}
                            {form.budgetRange}
                          </p>
                        </div>
                      </div>

                      <div className="p-4 bg-charcoal/70 border border-ivory/10 space-y-2 text-sm">
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-light">
                          Requirements & Objectives
                        </p>
                        <p>
                          <span className="text-ivory-ink-muted">Support:</span>{" "}
                          {form.supportTypes.join(", ")}
                        </p>
                        <p>
                          <span className="text-ivory-ink-muted">Objectives:</span>{" "}
                          {form.eventObjectives}
                        </p>
                        {form.additionalRequirements ? (
                          <p>
                            <span className="text-ivory-ink-muted">Notes:</span>{" "}
                            {form.additionalRequirements}
                          </p>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={handleSubmitDemo}
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors cursor-pointer"
                        >
                          <Send className="w-4 h-4" />
                          <span>Submit Enquiry (Demo)</span>
                        </button>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2.5 px-6 py-3.5 border border-ivory/30 text-ivory text-xs font-medium uppercase tracking-[0.18em] hover:border-bronze hover:text-bronze-light transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp Enquiry</span>
                        </a>
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              )}

              {/* Step Footer Navigation */}
              {!submittedDemo && step < 4 ? (
                <div className="mt-10 pt-6 border-t border-ivory/12 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 1}
                    className={`inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] px-4 py-2.5 border transition-colors ${
                      step === 1
                        ? "border-ivory/10 text-ivory-ink-muted/40 cursor-not-allowed"
                        : "border-ivory/25 text-ivory hover:border-bronze cursor-pointer"
                    }`}
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2.5 px-6 py-3 bg-bronze text-obsidian text-xs font-medium uppercase tracking-[0.18em] hover:bg-bronze-light transition-colors cursor-pointer"
                  >
                    <span>{step === 3 ? "Review Summary" : "Continue"}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
