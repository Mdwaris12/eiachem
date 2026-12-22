import { useId } from "react";
import { ATOMS, BONDS } from "./moleculeData";

const SCALE = 52;
const CENTER = 200;

function project([x, y]) {
  return [CENTER + x * SCALE, CENTER - y * SCALE];
}

/**
 * Static SVG version of the hero molecule. Shown instantly while the 3D
 * scene loads, and kept for visitors who prefer reduced motion or whose
 * device has no WebGL.
 */
export default function HeroPoster({ className }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const points = ATOMS.map((atom) => project(atom.position));

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        {["#60c0a8", "#a8e3d4", "#84b424"].map((color) => (
          <radialGradient key={color} id={`${id}-${color.slice(1)}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="30%" stopColor={color} stopOpacity="0.95" />
            <stop offset="100%" stopColor={color} stopOpacity="0.7" />
          </radialGradient>
        ))}
        <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#60c0a8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#60c0a8" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx={CENTER} cy={CENTER} r="190" fill={`url(#${id}-glow)`} />
      <circle cx={CENTER} cy={CENTER} r="176" fill="none" stroke="#60c0a8" strokeOpacity="0.2" />

      {BONDS.map(([from, to, isDouble], index) => {
        const [x1, y1] = points[from];
        const [x2, y2] = points[to];

        return (
          <g key={index} stroke="#d7f1e9" strokeOpacity="0.85" strokeLinecap="round">
            <line x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={isDouble ? 3 : 5} />
            {isDouble ? (
              <line
                x1={x1 + (CENTER - x1) * 0.1}
                y1={y1 + (CENTER - y1) * 0.1}
                x2={x2 + (CENTER - x2) * 0.1}
                y2={y2 + (CENTER - y2) * 0.1}
                strokeWidth={3}
              />
            ) : null}
          </g>
        );
      })}

      {ATOMS.map((atom, index) => {
        const [cx, cy] = points[index];
        return (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r={atom.radius * SCALE}
            fill={`url(#${id}-${atom.color.slice(1)})`}
          />
        );
      })}
    </svg>
  );
}