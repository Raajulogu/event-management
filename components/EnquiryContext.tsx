"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

export interface EnquiryPreselectPayload {
  category?: string;
  supportOption?: string;
  note?: string;
}

interface EnquiryContextValue {
  preselectedCategory: string | null;
  preselectedSupport: string | null;
  preselectedNote: string | null;
  preselectNonce: number;
  jumpToEnquiry: (payload?: EnquiryPreselectPayload) => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function EnquiryProvider({ children }: { children: React.ReactNode }) {
  const [preselectedCategory, setPreselectedCategory] = useState<string | null>(null);
  const [preselectedSupport, setPreselectedSupport] = useState<string | null>(null);
  const [preselectedNote, setPreselectedNote] = useState<string | null>(null);
  const [preselectNonce, setPreselectNonce] = useState(0);

  const jumpToEnquiry = useCallback((payload?: EnquiryPreselectPayload) => {
    if (payload?.category) {
      setPreselectedCategory(payload.category);
    }
    if (payload?.supportOption) {
      setPreselectedSupport(payload.supportOption);
    }
    if (payload?.note) {
      setPreselectedNote(payload.note);
    }
    setPreselectNonce((n) => n + 1);

    const el = document.getElementById("enquiry");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <EnquiryContext.Provider
      value={{
        preselectedCategory,
        preselectedSupport,
        preselectedNote,
        preselectNonce,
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
