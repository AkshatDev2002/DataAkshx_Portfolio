"use client";
import styles from "./Sections.module.css";

const CLIENTS = [
  {
    client: "NAI Production",
    project: "Official Company's Website",
    period: "Q3 2024",
    stack: ["JavaScript", "React.Js", "Express.Js", "Node.Js", "MongoDB"],
    outcome: "A modern, visually compelling landing experience that aligns with NAI’s creative DNA while maintaining technical excellence and scalability.",
  },
  {
    client: "AnalyzeByte Solutions LLP",
    project: "Official Company's Website",
    period: "Q1 2025",
    stack: ["Next.Js", "JavaScript", "TailWind Css", "Vercel", "GitHub"],
    outcome: "A high-performance, visually dynamic, enterprise-grade website that clearly communicates services across data engineering, analytics, and business intelligence domains.",
  },
  {
    client: "Vyanta Global Consulting Private Limited",
    project: "Official Company's Website",
    period: "Q4 2026",
    stack: ["Next.Js", "JavaScript", "Modular Css", "Vercel", "GitHub"],
    outcome: "The official website for Vyanta Global, a data services company focused on secure, scalable, and AI-ready data engineering solutions. Built the platform using Next.js with performance and SEO as primary objectives. Implemented Server-Side Rendering (SSR) and optimized routing strategies to improve search visibility and ensure fast page loads. Structured the application using a component-driven architecture with modular CSS for long-term scalability and clean maintainability. Deployed on Vercel for seamless CI/CD and global edge performance, ensuring a robust online presence that effectively communicates Vyanta’s expertise in data engineering and consulting services.",
  },
];

const SERVICES = [
  "End to End Modern Frontend Development",
  "Ui/Ux Development",
  "Ui/Ux Design",
  "Figma Prototyping & Wireframing",
];

export default function Freelancing() {
  return (
    <div className={styles.section}>
      <div className={styles.sectionBlock}>
        <span className={styles.blockLabel}>$ client_projects --list</span>
        <div className={styles.freelanceGrid}>
          {CLIENTS.map((c, i) => (
            <div key={i} className={styles.freelanceCard}>
              <div className={styles.jobHeader}>
                <span className={styles.jobRole}>{c.project}</span>
                <span className={styles.jobCompany}>{c.client}</span>
              </div>
              <span className={styles.period}>{c.period}</span>
              <p className={styles.sectionText}>{c.outcome}</p>
              <div className={styles.tagRow}>
                {c.stack.map(t => <span key={t} className={styles.tag}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.sectionBlock}>
        <span className={styles.blockLabel}>$ services --available</span>
        <div className={styles.servicesList}>
          {SERVICES.map((s, i) => (
            <div key={i} className={styles.serviceRow}>
              <span className={styles.servicePrompt} aria-hidden="true">›</span>
              <span className={styles.serviceText}>{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}