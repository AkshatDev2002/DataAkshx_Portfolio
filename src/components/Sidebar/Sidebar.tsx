"use client";

/**
 * Sidebar.tsx
 *
 * Exports two components:
 *  - DesktopSidebar: sticky, expands on hover, collapses on leave
 *  - MobileSidebar:  fixed drawer, slide-in from left
 *
 * Both consume SidebarContext for state.
 * Framer Motion drives: width animation, label animation, drawer slide.
 *
 * NavItems are defined here as a single source of truth.
 */

import { AnimatePresence, motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { useSidebar } from "./SidebarContext";
import { SidebarLink } from "./SidebarLink";
import type { NavItem } from "./SidebarLink";
import styles from "./Sidebar.module.css";

/* ============================================================
   NAV ITEMS — single source of truth
   SVG icon paths are 24×24 viewBox, monochrome, sharp-edged
   ============================================================ */

const NAV_ITEMS: NavItem[] = [
  {
    label: "Home",
    href: "/",
    ariaLabel: "Navigate to Home",
    iconPath:
      "M3 12L12 3l9 9M4 10v10a1 1 0 001 1h5v-5h4v5h5a1 1 0 001-1V10",
  },
  {
    label: "Portfolio",
    href: "/portfolio",
    ariaLabel: "Navigate to Portfolio",
    iconPath:
      "M4 4h16v2H4V4zm0 5h10v2H4V9zm0 5h13v2H4v-2zm0 5h7v2H4v-2z",
  },
  {
    label: "Resources",
    href: "/resources",
    ariaLabel: "Navigate to Resources",
    iconPath:
      "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  },
  {
    label: "Resume",
    href: "/resume",
    ariaLabel: "Navigate to Resume",
    iconPath:
      "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  },
  {
    label: "Contact",
    href: "/contact",
    ariaLabel: "Navigate to Contact",
    iconPath:
      "M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zM2 8l10 7 10-7",
  },
];

/* ============================================================
   FRAMER MOTION VARIANTS
   ============================================================ */

/**
 * Desktop sidebar width animation.
 * Uses CSS variables via JS strings for type safety.
 */
const desktopSidebarVariants: Variants = {
  expanded: {
    width: "var(--sidebar-expanded)",
    transition: {
      duration: 0.28,
      ease: [0.4, 0, 0.2, 1], // material-style easing
    },
  },
  collapsed: {
    width: "var(--sidebar-collapsed)",
    transition: {
      duration: 0.22,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

/**
 * Mobile drawer slide-in from left.
 */
const mobileDrawerVariants: Variants = {
  open: {
    x: 0,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  closed: {
    x: "-100%",
    transition: {
      duration: 0.25,
      ease: [0.4, 0, 0.6, 1],
    },
  },
};

/**
 * Mobile overlay fade.
 */
const overlayVariants: Variants = {
  open: {
    opacity: 1,
    transition: { duration: 0.25, ease: "easeOut" },
  },
  closed: {
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/**
 * Content inside sidebar header/footer — fades in/out with the label.
 */
const logoTextVariants: Variants = {
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.2, delay: 0.06, ease: "easeOut" },
  },
  hidden: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.15, ease: "easeIn" },
  },
};

/* ============================================================
   SHARED SIDEBAR INNER CONTENT
   Rendered identically in both desktop and mobile variants.
   ============================================================ */

interface SidebarInnerProps {
  isExpanded: boolean;
  onNavigate?: () => void;
}

function SidebarInner({ isExpanded, onNavigate }: SidebarInnerProps) {
  return (
    <>
      {/* ── Header ── */}
      <header className={styles.sidebarHeader} aria-label="Sidebar header">
        <div className={styles.logoMark} aria-hidden="true">
          AD
        </div>

        <motion.div
          className={styles.logoText}
          variants={logoTextVariants}
          animate={isExpanded ? "visible" : "hidden"}
          aria-hidden={isExpanded ? undefined : "true"}
        >
          <span className={styles.logoTitle}>Akshat_Dev</span>
          <span className={styles.logoSubtitle}>data.engineer</span>
        </motion.div>
      </header>

      {/* ── System status ── */}
      <div
        className={styles.statusBar}
        role="status"
        aria-label="System status: online"
      >
        <span className={styles.statusDot} aria-hidden="true" />
        <motion.span
          className={styles.statusText}
          variants={logoTextVariants}
          animate={isExpanded ? "visible" : "hidden"}
          aria-hidden={isExpanded ? undefined : "true"}
        >
          sys.status: online
        </motion.span>
      </div>

      {/* ── Navigation ── */}
      <nav className={styles.nav} aria-label="Primary navigation">
        <div className={styles.navSection}>
          <motion.div
            className={styles.navSectionLabel}
            variants={logoTextVariants}
            animate={isExpanded ? "visible" : "hidden"}
            aria-hidden="true"
          >
            navigate
          </motion.div>

          <ul className={styles.navList} role="list">
            {NAV_ITEMS.map((item) => (
              <SidebarLink
                key={item.href}
                item={item}
                isExpanded={isExpanded}
                onNavigate={onNavigate}
              />
            ))}
          </ul>
        </div>

        <div className={styles.divider} role="separator" />
      </nav>

      {/* ── Footer ── */}
      <motion.footer
        className={styles.sidebarFooter}
        variants={logoTextVariants}
        animate={isExpanded ? "visible" : "hidden"}
        aria-hidden={isExpanded ? undefined : "true"}
      >
        <div className={styles.footerMeta} aria-hidden="true">
          <span className={styles.footerLine}>
            session:{" "}
            <span className={styles.footerLineAccent}>active</span>
          </span>
          <span className={styles.footerLine}>
            env:{" "}
            <span className={styles.footerLineAccent}>production</span>
          </span>
          <span className={styles.footerLine}>
            v:{" "}
            <span className={styles.footerLineAccent}>2.4.1</span>
          </span>
        </div>
      </motion.footer>
    </>
  );
}

/* ============================================================
   DESKTOP SIDEBAR
   ============================================================ */

export function DesktopSidebar() {
  const { isDesktopExpanded, expandDesktop, collapseDesktop } = useSidebar();

  return (
    <motion.aside
      className={styles.desktopSidebar}
      variants={desktopSidebarVariants}
      animate={isDesktopExpanded ? "expanded" : "collapsed"}
      initial="collapsed"
      onMouseEnter={expandDesktop}
      onMouseLeave={collapseDesktop}
      aria-label="Primary sidebar navigation"
      aria-expanded={isDesktopExpanded}
    >
      <SidebarInner isExpanded={isDesktopExpanded} />
    </motion.aside>
  );
}

/* ============================================================
   MOBILE SIDEBAR
   ============================================================ */

export function MobileSidebar() {
  const { isMobileOpen, toggleMobile, closeMobile } = useSidebar();

  return (
    <>
      {/* Toggle button — always visible on mobile */}
      <button
        className={styles.mobileToggle}
        onClick={toggleMobile}
        aria-label={isMobileOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={isMobileOpen}
        aria-controls="mobile-sidebar-drawer"
      >
        <span
          className={`${styles.hamburgerIcon} ${isMobileOpen ? styles.hamburgerOpen : ""}`}
          aria-hidden="true"
        >
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
          <span className={styles.hamburgerLine} />
        </span>
      </button>

      {/* AnimatePresence ensures exit animation fires on unmount */}
      <AnimatePresence mode="wait">
        {isMobileOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              key="mobile-overlay"
              className={styles.mobileOverlay}
              variants={overlayVariants}
              initial="closed"
              animate="open"
              exit="closed"
              onClick={closeMobile}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.aside
              key="mobile-drawer"
              id="mobile-sidebar-drawer"
              className={styles.mobileSidebar}
              variants={mobileDrawerVariants}
              initial="closed"
              animate="open"
              exit="closed"
              aria-label="Mobile navigation drawer"
              aria-modal="true"
              role="dialog"
            >
              <SidebarInner
                isExpanded={true}
                onNavigate={closeMobile}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}