/** Štamparske oznake: registracioni krst i oznake za sečenje */

export function RegMark({ className = "", size = 28 }: { className?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 28" aria-hidden className={className}>
      <circle cx="14" cy="14" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M14 0v28M0 14h28" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function CropMarks({ className = "" }: { className?: string }) {
  const c = "absolute w-6 h-6 border-ink";
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <span className={`${c} -left-px -top-px border-l-2 border-t-2`} />
      <span className={`${c} -right-px -top-px border-r-2 border-t-2`} />
      <span className={`${c} -left-px -bottom-px border-l-2 border-b-2`} />
      <span className={`${c} -right-px -bottom-px border-r-2 border-b-2`} />
    </div>
  );
}

/** Kontrolna traka boja sa ivice tabaka */
export function ColorBar({ className = "" }: { className?: string }) {
  // Pune boje i rasteri, bez providnosti, da traka izgleda isto na svakoj podlozi
  const patches = [
    "#00a3e0", "#e5007d", "#ffe600", "#000000",
    "#66c8ec", "#ef66b1", "#fff066", "#666666",
    "#bfe8f7", "#f9bfdf", "#fff9bf", "#bfbfbf",
  ];
  return (
    <div aria-hidden className={`flex h-3 ${className}`}>
      {patches.map((p, i) => (
        <span key={i} className="flex-1" style={{ background: p }} />
      ))}
    </div>
  );
}
