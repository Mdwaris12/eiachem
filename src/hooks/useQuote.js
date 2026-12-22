"use client";

import { useContext } from "react";
import { QuoteContext } from "@/components/quote/QuoteContext";

/**
 * Access the quote list and quote actions from any client component
 * inside <QuoteProvider>.
 */
export function useQuote() {
  const context = useContext(QuoteContext);

  if (!context) {
    throw new Error("useQuote must be used inside <QuoteProvider>.");
  }

  return context;
}