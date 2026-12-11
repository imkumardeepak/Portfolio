// Adapted from https://magicui.design/docs/components/scroll-progress.
import { motion, useScroll, useSpring, type HTMLMotionProps } from "framer-motion";

import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

type ScrollProgressProps = HTMLMotionProps<"div">;

/** Fixed top-edge scroll progress indicator powered by Framer Motion. */
export function ScrollProgress({ className, style, ...props }: ScrollProgressProps) {
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotionPreference();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 35,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-primary via-violet-400 to-primary",
        className,
      )}
      style={{
        scaleX: reduceMotion ? scrollYProgress : smoothProgress,
        ...style,
      }}
      {...props}
    />
  );
}
