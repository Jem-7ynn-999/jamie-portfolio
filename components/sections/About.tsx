import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Ten years of unglamorous marketing work">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex items-start">
          <div className="flex h-40 w-40 items-center justify-center rounded-full border border-olive/30 bg-cream-dim">
            <span className="font-accent text-5xl text-rust-dim">JL</span>
          </div>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
          {profile.bio.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
