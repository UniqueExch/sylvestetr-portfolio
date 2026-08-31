export function PlaceholderLabel({ children }: { children?: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] tracking-wide text-amber-700 uppercase dark:text-amber-300">
      {children ?? "Placeholder"}
    </span>
  );
}
