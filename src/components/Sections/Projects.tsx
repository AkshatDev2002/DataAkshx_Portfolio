"use client";
import styles from "./Sections.module.css";

const PROJECTS = [
  {
    name: "azure-databricks-lakehouse",
    type: "streaming",
    status: "RUNNING",
    stack: ["Spark Structured Streaming", "Azure Databricks", "ADLS GEN2", "Unity Catalog", "PySpark", "Delta Lake", "SQL"],
    desc: "A production-grade Azure Databricks Lakehouse project demonstrating modern data engineering practices using Unity Catalog, Medallion Architecture, Star Schema modeling, Structured Streaming, and Slowly Changing Dimensions (SCD).",
    github: "https://github.com/AkshatDev2002/azure-databricks-lakehouse-data-engineering",
  },
];

const STATUS_COLOR: Record<string, string> = {
  RUNNING:   "#00ff88",
  SUCCESS:   "#16c784",
  SCHEDULED: "#f59e0b",
  FAILED:    "#ff4d4f",
};

export default function Projects() {
  return (
    <div className={styles.section}>
      <div className={styles.projectGrid}>
        {PROJECTS.map(p => (
          <div key={p.name} className={styles.projectCard}>
            <div className={styles.projectHeader}>
              <div className={styles.projectTitleRow}>
                <span
                  className={styles.statusDot}
                  style={{ background: STATUS_COLOR[p.status] }}
                  aria-hidden="true"
                />
                <span className={styles.projectName}>{p.name}</span>
              </div>
              <span className={styles.projectType}>{p.type}</span>
            </div>
            <p className={styles.projectDesc}>{p.desc}</p>
            <div className={styles.projectMeta}>
              <a
  href={p.github}
  target="_blank"
  rel="noopener noreferrer"
  className={styles.projectMetric}
>
  View Repository
</a>
            </div>
            <div className={styles.tagRow}>
              {p.stack.map(t => <span key={t} className={styles.tag}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}