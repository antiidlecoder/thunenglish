export function Mountain({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 20" fill="none" className={className} aria-hidden="true">
      <path d="M1 19 13 5l5 6 6-9 15 17" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M10 8.5 13 5l2.2 2.6M21 6.5 24 2l3.3 4.9" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" opacity=".45" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Mountain className={`h-5 w-10 ${light ? "text-white" : "text-wine"}`} />
      <span className="leading-none">
        <span className={`block font-serif text-[15px] font-medium tracking-wide md:text-base ${light ? "text-white" : "text-ink"}`}>
          English Language Academy
        </span>
        <span className={`mt-1 block text-[10px] uppercase tracking-[0.22em] ${light ? "text-white/60" : "text-stone"}`}>
          by Dr. Berger, PhD · Thun
        </span>
      </span>
    </span>
  );
}
