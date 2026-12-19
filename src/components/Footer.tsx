import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="w-full scroll-mt-24 bg-primary py-16 text-primary-foreground sm:py-24">
      <div className="mx-auto flex min-h-[360px] max-w-350 flex-col justify-between gap-14 px-6 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Have a good problem to solve?</p>
            <h2 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight sm:text-7xl md:text-8xl">
              Let’s build something that matters.
            </h2>
          </div>
          <div>
            <p className="mb-6 max-w-sm text-base leading-relaxed text-white/85 sm:text-lg">
              Open to thoughtful products, ambitious teams, and hard engineering problems.
            </p>
            <a href="mailto:devsharma2057@gmail.com" className="group inline-flex items-center gap-2 border-b border-white/70 pb-1 text-lg font-semibold sm:text-xl">
              <Mail className="size-5" />
              <span>devsharma2057@gmail.com</span>
              <ArrowUpRight className="size-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-5 border-t border-white/25 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-white/80">Dev Sharma · Software Developer · © {new Date().getFullYear()}</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/projects" className="hover:underline">Projects</Link>
            <a href="mailto:devsharma2057@gmail.com" className="hover:underline">Email</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
