"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { SITE_CONFIG } from "@/data/site-config";

export interface EnquiryFormState {
  eventCategory: string;
  eventName: string;
  expectedDate: string;
  eventLocation: string;
  attendees: string;
  supportTypes: string[];
  eventObjectives: string;
  additionalRequirements: string;
  budgetRange: string;
  contactName: string;
  companyName: string;
  phone: string;
  email: string;
  additionalMessage: string;
}

export const INITIAL_ENQUIRY_FORM: EnquiryFormState = {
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

export interface EnquiryPreselectPayload {
  category?: string;
  supportOption?: string;
  note?: string;
}

interface EnquiryContextValue {
  form: EnquiryFormState;
  setForm: React.Dispatch<React.SetStateAction<EnquiryFormState>>;
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  submittedDemo: boolean;
  setSubmittedDemo: React.Dispatch<React.SetStateAction<boolean>>;
  jumpToEnquiry: (payload?: EnquiryPreselectPayload) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [form, setForm] = useState<EnquiryFormState>(INITIAL_ENQUIRY_FORM);
  const [step, setStep] = useState(1);
  const [submittedDemo, setSubmittedDemo] = useState(false);

  const jumpToEnquiry = useCallback((payload?: EnquiryPreselectPayload) => {
    if (payload) {
      setSubmittedDemo(false);
      setStep(1);
      setForm((prev) => ({
        ...prev,
        eventCategory: payload.category ?? prev.eventCategory,
        supportTypes:
          payload.supportOption && !prev.supportTypes.includes(payload.supportOption)
            ? [...prev.supportTypes, payload.supportOption]
            : prev.supportTypes,
        additionalMessage:
          payload.note && !prev.additionalMessage
            ? payload.note
            : prev.additionalMessage,
      }));
    }

    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        form,
        setForm,
        step,
        setStep,
        submittedDemo,
        setSubmittedDemo,
        jumpToEnquiry,
      }}
    >
      {children}
    </EnquiryContext.Provider>
  );
}

export function useEnquiryContext() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryContext must be used inside EnquiryProvider");
  }
  return ctx;
}
