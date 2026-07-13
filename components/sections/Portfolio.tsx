import { portfolio } from "@/data/portfolio";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";

export function Portfolio() {
  return (
    <Section id="work" eyebrow="Selected work" title="Case studies, in progress">
      <p className="-mt-6 mb-12 max-w-2xl text-ink-soft">
        This rebuild lost its original content when the project was first uploaded, so every entry below is a
        placeholder shell rather than the sourced write-up. Swap in the real numbers from each client&apos;s
        strategy doc when they&apos;re ready.
      </p>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
        {portfolio.map((study, index) => (
          <article
            key={study.slug}
            className={`group rounded-3xl border border-ink/10 bg-cream-dim p-8 transition-transform duration-300 hover:-translate-y-1 ${
              index % 3 === 0 ? "sm:translate-y-6" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <Badge tone="olive">{study.category}</Badge>
              {study.isPlaceholder ? <Badge tone="ink">Placeholder</Badge> : null}
            </div>
            <h3 className="font-display mt-5 text-2xl leading-snug text-ink">{study.headline}</h3>
            <p className="mt-2 text-sm font-medium text-rust-dim">{study.client}</p>
            <p className="mt-4 text-ink-soft">{study.description}</p>

            {study.metrics.length > 0 ? (
              <dl className="mt-6 flex flex-wrap gap-6 border-t border-ink/10 pt-6">
                {study.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="text-xs tracking-wide text-ink-soft uppercase">{metric.label}</dt>
                    <dd className="font-display mt-1 text-xl text-ink">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}
