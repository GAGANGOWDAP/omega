'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '@/lib/assets';
import { DIRECT_NAV_LINKS, LEADING_NAV_LINK, NAV_GROUPS, PRIMARY_CTA, SITE_CONFIG } from '@/lib/site-config';
import styles from './SiteHeader.module.css';

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [pinnedByClick, setPinnedByClick] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const desktopNavRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closeDropdown = useCallback(() => {
    clearCloseTimer();
    setOpenDropdown(null);
    setPinnedByClick(false);
  }, [clearCloseTimer]);

  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!openDropdown) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDropdown();
      }
    };

    const onPointerDownOutside = (event: PointerEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };

    const onFocusIn = (event: FocusEvent) => {
      if (desktopNavRef.current && !desktopNavRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDownOutside);
    document.addEventListener('focusin', onFocusIn);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDownOutside);
      document.removeEventListener('focusin', onFocusIn);
    };
  }, [openDropdown, closeDropdown]);

  useEffect(() => {
    closeDropdown();
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [pathname, closeDropdown]);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className={styles.headerRoot}>
      <div className={`${styles.floatingWrap} ${isHome ? styles.floatingHome : ''}`}>
        <div className="omega-container">
          <div className={`${styles.navCard} ${scrolled ? styles.navCardScrolled : ''}`}>
            <Link href="/" className={styles.logo} aria-label={`${SITE_CONFIG.brandName} home`}>
              <Image
                src={BRAND_ASSETS.logo}
                alt={`${SITE_CONFIG.brandName} emblem`}
                width={34}
                height={34}
                className={styles.logoImg}
                priority
              />
              <span className={styles.logoWordmark}>{SITE_CONFIG.brandName}</span>
            </Link>

            <nav ref={desktopNavRef} className={styles.desktopNav} aria-label="Primary navigation">
              <Link
                href={LEADING_NAV_LINK.href}
                className={`${styles.navLink} ${pathname === LEADING_NAV_LINK.href ||
                  pathname.startsWith(`${LEADING_NAV_LINK.href}/`)
                  ? styles.activeLink
                  : ''
                  }`}
              >
                {LEADING_NAV_LINK.label}
              </Link>

              {NAV_GROUPS.map((group) => {
                const isOpen = openDropdown === group.label;
                const isActive =
                  pathname === group.href || pathname.startsWith(`${group.href}/`);

                return (
                  <div
                    key={group.label}
                    className={styles.navGroup}
                    onPointerEnter={(event) => {
                      if (event.pointerType !== 'mouse') return;
                      clearCloseTimer();
                      if (openDropdown !== group.label) {
                        setOpenDropdown(group.label);
                        setPinnedByClick(false);
                      }
                    }}
                    onPointerLeave={(event) => {
                      if (event.pointerType !== 'mouse') return;
                      if (pinnedByClick && openDropdown === group.label) return;
                      clearCloseTimer();
                      closeTimerRef.current = setTimeout(() => {
                        setOpenDropdown((current) =>
                          current === group.label ? null : current,
                        );
                      }, 140);
                    }}
                  >
                    <button
                      type="button"
                      className={`${styles.navTrigger} ${isActive ? styles.activeLink : ''}`}
                      aria-expanded={isOpen}
                      aria-haspopup="menu"
                      onClick={() => {
                        clearCloseTimer();
                        if (isOpen && pinnedByClick) {
                          closeDropdown();
                        } else {
                          setOpenDropdown(group.label);
                          setPinnedByClick(true);
                        }
                      }}
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}
                      />
                    </button>

                    {isOpen && (
                      <div className={styles.dropdown} role="menu" aria-label={group.label}>
                        {group.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            role="menuitem"
                            className={styles.dropdownLink}
                            onClick={closeDropdown}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {DIRECT_NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`${styles.navLink} ${isActive ? styles.activeLink : ''}`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className={styles.actions}>
              <Link href={PRIMARY_CTA.href} className={styles.ctaBtn}>
                {PRIMARY_CTA.label}
              </Link>
              <button
                type="button"
                className={styles.menuToggle}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <Menu size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div
          className={styles.mobileDrawer}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.mobileHeader}>
            <Link href="/" className={styles.logo} onClick={() => setMobileOpen(false)}>
              <Image
                src={BRAND_ASSETS.logo}
                alt={`${SITE_CONFIG.brandName} emblem`}
                width={34}
                height={34}
                className={styles.logoImg}
              />
              <span className={styles.logoWordmark}>{SITE_CONFIG.brandName}</span>
            </Link>

            <button
              type="button"
              className={styles.menuToggle}
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav className={styles.mobileNav} aria-label="Mobile menu">
            <Link
              href={LEADING_NAV_LINK.href}
              className={styles.mobileDirectLink}
              onClick={() => setMobileOpen(false)}
            >
              {LEADING_NAV_LINK.label}
            </Link>

            {NAV_GROUPS.map((group) => {
              const expanded = mobileAccordion === group.label;
              return (
                <div key={group.label} className={styles.mobileGroup}>
                  <button
                    type="button"
                    className={styles.mobileGroupBtn}
                    aria-expanded={expanded}
                    onClick={() => setMobileAccordion(expanded ? null : group.label)}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      size={18}
                      aria-hidden="true"
                      style={{ transform: expanded ? 'rotate(180deg)' : 'none' }}
                    />
                  </button>

                  {expanded && (
                    <div className={styles.mobileSublist}>
                      {group.items.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={styles.mobileSublink}
                          onClick={() => setMobileOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {DIRECT_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={styles.mobileDirectLink}
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}

            <Link
              href={PRIMARY_CTA.href}
              className={styles.mobileCta}
              onClick={() => setMobileOpen(false)}
            >
              {PRIMARY_CTA.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
