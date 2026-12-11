// Adapted from https://magicui.design/docs/components/border-beam.
import { useRef, type CSSProperties } from "react";
import {
  motion,
  useInView,
  type MotionStyle,
  type Transition,
} from "framer-motion";

import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  transition?: Transition;
  className?: string;
  style?: MotionStyle;
  reverse?: boolean;
  initialOffset?: number;
  borderWidth?: number;
}

export function BorderBeam({
  className,
  size = 160,
  duration = 12,
  delay = 0,
  colorFrom = "#a78bfa",
  colorTo = "#2dd4bf",
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5,
}: BorderBeamProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const reduceMotion = useReducedMotionPreference();
  const animateBeam = inView && !reduceMotion;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      hidden={reduceMotion}
      data-border-beam={
        reduceMotion ? "disabled" : inView ? "running" : "paused"
      }
      className="pointer-events-none absolute inset-0 z-30 overflow-hidden rounded-[inherit]"
      style={
        {
          padding: borderWidth,
          maskImage: "linear-gradient(#fff 0 0), linear-gradient(#fff 0 0)",
          maskClip: "content-box, border-box",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        } as CSSProperties
      }
    >
      <motion.div
        className={cn("absolute aspect-square", className)}
        style={{
          width: size,
          offsetPath: "rect(0 auto auto 0 round 12px)",
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          ...style,
        }}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: animateBeam
            ? reverse
              ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
              : [`${initialOffset}%`, `${100 + initialOffset}%`]
            : `${initialOffset}%`,
        }}
        transition={
          animateBeam
            ? {
                repeat: Infinity,
                ease: "linear",
                duration,
                delay: -delay,
                ...transition,
              }
            : { duration: 0 }
        }
      />
    </div>
  );
}
