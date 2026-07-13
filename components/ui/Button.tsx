import { AnchorHTMLAttributes, ReactNode } from "react";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: "primary" | "ghost";
} & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const base =
    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-transform duration-300 will-change-transform hover:-translate-y-0.5 active:translate-y-0";
  const variants = {
    primary: "bg-ink text-cream hover:bg-rust-dim",
    ghost: "border border-ink/20 text-ink hover:border-rust hover:text-rust-dim",
  };

  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
