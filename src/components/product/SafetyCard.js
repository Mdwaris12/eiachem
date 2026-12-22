import Image from "next/image";
import Icon from "@/components/ui/Icon";
import { GHS_HAZARDS, showGhsImages } from "@/config/catalog";
import { cn } from "@/lib/utils";
import styles from "./SafetyCard.module.css";

function DocumentLink({ file, label }) {
  if (!file?.url) return null;

  return (
    <a href={file.url} target="_blank" rel="noopener noreferrer" className={styles.document}>
      <span className={styles.documentIcon}>
        <Icon name="receipt" size={20} />
      </span>
      <span className={styles.documentText}>
        <span className={styles.documentLabel}>{label}</span>
        <span className={styles.documentMeta}>PDF &middot; Opens in a new tab</span>
      </span>
      <Icon name="arrowRight" size={18} className={styles.documentArrow} />
    </a>
  );
}

/**
 * Safety information: GHS pictograms, signal word, storage and documents.
 * Renders nothing when the product has no safety data.
 */
export default function SafetyCard({ chemical }) {
  const hazards = chemical.hazards.filter((code) => GHS_HAZARDS[code]);
  const hasDocuments = Boolean(chemical.sdsFile?.url || chemical.coaFile?.url);

  if (hazards.length === 0 && !chemical.signalWord && !hasDocuments) return null;

  return (
    <aside className={styles.card} aria-labelledby="safety-heading">
      <h2 id="safety-heading" className={styles.heading}>
        Safety &amp; Documents
      </h2>

      {chemical.signalWord ? (
        <p
          className={cn(
            styles.signal,
            chemical.signalWord.toLowerCase() === "danger" ? styles.danger : styles.warning
          )}
        >
          Signal word: <strong>{chemical.signalWord}</strong>
        </p>
      ) : null}

      {hazards.length > 0 ? (
        <ul className={styles.hazards}>
          {hazards.map((code) => (
            <li key={code} className={styles.hazard}>
              {showGhsImages ? (
                <Image
                  src={`/images/ghs/${code}.svg`}
                  alt=""
                  width={56}
                  height={56}
                  className={styles.pictogram}
                />
              ) : (
                <span className={styles.diamond} aria-hidden="true">
                  <span>!</span>
                </span>
              )}
              <span className={styles.hazardLabel}>{GHS_HAZARDS[code].label}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {hasDocuments ? (
        <div className={styles.documents}>
          <DocumentLink file={chemical.sdsFile} label="Safety Data Sheet (SDS)" />
          <DocumentLink file={chemical.coaFile} label="Certificate of Analysis (COA)" />
        </div>
      ) : null}

      <p className={styles.note}>
        For lab and industrial use only. Please read the SDS before handling.
      </p>
    </aside>
  );
}