import { techStack } from "@/data/techstack";

export function TechStack() {
  const row = [...techStack, ...techStack];

  return (
    <section className="overflow-hidden border-y border-ink/10 bg-ink py-6">
      <div className="flex w-max animate-[marquee_28s_linear_infinite] gap-10">
        {row.map((tool, index) => (
          <span
            key={`${tool}-${index}`}
            className="font-display shrink-0 text-lg tracking-wide text-cream/70"
          >
            {tool}
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
