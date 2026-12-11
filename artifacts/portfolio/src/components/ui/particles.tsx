// Adapted from https://magicui.design/docs/components/particles.
import { useEffect, useRef, useState, type HTMLAttributes } from "react";

import { usePageVisibility } from "@/hooks/use-page-visibility";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { cn } from "@/lib/utils";

interface ParticlesProps extends HTMLAttributes<HTMLDivElement> {
  quantity?: number;
  staticity?: number;
  ease?: number;
  size?: number;
  refresh?: boolean;
  color?: string;
  vx?: number;
  vy?: number;
}

interface Particle {
  x: number;
  y: number;
  translateX: number;
  translateY: number;
  radius: number;
  alpha: number;
  dx: number;
  dy: number;
  magnetism: number;
}

function hexToRgb(color: string): string {
  let hex = color.replace(/^#/, "");
  if (hex.length === 3)
    hex = hex
      .split("")
      .map((part) => part + part)
      .join("");
  if (!/^[\da-f]{6}$/i.test(hex)) hex = "b8a0ff";
  return [0, 2, 4]
    .map((start) => Number.parseInt(hex.slice(start, start + 2), 16))
    .join(", ");
}

export function Particles({
  className,
  quantity = 30,
  staticity = 80,
  ease = 80,
  size = 0.6,
  refresh = false,
  color = "#b8a0ff",
  vx = 0,
  vy = 0,
  ...props
}: ParticlesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduceMotion = useReducedMotionPreference();
  const pageVisible = usePageVisibility();
  const [mode, setMode] = useState<
    "loading" | "running" | "paused" | "static" | "unsupported"
  >("loading");
  const [particleCount, setParticleCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const context = canvas.getContext("2d");
    if (!context) {
      setMode("unsupported");
      return;
    }

    const host = container.parentElement;
    const rgb = hexToRgb(color);
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let frame = 0;
    let lastFrame = 0;
    let visible = false;
    let disposed = false;
    const mouse = { x: 0, y: 0 };

    const draw = (delta: number, animate: boolean) => {
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        if (animate) {
          particle.x += (particle.dx + vx * 60) * delta;
          particle.y += (particle.dy + vy * 60) * delta;
          const smoothing = Math.min(1, (delta * 60) / Math.max(1, ease));
          const attraction = Math.max(1, staticity) / particle.magnetism;
          particle.translateX +=
            (mouse.x / attraction - particle.translateX) * smoothing;
          particle.translateY +=
            (mouse.y / attraction - particle.translateY) * smoothing;
          if (particle.x < -4) particle.x = width + 4;
          if (particle.x > width + 4) particle.x = -4;
          if (particle.y < -4) particle.y = height + 4;
          if (particle.y > height + 4) particle.y = -4;
        }
        const x = particle.x + particle.translateX;
        const y = particle.y + particle.translateY;
        const edge = Math.max(
          0,
          Math.min(1, Math.min(x, width - x, y, height - y) / 16),
        );
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(${rgb}, ${particle.alpha * edge})`;
        context.fill();
      }
    };

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = Math.max(1, Math.round(width * pixelRatio));
      canvas.height = Math.max(1, Math.round(height * pixelRatio));
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const count = Math.max(
        0,
        Math.min(mobile ? 28 : 72, Math.floor(quantity)),
      );
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        translateX: 0,
        translateY: 0,
        radius: Math.min(4, Math.max(0.1, size)) + Math.random() * 0.8,
        alpha: 0.2 + Math.random() * 0.4,
        dx: (Math.random() - 0.5) * 8,
        dy: (Math.random() - 0.5) * 8,
        magnetism: 0.5 + Math.random() * 2,
      }));
      setParticleCount(count);
      draw(0, false);
    };

    const tick = (time: number) => {
      if (disposed || !visible || !pageVisible || reduceMotion) return;
      const elapsed = time - lastFrame;
      if (elapsed >= 1000 / 30) {
        draw(Math.min(elapsed / 1000, 0.1), true);
        lastFrame = time;
      }
      frame = window.requestAnimationFrame(tick);
    };

    const updateActivity = () => {
      window.cancelAnimationFrame(frame);
      if (visible && pageVisible && !reduceMotion) {
        setMode("running");
        lastFrame = performance.now();
        frame = window.requestAnimationFrame(tick);
      } else {
        setMode(visible && reduceMotion ? "static" : "paused");
        draw(0, false);
      }
    };

    const handlePointer = (event: PointerEvent) => {
      if (reduceMotion || !visible || event.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      mouse.x = event.clientX - rect.left - width / 2;
      mouse.y = event.clientY - rect.top - height / 2;
    };
    const resetPointer = () => {
      mouse.x = 0;
      mouse.y = 0;
    };
    const resizeObserver = new ResizeObserver(resize);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateActivity();
    });

    resize();
    resizeObserver.observe(container);
    intersectionObserver.observe(container);
    host?.addEventListener("pointermove", handlePointer, { passive: true });
    host?.addEventListener("pointerleave", resetPointer);
    updateActivity();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      host?.removeEventListener("pointermove", handlePointer);
      host?.removeEventListener("pointerleave", resetPointer);
    };
  }, [
    quantity,
    staticity,
    ease,
    size,
    refresh,
    color,
    vx,
    vy,
    reduceMotion,
    pageVisible,
  ]);

  return (
    <div
      {...props}
      ref={containerRef}
      aria-hidden="true"
      data-particles={mode}
      data-particle-count={particleCount}
      className={cn("pointer-events-none", className)}
    >
      <canvas ref={canvasRef} className="size-full" />
    </div>
  );
}
