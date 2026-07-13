import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-28 sm:pt-48">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-rust/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 right-10 h-40 w-40 rotate-12 border border-olive/30 sm:right-24"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="animate-rise">
          <p className="mb-6 text-sm font-medium tracking-[0.25em] text-rust-dim uppercase">
            {profile.role}
          </p>
          <h1 className="font-display text-5xl leading-[1.05] text-ink sm:text-6xl lg:text-7xl">
            Marketing that gets{" "}
            <span className="relative inline-block">
              measured
              <svg
                aria-hidden
                viewBox="0 0 200 12"
                className="absolute -bottom-2 left-0 w-full text-rust"
                preserveAspectRatio="none"
              >
                <path d="M2 9 C 60 2, 140 2, 198 9" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" />
              </svg>
            </span>{" "}
            in bind rates, not impressions.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft">
            {profile.tagline}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="#work" variant="primary">
              See the work
            </Button>
            <Button href="#contact" variant="ghost">
              Start a project
            </Button>
          </div>
        </div>

        <div
          className="animate-rise relative hidden self-start rounded-3xl border border-ink/10 bg-cream-dim p-8 lg:block"
          style={{ animationDelay: "0.15s" }}
        >
          <p className="font-display text-sm tracking-wide text-ink-soft uppercase">Currently</p>
          <p className="font-display mt-3 text-2xl leading-snug text-ink">
            Rebuilding the lead funnel for an independent insurance brokerage.
          </p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="font-display text-4xl text-rust-dim">+11.4</span>
            <span className="text-sm text-ink-soft">points of quote-to-bind lift, quarter over quarter</span>
          </div>
        </div>
      </div>
    </section>
  );
}
