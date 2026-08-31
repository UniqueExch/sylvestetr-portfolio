const palettes: Record<string, [string, string]> = {
  lockflow: ["#0f172a", "#0e7490"],
  "cloud-data-analytics-platform": ["#1d4ed8", "#0f766e"],
  "crypto-arbitrage-system": ["#6d28d9", "#164e63"],
  "food-waste-marketplace": ["#365314", "#115e59"],
};

export function ProjectVisual({ slug, name }: { slug: string; name: string }) {
  const [from, to] = palettes[slug] ?? ["#164e63", "#1e1b4b"];

  return (
    <div
      className="relative h-40 overflow-hidden border-b border-border"
      style={{
        background: `linear-gradient(135deg, ${from} 0%, ${to} 100%)`,
      }}
      role="img"
      aria-label={`${name} visual placeholder`}
    >
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 400 160" aria-hidden>
        <path d="M0 110 Q 80 40 160 90 T 400 70" fill="none" stroke="white" strokeWidth="1.2" />
        <path d="M0 40 Q 120 120 240 50 T 400 90" fill="none" stroke="white" strokeWidth="0.8" />
        <circle cx="90" cy="70" r="18" fill="none" stroke="white" />
        <circle cx="230" cy="95" r="10" fill="white" opacity="0.5" />
        <circle cx="320" cy="48" r="6" fill="white" />
      </svg>
      <span className="absolute right-3 bottom-3 font-mono text-[10px] tracking-wider text-white/80 uppercase">
        {slug === "lockflow" ? "LOCKFLOW" : "Replaceable visual"}
      </span>
    </div>
  );
}
