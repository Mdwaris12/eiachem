import { parseFormula } from "@/lib/format";

/**
 * Displays a chemical formula with proper subscripts, for example C₂H₆O.
 * Screen readers get the plain formula through aria-label.
 */
export default function Formula({ value, className }) {
  if (!value) return null;

  return (
    <span className={className} aria-label={value}>
      {parseFormula(value).map((part, index) =>
        part.subscript ? (
          <sub key={index} aria-hidden="true">
            {part.text}
          </sub>
        ) : (
          <span key={index} aria-hidden="true">
            {part.text}
          </span>
        )
      )}
    </span>
  );
}
