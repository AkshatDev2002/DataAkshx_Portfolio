"use client";

/**
 * ThemeContext.tsx
 *
 * Global theme state: "dark" | "light"
 *
 * Strategy:
 * - On mount, read from localStorage (key: "portfolio-theme")
 * - Falls back to "dark" if nothing stored
 * - Writes `data-theme` attribute on <html> element
 * - Persists choice to localStorage on every toggle
 *
 * The <html data-theme="light"> selector in globals.css
 * overrides all CSS variables — no JS style injection needed.
 *
 * Flash prevention: an inline <script> in layout.tsx runs before
 * React hydrates and sets the attribute synchronously.
 */

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type Theme = "dark" | "light";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = "portfolio-theme";
const DEFAULT_THEME: Theme = "dark";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /**
   * Initialize from localStorage if available, else default to dark.
   * We read directly here — the inline script in layout.tsx has already
   * set the data-theme attribute before hydration, so there's no flash.
   */
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return DEFAULT_THEME;
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : DEFAULT_THEME;
  });

  /**
   * Sync data-theme attribute and localStorage whenever theme changes.
   */
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within <ThemeProvider>");
  return ctx;
}