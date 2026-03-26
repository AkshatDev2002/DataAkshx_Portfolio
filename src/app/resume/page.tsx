"use client";

/**
 * app/resume/page.tsx
 *
 * Resume page with a PDF modal viewer.
 * Clicking "view resume.pdf" opens the modal with an embedded iframe
 * loading /resume/resume.pdf from the public folder.
 * Escape key and backdrop click both close the modal.
 */

import { useEffect, useRef, useState } from "react";
import styles from "./resume.module.css";

/* ============================================================
   PDF MODAL — reused pattern from resources page
   ============================================================ */

function PdfModal({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className={styles.modalBackdrop}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Resume PDF viewer"
    >
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <span className={styles.modalPrompt} aria-hidden="true">$</span>
            <span className={styles.modalTitleText}>cat resume.pdf</span>
            <span className={styles.modalTag}>document</span>
          </div>
          <button
            ref={closeRef}
            className={styles.modalClose}
            onClick={onClose}
            aria-label="Close resume viewer"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* PDF iframe */}
        <div className={styles.modalBody}>
          <iframe
            src="/resume/resume.pdf"
            className={styles.pdfFrame}
            title="Resume — PDF viewer"
          />
        </div>

        {/* Footer */}
        <div className={styles.modalFooter}>
          <span className={styles.modalFooterText}>/resume/resume.pdf</span>
          <a
            href="/resume/resume.pdf"
            download="resume.pdf"
            className={styles.modalDownload}
            aria-label="Download resume PDF"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            download
          </a>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */

export default function ResumePage() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <span className={styles.prompt}>~</span>
          <span className={styles.sep}>/</span>
          <span className={styles.current}>resume</span>
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.viewBtn}
            onClick={() => setModalOpen(true)}
            aria-label="View resume PDF"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            view resume.pdf
          </button>
          <a
            href="/resume/resume.pdf"
            download="resume.pdf"
            className={styles.downloadBtn}
            aria-label="Download resume as PDF"
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
            </svg>
            download
          </a>
        </div>
      </header>

      <div className={styles.divider} />

      {/* Experience */}
      <section className={styles.section} aria-labelledby="exp-heading">
        <h2 className={styles.sectionHeading} id="exp-heading">
          <span className={styles.prompt}>$</span> cat experience.log
        </h2>

        <div className={styles.timeline}>
          {[
            {
    role: "Associate Data Engineer",
    company: "Highspring",
    period: "March 2026 → Current",
    stack: ["GCP", "Data Nexus", "Big Query", "Google's internal data ecosystem", "SQL", "Python"],
    bullets: [
      " Working On-Site at Google as part of a Highspring client engagement, contributing to the design, development, and support of search feedback operation for Google's Knowledge Panel within Google's internal data ecosystem using Data Nexus, BigQuery, and custom GCP services.",
      " Collaborating closely with Google's data engineering teams to understand data requirements, integrate with internal data platforms, and ensure seamless data flow across various systems while adhering to Google's security and compliance standards.",
      " Developing and optimizing SQL queries and Python scripts for data processing, transformation, and validation to support critical business use cases and analytics workloads within Google's infrastructure.",
    ],
  },
  {
    role: "Junior Data Engineer",
    company: "BxData Tech Soltuions Pvt. Ltd.",
    period: "April 2025 → December 2025",
    stack: ["Ab Inito", "Apache Spark", "Apache Airflow", "HDFS", "Hive", "PySpark", "SQL", "Linux(Scripting)", "Grafana"],
    bullets: [
      " Designed and developed batch and event-driven ETL pipelines using Ab Initio GDE and Co>Operating System to process data from secure Linux servers into Hive and Hadoop environments.",
      "Implemented SCD Type 2 logic, data validation, and HDT separation using core Ab Initio components such as FBE, Reformat, Rollup, Scan, Join, Partition, and Redefine to ensure accurate historical tracking and high data quality.",
      "Built scalable data processing workflows for large-volume batch loads and event-triggered jobs, optimizing performance through effective partitioning and parallel processing techniques.",
      "Monitored and supported enterprise-scale Ab Initio ETL pipelines using Control Center across multiple environments, ensuring high availability and operational stability.",
      "Collaborated with upstream and downstream teams to manage source ingestion, troubleshoot job failures, and ensure reliable delivery of processed data to Hive and Hadoop systems.",
      "Provided L2 production support, including job monitoring, failure analysis, SLA-driven incident resolution, and controlled reruns.",
      "Executed SQL-based data validation and reconciliation across Oracle databases and Hadoop ecosystems to maintain data integrity.",
      "Managed Linux/Unix environments, performing system health checks, log analysis, and proactive performance tuning to prevent pipeline disruptions.",
    ],
  },
  {
    role: "Data Analyst",
    company: "Pass 11 Plus under JMS Provider Ltd.",
    period: "Feb 2023 → March 2025",
    stack: ["SQL", "Excel", "Power Bi"],
    bullets: [
      "Owned end-to-end analytics for 2,000+ students across multiple tuition centres, using SQL, Excel, and Power BI.",
      "Designed and optimized complex SQL queries (CTEs, joins, window functions) for performance tracking and KPI analysis.",
      "Developed and maintained SQL stored procedures to upsert student records, ensuring accurate and consistent data management across academic and administrative systems.",
      "Implemented soft delete logic to manage inactive student records while preserving historical data for reporting and compliance purposes.",
      "Delivered ad-hoc insights and performance summaries to management and teaching staff.",
    ],
  },
          ].map((job) => (
            <div key={job.role} className={styles.timelineEntry}>
              <div className={styles.timelineMeta}>
                <span className={styles.timelinePeriod}>{job.period}</span>
              </div>
              <div className={styles.timelineContent}>
                <div className={styles.jobHeader}>
                  <h3 className={styles.jobRole}>{job.role}</h3>
                  <span className={styles.jobCompany}>{job.company}</span>
                </div>
                <div className={styles.jobStack}>
                  {job.stack.map((t) => (
                    <span key={t} className={styles.stackTag}>{t}</span>
                  ))}
                </div>
                <ul className={styles.bulletList} role="list">
                  {job.bullets.map((b, i) => (
                    <li key={i} className={styles.bullet}>
                      <span className={styles.bulletSymbol} aria-hidden="true">›</span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className={styles.divider} />

      {/* Skills */}
      <section className={styles.section} aria-labelledby="skills-heading">
        <h2 className={styles.sectionHeading} id="skills-heading">
          <span className={styles.prompt}>$</span> cat skills.json
        </h2>

        <div className={styles.skillsGrid}>
          {[
            { category: "languages",     items: ["Python", "SQL",  "Linux(Scripting)","JavaScript", "TypeScript", "HTML", "CSS"  ] },
            { category: "processing",    items: ["Apache Spark", "PySpark",  "Ab Initio"] },
            { category: "platforms",     items: ["Databricks", "Snowflake", "Hive","React.Js", "Next.Js","Express.Js", "Node.Js"] },
            { category: "orchestration", items: ["Apache Airflow", "Yarn", "Grafana"] },
            { category: "database",      items: ["PostgreSQL", "MySQL", "MongoDB", "HDFS"] },
            { category: "infra",         items: ["Docker", "Kubernetes"] },
          ].map((group) => (
            <div key={group.category} className={styles.skillGroup}>
              <span className={styles.skillCategory}>{group.category}</span>
              <div className={styles.skillItems}>
                {group.items.map((s) => (
                  <span key={s} className={styles.skillItem}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {modalOpen && <PdfModal onClose={() => setModalOpen(false)} />}
    </div>
  );
}
