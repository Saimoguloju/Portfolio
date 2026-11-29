import { profile } from "@/lib/profile";

export function DeployProcess() {
  return (
    <section id="process" className="px-6 py-8 md:px-10 md:py-12">
      <div className="mx-auto max-w-6xl border-t border-line pt-16">
        <h2 className="font-display text-5xl uppercase leading-[0.95] md:text-7xl">How I deploy</h2>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
          From a customer&apos;s problem to a system their team relies on, the same five steps.
        </p>
        <ol className="mt-12 grid gap-10 md:grid-cols-5 md:gap-6">
          {profile.deploySteps.map((step, index) => (
            <li key={step.label} className="border-t-2 border-accent pt-5">
              <p className="font-display text-4xl text-accent">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 text-lg font-semibold">{step.label}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
