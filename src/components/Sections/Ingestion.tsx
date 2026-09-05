"use client";

import styles from "./Sections.module.css";

export default function Ingestion() {
  return (
    <div className={styles.section}>
      <div className={styles.logBlock}>
        <div className={styles.logLine}>
          <span className={styles.logSuccess}>[SUCCESS]</span>
          <span className={styles.logMsg}>Visitor data ingested into Bronze Layer</span>
        </div>
        <div className={styles.logLine}>
          <span className={styles.logSuccess}>[SUCCESS]</span>
          <span className={styles.logMsg}>Schema validation passed — 2 fields, 0 nulls</span>
        </div>
        <div className={styles.logLine}>
          <span className={styles.logSuccess}>[SUCCESS]</span>
          <span className={styles.logMsg}>Pipeline cluster initialized on spark-3.5.0</span>
        </div>
        <div className={styles.logLine}>
          <span className={styles.logInfo}>[INFO]</span>
          <span className={styles.logMsg}>Ready to execute downstream transformations</span>
        </div>
      </div>
      <p className={styles.body}>
        Welcome to the portfolio ETL pipeline. Each node in the DAG represents a stage in my professional profile. Click any node to execute the transformation and view the output.
      </p>
    </div>
  );
}