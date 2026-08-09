import { useState } from "react";
import type { Diagnosis } from "@/lib/engine";
import { ATTR_COLOR, type AttrCode } from "@/lib/data/framework";

// The 12-attribute radar: three concentric rings, a filled score polygon, code
// labels, and a hoverable dot at each plotted score. Hovering a dot reveals
// that attribute's name and score (scores set in DM Mono, the brand's
// instrument-output face). A native <title> is the accessible/touch fallback.
export function Radar({
  diagnosis,
  size = 380,
  fill = "rgba(74,51,238,0.22)",
}: {
  diagnosis: Diagnosis;
  size?: number;
  fill?: string;
}) {
  const [hover, setHover] = useState<string | null>(null);
  const active = diagnosis.radarVertices.find((v) => v.code === hover) ?? null;

  return (
    <svg width={size} height={size} viewBox="0 0 300 300" role="img" aria-label="Attribute radar">
      <circle cx="150" cy="150" r="40" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <circle cx="150" cy="150" r="80" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <circle cx="150" cy="150" r="120" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <polygon points={diagnosis.radarPoints} fill={fill} stroke="#4A33EE" strokeWidth="2" />

      {diagnosis.radarLabels.map((l) => (
        <text key={l.code} x={l.x} y={l.y} fontSize="9" fontWeight="700" fill={ATTR_COLOR[l.code as AttrCode] ?? "#6E7191"} textAnchor="middle">
          {l.code}
        </text>
      ))}

      {/* Hoverable score points */}
      {diagnosis.radarVertices.map((v) => (
        <g key={v.code}>
          <circle cx={v.x} cy={v.y} r={hover === v.code ? 4.5 : 3} fill={v.color} stroke="#FFFFFF" strokeWidth="1" />
          <circle
            cx={v.x}
            cy={v.y}
            r="11"
            fill="transparent"
            style={{ cursor: "pointer" }}
            onMouseEnter={() => setHover(v.code)}
            onMouseLeave={() => setHover((h) => (h === v.code ? null : h))}
          >
            <title>{`${v.code} · ${v.name}: ${v.score}/5`}</title>
          </circle>
        </g>
      ))}

      {/* Tooltip for the hovered point */}
      {active &&
        (() => {
          const w = Math.max(96, active.name.length * 5.4 + 34);
          const h = 30;
          let tx = active.x - w / 2;
          tx = Math.max(4, Math.min(300 - w - 4, tx));
          let ty = active.y - h - 10;
          if (ty < 4) ty = active.y + 10;
          return (
            <g pointerEvents="none">
              <rect x={tx} y={ty} width={w} height={h} rx="6" fill="#010126" />
              <text x={tx + 10} y={ty + 12.5} fontSize="8.5" fontWeight="600" fill="#F4F5FA">
                {active.code} · {active.name}
              </text>
              <text x={tx + 10} y={ty + 24} fontSize="9" fill="#5FE3B8" fontFamily='"DM Mono", monospace'>
                {active.score}/5
              </text>
            </g>
          );
        })()}
    </svg>
  );
}
