"use client";

/**
 * PipelineModal.tsx
 *
 * Opens when a pipeline node is clicked.
 * Shows task metadata (name, status, exec time) then the section content.
 * Escape key and backdrop click close the modal.
 */

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import type { PipelineNodeData } from "../Pipeline/PipelineNode";
import About       from "../Sections/About";
import Experience  from "../Sections/Experience";
import Skills      from "../Sections/Skills";
import Projects    from "../Sections/Projects";
import Education   from "../Sections/Education";
import Freelancing from "../Sections/Freelancing";
import Ingestion   from "../Sections/Ingestion";
import styles from "./Modal.module.css";

interface Props {
  node: PipelineNodeData;
  onClose: () => void;
}

/* Section content router */
function SectionContent({ id }: { id: string }) {
  switch (id) {
    case "ingestion":   return <Ingestion />;
    case "about":       return <About />;
    case "experience":  return <Experience />;
    case "skills":      return <Skills />;
    case "projects":    return <Projects />;
    case "education":   return <Education />;
    case "freelancing": return <Freelancing />;
    default:            return null;
  }
}

const backdropVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit:    { opacity: 0, transition: { duration: 0.2 } },
};

const panelVariants: Variants = {
  hidden:  { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0,  scale: 1, transition: { duration: 0.3, ease: "easeOut" } },
  exit:    { opacity: 0, y: 10, scale: 0.99, transition: { duration: 0.2 } },
};

export default function PipelineModal({ node, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { closeRef.current?.focus(); }, []);

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className={styles.backdrop}
        variants={backdropVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={e => { if (e.target === e.currentTarget) onClose(); }}
        role="dialog"
        aria-modal="true"
        aria-label={`${node.label} pipeline task`}
      >
        <motion.div
          className={styles.panel}
          variants={panelVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {/* Modal header */}
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <span className={styles.headerDot} aria-hidden="true" />
              <span className={styles.headerTask}>task: {node.taskName}</span>
            </div>
            <button
              ref={closeRef}
              className={styles.closeBtn}
              onClick={onClose}
              aria-label="Close modal"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Task meta row */}
          <div className={styles.metaRow}>
            <div className={styles.metaItem}>
              <span className={styles.metaKey}>stage</span>
              <span className={styles.metaVal}>{node.label.toLowerCase()}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaKey}>status</span>
              <span className={`${styles.metaVal} ${styles.metaSuccess}`}>SUCCESS</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaKey}>exec_time</span>
              <span className={styles.metaVal}>{node.execTime}</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaKey}>cluster</span>
              <span className={styles.metaVal}>spark-3.4.0</span>
            </div>
          </div>

          {/* Section title */}
          <div className={styles.sectionTitle}>
            <span className={styles.prompt} aria-hidden="true">$</span>
            <span className={styles.sectionName}>
              cat {node.id}_output.json
            </span>
          </div>

          {/* Content */}
          <div className={styles.body}>
            <SectionContent id={node.id} />
          </div>

          {/* Footer */}
          <div className={styles.footer}>
            <span className={styles.footerText}>{node.description}</span>
            <span className={styles.footerRows}>rows_processed: ∞</span>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}