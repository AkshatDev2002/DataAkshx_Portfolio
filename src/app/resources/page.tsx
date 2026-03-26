"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./resources.module.css";

/* ============================================================
   DATA
   To activate a card when notes are ready:
     1. Set pdf to the real path e.g. "/resources/spark.pdf"
     2. Remove the comingSoon: true line
   ============================================================ */

interface Resource {
  id:          string;
  title:       string;
  description: string;
  pdf:         string | null;   // null = not ready yet
  thumbnail:   string | null;
  tag:         string;
  comingSoon:  boolean;
}

const RESOURCES: Resource[] = [
  {
    id:          "spark",
    title:       "Apache Spark",
    description: "DAG scheduler, stage boundaries, shuffle internals, RDD vs DataFrame, and memory management in Spark 3.x.",
    pdf:         null,
    thumbnail:   null,
    tag:         "spark",
    comingSoon:  true,
  },
  {
    id:          "hadoop",
    title:       "Hadoop",
    description: "HDFS architecture, MapReduce internals, YARN resource management, and the Hadoop ecosystem overview.",
    pdf:         null,
    thumbnail:   null,
    tag:         "hadoop",
    comingSoon:  true,
  },
  {
    id:          "hive",
    title:       "Hive",
    description: "HiveQL, partitioning strategies, bucketing, metastore architecture, and query optimization techniques.",
    pdf:         null,
    thumbnail:   null,
    tag:         "hive",
    comingSoon:  true,
  },
  {
    id:          "pyspark",
    title:       "PySpark",
    description: "DataFrame API, transformations vs actions, UDFs, Spark SQL integration, and performance tuning patterns.",
    pdf:         null,
    thumbnail:   null,
    tag:         "pyspark",
    comingSoon:  true,
  },
  {
    id:          "python",
    title:       "Python",
    description: "Data engineering patterns — generators, decorators, async I/O, type hints, and testing with pytest.",
    pdf:         null,
    thumbnail:   null,
    tag:         "python",
    comingSoon:  true,
  },
  {
    id:          "sql",
    title:       "SQL",
    description: "Window functions, CTEs, execution plans, indexing strategies, and advanced aggregation patterns.",
    pdf:         null,
    thumbnail:   null,
    tag:         "sql",
    comingSoon:  true,
  },
];

/* ============================================================
   FALLBACK THUMBNAIL
   ============================================================ */
function ThumbnailFallback({ tag }: { tag: string }) {
  return (
    <div className={styles.thumbnailFallback} aria-hidden="true">
      <span className={styles.thumbnailTag}>{tag}</span>
      <span className={styles.thumbnailIcon}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="square">
          <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zM14 2v6h6M16 13H8M16 17H8M10 9H8" />
        </svg>
      </span>
    </div>
  );
}

/* ============================================================
   RESOURCE CARD
   ============================================================ */
interface CardProps {
  resource: Resource;
  onClick:  (resource: Resource) => void;
}

function ResourceCard({ resource, onClick }: CardProps) {
  const isReady = !resource.comingSoon && !!resource.pdf;

  return (
    <article
      className={[styles.card, !isReady ? styles.cardDisabled : ""].join(" ").trim()}
      onClick={() => isReady && onClick(resource)}
      role={isReady ? "button" : "article"}
      tabIndex={isReady ? 0 : -1}
      aria-label={isReady ? `Open ${resource.title} PDF` : `${resource.title} — coming soon`}
      aria-disabled={!isReady}
      onKeyDown={(e) => {
        if (isReady && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick(resource);
        }
      }}
    >
      {/* Coming soon badge */}
      {!isReady && (
        <div className={styles.comingSoonBadge} aria-hidden="true">
          <span className={styles.comingSoonDot} />
          coming_soon
        </div>
      )}

      <div className={styles.thumbnailWrapper}>
        {resource.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={resource.thumbnail} alt={`${resource.title} preview`} className={styles.thumbnail} />
        ) : (
          <ThumbnailFallback tag={resource.tag} />
        )}
        {isReady && (
          <span className={styles.cardHoverOverlay} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            open pdf
          </span>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMeta}>
          <span className={styles.cardTag}>{resource.tag}</span>
        </div>
        <h2 className={styles.cardTitle}>{resource.title}</h2>
        <p className={styles.cardDesc}>{resource.description}</p>
      </div>

      <div className={styles.cardFooter}>
        <span className={styles.cardPrompt} aria-hidden="true">$</span>
        <span className={styles.cardAction}>
          {isReady ? "view_notes.pdf" : "notes_in_progress..."}
        </span>
      </div>
    </article>
  );
}

/* ============================================================
   PDF MODAL — boilerplate ready, only shown when isReady
   ============================================================ */
interface ModalProps {
  resource: Resource;
  onClose:  () => void;
}

function PdfModal({ resource, onClose }: ModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => { closeRef.current?.focus(); }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div
      className={styles.modalBackdrop}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      role="dialog"
      aria-modal="true"
      aria-label={`PDF viewer: ${resource.title}`}
    >
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <div className={styles.modalTitle}>
            <span className={styles.modalPrompt} aria-hidden="true">$</span>
            <span className={styles.modalTitleText}>cat {resource.id}.pdf</span>
            <span className={styles.modalTag}>{resource.tag}</span>
          </div>
          <button ref={closeRef} className={styles.modalClose} onClick={onClose} aria-label="Close PDF viewer">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className={styles.modalBody}>
          {resource.pdf && (
            <iframe src={resource.pdf} className={styles.pdfFrame} title={`${resource.title} — PDF viewer`} />
          )}
        </div>

        <div className={styles.modalFooter}>
          <span className={styles.modalFooterText}>{resource.pdf}</span>
          {resource.pdf && (
            <a href={resource.pdf} download className={styles.modalDownload} aria-label={`Download ${resource.title}`}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
              </svg>
              download
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
export default function ResourcesPage() {
  const [active, setActive] = useState<Resource | null>(null);

  return (
    <div className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <span className={styles.prompt}>~</span>
          <span className={styles.sep}>/</span>
          <span className={styles.current}>resources</span>
        </div>
        <span className={styles.count}>{RESOURCES.length} notes found</span>
      </header>

      <div className={styles.divider} />

      <section className={styles.grid} aria-label="Resource notes">
        {RESOURCES.map((resource) => (
          <ResourceCard key={resource.id} resource={resource} onClick={setActive} />
        ))}
      </section>

      {active && <PdfModal resource={active} onClose={() => setActive(null)} />}
    </div>
  );
}