"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import SearchBox from "./SearchBox";
import styles from "./SearchLauncher.module.css";

function isTypingTarget(element) {
  if (!element) return false;
  const tag = element.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || element.isContentEditable;
}

/**
 * Header search button that opens a large search dialog.
 * Shortcuts: "/" or Ctrl + K (Cmd + K on Mac).
 */
export default function SearchLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef(null);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      const isShortcut =
        (event.key === "/" && !isTypingTarget(event.target)) ||
        (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey));

      if (isShortcut && !document.querySelector("dialog[open]")) {
        event.preventDefault();
        setIsOpen(true);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Keeps the native dialog in sync with React state.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // showModal() focuses the first button, so move focus to the search input.
      dialog.querySelector("input")?.focus();
    }
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        onClick={open}
        aria-haspopup="dialog"
        aria-label="Search chemicals"
        title="Search (press /)"
      >
        <Icon name="search" size={20} />
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
        aria-label="Search chemicals"
      >
        {isOpen ? (
          <div className={styles.content}>
            <div className={styles.top}>
              <p className={styles.title}>Search the catalog</p>
              <button
                type="button"
                className={styles.close}
                onClick={close}
                aria-label="Close search"
              >
                <Icon name="close" size={20} />
              </button>
            </div>

            <SearchBox size="lg" tone="dark" showExamples onNavigate={close} />

            <p className={styles.keys}>
              <kbd>&uarr;</kbd>
              <kbd>&darr;</kbd> to move <kbd>Enter</kbd> to open <kbd>Esc</kbd> to close
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}