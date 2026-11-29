import Image from "next/image";
import { profile } from "@/lib/profile";

export function Footer() {
  return (
    <footer id="contact" className="bg-footer px-6 pb-16 pt-16 text-on-accent md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs uppercase tracking-[0.22em] text-on-accent/90">Contact</p>
        <h2 className="mt-4 max-w-3xl font-display text-5xl uppercase leading-[0.95] md:text-7xl">
          Building the next production system.
        </h2>
        <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-on-accent/50 px-4 py-1.5 text-xs uppercase tracking-[0.18em]">
          <span aria-hidden="true" className="size-2 rounded-full bg-on-accent" />
          Open to freelancing &amp; collaborations
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-on-accent/90">{profile.availability}</p>
        <div className="mt-6 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent("Let's connect")}`}
          className="inline-flex items-center gap-3 rounded-full bg-on-accent px-7 py-3.5 text-base font-semibold text-foreground transition-transform hover:translate-x-1"
        >
          Let&apos;s connect
          <span aria-hidden="true">→</span>
        </a>
        <a
          href={profile.resume}
          download
          className="inline-flex items-center gap-3 rounded-full border-2 border-on-accent px-7 py-3 text-base font-semibold transition-transform hover:translate-y-0.5"
        >
          Download resume
          <span aria-hidden="true">↓</span>
        </a>
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <li>
            <a className="underline decoration-on-accent underline-offset-4" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </li>
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                className="inline-flex items-center gap-2 underline decoration-on-accent underline-offset-4"
                href={link.href}
                target="_blank"
                rel="noreferrer"
              >
                {link.icon ? (
                  <Image src={link.icon} alt="" width={20} height={20} className="size-5 rounded-sm" />
                ) : null}
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-sm text-on-accent/90">
          {profile.name} · {profile.location}
        </p>
      </div>
    </footer>
  );
}
