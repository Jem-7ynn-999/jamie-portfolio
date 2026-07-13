import { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`mx-auto max-w-6xl px-6 py-24 sm:px-10 ${className}`}>
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium tracking-[0.2em] text-rust uppercase">{eyebrow}</p>
      ) : null}
      {title ? (
        <h2 className="font-display mb-12 max-w-2xl text-4xl leading-tight text-ink sm:text-5xl">
          {title}
        </h2>
      ) : null}
      {children}
    </section>
  );
}
