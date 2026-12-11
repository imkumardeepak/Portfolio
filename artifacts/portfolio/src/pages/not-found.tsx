import { ArrowLeft, Compass } from "lucide-react";
import { useLocation } from "wouter";

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BorderBeam } from "@/components/ui/border-beam";
import { DotPattern } from "@/components/ui/dot-pattern";
import { MagicCard } from "@/components/ui/magic-card";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-background text-foreground px-6 overflow-hidden">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
        <div className="absolute -top-[25%] -left-[15%] w-[55%] h-[55%] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute -bottom-[20%] right-[10%] w-[50%] h-[50%] rounded-full bg-secondary/10 blur-[150px]" />
        <DotPattern
          width={32}
          height={32}
          cr={0.8}
          className="text-primary/15 [mask-image:radial-gradient(ellipse_at_center,white,transparent_80%)]"
        />
      </div>

      <div className="relative z-10 w-full max-w-lg">
        <MagicCard className="relative border-white/10 shadow-2xl" contentClassName="p-8 sm:p-10 text-center">
          <BorderBeam duration={12} size={140} />

          <div className="mx-auto mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-primary">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </div>

          <div className="mb-4 inline-flex items-center px-3.5 py-1 rounded-full glass-panel border border-primary/25">
            <AnimatedShinyText className="mx-0 max-w-none text-xs font-mono uppercase tracking-widest text-primary/90 via-white/95">
              Error 404
            </AnimatedShinyText>
          </div>

          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Page not found.
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-8">
            The route you requested doesn&apos;t exist on this portfolio. Head back to the main page to view Deepak Verma&apos;s work.
          </p>

          <ShimmerButton
            type="button"
            onClick={() => setLocation("/")}
            className="min-h-[44px] w-full sm:w-auto px-7 py-3 text-sm font-medium shadow-lg shadow-primary/25"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Portfolio
          </ShimmerButton>
        </MagicCard>
      </div>
    </div>
  );
}
