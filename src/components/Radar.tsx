import type { Diagnosis } from "@/lib/engine";

// The 12-attribute radar, drawn to match the ABtaker design:
// three concentric rings, a filled score polygon, and code labels only.
export function Radar({
  diagnosis,
  size = 380,
  fill = "rgba(74,51,238,0.22)",
}: {
  diagnosis: Diagnosis;
  size?: number;
  fill?: string;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 300 300" role="img" aria-label="Attribute radar">
      <circle cx="150" cy="150" r="40" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <circle cx="150" cy="150" r="80" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <circle cx="150" cy="150" r="120" fill="none" stroke="#E2E4F2" strokeWidth="1" />
      <polygon points={diagnosis.radarPoints} fill={fill} stroke="#4A33EE" strokeWidth="2" />
      {diagnosis.radarLabels.map((l) => (
        <text key={l.code} x={l.x} y={l.y} fontSize="9" fill="#6E7191" textAnchor="middle">
          {l.code}
        </text>
      ))}
    </svg>
  );
}
