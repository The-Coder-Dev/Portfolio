import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

const directions = [
  { number: "01", title: "Web products", detail: "Thoughtful interfaces, clear flows, and fast interactions." },
  { number: "02", title: "SaaS & platforms", detail: "Reliable full-stack foundations for products that can grow." },
  { number: "03", title: "AI-assisted tools", detail: "Useful AI features shaped around real people and real work." },
  { number: "04", title: "Backend systems", detail: "APIs and services built for clarity, resilience, and speed." },
];

export default function ProjectSection() {
  return (
    <section id="projects" className="w-full scroll-mt-24 bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-350 px-6 sm:px-10">
        <div className="mb-12 flex items-center gap-5 sm:mb-16">
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">
            <span className="text-primary">[</span> 01 / What I do <span className="text-primary">]</span>
          </p>
          <div className="h-px flex-1 bg-border" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
              Good software should feel effortless.
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-muted-foreground">
              I bring product thinking and engineering together, from the first sketch to the details that make a release dependable.
            </p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              More about me <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="divide-y divide-border border-y border-border">
            {directions.map((item) => (
              <article key={item.number} className="grid gap-2 py-5 sm:grid-cols-[3.5rem_1fr_1.25fr] sm:items-center sm:gap-5 sm:py-6">
                <span className="text-sm font-semibold text-primary">{item.number}</span>
                <h2 className="font-semibold tracking-tight">{item.title}</h2>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <Link href="/contact" className="group mt-10 flex items-center justify-between gap-5 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:mt-14 sm:p-7">
          <span>
            <span className="block text-lg font-semibold">Have a good problem to solve?</span>
            <span className="mt-1 block text-sm text-muted-foreground">Let’s talk about what you’re building.</span>
          </span>
          <ArrowUpRight className="size-5 shrink-0 text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
