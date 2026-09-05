"use client";

export interface ConnectorProps {
  x1: number; y1: number;
  x2: number; y2: number;
  active: boolean;
  done: boolean;
}

export function makePath(x1: number, y1: number, x2: number, y2: number): string {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

export default function PipelineConnector({ x1, y1, x2, y2, active, done }: ConnectorProps) {
  const d = makePath(x1, y1, x2, y2);

  /*
   * Colors use CSS custom properties so they automatically
   * flip between dark and light mode with the token system.
   *
   * done   → accent-green-secondary (solid, confirmed flow)
   * active → accent-green (brighter, pulsing flow in progress)
   * idle   → border-subtle (grey dashed, not yet triggered)
   */
  const stroke = done
    ? "var(--accent-green-secondary)"
    : active
    ? "var(--accent-green)"
    : "var(--text-dim)";

  const strokeW   = done || active ? 1.5 : 1;
  const opacity   = done ? 0.85 : active ? 1 : 0.35;
  const dashArray = done || active ? "none" : "5 4";

  return (
    <>
      {/* Glow duplicate — only visible when active/done */}
      {(done || active) && (
        <path
          d={d}
          stroke={stroke}
          strokeWidth={4}
          fill="none"
          opacity={0.12}
          style={{ filter: "blur(3px)" }}
        />
      )}

      {/* Main connector line */}
      <path
        d={d}
        stroke={stroke}
        strokeWidth={strokeW}
        fill="none"
        strokeDasharray={dashArray}
        opacity={opacity}
        strokeLinecap="round"
        style={{ transition: "stroke 300ms ease, opacity 300ms ease" }}
      />

      {/* Arrowhead at destination */}
      <polygon
        points={`${x2},${y2} ${x2 - 6},${y2 - 3} ${x2 - 6},${y2 + 3}`}
        fill={stroke}
        opacity={done || active ? opacity : 0.25}
        style={{ transition: "fill 300ms ease, opacity 300ms ease" }}
      />
    </>
  );
}