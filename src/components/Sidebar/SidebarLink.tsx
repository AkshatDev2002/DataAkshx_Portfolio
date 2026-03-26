"use client";

/**
 * SidebarLink.tsx
 *
 * Renders a single navigation item in the sidebar.
 * Displays as a terminal-style command: `$ command`
 *
 * Label animates in/out via Framer Motion opacity + x-shift
 * based on whether the sidebar is expanded.
 *
 * Receives `isExpanded` as a prop so it works identically
 * in both DesktopSidebar and MobileSidebar contexts.
 */

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

/* ============================================================
   TYPE DEFINITIONS
   ============================================================ */

export interface NavItem {
  label: string;
  href: string;
  /** SVG path data for the icon (24×24 viewBox) */
  iconPath: string;
  /** Accessible label for the icon when sidebar is collapsed */
  ariaLabel: string;
}

interface SidebarLinkProps {
  item: NavItem;
  isExpanded: boolean;
  /** Called after navigation — used to close mobile drawer */
  onNavigate?: () => void;
}

/* ============================================================
   FRAMER MOTION VARIANTS
   ============================================================ */

const labelVariants: Variants = {
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.2,
      ease: "easeOut",
      delay: 0.05,
    },
  },
  hidden: {
    opacity: 0,
    x: -6,
    transition: {
      duration: 0.15,
      ease: "easeIn",
    },
  },
};

const promptVariants: Variants = {
  visible: {
    opacity: 1,
    transition: { duration: 0.2, delay: 0.03 },
  },
  hidden: {
    opacity: 0,
    transition: { duration: 0.12 },
  },
};

/* ============================================================
   COMPONENT
   ============================================================ */

export function SidebarLink({ item, isExpanded, onNavigate }: SidebarLinkProps) {
  const pathname = usePathname();

  /**
   * Active state: exact match for home, startsWith for others.
   */
  const isActive =
    item.href === "/"
      ? pathname === "/"
      : pathname.startsWith(item.href);

  return (
    <li className={styles.navItem}>
      <Link
        href={item.href}
        className={`${styles.navLink} ${isActive ? styles.navLinkActive : ""}`}
        aria-label={isExpanded ? undefined : item.ariaLabel}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
      >
        {/* Terminal prompt symbol — fades out when collapsed */}
        <motion.span
          className={styles.prompt}
          variants={promptVariants}
          animate={isExpanded ? "visible" : "hidden"}
          aria-hidden="true"
        >
          $
        </motion.span>

        {/* Icon — always visible, centered when collapsed */}
        <span
          className={styles.iconWrapper}
          aria-hidden="true"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="square"
            strokeLinejoin="miter"
            className={styles.icon}
          >
            <path d={item.iconPath} />
          </svg>
        </span>

        {/* Label — animates in/out with Framer Motion */}
        <motion.span
          className={styles.navLabel}
          variants={labelVariants}
          animate={isExpanded ? "visible" : "hidden"}
          aria-hidden={isExpanded ? undefined : "true"}
        >
          {item.label.toLowerCase()}
        </motion.span>

        {/* Active indicator bar */}
        {isActive && (
          <span className={styles.activeBar} aria-hidden="true" />
        )}
      </Link>
    </li>
  );
}