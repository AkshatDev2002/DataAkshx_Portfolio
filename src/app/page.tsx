/**
 * app/page.tsx
 *
 * Original home page — unchanged content.
 * The bglogo.png CSS background has been replaced by the Three.js
 * hacker scene canvas (position:fixed, z-index:0, pointer-events:none).
 * All existing sections (hero, stats, activity log) sit on top at z-index:1
 * exactly as before — only the background source changed.
 */

import { Suspense } from "react";
import HackerSceneClient from "@/components/ThreeBackground/HackerSceneClient"
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <>
      {/* ── 3D background (replaces bglogo.png ::before) ── */}
      <HackerSceneClient />

      {/* ── Original page content — untouched ── */}
      <div className={styles.page}>
        {/* Terminal-style breadcrumb header */}
        <header className={styles.pageHeader}>
          <div className={styles.breadcrumb}>
            <span className={styles.breadcrumbPrompt}>~</span>
            <span className={styles.breadcrumbSep}>/</span>
            <span className={styles.breadcrumbCurrent}>home</span>
            <span className={styles.cursor} aria-hidden="true" />
          </div>
          <div className={styles.timestamp} aria-label="Last updated timestamp">
            last_sync: 2026-03-10T09:42:11Z
          </div>
        </header>

        <div className={styles.divider} role="separator" />

        {/* Hero block */}
        <section className={styles.heroSection} aria-labelledby="hero-heading">
          <div className={styles.heroMeta}>
            <span className={styles.metaTag}>Akshat_Dev.profile</span>
          </div>

          <h1 className={styles.heroTitle} id="hero-heading">
            <span className={styles.heroTitleAccent}>Data</span>
            <br />
            Engineer
          </h1>

          <p className={styles.heroSubtitle}>
          AI-ready Data Engineer with 3+ years building and operating production data pipelines on GCP — BigQuery and Dataproc — with a background in Apache Spark (PySpark), Hadoop, Hive, and Kafka. Independently build Databricks projects and continuously explore emerging data stacks to stay current with evolving distributed processing patterns. Adept at engineering production-grade LLM prompts using Jinja templates to drive scalable AI-driven automation.  </p>

          <div className={styles.techStack}>
            {[
              "Dataproc",
              "Databricks",
              "dbt",
              "Apache Spark",
              "Apache Kafka",
              "Apache Airflow",
              "Ab Initio",
              "BigQuery",
              "Snowflake",
              "Linux",
              "Python",
              "SQL",
            ].map((tech) => (
              <span key={tech} className={styles.techTag}>
                {tech}
              </span>
            ))}
          </div>
        </section>

        <div className={styles.divider} role="separator" />

        {/* Stats grid */}
        <section className={styles.statsSection} aria-label="Career statistics">
          <div className={styles.statsGrid}>
            {[
              { label: "pipelines_built", value: "30+",   unit: "jobs"    },
              { label: "data_processed",  value: "50+",   unit: "TB/day"  },
              { label: "uptime_sla",      value: "97.7",  unit: "percent" },
              { label: "latency_p99",     value: "< 200", unit: "ms"      },
            ].map((stat) => (
              <div key={stat.label} className={styles.statCard}>
                <span className={styles.statLabel}>{stat.label}</span>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statUnit}>{stat.unit}</span>
              </div>
            ))}
          </div>
        </section>

        <div className={styles.divider} role="separator" />

        {/* Recent activity log */}
        <section className={styles.logSection} aria-labelledby="log-heading">
          <h2 className={styles.sectionHeading} id="log-heading">
            <span className={styles.prompt}>$</span> activity.log --tail 5
          </h2>

          <div className={styles.logList} role="list">
            {[
            { ts: "2026-09-01 04:22", level: "INFO", msg: "Commenced advanced SQL and Python problem-solving practice on LeetCode" },
            { ts: "2026-09-01 12:00", level: "WARN", msg: "Began formal study of Data Structures and Algorithms (DSA)" },
            { ts: "2026-03-11 09:00", level: "INFO", msg: "Joined Highspring as an Associate Data Engineer; deployed to Google as a client engagement" },
            { ts: "2026-01-17 23:58", level: "INFO", msg: "Completed Databricks programme, including an end-to-end project implementation" },
            { ts: "2025-12-31 09:00", level: "INFO", msg: "Developed Vyanta Global’s official website as an independent freelance project" },
            ].map((entry, i) => (
              <div key={i} className={styles.logEntry} role="listitem">
                <span className={styles.logTimestamp}>{entry.ts}</span>
                <span className={`${styles.logLevel} ${
                  entry.level === "WARN" ? styles.logLevelWarn : styles.logLevelInfo
                }`}>
                  [{entry.level}]
                </span>
                <span className={styles.logMsg}>{entry.msg}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}