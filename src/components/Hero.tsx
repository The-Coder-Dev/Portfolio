import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import InteractiveBlobatar from "./web/InteractiveBlobatar";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import DottedBackground from "./originkit/ui/dotmatrix-variant-5";

export default function Hero() {
  return (
    <section className="relative flex min-h-[min(900px,100svh)] w-full flex-col justify-end overflow-hidden px-6 pb-16 pt-32 sm:px-10 sm:pb-20">
      <div className="absolute inset-0 z-0 opacity-7">
        <DottedBackground
          frequency={2}
          speed={1.2}
          colors={["#EFCDB9", "#EFCDB9", "#EFCDB9"]}
          cellSize={16}
          gamma={12}
          paletteBias={6}
          useGlyphAtlas={true}
          characters="10010101<>/{}"
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-350">
        <div className="flex items-center gap-5">
          <InteractiveBlobatar
            name="devs"
            hue={35}
            size={130}
            showOnlineStatus={true}
          />
          <div className="flex flex-col items-start gap-3">
            <span className="text-sm text-muted-foreground shimmer shimmer-color-primary">
              Developer & Game Lover
            </span>
            <Tooltip>
              <TooltipTrigger>
                <h1 className="text-lg font-heading font-bold leading-1.5">
                  Hi, I'm <span className="">Devraj Sharma</span>
                </h1>
              </TooltipTrigger>
              <TooltipContent className="" side="bottom">
                <p>You can also call me Dev 👋</p>
              </TooltipContent>
            </Tooltip>
          </div>
        </div>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.065em] text-foreground sm:text-7xl md:text-8xl lg:text-[7.25rem]">
          I build software
          <br className="hidden sm:block" />
          <span className="text-primary"> that moves ideas forward.</span>
        </h1>

        <div className="mt-8 flex flex-col gap-7 border-t border-border pt-6 sm:mt-10 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            I design and develop web products, SaaS, and AI-assisted tools, with
            care for the details that make them feel fast and easy to use.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="#projects"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Explore my focus <ArrowDown className="size-4" />
            </Link>
            <Link
              href="mailto:devsharma2057@gmail.com"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-border bg-background/70 px-5 text-sm font-semibold transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Get in touch <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
      {/* <div className="pointer-events-none absolute bottom-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent sm:left-10 sm:right-10" /> */}
    </section>
  );
}
