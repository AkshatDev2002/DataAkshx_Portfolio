"use client";
import styles from "./Sections.module.css";

const SKILL_GROUPS = [
  { category: "languages",     items: ["Python", "SQL",  "Linux(Scripting)"] },
  { category: "processing",    items: ["Apache Spark", "PySpark", "Spark SQL", "Pandas", "Ab Initio"] },
  { category: "platforms",     items: ["Databricks", "Snowflake"] },
  { category: "orchestration", items: ["Apache Airflow", "Yarn"] },
  { category: "storage",       items: ["Delta Lake","Parquet", "Hive"] },
  { category: "infra",         items: ["Docker", "Kubernetes"] },
  { category: "observability", items: ["Grafana"] },
  { category: "frontend",     items: ["JavaScript", "TypeScript","React.Js", "Next.Js"] },
];

export default function Skills() {
  return (
    <div className={styles.section}>
      <div className={styles.skillsGrid}>
        {SKILL_GROUPS.map(g => (
          <div key={g.category} className={styles.skillGroup}>
            <span className={styles.skillCategory}>{g.category}</span>
            <div className={styles.skillItems}>
              {g.items.map(s => (
                <span key={s} className={styles.skillItem}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}