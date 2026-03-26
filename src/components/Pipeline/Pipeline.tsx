"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import PipelineNode from "./PipelineNode";
import PipelineConnector from "./PipelineConnector";
import PipelineModal from "../Modal/PipelineModal";
import type { PipelineNodeData, NodeStatus } from "./PipelineNode";
import styles from "./Pipeline.module.css";

/* ── Node data ── */
export const NODES: PipelineNodeData[] = [
  { id: "ingestion",  label: "Ingestion",   taskName: "data_ingestion",         execTime: "9s",  path: "../visitor/input/params",               cluster: "Akshat Dev's Cluster", description: "Entry point. Visitor data ingested into the pipeline."     },
  { id: "about",      label: "About",        taskName: "about_profile_load",     execTime: "82ms",path: "...databricks/Bronze-Layer",             cluster: "Akshat Dev's Cluster", description: "Professional profile and personal summary."                },
  { id: "experience", label: "Experience",   taskName: "experience_timeline",    execTime: "38s", path: "...lakehouse/Silver-Layer/Experience",   cluster: "Akshat Dev's Cluster", description: "Work history, roles, and achievements."                    },
  { id: "skills",     label: "Skills",       taskName: "skills_matrix_compute",  execTime: "26s", path: "...lakehouse/Silver-Layer/Skills",       cluster: "Akshat Dev's Cluster", description: "Full tech stack and proficiency matrix."                   },
  { id: "education",  label: "Education",    taskName: "education_records_fetch",execTime: "28s", path: "...lakehouse/Silver-Layer/Education",    cluster: "Akshat Dev's Cluster", description: "Academic background and certifications."                   },
  { id: "projects",   label: "Projects",     taskName: "projects_gold_layer",    execTime: "33s", path: "...lakehouse/Gold-Layer/Projects",       cluster: "Akshat Dev's Cluster", description: "ETL builds, data platforms, and pipeline projects."        },
  { id: "freelancing",label: "Freelancing",  taskName: "freelance_fact_table",   execTime: "23s", path: "...s-lakehouse/Gold-Layer/Freelancing",  cluster: "Akshat Dev's Cluster", description: "Client projects, consulting work, and services."           },
];

const EDGES: [string, string][] = [
  ["ingestion","about"],["about","experience"],["about","skills"],
  ["about","education"],["experience","projects"],["skills","projects"],
  ["education","freelancing"],["projects","freelancing"],
];

const GRID_POS: Record<string, [number, number]> = {
  ingestion:[0,1], about:[1,1], experience:[2,0], skills:[2,1],
  education:[2,2], projects:[3,0], freelancing:[3,1],
};

const COL_COUNT = 4;
const ROW_COUNT = 3;
const ZOOM_STEP = 0.15;
const ZOOM_MIN  = 0.5;
const ZOOM_MAX  = 1.6;

interface Layout {
  nodeW:number; nodeH:number; colGap:number; rowGap:number;
  svgW:number;  svgH:number;  colStride:number; rowStride:number;
}

function computeLayout(containerW: number): Layout {
  const pad    = 32;
  const usable = containerW - pad * 2;
  const nodeW  = Math.floor(usable / (COL_COUNT + (COL_COUNT - 1) * 0.44));
  const colGap = Math.floor(nodeW * 0.44);
  const nodeH  = Math.max(96, Math.floor(nodeW * 0.48));
  const rowGap = Math.floor(nodeH * 0.28);
  const colStride = nodeW + colGap;
  const rowStride = nodeH + rowGap;
  const svgW = pad + COL_COUNT * colStride;
  const svgH = ROW_COUNT * rowStride + rowGap;
  return { nodeW, nodeH, colGap, rowGap, svgW, svgH, colStride, rowStride };
}

const PAD = 32;
const nodeLeft  = (col:number, l:Layout) => PAD + col * l.colStride;
const nodeTop   = (row:number, l:Layout) => row * l.rowStride;
const centerY   = (row:number, l:Layout) => nodeTop(row, l) + l.nodeH / 2;
const rightX    = (col:number, l:Layout) => nodeLeft(col, l) + l.nodeW;
const leftX     = (col:number, l:Layout) => nodeLeft(col, l);

interface Props { visitorName: string; onReset: () => void; }

export default function Pipeline({ visitorName, onReset }: Props) {
  const [statuses,    setStatuses]    = useState<Record<string,NodeStatus>>(() => Object.fromEntries(NODES.map(n => [n.id,"idle"])));
  const [activeModal, setActiveModal] = useState<string|null>(null);
  const [runningNode, setRunningNode] = useState<string|null>(null);
  const [containerW,  setContainerW]  = useState(0);
  const [zoom,        setZoom]        = useState(1);
  const [isPanning,   setIsPanning]   = useState(false);
  const [panOffset,   setPanOffset]   = useState({ x: 0, y: 0 });
  const panStart  = useRef({ x: 0, y: 0 });
  const panOrigin = useRef({ x: 0, y: 0 });
  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const ro = new ResizeObserver(entries => {
      const w = entries[0]?.contentRect.width ?? 0;
      if (w > 0) setContainerW(w);
    });
    ro.observe(el);
    setContainerW(el.getBoundingClientRect().width);
    return () => ro.disconnect();
  }, []);

  /* ── Zoom controls ── */
  const zoomIn  = useCallback(() => setZoom(z => Math.min(ZOOM_MAX, +(z + ZOOM_STEP).toFixed(2))), []);
  const zoomOut = useCallback(() => setZoom(z => Math.max(ZOOM_MIN, +(z - ZOOM_STEP).toFixed(2))), []);
  const zoomReset = useCallback(() => { setZoom(1); setPanOffset({ x: 0, y: 0 }); }, []);

  /* ── Scroll-wheel zoom ── */
  useEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      setZoom(z => {
        const next = z - e.deltaY * 0.001;
        return Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, +next.toFixed(2)));
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  /* ── Pan (middle-click drag / space+drag) ── */
  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 1 && !e.altKey) return;
    e.preventDefault();
    setIsPanning(true);
    panStart.current  = { x: e.clientX, y: e.clientY };
    panOrigin.current = { ...panOffset };
  }, [panOffset]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isPanning) return;
    const dx = e.clientX - panStart.current.x;
    const dy = e.clientY - panStart.current.y;
    setPanOffset({ x: panOrigin.current.x + dx, y: panOrigin.current.y + dy });
  }, [isPanning]);

  const onMouseUp = useCallback(() => setIsPanning(false), []);

  /* ── Node click ── */
  const handleNodeClick = useCallback(async (nodeId: string) => {
    if (runningNode) return;
    setRunningNode(nodeId);
    setStatuses(prev => ({ ...prev, [nodeId]: "running" }));
    await new Promise<void>(res => setTimeout(res, 700));
    setStatuses(prev => ({ ...prev, [nodeId]: "success" }));
    setRunningNode(null);
    setActiveModal(nodeId);
  }, [runningNode]);

  const closeModal = useCallback(() => setActiveModal(null), []);
  const activeNode = activeModal ? NODES.find(n => n.id === activeModal) ?? null : null;
  const completedCount = Object.values(statuses).filter(s => s === "success").length;
  const pct = Math.round((completedCount / NODES.length) * 100);

  const effectiveW = containerW > 0 ? Math.max(containerW, 640) : 0;
  const layout     = effectiveW > 0 ? computeLayout(effectiveW) : null;

  return (
    <>
      <div className={styles.wrapper} ref={wrapperRef}>

        {/* ── Top bar ── */}
        <div className={styles.topBar}>
          <div className={styles.topBarLeft}>
            <div className={styles.pipelineName}>
              portfolio_etl_pipeline
              <span className={styles.pipelineRun}> · job_run_001</span>
            </div>
            <div className={styles.pipelineMeta}>
              visitor: <span>{visitorName}</span> · cluster: spark-3.5.0 · tasks: {NODES.length}
            </div>
          </div>
          <div className={styles.topBarRight}>
            <div className={styles.statusChip}>
              <span className={styles.statusDot} />
              RUNNING
            </div>
            <button className={styles.resetBtn} onClick={onReset} aria-label="Reset pipeline">
              ✕ reset
            </button>
          </div>
        </div>

        {/* ── Canvas wrapper ── */}
        <div
          ref={canvasRef}
          className={`${styles.dagScroll} ${isPanning ? styles.panning : ""}`}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {layout && (
            <div
              className={styles.dagCanvas}
              style={{
                width:     layout.svgW,
                height:    layout.svgH,
                transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
                transformOrigin: "top left",
              }}
            >
              {/* SVG connectors */}
              <svg
                className={styles.connectorSvg}
                width={layout.svgW}
                height={layout.svgH}
                viewBox={`0 0 ${layout.svgW} ${layout.svgH}`}
                aria-hidden="true"
              >
                {/* Grid guide lines (subtle) */}
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" strokeWidth="0.5" className={styles.gridLine} />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" opacity="0.4" />

                {EDGES.map(([srcId, dstId]) => {
                  const [sc, sr] = GRID_POS[srcId];
                  const [dc, dr] = GRID_POS[dstId];
                  return (
                    <PipelineConnector
                      key={`${srcId}-${dstId}`}
                      x1={rightX(sc, layout)} y1={centerY(sr, layout)}
                      x2={leftX(dc, layout)}  y2={centerY(dr, layout)}
                      active={statuses[srcId] === "running" || statuses[dstId] === "running"}
                      done={statuses[srcId] === "success" && statuses[dstId] === "success"}
                    />
                  );
                })}
              </svg>

              {/* Node cards */}
              {NODES.map(node => {
                const [col, row] = GRID_POS[node.id];
                return (
                  <div
                    key={node.id}
                    className={styles.nodeWrapper}
                    style={{
                      left:   nodeLeft(col, layout),
                      top:    nodeTop(row, layout),
                      width:  layout.nodeW,
                      height: layout.nodeH,
                    }}
                  >
                    <PipelineNode
                      node={node}
                      status={statuses[node.id]}
                      onClick={() => handleNodeClick(node.id)}
                      animDelay={(col * 2 + row) * 0.06}
                    />
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Zoom controls ── */}
        <div className={styles.zoomBar}>
          <div className={styles.zoomHint}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            Ctrl+scroll to zoom · Alt+drag to pan
          </div>
          <div className={styles.zoomControls}>
            <button className={styles.zoomBtn} onClick={zoomOut} aria-label="Zoom out" disabled={zoom <= ZOOM_MIN}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14"/>
              </svg>
            </button>
            <button className={styles.zoomLevel} onClick={zoomReset} title="Reset zoom">
              {Math.round(zoom * 100)}%
            </button>
            <button className={styles.zoomBtn} onClick={zoomIn} aria-label="Zoom in" disabled={zoom >= ZOOM_MAX}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14"/>
              </svg>
            </button>
          </div>
        </div>

        {/* ── Progress bar ── */}
        <div className={styles.progressSummary}>
          <span className={styles.progressLabel}>
            tasks_complete: <span>{completedCount}/{NODES.length}</span>
          </span>
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${pct}%` }} />
          </div>
          <span className={styles.progressPct}>{pct}%</span>
        </div>

      </div>

      {activeNode && <PipelineModal node={activeNode} onClose={closeModal} />}
    </>
  );
}