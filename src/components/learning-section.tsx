const topics = [
  { number: "01", title: "Applied AI systems", detail: "Agents, retrieval, evaluation, and dependable product patterns." },
  { number: "02", title: "Distributed backends", detail: "Resilient architecture, observability, and performance at scale." },
  { number: "03", title: "Product engineering", detail: "Better decisions across design, code, and business outcomes." },
];

export default function LearningSection() {
  return (
    <section className="w-full bg-neutral-950 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-350 px-6 sm:px-10">
        <div className="mb-12 flex items-center gap-5 sm:mb-16">
          <p className="shrink-0 text-xs font-bold uppercase tracking-[0.18em] text-white/65">
            <span className="text-primary">[</span> 02 / Currently learning <span className="text-primary">]</span>
          </p>
          <div className="h-px flex-1 bg-white/15" />
        </div>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            Always sharpening <span className="text-primary"><br />the edge.</span>
          </h2>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {topics.map((topic) => (
              <article key={topic.number} className="grid gap-2 py-5 sm:grid-cols-[3.5rem_1fr_1.2fr] sm:items-center sm:gap-5 sm:py-6">
                <span className="text-sm font-semibold text-primary">{topic.number}</span>
                <h3 className="font-semibold">{topic.title}</h3>
                <p className="text-sm leading-relaxed text-white/65">{topic.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
