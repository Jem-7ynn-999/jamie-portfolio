import { ReactNode } from "react";

export function Badge({ children, tone = "rust" }: { children: ReactNode; tone?: "rust" | "olive" | "ink" }) {
  const toneClasses = {
    rust: "bg-rust/10 text-rust-dim border-rust/20",
    olive: "bg-olive/10 text-olive border-olive/25",
    ink: "bg-ink/5 text-ink-soft border-ink/10",
  } as const;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide uppercase ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
