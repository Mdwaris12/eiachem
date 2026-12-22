import { cn } from "@/lib/utils";
import styles from "./Marquee.module.css";

/**
 * Endless scrolling strip, built with CSS only.
 * The items are rendered twice so the loop is seamless; the copy is hidden
 * from screen readers. Hovering pauses the strip.
 *
 * `duration` is the time in seconds for one full loop.
 */
export default function Marquee({
  items,
  duration = 40,
  reverse = false,
  label,
  minItems = 10,
  className,
}) {
  if (!items || items.length === 0) return null;

  // Short lists are repeated so one group is always wider than the screen.
  const repeatCount = Math.max(1, Math.ceil(minItems / items.length));
  const groupItems = Array.from({ length: repeatCount }, () => items).flat();

  return (
    <div
      className={cn(styles.marquee, reverse && styles.reverse, className)}
      style={{ "--marquee-duration": `${duration}s` }}
      role="region"
      aria-label={label}
    >
      <div className={styles.track}>
        <ul className={styles.group}>
          {groupItems.map((item, index) => (
            <li key={index} className={styles.item}>
              {item}
            </li>
          ))}
        </ul>
        <ul className={styles.group} aria-hidden="true">
          {groupItems.map((item, index) => (
            <li key={index} className={styles.item} inert>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}