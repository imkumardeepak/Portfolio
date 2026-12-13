// Adapted from https://magicui.design/docs/components/lens.
import React, { useCallback, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionTemplate } from "framer-motion";

import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

interface Position {
  x: number;
  y: number;
}

interface LensProps {
  children: React.ReactNode;
  className?: string;
  zoomFactor?: number;
  lensSize?: number;
  position?: Position;
  defaultPosition?: Position;
  isStatic?: boolean;
  duration?: number;
  lensColor?: string;
  ariaLabel?: string;
}

/** Interactive magnifying lens overlay for inspecting media previews. */
export function Lens({
  children,
  className,
  zoomFactor = 1.4,
  lensSize = 170,
  isStatic = false,
  position = { x: 0, y: 0 },
  defaultPosition,
  duration = 0.14,
  lensColor = "black",
  ariaLabel = "Zoom Area",
}: LensProps) {
  if (zoomFactor < 1) {
    throw new Error("zoomFactor must be greater than 1");
  }
  if (lensSize <= 0) {
    throw new Error("lensSize must be greater than 0");
  }

  const reduceMotion = useReducedMotionPreference();
  const [isHovering, setIsHovering] = useState(false);
  const [mousePosition, setMousePosition] = useState<Position>(position);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentPosition = useMemo(() => {
    if (isStatic) return position;
    if (defaultPosition && !isHovering) return defaultPosition;
    return mousePosition;
  }, [isStatic, position, defaultPosition, isHovering, mousePosition]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion) return;
      const rect = e.currentTarget.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    [reduceMotion],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsHovering(false);
        return;
      }
      if (reduceMotion) return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setIsHovering((value) => !value);
        return;
      }
      const directions: Record<string, Position> = {
        ArrowLeft: { x: -20, y: 0 },
        ArrowRight: { x: 20, y: 0 },
        ArrowUp: { x: 0, y: -20 },
        ArrowDown: { x: 0, y: 20 },
      };
      const movement = directions[e.key];
      const rect = containerRef.current?.getBoundingClientRect();
      if (movement && rect) {
        e.preventDefault();
        setIsHovering(true);
        setMousePosition((value) => ({
          x: Math.max(0, Math.min(rect.width, value.x + movement.x)),
          y: Math.max(0, Math.min(rect.height, value.y + movement.y)),
        }));
      }
    },
    [reduceMotion],
  );

  const maskImage = useMotionTemplate`radial-gradient(circle ${
    lensSize / 2
  }px at ${currentPosition.x}px ${
    currentPosition.y
  }px, ${lensColor} 100%, transparent 100%)`;

  const lensContent = useMemo(() => {
    const { x, y } = currentPosition;

    return (
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.85 }}
        transition={{ duration }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={{
          maskImage,
          WebkitMaskImage: maskImage,
          transformOrigin: `${x}px ${y}px`,
          zIndex: 30,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            transform: `scale(${zoomFactor})`,
            transformOrigin: `${x}px ${y}px`,
          }}
        >
          {children}
        </div>
      </motion.div>
    );
  }, [currentPosition, maskImage, zoomFactor, children, duration]);

  return (
    <div
      ref={containerRef}
      className={cn("relative z-10 overflow-hidden rounded-xl", className)}
      onMouseEnter={() => {
        if (!reduceMotion) setIsHovering(true);
      }}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      onFocus={() => {
        const rect = containerRef.current?.getBoundingClientRect();
        if (!reduceMotion && rect) {
          setMousePosition({ x: rect.width / 2, y: rect.height / 2 });
          setIsHovering(true);
        }
      }}
      onBlur={() => setIsHovering(false)}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label={ariaLabel}
      aria-description={
        reduceMotion
          ? undefined
          : "Hover or focus to magnify. Use arrow keys to move the lens and Escape to dismiss."
      }
      tabIndex={0}
    >
      {children}
      {!reduceMotion &&
        (isStatic || defaultPosition ? (
          lensContent
        ) : (
          <AnimatePresence mode="popLayout">
            {isHovering && lensContent}
          </AnimatePresence>
        ))}
    </div>
  );
}
