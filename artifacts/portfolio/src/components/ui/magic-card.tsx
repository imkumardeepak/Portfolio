// Adapted from https://magicui.design/docs/components/magic-card (gradient mode).
import { useRef, useState, type HTMLAttributes } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

interface MagicCardProps extends HTMLAttributes<HTMLDivElement> {
  contentClassName?: string;
  gradientSize?: number;
  gradientColor?: string;
  gradientOpacity?: number;
  gradientFrom?: string;
  gradientTo?: string;
}

export function MagicCard({
  children,
  className,
  contentClassName,
  gradientSize = 280,
  gradientColor = "#8c5aff",
  gradientOpacity = 0.12,
  gradientFrom = "#9e7aff",
  gradientTo = "#2dd4bf",
  onPointerMove,
  onPointerLeave,
  onPointerCancel,
  onFocusCapture,
  onBlurCapture,
  ...props
}: MagicCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);
  const border = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientFrom}, ${gradientTo}, transparent 100%)`;
  const spotlight = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${gradientColor}, transparent 100%)`;
  const active = !reduceMotion && (hovered || focusWithin);

  return (
    <div
      {...props}
      ref={containerRef}
      data-magic-card=""
      data-magic-card-active={active}
      className={cn(
        "relative isolate overflow-hidden rounded-2xl border border-white/10 bg-background/70",
        className,
      )}
      onPointerMove={(event) => {
        onPointerMove?.(event);
        if (
          event.defaultPrevented ||
          reduceMotion ||
          event.pointerType === "touch"
        )
          return;
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set(event.clientX - rect.left);
        mouseY.set(event.clientY - rect.top);
        setHovered(true);
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        setHovered(false);
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event);
        setHovered(false);
      }}
      onFocusCapture={(event) => {
        onFocusCapture?.(event);
        const rect = containerRef.current?.getBoundingClientRect();
        if (rect) {
          mouseX.set(rect.width / 2);
          mouseY.set(rect.height / 2);
        }
        setFocusWithin(true);
      }}
      onBlurCapture={(event) => {
        onBlurCapture?.(event);
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusWithin(false);
        }
      }}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 motion-reduce:transition-none"
        style={{ background: border, opacity: active ? 0.9 : 0 }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-px rounded-[inherit] bg-background/95"
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-px rounded-[inherit] transition-opacity duration-300 motion-reduce:transition-none"
        style={{ background: spotlight, opacity: active ? gradientOpacity : 0 }}
      />
      <div className={cn("relative z-10 h-full", contentClassName)}>
        {children}
      </div>
    </div>
  );
}
