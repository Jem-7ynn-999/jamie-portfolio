import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Contact() {
  return (
    <Section id="contact" className="pb-32">
      <div className="rounded-3xl border border-ink/10 bg-cream-dim px-8 py-16 text-center sm:px-16">
        <p className="text-sm font-medium tracking-[0.2em] text-rust-dim uppercase">Get in touch</p>
        <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl leading-tight text-ink sm:text-5xl">
          Have a funnel that isn&apos;t converting the way it should?
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft">
          Tell me what&apos;s not working and I&apos;ll tell you honestly whether I can help.
        </p>
        <div className="mt-10 flex justify-center">
          <Button href={`mailto:${profile.email}`} variant="primary">
            {profile.email}
          </Button>
        </div>
      </div>
    </Section>
  );
}
