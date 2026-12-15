"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { EnquiryProvider } from "@/components/EnquiryContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <EnquiryProvider>{children}</EnquiryProvider>
    </MotionConfig>
  );
}
