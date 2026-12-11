// Adapted from https://magicui.design/docs/components/confetti (self-contained canvas engine).
import type { ReactNode } from "react";
import React, {
  createContext,
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";

import { Button } from "@/components/ui/button";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

export interface ConfettiOptions {
  particleCount?: number;
  angle?: number;
  spread?: number;
  startVelocity?: number;
  decay?: number;
  gravity?: number;
  drift?: number;
  ticks?: number;
  origin?: { x?: number; y?: number };
  colors?: string[];
  scalar?: number;
  disableForReducedMotion?: boolean;
}

export type ConfettiRef = {
  fire: (options?: ConfettiOptions) => Promise<void> | void;
};

type Props = React.ComponentPropsWithRef<"canvas"> & {
  options?: ConfettiOptions;
  manualstart?: boolean;
  children?: ReactNode;
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wobble: number;
  wobbleSpeed: number;
  tiltAngle: number;
  tiltSpeed: number;
  color: string;
  tick: number;
  totalTicks: number;
  decay: number;
  gravity: number;
  drift: number;
  scalar: number;
  shape: "rect" | "circle";
}

const DEFAULT_COLORS = ["#a78bfa", "#2dd4bf", "#34d399", "#c4b5fd", "#f472b6"];

const ConfettiContext = createContext<ConfettiRef | null>(null);

function createParticles(
  width: number,
  height: number,
  opts: ConfettiOptions,
): Particle[] {
  const count = opts.particleCount ?? 70;
  const angleRad = ((opts.angle ?? 90) * Math.PI) / 180;
  const spreadRad = ((opts.spread ?? 70) * Math.PI) / 180;
  const startVelocity = opts.startVelocity ?? 38;
  const decay = opts.decay ?? 0.91;
  const gravity = opts.gravity ?? 0.9;
  const drift = opts.drift ?? 0;
  const totalTicks = opts.ticks ?? 180;
  const scalar = opts.scalar ?? 1;
  const colors = opts.colors?.length ? opts.colors : DEFAULT_COLORS;
  const originX = (opts.origin?.x ?? 0.5) * width;
  const originY = (opts.origin?.y ?? 0.65) * height;

  return Array.from({ length: count }, (_, i) => {
    const theta = angleRad + (Math.random() - 0.5) * spreadRad;
    const velocity = startVelocity * (0.55 + Math.random() * 0.6);
    return {
      x: originX,
      y: originY,
      vx: Math.cos(theta) * velocity,
      vy: -Math.sin(theta) * velocity,
      wobble: Math.random() * 10,
      wobbleSpeed: 0.08 + Math.random() * 0.08,
      tiltAngle: Math.random() * Math.PI,
      tiltSpeed: 0.08 + Math.random() * 0.08,
      color: colors[i % colors.length],
      tick: 0,
      totalTicks,
      decay,
      gravity,
      drift,
      scalar,
      shape: i % 3 === 0 ? "circle" : "rect",
    };
  });
}

/** Full-area confetti canvas controller matching Magic UI's Confetti API. */
const ConfettiComponent = forwardRef<ConfettiRef, Props>((props, ref) => {
  const {
    options,
    manualstart = false,
    children,
    className,
    ...rest
  } = props;

  const canvasNodeRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number | null>(null);
  const optionsRef = useRef(options);
  const reduceMotion = useReducedMotionPreference();

  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasNodeRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
  }, []);

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);
    return () => {
      window.removeEventListener("resize", syncCanvasSize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      particlesRef.current = [];
    };
  }, [syncCanvasSize]);

  const startLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tickFrame = () => {
      const canvas = canvasNodeRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) {
        rafRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.width / dpr;
      const cssHeight = canvas.height / dpr;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);

      const active: Particle[] = [];
      for (const p of particlesRef.current) {
        p.tick += 1;
        if (p.tick >= p.totalTicks) continue;

        p.vx = p.vx * p.decay + p.drift;
        p.vy = p.vy * p.decay + p.gravity * 0.35;
        p.x += p.vx;
        p.y += p.vy;
        p.wobble += p.wobbleSpeed;
        p.tiltAngle += p.tiltSpeed;

        const progress = p.tick / p.totalTicks;
        const alpha = Math.max(0, 1 - progress * progress);

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        ctx.translate(p.x + Math.sin(p.wobble) * 4, p.y);
        ctx.rotate(p.tiltAngle);

        if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, 4 * p.scalar, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const w = 8 * p.scalar;
          const h = 4.5 * p.scalar * Math.cos(p.wobble);
          ctx.fillRect(-w / 2, -h / 2, w, h);
        }

        ctx.restore();
        active.push(p);
      }

      ctx.restore();
      particlesRef.current = active;

      if (active.length > 0) {
        rafRef.current = requestAnimationFrame(tickFrame);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tickFrame);
  }, []);

  const fire = useCallback(
    async (opts: ConfettiOptions = {}) => {
      const merged = { ...optionsRef.current, ...opts };
      if (reduceMotion || merged.disableForReducedMotion) {
        return;
      }

      const canvas = canvasNodeRef.current;
      if (!canvas) return;
      syncCanvasSize();

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cssWidth = canvas.width / dpr;
      const cssHeight = canvas.height / dpr;

      particlesRef.current.push(...createParticles(cssWidth, cssHeight, merged));
      startLoop();
    },
    [reduceMotion, syncCanvasSize, startLoop],
  );

  const api = useMemo<ConfettiRef>(() => ({ fire }), [fire]);

  useImperativeHandle(ref, () => api, [api]);

  useEffect(() => {
    if (!manualstart) {
      void fire();
    }
  }, [manualstart, fire]);

  return (
    <ConfettiContext.Provider value={api}>
      <canvas
        ref={canvasNodeRef}
        aria-hidden="true"
        className={cn("pointer-events-none", className)}
        {...rest}
      />
      {children}
    </ConfettiContext.Provider>
  );
});

ConfettiComponent.displayName = "Confetti";

export const Confetti = ConfettiComponent;

export interface ConfettiButtonProps extends React.ComponentPropsWithoutRef<typeof Button> {
  options?: ConfettiOptions;
}

/** Button that emits confetti centered at its bounding box on click. */
export const ConfettiButton = forwardRef<HTMLButtonElement, ConfettiButtonProps>(
  ({ options, children, onClick, ...props }, ref) => {
    const confettiRef = useRef<ConfettiRef>(null);

    const handleClick: ConfettiButtonProps["onClick"] = (event) => {
      onClick?.(event);
      if (event?.defaultPrevented) return;

      const rect = event.currentTarget.getBoundingClientRect();
      const origin = {
        x: (rect.left + rect.width / 2) / window.innerWidth,
        y: (rect.top + rect.height / 2) / window.innerHeight,
      };

      void confettiRef.current?.fire({ ...options, origin });
    };

    return (
      <>
        <Confetti ref={confettiRef} manualstart className="fixed inset-0 z-50 size-full" />
        <Button ref={ref} type="button" onClick={handleClick} {...props}>
          {children}
        </Button>
      </>
    );
  },
);

ConfettiButton.displayName = "ConfettiButton";
