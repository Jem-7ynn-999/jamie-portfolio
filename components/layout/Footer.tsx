import { profile, socials } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-dim">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <p className="font-accent text-2xl text-rust-dim">{profile.wordmark}</p>
          <p className="mt-1 text-sm text-ink-soft">{profile.location}</p>
        </div>

        <ul className="flex gap-6">
          {socials.map((social) => (
            <li key={social.href}>
              <a
                href={social.href}
                className="text-sm font-medium text-ink-soft transition-colors hover:text-rust-dim"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="text-xs text-ink-soft/70">
          © {new Date().getFullYear().toString()} {profile.name}. Built on Next.js, deployed on Netlify.
        </p>
      </div>
    </footer>
  );
}
