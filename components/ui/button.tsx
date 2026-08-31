import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-foreground text-background hover:opacity-90 shadow-sm",
  secondary:
    "border border-border bg-surface text-foreground hover:border-accent/40 hover:text-accent",
  ghost: "text-muted hover:text-foreground hover:bg-surface-elevated/80",
} as const;

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function buttonLinkClass(variant: keyof typeof variants = "primary") {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-200",
    variants[variant],
  );
}
