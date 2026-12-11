// Adapted from Magic UI's Globe: https://magicui.design/docs/components/globe
import { useEffect, useRef, useState, type PointerEvent } from "react";
import createGlobe, { type COBEOptions } from "cobe";
import { useMotionValue, useSpring } from "framer-motion";

import { cn } from "@/lib/utils";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";

const MOVEMENT_DAMPING = 1400;

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 2.2,
  theta: 0.3,
  dark: 1,
  diffuse: 1,
  mapSamples: 16000,
  mapBrightness: 1.8,
  baseColor: [0.95, 0.9, 1],
  markerColor: [0.66, 0.43, 1],
  glowColor: [0.16, 0.08, 0.28],
  markers: [
    { location: [19.076, 72.8777], size: 0.08 },
    { location: [14.5995, 120.9842], size: 0.03 },
    { location: [30.0444, 31.2357], size: 0.05 },
    { location: [39.9042, 116.4074], size: 0.05 },
    { location: [-23.5505, -46.6333], size: 0.06 },
    { location: [40.7128, -74.006], size: 0.06 },
    { location: [34.6937, 135.5022], size: 0.04 },
    { location: [41.0082, 28.9784], size: 0.04 },
  ],
};

interface GlobeProps {
  className?: string;
  config?: Partial<Omit<COBEOptions, "width" | "height" | "onRender">>;
}

export function Globe({ className, config }: GlobeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerStart = useRef<number | null>(null);
  const pointerStartRotation = useRef(0);
  const shouldReduceMotion = useReducedMotionPreference();
  const [renderer, setRenderer] = useState<"loading" | "webgl" | "fallback">("loading");
  const rotation = useMotionValue(0);
  const smoothRotation = useSpring(rotation, {
    mass: 1,
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    setRenderer("loading");
    const contextAttributes: WebGLContextAttributes = {
      alpha: true,
      antialias: true,
      depth: false,
      stencil: false,
    };

    let globe: ReturnType<typeof createGlobe> | undefined;
    let width = container.offsetWidth;
    let phi = config?.phi ?? GLOBE_CONFIG.phi;
    let lastFrame = performance.now();
    let visible = true;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

    try {
      const context =
        canvas.getContext("webgl2", contextAttributes) ??
        canvas.getContext("webgl", contextAttributes);
      if (!context) {
        setRenderer("fallback");
        return;
      }

      globe = createGlobe(canvas, {
        ...GLOBE_CONFIG,
        ...config,
        context: contextAttributes,
        devicePixelRatio: pixelRatio,
        width: width * pixelRatio,
        height: width * pixelRatio,
        onRender: (state) => {
          const now = performance.now();
          const elapsed = Math.min((now - lastFrame) / 1000, 0.05);
          lastFrame = now;
          if (pointerStart.current === null && !shouldReduceMotion) {
            phi += elapsed * 0.3;
          }
          state.phi = phi + smoothRotation.get();
          state.width = width * pixelRatio;
          state.height = width * pixelRatio;
        },
      });
      setRenderer("webgl");
    } catch {
      globe?.destroy();
      setRenderer("fallback");
      return;
    }

    const updateActivity = () => {
      lastFrame = performance.now();
      globe?.toggle(visible && !document.hidden);
    };
    const resizeObserver = new ResizeObserver(() => {
      width = container.offsetWidth;
      globe?.resize();
    });
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateActivity();
    });
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      globe?.toggle(false);
      setRenderer("fallback");
    };

    resizeObserver.observe(container);
    visibilityObserver.observe(container);
    canvas.addEventListener("webglcontextlost", handleContextLost);
    document.addEventListener("visibilitychange", updateActivity);
    updateActivity();

    return () => {
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", handleContextLost);
      document.removeEventListener("visibilitychange", updateActivity);
      globe?.destroy();
    };
  }, [config, shouldReduceMotion, smoothRotation]);

  const endInteraction = (event: PointerEvent<HTMLCanvasElement>) => {
    pointerStart.current = null;
    event.currentTarget.style.cursor = "grab";
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      data-globe-renderer={renderer}
      data-reduced-motion={Boolean(shouldReduceMotion)}
      className={cn("relative aspect-square w-full", className)}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-[10%] rounded-full border border-primary/20 bg-[radial-gradient(circle_at_35%_30%,rgba(160,110,255,0.2),rgba(30,10,80,0.08)_70%)] transition-opacity duration-500",
          renderer === "webgl" ? "opacity-0" : "opacity-100",
        )}
      />
      <canvas
        ref={canvasRef}
        className={cn(
          "size-full touch-pan-y cursor-grab contain-[layout_paint_size] transition-opacity duration-500",
          renderer === "webgl" ? "opacity-100" : "opacity-0",
        )}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0 || renderer !== "webgl") return;
          pointerStart.current = event.clientX;
          pointerStartRotation.current = rotation.get();
          event.currentTarget.setPointerCapture(event.pointerId);
          event.currentTarget.style.cursor = "grabbing";
        }}
        onPointerMove={(event) => {
          if (pointerStart.current === null) return;
          const delta = event.clientX - pointerStart.current;
          rotation.set(pointerStartRotation.current + delta / MOVEMENT_DAMPING);
        }}
        onPointerUp={endInteraction}
        onPointerCancel={endInteraction}
        onLostPointerCapture={() => {
          pointerStart.current = null;
          if (canvasRef.current) canvasRef.current.style.cursor = "grab";
        }}
      />
    </div>
  );
}
