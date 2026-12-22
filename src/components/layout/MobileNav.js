"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { toMailHref, toTelHref } from "@/lib/contact";
import { cn, isActivePath } from "@/lib/utils";
import styles from "./MobileNav.module.css";

export default function MobileNav({ isOpen, onClose, pathname, categories = [] }) {
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);

  // Locks page scroll and enables the Escape key while the menu is open.
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const [primaryPhone] = siteConfig.contact.phones;
  const [primaryEmail] = siteConfig.contact.emails;

  return (
    <div className={styles.root} data-open={isOpen} inert={!isOpen}>
      <div className={styles.overlay} onClick={onClose} aria-hidden="true" />

      <aside
        id="mobile-navigation"
        className={styles.panel}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>Menu</span>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close menu"
          >
            <Icon name="close" size={22} />
          </button>
        </div>

        <nav aria-label="Mobile main navigation">
          <ul className={styles.list}>
            {mainNavigation.map((item, index) => {
              const isActive = isActivePath(pathname, item.href);

              const hasCategories = item.showCategories && categories.length > 0;

              if (hasCategories) {
                return (
                  <li key={item.href} style={{ "--item-index": index }}>
                    <div className={cn(styles.linkRow, isActive && styles.active)}>
                      <Link
                        href={item.href}
                        className={styles.rowLink}
                        aria-current={isActive ? "page" : undefined}
                        onClick={onClose}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className={styles.expandButton}
                        onClick={() => setIsCategoriesOpen((current) => !current)}
                        aria-expanded={isCategoriesOpen}
                        aria-controls="mobile-categories"
                        aria-label={isCategoriesOpen ? "Hide categories" : "Show categories"}
                      >
                        <Icon
                          name="chevronDown"
                          size={18}
                          className={cn(styles.expandIcon, isCategoriesOpen && styles.expanded)}
                        />
                      </button>
                    </div>

                    <div
                      id="mobile-categories"
                      className={cn(styles.subWrapper, isCategoriesOpen && styles.subWrapperOpen)}
                      inert={!isCategoriesOpen}
                    >
                      <ul className={styles.subList}>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <Link href={category.path} className={styles.subLink} onClick={onClose}>
                              {category.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              }

              return (
                <li key={item.href} style={{ "--item-index": index }}>
                  <Link
                    href={item.href}
                    className={cn(styles.link, isActive && styles.active)}
                    aria-current={isActive ? "page" : undefined}
                    onClick={onClose}
                  >
                    {item.label}
                    <Icon name="chevronRight" size={18} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.footer}>
          <Button href="/quote" fullWidth onClick={onClose}>
            <Icon name="clipboard" size={18} />
            Request a Quote
          </Button>

          <ul className={styles.contacts}>
            {primaryPhone ? (
              <li>
                <a href={toTelHref(primaryPhone.number)}>
                  <Icon name="phone" size={16} />
                  {primaryPhone.number}
                </a>
              </li>
            ) : null}
            {primaryEmail ? (
              <li>
                <a href={toMailHref(primaryEmail.address)}>
                  <Icon name="mail" size={16} />
                  {primaryEmail.address}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </aside>
    </div>
  );
}