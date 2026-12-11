import { type ReactNode } from "react";

import { AnimatedShinyText } from "@/components/ui/animated-shiny-text";
import { BlurFade } from "@/components/ui/blur-fade";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  className?: string;
}

/** Consistent left-aligned section header shared across portfolio sections. */
export function SectionHeader({
  eyebrow,
  title,
  description,
  actions,
  className,
}: SectionHeaderProps) {
  return (
    <BlurFade
      className={cn(
        "mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6",
        className,
      )}
    >
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 mb-3 px-3.5 py-1 rounded-full glass-panel border border-primary/25">
          <AnimatedShinyText className="mx-0 max-w-none text-primary/90 via-white/95 text-xs font-mono uppercase tracking-widest">
            {eyebrow}
          </AnimatedShinyText>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        {description && (
          <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {actions && <div className="shrink-0">{actions}</div>}
    </BlurFade>
  );
}
