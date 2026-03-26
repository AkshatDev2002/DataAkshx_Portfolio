"use client";
import styles from "./Sections.module.css";

const EDU = [
  {
    degree: "B.Tech — Computer Science & Engineering",
    institution: "Central Institute of Technology, Kokrajhar",
    period: "2020 → 2023",
    grade: "6.9 CGPA",
    highlights: [
      "Relevant coursework: DBMS, AI & ML, DSA & DAA, DIP, Cyber Security & Cryptography, Operating System, OOP",
      "Final year project: NFT Marketplace with Integrated Metaverse",
      "Technical Consultant — CITK Coding Club",
    ],
  },
  {
    degree: "Diploma — Computer Science & Engineering ",
    institution: "Central Institute of Technology, Kokrajhar",
    period: "2017 → 2020",
    grade: "6.2 CGPA",
    highlights: [
      "Relevant coursework: Computer Architecture, Data Structure, Computer Hardware & Networking, Cyber Security & Cryptography, Operating System, OOP",
      "Final year project: Sign Language Recognition System using LSTM model.",
    ],
  },
];

export default function Education() {
  return (
    <div className={styles.section}>
      {EDU.map((e, i) => (
        <div key={i} className={styles.timelineEntry}>
          <div className={styles.timelineMeta}>
            <span className={styles.period}>{e.period}</span>
            <span className={styles.grade}>{e.grade}</span>
          </div>
          <div className={styles.timelineBody}>
            <div className={styles.jobHeader}>
              <span className={styles.jobRole}>{e.degree}</span>
              <span className={styles.jobCompany}>{e.institution}</span>
            </div>
            <ul className={styles.bullets}>
              {e.highlights.map((h, j) => (
                <li key={j} className={styles.bullet}>
                  <span className={styles.bulletMark} aria-hidden="true">›</span>{h}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}