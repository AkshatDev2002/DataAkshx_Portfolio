import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider } from "@/components/Sidebar/SidebarContext";
import { DesktopSidebar } from "@/components/Sidebar/Sidebar";
import { MobileSidebar } from "@/components/Sidebar/Sidebar";
import { ThemeProvider } from "@/components/ThemeToggle/ThemeContext";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle";

export const metadata: Metadata = {
  title: "Data Engineer Portfolio",
  description:
    "Portfolio of a data engineer specializing in ETL pipelines, Apache Spark, Databricks, and distributed systems architecture.",
  keywords: ["data engineer", "ETL", "Spark", "Databricks", "pipelines"],
  authors: [{ name: "Data Engineer" }],
  robots: "index, follow",
};

/**
 * Flash prevention script — runs synchronously before React hydration.
 *
 * Reads localStorage and sets data-theme on <html> immediately so the
 * browser paints the correct theme on the very first frame.
 * Without this, users who prefer light mode would see a dark flash.
 *
 * dangerouslySetInnerHTML is the correct pattern here — this must be
 * an inline script, not an external file, to block paint.
 */
const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('portfolio-theme');
      var theme = (stored === 'light' || stored === 'dark') ? stored : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-theme="dark">
      <head>
        {/* Flash prevention — must be first script in <head> */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />

        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/*
         * Google reCAPTCHA v3 — loaded async so it never blocks page paint.
         * The site key is injected at build time from NEXT_PUBLIC_RECAPTCHA_SITE_KEY.
         * If the variable is not set (e.g. local dev without keys), the script
         * simply won't load and the API will return a graceful error.
         */}
        {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
          <script
            src={`https://www.google.com/recaptcha/api.js?render=${process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}`}
            async
            defer
          />
        )}
      </head>
      <body>
        <ThemeProvider>
          <SidebarProvider>
            <div className="app-layout">
              <DesktopSidebar />
              <MobileSidebar />

              <main className="main-content" id="main-content">
                <a href="#main-content" className="skip-link">
                  Skip to main content
                </a>
                {children}
              </main>
            </div>

            {/* Global theme toggle — fixed bottom-right, all pages */}
            <ThemeToggle />
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}