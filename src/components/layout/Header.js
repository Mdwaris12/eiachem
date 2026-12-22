"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import QuoteToggle from "@/components/quote/QuoteToggle";
import SearchLauncher from "@/components/search/SearchLauncher";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { mainNavigation } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn, isActivePath } from "@/lib/utils";
import MobileNav from "./MobileNav";
import styles from "./Header.module.css";

export default function Header({ categories = [] }) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openMenu = useCallback(() => setIsMenuOpen(true), []);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header className={cn(styles.header, isScrolled && styles.scrolled)}>
      <Container className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label={`${siteConfig.name} home`}>
          <Image
            src={siteConfig.logo}
            alt=""
            width={52}
            height={52}
            className={styles.logo}
            priority
          />
          <span className={styles.brandText}>
            <span className={styles.brandName}>{siteConfig.name}</span>
            <span className={styles.brandTagline}>{siteConfig.shortTagline}</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Main navigation">
          <ul className={styles.navList}>
            {mainNavigation.map((item) => {
              const isActive =
                isActivePath(pathname, item.href) ||
                (item.showCategories && isActivePath(pathname, "/category"));
              const hasDropdown = item.showCategories && categories.length > 0;

              return (
                <li key={item.href} className={hasDropdown ? styles.hasDropdown : undefined}>
                  <Link
                    href={item.href}
                    className={cn(styles.navLink, isActive && styles.active)}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                    {hasDropdown ? (
                      <Icon name="chevronDown" size={14} className={styles.chevron} />
                    ) : null}
                  </Link>

                  {hasDropdown ? (
                    <div className={styles.dropdown}>
                      <ul className={styles.dropdownList}>
                        {categories.map((category) => (
                          <li key={category.id}>
                            <Link href={category.path} className={styles.dropdownLink}>
                              <span className={styles.dropdownAtom} aria-hidden="true" />
                              <span className={styles.dropdownName}>{category.name}</span>
                              <span className={styles.dropdownCount}>{category.count}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link href={item.href} className={styles.dropdownAll}>
                        View all products
                        <Icon name="arrowRight" size={16} />
                      </Link>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className={styles.actions}>
          <SearchLauncher />
          <QuoteToggle />

          <button
            type="button"
            className={styles.menuButton}
            onClick={openMenu}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <Icon name="menu" size={22} />
          </button>
        </div>
      </Container>

      <MobileNav
        isOpen={isMenuOpen}
        onClose={closeMenu}
        pathname={pathname}
        categories={categories}
      />
    </header>
  );
}