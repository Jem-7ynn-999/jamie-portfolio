import { experience } from "@/data/experience";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where the work happened">
      <ol className="space-y-10 border-l border-ink/10 pl-8">
        {experience.map((role) => (
          <li key={`${role.org}-${role.period}`} className="relative">
            <span className="absolute top-1.5 -left-[calc(2rem+4px)] h-2 w-2 rounded-full bg-rust" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="font-display text-2xl text-ink">{role.title}</h3>
              <span className="text-sm tracking-wide text-ink-soft">{role.period}</span>
            </div>
            <p className="mt-1 text-sm font-medium text-rust-dim">{role.org}</p>
            <p className="mt-3 max-w-2xl text-ink-soft">{role.summary}</p>
            {role.isPlaceholder ? <Badge tone="ink">Placeholder detail</Badge> : null}
          </li>
        ))}
      </ol>
    </Section>
  );
}
