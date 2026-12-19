import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="mx-auto flex min-h-[70svh] w-full max-w-350 flex-col justify-center px-6 pb-20 pt-16 sm:px-10">
      <Link href="/" className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="size-4" /> Back home
      </Link>
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Let’s talk</p>
      <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-[1.04] tracking-tight sm:text-7xl">
        Have a good problem to solve?
      </h1>
      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
        Tell me what you’re working on, where you’re stuck, or what kind of team you’re building.
      </p>
      <a href="mailto:devsharma2057@gmail.com" className="mt-9 inline-flex min-h-14 w-fit items-center gap-3 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <Mail className="size-5" /> Send me an email <ArrowUpRight className="size-4" />
      </a>
    </main>
  );
}
