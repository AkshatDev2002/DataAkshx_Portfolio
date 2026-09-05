"use client";

/**
 * SidebarContext.tsx
 *
 * Centralized state management for sidebar open/close behavior.
 * Separates desktop hover-expand state from mobile toggle state.
 * Uses React Context with a Provider pattern so any descendant
 * can consume sidebar state without prop-drilling.
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

/* ============================================================
   TYPE DEFINITIONS
   ============================================================ */

interface SidebarContextValue {
  /** True when desktop sidebar is in expanded (hovered) state */
  isDesktopExpanded: boolean;
  /** True when mobile sidebar drawer is open */
  isMobileOpen: boolean;
  /** Called on desktop sidebar mouseenter */
  expandDesktop: () => void;
  /** Called on desktop sidebar mouseleave */
  collapseDesktop: () => void;
  /** Toggles mobile drawer open/closed */
  toggleMobile: () => void;
  /** Explicitly closes mobile drawer (e.g. on nav link click) */
  closeMobile: () => void;
}

/* ============================================================
   CONTEXT CREATION
   ============================================================ */

const SidebarContext = createContext<SidebarContextValue | null>(null);

/* ============================================================
   PROVIDER
   ============================================================ */

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  /**
   * We use a timeout ref for the collapse to add a small delay
   * when the mouse leaves — prevents flicker when the cursor
   * passes over the narrow gap between sidebar and content.
   */
  const collapseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const expandDesktop = useCallback(() => {
    if (collapseTimer.current) {
      clearTimeout(collapseTimer.current);
      collapseTimer.current = null;
    }
    setIsDesktopExpanded(true);
  }, []);

  const collapseDesktop = useCallback(() => {
    collapseTimer.current = setTimeout(() => {
      setIsDesktopExpanded(false);
    }, 120); // 120ms debounce prevents flicker
  }, []);

  const toggleMobile = useCallback(() => {
    setIsMobileOpen((prev) => !prev);
  }, []);

  const closeMobile = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  /**
   * Close mobile sidebar on Escape key press — accessibility.
   */
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isMobileOpen) {
        closeMobile();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMobileOpen, closeMobile]);

  /**
   * Prevent body scroll when mobile drawer is open.
   */
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  /**
   * Cleanup debounce timer on unmount.
   */
  useEffect(() => {
    return () => {
      if (collapseTimer.current) {
        clearTimeout(collapseTimer.current);
      }
    };
  }, []);

  const value: SidebarContextValue = {
    isDesktopExpanded,
    isMobileOpen,
    expandDesktop,
    collapseDesktop,
    toggleMobile,
    closeMobile,
  };

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

/* ============================================================
   CONSUMER HOOK
   ============================================================ */

/**
 * useSidebar — consume sidebar context.
 * Throws if used outside <SidebarProvider>.
 */
export function useSidebar(): SidebarContextValue {
  const context = useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a <SidebarProvider>");
  }
  return context;
}