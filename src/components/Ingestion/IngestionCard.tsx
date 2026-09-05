"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Variants } from "framer-motion";
import styles from "./Ingestion.module.css";

interface IngestionCardProps {
  onComplete: (name: string) => void;
}

interface FormState {
  name: string;
  email: string;
  nameError: string;
  emailError: string;
}

const INIT_STEPS = [
  { id: 1, text: "Validating schema..." },
  { id: 2, text: "Initializing Spark cluster..." },
  { id: 3, text: "Connecting to Delta Lake..." },
  { id: 4, text: "Running transformations..." },
  { id: 5, text: "Pipeline ready." },
];

const overlayVariants: Variants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3, ease: "easeOut" } },
  exit:    { opacity: 0, transition: { duration: 0.35, ease: "easeIn" } },
};

const panelVariants: Variants = {
  hidden:  { opacity: 0, scale: 0.96, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.28, ease: "easeOut" } },
};

const lineVariants: Variants = {
  hidden:  { opacity: 0, x: -8 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.2, ease: "easeOut" } },
};

export default function IngestionCard({ onComplete }: IngestionCardProps) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", nameError: "", emailError: "" });
  const [loading, setLoading] = useState(false);
  const [showInit, setShowInit] = useState(false);
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!showInit) return;
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setVisibleSteps(step);
      setProgress(Math.round((step / INIT_STEPS.length) * 100));
      if (step >= INIT_STEPS.length) {
        clearInterval(interval);
        setTimeout(() => {
          setShowInit(false);
          onComplete(form.name.trim());
        }, 800);
      }
    }, 420);
    return () => clearInterval(interval);
  }, [showInit, form.name, onComplete]);

  function validate(): boolean {
    let valid = true;
    const errors = { nameError: "", emailError: "" };
    if (!form.name.trim()) { errors.nameError = "field required"; valid = false; }
    if (!form.email.trim()) { errors.emailError = "field required"; valid = false; }
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) { errors.emailError = "invalid email format"; valid = false; }
    setForm(prev => ({ ...prev, ...errors }));
    return valid;
  }

  function handleSubmit() {
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); setShowInit(true); }, 300);
  }

  function stepStatus(idx: number) {
    if (idx < visibleSteps - 1) return "done";
    if (idx === visibleSteps - 1) return "run";
    return "wait";
  }

  return (
    <>
      <div className={styles.wrapper}>
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <span className={styles.headerDot} aria-hidden="true" />
            <span className={styles.headerTitle}>data_ingestion</span>
            <span className={styles.headerStatus}>source: visitor</span>
          </div>

          <div className={styles.cardBody}>
            <div className={styles.schemaMeta} aria-hidden="true">
              <span className={styles.schemaLine}>schema: <span>visitor_profile_v1</span></span>
              <span className={styles.schemaLine}>format: <span>structured</span></span>
            </div>

            <div className={styles.fieldGroup}>
              <div className={styles.field}>
                <label className={styles.label} htmlFor="ing-name">
                  name <span className={styles.labelRequired}>*</span>
                </label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputPrefix} aria-hidden="true">›</span>
                  <input
                    id="ing-name"
                    type="text"
                    className={`${styles.input} ${form.nameError ? styles.inputError : ""}`}
                    placeholder="your_name"
                    value={form.name}
                    autoComplete="given-name"
                    onChange={e => setForm(p => ({ ...p, name: e.target.value, nameError: "" }))}
                    onKeyDown={e => e.key === "Enter" && handleSubmit()}
                    aria-invalid={!!form.nameError}
                  />
                </div>
                {form.nameError && <span className={styles.errorMsg} role="alert">{form.nameError}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.label} htmlFor="ing-email">
                  email <span className={styles.labelRequired}>*</span>
                </label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputPrefix} aria-hidden="true">›</span>
                  <input
                    id="ing-email"
                    type="email"
                    className={`${styles.input} ${form.emailError ? styles.inputError : ""}`}
                    placeholder="your@email.com"
                    value={form.email}
                    autoComplete="email"
                    onChange={e => setForm(p => ({ ...p, email: e.target.value, emailError: "" }))}
                    onKeyDown={e => e.key === "Enter" && handleSubmit()}
                    aria-invalid={!!form.emailError}
                  />
                </div>
                {form.emailError && <span className={styles.errorMsg} role="alert">{form.emailError}</span>}
              </div>
            </div>

            <button className={styles.btn} onClick={handleSubmit} disabled={loading} aria-label="Start ETL pipeline">
              {loading ? <span className={styles.spinner} aria-hidden="true" /> : <>▶ start_pipeline()</>}
            </button>
          </div>

          <div className={styles.cardFooter}>
            <span className={styles.footerText}>awaiting input</span>
            <span className={styles.cursor} aria-hidden="true" />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showInit && (
          <motion.div
            className={styles.initOverlay}
            variants={overlayVariants}
            initial="hidden" animate="visible" exit="exit"
            aria-live="polite"
          >
            <motion.div className={styles.initPanel} variants={panelVariants}>
              <div className={styles.initHeader}>
                <span className={styles.initDot} aria-hidden="true" />
                <span className={styles.initTitle}>pipeline_init</span>
              </div>
              <div className={styles.initBody}>
                <p className={styles.initGreeting}>
                  Pipeline initiated. Hello <span>{form.name.trim()}</span>,
                </p>
                <p className={styles.initSub}>your data has been successfully ingested. Processing pipeline...</p>
                <div className={styles.initLog}>
                  {INIT_STEPS.map((step, idx) => {
                    const status = stepStatus(idx);
                    if (status === "wait") return null;
                    return (
                      <motion.div
                        key={step.id}
                        className={`${styles.logLine} ${status === "done" ? styles.logDone : status === "run" ? styles.logRun : styles.logWait}`}
                        variants={lineVariants}
                        initial="hidden"
                        animate="visible"
                      >
                        {status === "run" ? <span className={styles.spinner} aria-hidden="true" /> : <span aria-hidden="true">✓</span>}
                        {step.text}
                      </motion.div>
                    );
                  })}
                </div>
                <div className={styles.progressBar} role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
                  <div className={styles.progressFill} style={{ width: `${progress}%` }} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}