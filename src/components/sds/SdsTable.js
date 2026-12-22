"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Icon from "@/components/ui/Icon";
import { trackEvent } from "@/lib/analytics";
import styles from "./SdsTable.module.css";

function normalize(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

/**
 * Filterable list of safety data sheets and certificates of analysis.
 */
export default function SdsTable({ documents }) {
  const [filter, setFilter] = useState("");

  const visible = useMemo(() => {
    const query = normalize(filter);
    if (!query) return documents;
    return documents.filter((doc) =>
      [doc.name, doc.casNumber, doc.sku, doc.brand].some((value) => normalize(value).includes(query))
    );
  }, [documents, filter]);

  const handleDownload = (doc, type) => {
    trackEvent(type === "sds" ? "sds_download" : "coa_download", { item_name: doc.name });
  };

  return (
    <div className={styles.wrapper}>
      <label className={styles.filter}>
        <Icon name="search" size={18} />
        <span className="visually-hidden">Filter documents</span>
        <input
          type="search"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Filter by product name, CAS No., product No. or brand"
          className={styles.input}
        />
      </label>

      <p className={styles.count} aria-live="polite">
        Showing {visible.length} of {documents.length} products
      </p>

      {visible.length > 0 ? (
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col">Product</th>
                <th scope="col">CAS No.</th>
                <th scope="col">Product No.</th>
                <th scope="col">Brand</th>
                <th scope="col">Documents</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((doc) => (
                <tr key={doc.id}>
                  <td data-label="Product">
                    <Link href={doc.path} className={styles.product}>
                      {doc.name}
                    </Link>
                  </td>
                  <td data-label="CAS No." className={styles.mono}>
                    {doc.casNumber || "–"}
                  </td>
                  <td data-label="Product No." className={styles.mono}>
                    {doc.sku || "–"}
                  </td>
                  <td data-label="Brand">{doc.brand || "–"}</td>
                  <td data-label="Documents">
                    <div className={styles.docs}>
                      {doc.sdsUrl ? (
                        <a
                          href={doc.sdsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.doc}
                          onClick={() => handleDownload(doc, "sds")}
                        >
                          <Icon name="receipt" size={16} />
                          SDS
                        </a>
                      ) : null}
                      {doc.coaUrl ? (
                        <a
                          href={doc.coaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.doc}
                          onClick={() => handleDownload(doc, "coa")}
                        >
                          <Icon name="receipt" size={16} />
                          COA
                        </a>
                      ) : null}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className={styles.empty}>No documents match &ldquo;{filter}&rdquo;.</p>
      )}
    </div>
  );
}