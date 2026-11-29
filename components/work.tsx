import { WorkArt } from "@/components/work-art";
import { profile } from "@/lib/profile";

export function Work() {
  return (
    <section id="work" className="px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">Selected work</h2>
        <div className="mt-10">
          {profile.work.map((item, index) => (
            <article
              key={item.title}
              className="grid items-center gap-8 border-t border-line py-10 md:grid-cols-12 md:gap-10 md:py-14"
            >
              <div className={`md:col-span-5 ${index % 2 === 1 ? "md:order-2" : ""}`}>
                {item.art ? <WorkArt name={item.art} /> : null}
              </div>
              <div className="md:col-span-7">
                {item.meta ? <p className="text-sm text-accent">{item.meta}</p> : null}
                <h3 className="mt-1 font-display text-4xl uppercase leading-[0.95] md:text-5xl">{item.title}</h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed md:text-lg">{item.summary}</p>
                {item.highlights ? (
                  <ul className="mt-5 max-w-2xl space-y-4">
                    {item.highlights.map((point) => (
                      <li key={point.label} className="border-l-2 border-accent pl-4">
                        <p className="text-xs uppercase tracking-[0.18em] text-accent">{point.label}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted md:text-base">{point.text}</p>
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.details ? (
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted md:text-base">{item.details}</p>
                ) : null}
                {item.keywords ? (
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.keywords.map((word) => (
                      <li
                        key={word}
                        className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wide text-accent"
                      >
                        {word}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {item.links ? (
                  <ul className="mt-5 flex gap-5 text-sm">
                    {item.links.map((link) => (
                      <li key={link.href}>
                        <a
                          className="underline decoration-accent underline-offset-4 hover:decoration-foreground"
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
