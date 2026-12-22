import { cn } from "@/lib/utils";
import styles from "./Prose.module.css";

/**
 * Long-form text with consistent typography.
 * Pass `html` for content written in the WordPress editor (it comes only
 * from the site's own WordPress admin), or JSX as children.
 */
export default function Prose({ html, className, children }) {
  if (html) {
    return <div className={cn(styles.prose, className)} dangerouslySetInnerHTML={{ __html: html }} />;
  }

  if (!children) return null;

  return <div className={cn(styles.prose, className)}>{children}</div>;
}