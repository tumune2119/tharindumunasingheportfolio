import type { ReactNode } from "react";

// Shared pill used both for the hero's role tags (app/page.tsx) and each
// project card's tech-stack tags (ProjectCard) — one small pattern reused
// in both places instead of two different tag styles.
export function Tag({
  children,
  delay,
  variant = "default",
  className = "",
}: {
  children: ReactNode;
  // When set, the pill fades/slides in on mount with this delay (ms) —
  // used for the hero's staggered entrance. Omitted for project tags,
  // which just ride in with the card's own Reveal instead.
  delay?: number;
  // "solid" is the filled, primary-colour look for the one tag that should
  // read as the headline (the hero's lead role); every other tag keeps the
  // light tinted-outline look.
  variant?: "default" | "solid";
  className?: string;
}) {
  const variantClasses =
    variant === "solid"
      ? "border-primary bg-primary text-primary-foreground"
      : "border-primary/20 bg-primary/10 text-primary";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-caption font-medium ${variantClasses} ${
        delay !== undefined ? "animate-fade-in-up" : ""
      } ${className}`}
      style={delay !== undefined ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </span>
  );
}
