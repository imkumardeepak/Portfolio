// Adapted from https://magicui.design/docs/components/blur-fade.
import { useRef, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  type HTMLMotionProps,
  type UseInViewOptions,
  type Variants,
} from "framer-motion";

import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

type MarginType = UseInViewOptions["margin"];

interface BlurFadeProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  className?: string;
  variant?: {
    hidden: { y: number; filter?: string; opacity?: number };
    visible: { y: number; filter?: string; opacity?: number };
  };
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
  inViewMargin?: MarginType;
  blur?: string;
}

const getFilter = (v: Variants[string]) =>
  typeof v === "function" ? undefined : v.filter;

/** Reveals content with a subtle directional slide and blur fade. */
export function BlurFade({
  children,
  className,
  variant,
  duration = 0.5,
  delay = 0,
  offset = 12,
  direction = "up",
  inView = true,
  inViewMargin = "-60px",
  blur = "6px",
  ...props
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const isInView = !inView || inViewResult;

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const hiddenOffset =
    reduceMotion
      ? 0
      : direction === "right" || direction === "down"
        ? -offset
        : offset;

  const defaultVariants: Variants = {
    hidden: {
      [axis]: hiddenOffset,
      opacity: reduceMotion ? 1 : 0,
      filter: reduceMotion ? "blur(0px)" : `blur(${blur})`,
    },
    visible: {
      [axis]: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
  };

  const combinedVariants = variant ?? defaultVariants;
  const hiddenFilter = getFilter(combinedVariants.hidden);
  const visibleFilter = getFilter(combinedVariants.visible);
  const shouldTransitionFilter =
    !reduceMotion &&
    hiddenFilter != null &&
    visibleFilter != null &&
    hiddenFilter !== visibleFilter;

  return (
    <AnimatePresence>
      <motion.div
        ref={ref}
        initial={reduceMotion ? "visible" : "hidden"}
        animate={isInView || reduceMotion ? "visible" : "hidden"}
        exit="hidden"
        variants={combinedVariants}
        transition={{
          delay: reduceMotion ? 0 : 0.04 + delay,
          duration: reduceMotion ? 0 : duration,
          ease: [0.22, 1, 0.36, 1],
          ...(shouldTransitionFilter ? { filter: { duration } } : {}),
        }}
        className={className}
        {...props}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}
