// Adapted from https://magicui.design/docs/components/meteors.
import { useRef, type CSSProperties } from "react";
import { useInView } from "framer-motion";

import { usePageVisibility } from "@/hooks/use-page-visibility";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

interface MeteorsProps {
  number?: number;
  minDelay?: number;
  maxDelay?: number;
  minDuration?: number;
  maxDuration?: number;
  angle?: number;
  className?: string;
}

const seed = (index: number) => {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
};

export function Meteors({
  number = 6,
  minDelay = 2,
  maxDelay = 12,
  minDuration = 8,
  maxDuration = 14,
  angle = 215,
  className,
}: MeteorsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.05 });
  const pageVisible = usePageVisibility();
  const reduceMotion = useReducedMotionPreference();
  const running = inView && pageVisible && !reduceMotion;
  const count = Math.min(12, Math.max(0, Math.floor(number)));

  return (
    <div
      ref={ref}
      aria-hidden="true"
      hidden={reduceMotion}
      data-meteors={reduceMotion ? "disabled" : running ? "running" : "paused"}
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          data-meteor=""
          className={cn(
            "magicui-meteor pointer-events-none absolute top-[-5%] size-0.5 rounded-full bg-violet-200/80",
            index >= 3 && "hidden md:block",
          )}
          style={
            {
              "--meteor-angle": `${angle}deg`,
              "--meteor-travel": "800px",
              left: `${seed(index) * 100}%`,
              animationDelay: `${-(minDelay + seed(index + 17) * Math.max(0, maxDelay - minDelay))}s`,
              animationDuration: `${Math.max(1, minDuration + seed(index + 31) * Math.max(0, maxDuration - minDuration))}s`,
              animationPlayState: running ? "running" : "paused",
            } as CSSProperties
          }
        >
          <span className="absolute left-0 top-1/2 h-px w-16 -translate-y-1/2 bg-gradient-to-r from-violet-200/70 to-transparent" />
        </span>
      ))}
    </div>
  );
}
