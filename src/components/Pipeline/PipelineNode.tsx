"use client";

/**
 * PipelineNode.tsx
 *
 * Single pipeline task card — matches Databricks job DAG card style.
 * Shows: task name, status badge, exec time, cluster name, path meta.
 */

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import styles from "./Pipeline.module.css";

export type NodeStatus = "idle" | "running" | "success";

export interface PipelineNodeData {
  id: string;
  label: string;
  taskName: string;
  execTime: string;
  path: string;
  cluster: string;
  description: string;
}

interface Props {
  node: PipelineNodeData;
  status: NodeStatus;
  onClick: () => void;
  animDelay?: number;
}

const variants: Variants = {
  hidden:  { opacity: 0, y: 10 },
  visible: (delay: number) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.3, ease: "easeOut", delay },
  }),
};

export default function PipelineNode({ node, status, onClick, animDelay = 0 }: Props) {
  const isDone = status === "success";
  const isRun  = status === "running";

  return (
    <motion.div
      className={[
        styles.node,
        isRun  ? styles.nodeRunning : "",
        isDone ? styles.nodeDone    : "",
      ].filter(Boolean).join(" ")}
      variants={variants}
      initial="hidden"
      animate="visible"
      custom={animDelay}
      onClick={onClick}
      role="button"
      tabIndex={0}
      aria-label={`Open ${node.label} section. Status: ${status}`}
      onKeyDown={e => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onClick(); }
      }}
    >
      {/* Node header bar — mirrors Databricks green top border */}
      <div className={styles.nodeTopBar} />

      {/* Title row */}
      <div className={styles.nodeHeader}>
        <span className={styles.nodeLabel}>{node.label}</span>
        <span className={[
          styles.nodeStatusBadge,
          isDone ? styles.badgeDone :
          isRun  ? styles.badgeRun  : styles.badgeIdle,
        ].filter(Boolean).join(" ")}>
          {isDone ? (
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.2"/>
              <path d="M3.5 6l1.8 1.8 3.2-3.6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="square"/>
            </svg>
          ) : isRun ? (
            <span className={styles.runSpinner} />
          ) : null}
          {isDone ? `Succeeded · ${node.execTime}` : isRun ? "Running" : "Pending"}
        </span>
      </div>

      {/* Meta rows */}
      <div className={styles.nodeMeta}>
        <div className={styles.nodeMetaRow}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
            <path d="M3 7h18M3 12h18M3 17h18"/>
          </svg>
          <span className={styles.nodeMetaText}>{node.path}</span>
        </div>
        <div className={styles.nodeMetaRow}>
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square">
            <circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>
          </svg>
          <span className={styles.nodeMetaText}>{node.cluster}</span>
        </div>
      </div>

      {/* Click hint */}
      <div className={styles.nodeClickHint}>
        <span>$ open {node.taskName}</span>
      </div>
    </motion.div>
  );
}