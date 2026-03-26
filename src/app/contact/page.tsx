/**
 * app/contact/page.tsx
 *
 * Contact route — renders the Contact component inside the
 * standard page shell (breadcrumb + divider) that all other
 * pages in this portfolio use.
 */

import ContactWrapper from "@/components/contact/ContactWrapper";
import styles from "./contact.module.css";

export const metadata = {
  title: "Contact — Data Engineer Portfolio",
  description:
    "Get in touch for data engineering roles, ETL consulting, or pipeline projects.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <span className={styles.prompt}>~</span>
          <span className={styles.sep}>/</span>
          <span className={styles.current}>contact</span>
        </div>
        <span className={styles.meta}>response_time: ~24h</span>
      </header>

      <div className={styles.divider} />

      <ContactWrapper />
    </div>
  );
}