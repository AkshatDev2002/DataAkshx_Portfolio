"use client";
import styles from "./Sections.module.css";

export default function About() {
  return (
    <div className={styles.section}>
      <div className={styles.sectionBlock}>
        <p className={styles.sectionText}>
          Data Engineer with 3+ years of hands-on experience building and supporting
          large-scale ETL pipelines across banking, telecom, and EdTech
          domains. Experienced in developing distributed data processing
          workflows using Ab Initio, Apache Spark, and SQL while operating
          within Linux-based data platforms and Hadoop ecosystems.
        </p>

        <p className={styles.sectionText}>
          My work focuses on designing reliable batch and event-driven data
          pipelines, implementing Slowly Changing Dimensions (SCD), building
          governed data models, and ensuring high data quality through
          validation, reconciliation, and performance tuning.
        </p>

        <p className={styles.sectionText}>
          Alongside data engineering, I also freelance in modern frontend
          development where I design and build end-to-end web applications
          using React, Next.js, and modern UI systems, combining strong data
          engineering thinking with scalable frontend architecture.
        </p>
      </div>

      <div className={styles.kvGrid}>
        {[
          ["location", "India"],
          ["experience", "3+ years"],
          ["current_focus", "ETL Pipelines · Data Platforms · Lakehouse"],
          ["core_stack", "Spark · Databricks · Ab Initio · SQL · PySpark"],
          ["frontend", "React · Next.js · TypeScript"],
          ["availability", "open to freelance opportunities only"],
          ["timezone", "IST (UTC+5:30)"],
        ].map(([k, v]) => (
          <div key={k} className={styles.kvRow}>
            <span className={styles.kvKey}>{k}</span>
            <span className={styles.kvVal}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}