import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const areas = [
  { number: "01", title: "Web applications", detail: "Fast, clear experiences designed around the people using them." },
  { number: "02", title: "SaaS products", detail: "Practical product foundations, from core workflows to the systems behind them." },
  { number: "03", title: "AI-assisted software", detail: "Useful AI workflows with evaluation and reliability built into the process." },
];

export default function ProjectsPage() {
  return (
    <main className="mx-auto min-h-[70svh] w-full max-w-350 px-6 pb-20 pt-16 sm:px-10">
      <Link href="/" className="mb-12 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back home
      </Link>
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Selected work</p>
          <h1 className="mt-5 text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl">Built with care, from idea to release.</h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            I’m shaping this page into a home for detailed project stories. For now, here are the kinds of problems I enjoy working on.
          </p>
          <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Discuss a project <ArrowUpRight className="size-4" />
          </Link>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {areas.map((area) => (
            <article key={area.number} className="grid gap-2 py-6 sm:grid-cols-[3.5rem_1fr] sm:gap-5 sm:py-8">
              <span className="text-sm font-semibold text-primary">{area.number}</span>
              <div>
                <h2 className="text-xl font-semibold tracking-tight">{area.title}</h2>
                <p className="mt-2 max-w-lg leading-relaxed text-muted-foreground">{area.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <Link href="/about" className="group mt-14 flex items-center justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-7">
        <span>
          <span className="block font-semibold">See how I approach the work</span>
          <span className="mt-1 block text-sm text-muted-foreground">A little more about my process and principles.</span>
        </span>
        <ArrowRight className="size-5 text-primary transition-transform group-hover:translate-x-1" />
      </Link>
    </main>
  );
}
