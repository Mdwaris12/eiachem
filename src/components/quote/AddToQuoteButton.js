"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { quoteConfig } from "@/config/quote";
import { useQuote } from "@/hooks/useQuote";

/**
 * Adds an item to the quote list and briefly confirms with a check mark.
 */
export default function AddToQuoteButton({
  item,
  label = quoteConfig.labels.addToQuote,
  variant = "primary",
  size = "sm",
  fullWidth = false,
  className,
}) {
  const { addItem } = useQuote();
  const [isAdded, setIsAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    addItem(item);
    setIsAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsAdded(false), 1800);
  };

  return (
    <Button
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      className={className}
      onClick={handleClick}
      aria-label={`${label}: ${item.name}`}
    >
      <Icon name={isAdded ? "check" : "plus"} size={size === "lg" ? 20 : 16} />
      {isAdded ? quoteConfig.labels.addedToQuote : label}
    </Button>
  );
}
