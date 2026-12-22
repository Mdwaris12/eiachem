import Link from "next/link";
import { cn } from "@/lib/utils";
import styles from "./Button.module.css";

const EXTERNAL_PATTERN = /^(https?:|tel:|mailto:)/;

/**
 * Shared button.
 * Renders a Next.js Link for internal paths, a plain anchor for external,
 * phone and email links, and a native button when no `href` is given.
 *
 * Variants: primary, secondary, outline, outlineLight, ghost
 * Sizes: sm, md, lg
 */
export default function Button({
  href,
  variant = "primary",
  size = "md",
  fullWidth = false,
  className,
  children,
  ...rest
}) {
  const classes = cn(
    styles.button,
    styles[variant],
    styles[size],
    fullWidth && styles.full,
    className
  );

  if (href && EXTERNAL_PATTERN.test(href)) {
    const opensNewTab = href.startsWith("http");

    return (
      <a
        href={href}
        className={classes}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
