/* Colourful flat illustrations for each property type */
export function TypeIcon({ name, className = "h-10 w-10" }: { name: string; className?: string }) {
  const common = { viewBox: "0 0 48 48", className, "aria-hidden": true } as const;
  switch (name) {
    case "apartments":
      return (
        <svg {...common}>
          <rect x="9" y="8" width="18" height="34" rx="1.5" fill="#3b82f6" />
          <rect x="27" y="16" width="12" height="26" rx="1.5" fill="#1d4ed8" />
          {[12, 18, 24, 30].map((y) => [12, 19].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="4" height="3" rx=".5" fill="#dbeafe" />))}
          {[20, 26, 32].map((y) => <rect key={y} x="31" y={y} width="4" height="3" rx=".5" fill="#bfdbfe" />)}
          <rect x="15" y="36" width="6" height="6" fill="#1e3a8a" />
          <rect x="6" y="42" width="36" height="2" rx="1" fill="#94a3b8" />
        </svg>
      );
    case "houses":
      return (
        <svg {...common}>
          <path d="M6 24 24 9l18 15" fill="#ef4444" />
          <path d="M10 22h28v20H10z" fill="#fbbf24" />
          <path d="M5 25 24 9l19 16" fill="none" stroke="#b91c1c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="20" y="30" width="8" height="12" fill="#92400e" />
          <rect x="13" y="27" width="5" height="5" fill="#e0f2fe" />
          <rect x="30" y="27" width="5" height="5" fill="#e0f2fe" />
          <rect x="31" y="11" width="4" height="7" fill="#7f1d1d" />
          <rect x="6" y="42" width="36" height="2" rx="1" fill="#22c55e" />
        </svg>
      );
    case "villas":
      return (
        <svg {...common}>
          <path d="M8 6c3 3 4 8 3 14M8 6c-2 2-4 3-6 3M8 6c2 0 4 1 6 3M8 6c-3 0-5 2-6 5" stroke="#16a34a" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="9" y="14" width="2" height="28" fill="#a16207" />
          <path d="M14 22h28l-4-6H18z" fill="#334155" />
          <rect x="16" y="22" width="24" height="20" fill="#e2e8f0" />
          <rect x="19" y="26" width="7" height="6" fill="#38bdf8" />
          <rect x="30" y="26" width="7" height="6" fill="#38bdf8" />
          <rect x="25" y="34" width="6" height="8" fill="#475569" />
          <rect x="4" y="42" width="40" height="2" rx="1" fill="#0ea5e9" />
        </svg>
      );
    case "condos":
      return (
        <svg {...common}>
          <rect x="13" y="6" width="22" height="36" rx="1.5" fill="#64748b" />
          <rect x="17" y="3" width="14" height="4" rx="1" fill="#475569" />
          {[10, 15, 20, 25, 30].map((y) => [16, 22, 28].map((x) => <rect key={`${x}${y}`} x={x} y={y} width="4" height="3" rx=".5" fill="#93c5fd" />))}
          <rect x="21" y="35" width="6" height="7" fill="#1e293b" />
          <rect x="6" y="42" width="36" height="2" rx="1" fill="#94a3b8" />
        </svg>
      );
    case "townhouses":
      return (
        <svg {...common}>
          <path d="M4 22 14 12l10 10v20H4z" fill="#94a3b8" />
          <path d="M24 22l10-10 10 10v20H24z" fill="#64748b" />
          <path d="M3 23 14 12l10 10 10-10 11 11" fill="none" stroke="#1f2937" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
          <rect x="11" y="32" width="6" height="10" fill="#1f2937" />
          <rect x="31" y="32" width="6" height="10" fill="#1f2937" />
          <rect x="8" y="24" width="4" height="4" fill="#fde68a" />
          <rect x="16" y="24" width="4" height="4" fill="#fde68a" />
          <rect x="28" y="24" width="4" height="4" fill="#fde68a" />
          <rect x="36" y="24" width="4" height="4" fill="#fde68a" />
          <rect x="2" y="42" width="44" height="2" rx="1" fill="#22c55e" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M4 34 16 26l14 6 14-8v16H4z" fill="#22c55e" />
          <path d="M4 38l14-6 12 5 14-7v12H4z" fill="#16a34a" />
          <path d="M24 4a9 9 0 0 0-9 9c0 7 9 16 9 16s9-9 9-16a9 9 0 0 0-9-9z" fill="#f97316" />
          <circle cx="24" cy="13" r="3.5" fill="#fff7ed" />
        </svg>
      );
  }
}
