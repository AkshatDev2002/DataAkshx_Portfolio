"use client";

/**
 * app/portfolio/page.tsx
 *
 * ETL Pipeline Portfolio page.
 * Step 1: IngestionCard — collects visitor name + email
 * Step 2: Pipeline DAG — 6 interactive stage nodes
 * Step 3: PipelineModal — section content per node
 *
 * All state is local. No backend. No API calls.
 */

import { useState } from "react";
import IngestionCard from "@/components/Ingestion/IngestionCard";
import Pipeline      from "@/components/Pipeline/Pipeline";
import styles        from "./portfolio.module.css";

export default function PortfolioPage() {
  const [visitorName, setVisitorName] = useState<string | null>(null);

  return (
    <div className={styles.page}>
      {/* Breadcrumb — always visible */}
      <header className={styles.pageHeader}>
        <div className={styles.breadcrumb}>
          <span className={styles.prompt}>~</span>
          <span className={styles.sep}>/</span>
          <span className={styles.current}>portfolio</span>
          {visitorName && (
            <>
              <span className={styles.sep}>/</span>
              <span className={styles.visitorCrumb}>{visitorName}</span>
            </>
          )}
        </div>
        {visitorName && (
          <span className={styles.pipelineId}>run_id: job_001</span>
        )}
      </header>

      <div className={styles.divider} />

      {/* Phase switch */}
      {!visitorName ? (
        <IngestionCard onComplete={name => setVisitorName(name)} />
      ) : (
        <Pipeline
          visitorName={visitorName}
          onReset={() => setVisitorName(null)}
        />
      )}
    </div>
  );
}