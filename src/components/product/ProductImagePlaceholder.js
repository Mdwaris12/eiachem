import { useId } from "react";
import { cn } from "@/lib/utils";
import Formula from "./Formula";
import styles from "./ProductImagePlaceholder.module.css";

const RING = [
  [60, 20],
  [94.6, 40],
  [94.6, 80],
  [60, 100],
  [25.4, 80],
  [25.4, 40],
];

/**
 * Branded placeholder for products without a photo: a benzene ring of
 * aqua atoms (matching the logo) with the formula underneath.
 */
export default function ProductImagePlaceholder({ formula, className }) {
  // A unique gradient id per instance avoids duplicate ids when many cards render.
  const gradientId = `atom-gloss-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div className={cn(styles.placeholder, className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className={styles.molecule}>
        <defs>
          <radialGradient id={gradientId} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#a8e3d4" />
            <stop offset="100%" stopColor="#2e9c86" />
          </radialGradient>
        </defs>
        <polygon
          points={RING.map(([x, y]) => `${x},${y}`).join(" ")}
          fill="none"
          stroke="#60c0a8"
          strokeOpacity="0.55"
          strokeWidth="2.5"
        />
        {RING.map(([x, y], index) => (
          <circle key={index} cx={x} cy={y} r={index % 2 === 0 ? 8 : 6.5} fill={`url(#${gradientId})`} />
        ))}
      </svg>
      {formula ? <Formula value={formula} className={styles.formula} /> : null}
    </div>
  );
}
