"use client";

import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { useQuote } from "@/hooks/useQuote";

/**
 * Requests a quote for one item straight away, without touching the list.
 */
export default function GetQuoteButton({
  item,
  label = quoteConfig.labels.getQuote,
  variant = "primary",
  size = "lg",
  fullWidth = false,
  className,
}) {
  const { startCheckout } = useQuote();

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      className={className}
      onClick={() => startCheckout([{ ...item, quantity: 1 }], "single")}
    >
      <Icon name="chat" size={size === "lg" ? 20 : 16} />
      {label}
    </Button>
  );
}
