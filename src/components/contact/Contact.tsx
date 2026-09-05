"use client";

/**
 * components/contact/Contact.tsx
 *
 * Two-column contact section:
 *   Left  — contact info links + social handles
 *   Right — form with reCAPTCHA v3 + Nodemailer backend
 *
 * States: idle → loading → success | error
 * reCAPTCHA token is fetched silently on submit (v3, no challenge).
 */

<<<<<<< HEAD
import { useState, useCallback} from "react";
=======
import { useState, useCallback, useRef } from "react";
>>>>>>> 75108b7fd05a36354e5df11bf65af32125182f82
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import styles from "./Contact.module.css";

/* ============================================================
   TYPES
   ============================================================ */

interface FormState {
  name: string;
  company: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

/* ============================================================
   RECAPTCHA HELPER
   Wraps window.grecaptcha.execute in a Promise.
   Gracefully falls back to empty string if reCAPTCHA is not
   loaded (dev without keys), so the API still responds with a
   clear error rather than crashing the client.
   ============================================================ */

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

async function getRecaptchaToken(action: string): Promise<string> {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

  // No site key configured — skip silently (API will also skip verification)
  if (!siteKey) return "";

  // grecaptcha script not yet loaded — skip silently
  if (typeof window === "undefined" || !window.grecaptcha) return "";

  return new Promise<string>((resolve) => {
    window.grecaptcha.ready(async () => {
      try {
        const token = await window.grecaptcha.execute(siteKey, { action });
        resolve(token);
      } catch (err) {
        console.warn("[Contact] reCAPTCHA execute failed:", err);
        resolve(""); // API will handle missing token gracefully
      }
    });
  });
}

/* ============================================================
   CONTACT INFO DATA
   ============================================================ */

const CONTACT_LINKS = [
  {
    id: "email",
    label: "email",
    value: "dakshat75@gmail.com",
    href: "mailto:dakshat75@gmail.com",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
  },
  {
    id: "github",
    label: "github",
    value: "github.com/AkshatDev2002",
    href: "https://github.com/AkshatDev2002",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "linkedin",
    value: "linkedin.com/in/akshat-dev-14ad",
    href: "https://www.linkedin.com/in/akshat-dev-14ad/",
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
        <rect x="2" y="9" width="4" height="12"/>
        <circle cx="4" cy="4" r="2"/>
      </svg>
    ),
  },
  {
    id: "location",
    label: "location",
    value: "Gurugram, India",
    href: null,
    icon: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
];

/* ============================================================
   ANIMATIONS
   ============================================================ */

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.35, ease: "easeOut", delay: i * 0.07 },
  }),
};

/* ============================================================
   VALIDATION
   ============================================================ */

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim())    errors.name    = "Name is required.";
  if (!form.email.trim())   errors.email   = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
                            errors.email   = "Invalid email address.";
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

/* ============================================================
   COMPONENT
   ============================================================ */

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "", company: "", email: "", message: "",
  });
  const [errors,  setErrors]  = useState<FormErrors>({});
  const [status,  setStatus]  = useState<SubmitStatus>("idle");
  const [apiMsg,  setApiMsg]  = useState<string>("");
  const charLimit = 1200;

  /* ── Field change handler ── */
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm(prev => ({ ...prev, [name]: value }));
      // Clear field error on change
      if (errors[name as keyof FormErrors]) {
        setErrors(prev => ({ ...prev, [name]: undefined }));
      }
    },
    [errors]
  );

  /* ── Submit handler ── */
  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      // Client-side validation
      const fieldErrors = validate(form);
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
        return;
      }

      setStatus("loading");
      setApiMsg("");

      try {
        // Get reCAPTCHA v3 token silently
        const recaptchaToken = await getRecaptchaToken("contact_form");

        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, recaptchaToken }),
        });

        const data: { success: boolean; message: string } = await res.json();

        if (data.success) {
          setStatus("success");
          setApiMsg(data.message);
          setForm({ name: "", company: "", email: "", message: "" });
          setErrors({});
        } else {
          setStatus("error");
          setApiMsg(data.message || "Something went wrong. Please try again.");
        }
      } catch {
        setStatus("error");
        setApiMsg("Network error. Please check your connection and try again.");
      }
    },
    [form]
  );

  const isLoading = status === "loading";

  return (
    <section className={styles.section} aria-label="Contact section">
      <div className={styles.grid}>

        {/* ── LEFT COLUMN — info ── */}
        <motion.div
          className={styles.infoCol}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          {/* Header */}
          <div className={styles.infoHeader}>
            <div className={styles.prompt} aria-hidden="true">$</div>
            <h2 className={styles.infoTitle}>get_in_touch</h2>
          </div>

          <p className={styles.infoBio}>
            Open to data engineering roles, freelance pipeline projects, and
            consulting opportunities. Response time is typically within 24 hours.
          </p>

          {/* Contact links */}
          <div className={styles.linkList} role="list">
            {CONTACT_LINKS.map((link, i) => (
              <motion.div
                key={link.id}
                className={styles.linkRow}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                custom={i + 1}
                role="listitem"
              >
                <span className={styles.linkLabel}>{link.label}</span>
                {link.href ? (
                  <a
                    href={link.href}
                    className={styles.linkValue}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  >
                    <span className={styles.linkIcon} aria-hidden="true">
                      {link.icon}
                    </span>
                    {link.value}
                    {link.href.startsWith("http") && (
                      <svg className={styles.linkArrow} width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                        <path d="M7 17L17 7M7 7h10v10"/>
                      </svg>
                    )}
                  </a>
                ) : (
                  <span className={styles.linkValueStatic}>
                    <span className={styles.linkIcon} aria-hidden="true">{link.icon}</span>
                    {link.value}
                  </span>
                )}
              </motion.div>
            ))}
          </div>

          {/* Status / availability */}
          <div className={styles.availability}>
            <span className={styles.availDot} aria-hidden="true" />
            <span className={styles.availText}>
              available for new opportunities
            </span>
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN — form ── */}
        <motion.div
          className={styles.formCol}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          custom={1}
        >
          {/* Panel header */}
          <div className={styles.formHeader}>
            <span className={styles.formHeaderDot} aria-hidden="true" />
            <span className={styles.formHeaderTitle}>send_message.py</span>
          </div>

          {/* Success state */}
          {status === "success" ? (
            <div className={styles.successPanel} role="status" aria-live="polite">
              <div className={styles.successIcon} aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M7 12.5l3.5 3.5 6.5-7"/>
                </svg>
              </div>
              <p className={styles.successTitle}>message_sent.SUCCESS</p>
              <p className={styles.successSub}>{apiMsg}</p>
              <button
                className={styles.resetBtn}
                onClick={() => { setStatus("idle"); setApiMsg(""); }}
              >
                $ send_another_message
              </button>
            </div>
          ) : (
            <form
              className={styles.form}
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              {/* Row: name + company */}
              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="contact-name">
                    <span className={styles.labelPrompt} aria-hidden="true">$</span>
                    name <span className={styles.required} aria-hidden="true">*</span>
                  </label>
                  <div className={styles.inputWrap}>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      disabled={isLoading}
                      aria-required="true"
                      aria-invalid={!!errors.name}
                      aria-describedby={errors.name ? "error-name" : undefined}
                      className={[styles.input, errors.name ? styles.inputError : ""].join(" ")}
                    />
                  </div>
                  {errors.name && (
                    <span id="error-name" className={styles.fieldError} role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className={styles.field}>
                  <label className={styles.label} htmlFor="contact-company">
                    <span className={styles.labelPrompt} aria-hidden="true">$</span>
                    company <span className={styles.optional}>(optional)</span>
                  </label>
                  <div className={styles.inputWrap}>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      placeholder="Acme Corp"
                      value={form.company}
                      onChange={handleChange}
                      disabled={isLoading}
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="contact-email">
                  <span className={styles.labelPrompt} aria-hidden="true">$</span>
                  email <span className={styles.required} aria-hidden="true">*</span>
                </label>
                <div className={styles.inputWrap}>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    disabled={isLoading}
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "error-email" : undefined}
                    className={[styles.input, errors.email ? styles.inputError : ""].join(" ")}
                  />
                </div>
                {errors.email && (
                  <span id="error-email" className={styles.fieldError} role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message */}
              <div className={styles.field}>
                <label className={styles.label} htmlFor="contact-message">
                  <span className={styles.labelPrompt} aria-hidden="true">$</span>
                  message <span className={styles.required} aria-hidden="true">*</span>
                  <span className={styles.charCount}>
                    {form.message.length}/{charLimit}
                  </span>
                </label>
                <div className={styles.inputWrap}>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    maxLength={charLimit}
                    placeholder="Tell me about your project, role, or opportunity..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={isLoading}
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "error-message" : undefined}
                    className={[styles.textarea, errors.message ? styles.inputError : ""].join(" ")}
                  />
                </div>
                {errors.message && (
                  <span id="error-message" className={styles.fieldError} role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* API error banner */}
              {status === "error" && apiMsg && (
                <div className={styles.errorBanner} role="alert" aria-live="assertive">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  {apiMsg}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                className={styles.submitBtn}
                disabled={isLoading}
                aria-disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className={styles.btnSpinner} aria-hidden="true" />
                    sending...
                  </>
                ) : (
                  <>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                      <line x1="22" y1="2" x2="11" y2="13"/>
                      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                    </svg>
                    execute_send()
                  </>
                )}
              </button>

              {/* reCAPTCHA notice */}
              {process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY && (
                <p className={styles.recaptchaNote}>
                  Protected by reCAPTCHA v3 ·{" "}
                  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy</a>
                  {" "}&amp;{" "}
                  <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Terms</a>
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}