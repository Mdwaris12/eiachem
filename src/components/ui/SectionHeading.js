import Link from "next/link";
import { cn } from "@/lib/utils";
import Icon from "./Icon";
import styles from "./SectionHeading.module.css";

/**
 * Section title block: eyebrow, heading, description and an optional link.
 * `tone="dark"` is for dark section backgrounds.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  align = "left",
  tone = "light",
  as: Heading = "h2",
  className,
}) {
  return (
    <div className={cn(styles.heading, styles[align], styles[tone], className)}>
      <div className={styles.text}>
        {eyebrow ? (
          <p className={styles.eyebrow}>
            <span className={styles.atom} aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <Heading className={styles.title}>{title}</Heading>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>

      {action ? (
        <Link href={action.href} className={styles.action}>
          {action.label}
          <Icon name="arrowRight" size={18} />
        </Link>
      ) : null}
    </div>
  );
}