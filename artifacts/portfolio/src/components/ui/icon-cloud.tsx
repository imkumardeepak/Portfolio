// Adapted from https://magicui.design/docs/components/icon-cloud.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { renderToString } from "react-dom/server";
import { useInView } from "framer-motion";

import { Button } from "@/components/ui/button";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { usePageVisibility } from "@/hooks/use-page-visibility";
import { cn } from "@/lib/utils";

interface SphereIcon {
  x: number;
  y: number;
  z: number;
  id: number;
}

interface IconCloudProps {
  icons?: React.ReactNode[];
  images?: string[];
  showControl?: boolean;
  className?: string;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

/** Interactive 3D Fibonacci-sphere cloud of SVG icons or image URLs. */
export function IconCloud({
  icons,
  images,
  showControl = true,
  className,
}: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { amount: 0.05 });
  const pageVisible = usePageVisibility();
  const reduceMotion = useReducedMotionPreference();
  const draggingRef = useRef(false);
  const [isPaused, setIsPaused] = useState(reduceMotion);
  const lastMousePos = useRef({ x: 0, y: 0 });
  const pointerOrigin = useRef({ x: 0, y: 0 });
  const pointerMoved = useRef(false);
  const mousePos = useRef({ x: 60, y: 80 });
  const [targetRotation, setTargetRotation] = useState<{
    x: number;
    y: number;
    startX: number;
    startY: number;
    distance: number;
    startTime: number;
    duration: number;
  } | null>(null);
  const animationFrameRef = useRef<number>(0);
  const renderFrameRef = useRef<() => void>(() => {});
  const rotationRef = useRef({ x: 0.15, y: 0.25 });
  const iconCanvasesRef = useRef<HTMLCanvasElement[]>([]);
  const imagesLoadedRef = useRef<boolean[]>([]);

  useEffect(() => {
    setIsPaused(reduceMotion);
  }, [reduceMotion]);

  // Rasterize SVG React elements or image URLs onto offscreen 48x48 canvases once
  useEffect(() => {
    if (!icons && !images) return;

    const items = icons ?? images ?? [];
    imagesLoadedRef.current = new Array(items.length).fill(false);
    const pendingImages: HTMLImageElement[] = [];

    const newIconCanvases = items.map((item, index) => {
      const offscreen = document.createElement("canvas");
      offscreen.width = 48;
      offscreen.height = 48;
      const offCtx = offscreen.getContext("2d");

      if (offCtx) {
        if (images) {
          const img = new Image();
          pendingImages.push(img);
          img.crossOrigin = "anonymous";
          img.src = items[index] as string;
          img.onload = () => {
            offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
            offCtx.beginPath();
            offCtx.arc(24, 24, 24, 0, Math.PI * 2);
            offCtx.closePath();
            offCtx.clip();
            offCtx.drawImage(img, 0, 0, 48, 48);
            imagesLoadedRef.current[index] = true;
          };
          img.onerror = () => {
            imagesLoadedRef.current[index] = true;
          };
        } else {
          const svgString = renderToString(item as React.ReactElement);
          const img = new Image();
          pendingImages.push(img);
          img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgString)}`;
          img.onload = () => {
            offCtx.clearRect(0, 0, offscreen.width, offscreen.height);
            offCtx.drawImage(img, 4, 4, 40, 40);
            imagesLoadedRef.current[index] = true;
          };
          img.onerror = () => {
            imagesLoadedRef.current[index] = true;
          };
        }
      }
      return offscreen;
    });

    iconCanvasesRef.current = newIconCanvases;
    return () => {
      for (const image of pendingImages) {
        image.onload = null;
        image.onerror = null;
      }
    };
  }, [icons, images]);

  const iconPositions = useMemo(() => {
    const items = icons ?? images ?? [];
    const newIcons: SphereIcon[] = [];
    const numIcons = items.length || 20;
    const offset = 2 / numIcons;
    const increment = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < numIcons; i++) {
      const y = i * offset - 1 + offset / 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * increment;
      const x = Math.cos(phi) * r;
      const z = Math.sin(phi) * r;

      newIcons.push({
        x: x * 115,
        y: y * 115,
        z: z * 115,
        id: i,
      });
    }
    return newIcons;
  }, [icons, images]);

  const getCanvasCoordinates = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / (rect.width || canvas.width);
    const scaleY = canvas.height / (rect.height || canvas.height);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const requestDraw = () => {
    if (animationFrameRef.current || !inView || !pageVisible) return;
    animationFrameRef.current = requestAnimationFrame(() =>
      renderFrameRef.current(),
    );
  };

  const focusIconAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    const coords = getCanvasCoordinates(clientX, clientY);
    if (!coords || !canvas) return;

    for (const icon of iconPositions) {
      const cosX = Math.cos(rotationRef.current.x);
      const sinX = Math.sin(rotationRef.current.x);
      const cosY = Math.cos(rotationRef.current.y);
      const sinY = Math.sin(rotationRef.current.y);

      const rotatedX = icon.x * cosY - icon.z * sinY;
      const rotatedZ = icon.x * sinY + icon.z * cosY;
      const rotatedY = icon.y * cosX + rotatedZ * sinX;

      const screenX = canvas.width / 2 + rotatedX;
      const screenY = canvas.height / 2 + rotatedY;
      const scale = (rotatedZ + 220) / 335;
      const radius = 22 * scale;
      const dx = coords.x - screenX;
      const dy = coords.y - screenY;

      if (dx * dx + dy * dy < radius * radius) {
        const targetX = -Math.atan2(
          icon.y,
          Math.sqrt(icon.x * icon.x + icon.z * icon.z),
        );
        const targetY = Math.atan2(icon.x, icon.z);
        const currentX = rotationRef.current.x;
        const currentY = rotationRef.current.y;
        const distance = Math.hypot(targetX - currentX, targetY - currentY);
        const duration = reduceMotion
          ? 0
          : Math.min(2000, Math.max(800, distance * 1000));

        setTargetRotation({
          x: targetX,
          y: targetY,
          startX: currentX,
          startY: currentY,
          distance,
          startTime: performance.now(),
          duration,
        });
        return;
      }
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!e.isPrimary || e.button !== 0) return;
    draggingRef.current = true;
    pointerMoved.current = false;
    pointerOrigin.current = { x: e.clientX, y: e.clientY };
    lastMousePos.current = pointerOrigin.current;
    setTargetRotation(null);
    e.currentTarget.setPointerCapture(e.pointerId);
    requestDraw();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoordinates(e.clientX, e.clientY);
    if (coords) {
      mousePos.current = coords;
    }

    if (draggingRef.current) {
      const deltaX = e.clientX - lastMousePos.current.x;
      const deltaY = e.clientY - lastMousePos.current.y;
      if (
        Math.hypot(
          e.clientX - pointerOrigin.current.x,
          e.clientY - pointerOrigin.current.y,
        ) > 4
      ) {
        pointerMoved.current = true;
      }

      rotationRef.current = {
        x: rotationRef.current.x + deltaY * 0.0025,
        y: rotationRef.current.y + deltaX * 0.0025,
      };
      lastMousePos.current = { x: e.clientX, y: e.clientY };
    }
    requestDraw();
  };

  const finishPointer = (
    e: React.PointerEvent<HTMLCanvasElement>,
    allowFocus: boolean,
  ) => {
    const wasDragging = draggingRef.current;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (wasDragging && allowFocus && !pointerMoved.current) {
      focusIconAt(e.clientX, e.clientY);
    }
    requestDraw();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !inView || !pageVisible) return;

    const animate = () => {
      animationFrameRef.current = 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxDistance = Math.hypot(centerX, centerY);
      const dx = mousePos.current.x - centerX;
      const dy = mousePos.current.y - centerY;
      const distance = Math.hypot(dx, dy);
      const speed = 0.0025 + (distance / maxDistance) * 0.008;

      if (targetRotation) {
        const elapsed = performance.now() - targetRotation.startTime;
        const progress =
          reduceMotion || targetRotation.duration === 0
            ? 1
            : Math.min(1, elapsed / targetRotation.duration);
        const easedProgress = easeOutCubic(progress);

        rotationRef.current = {
          x:
            targetRotation.startX +
            (targetRotation.x - targetRotation.startX) * easedProgress,
          y:
            targetRotation.startY +
            (targetRotation.y - targetRotation.startY) * easedProgress,
        };

        if (progress >= 1) {
          setTargetRotation(null);
        }
      } else if (!draggingRef.current && !isPaused && !reduceMotion) {
        rotationRef.current = {
          x: rotationRef.current.x + (dy / canvas.height) * speed,
          y: rotationRef.current.y + (dx / canvas.width) * speed,
        };
      }

      // Draw back-to-front by rotatedZ so nearer icons overlap cleanly
      const projected = iconPositions
        .map((icon, index) => {
          const cosX = Math.cos(rotationRef.current.x);
          const sinX = Math.sin(rotationRef.current.x);
          const cosY = Math.cos(rotationRef.current.y);
          const sinY = Math.sin(rotationRef.current.y);

          const rotatedX = icon.x * cosY - icon.z * sinY;
          const rotatedZ = icon.x * sinY + icon.z * cosY;
          const rotatedY = icon.y * cosX + rotatedZ * sinX;

          return { icon, index, rotatedX, rotatedY, rotatedZ };
        })
        .sort((a, b) => a.rotatedZ - b.rotatedZ);

      for (const { icon, index, rotatedX, rotatedY, rotatedZ } of projected) {
        const scale = (rotatedZ + 220) / 335;
        const opacity = Math.max(0.25, Math.min(1, (rotatedZ + 160) / 220));

        ctx.save();
        ctx.translate(centerX + rotatedX, centerY + rotatedY);
        ctx.scale(scale, scale);
        ctx.globalAlpha = opacity;

        if (icons || images) {
          if (
            iconCanvasesRef.current[index] &&
            imagesLoadedRef.current[index]
          ) {
            ctx.drawImage(iconCanvasesRef.current[index], -22, -22, 44, 44);
          }
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, 20, 0, Math.PI * 2);
          ctx.fillStyle = "#8c5aff";
          ctx.fill();
          ctx.fillStyle = "white";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.font = "14px sans-serif";
          ctx.fillText(`${icon.id + 1}`, 0, 0);
        }

        ctx.restore();
      }

      const hasPendingAssets =
        Boolean(icons || images) &&
        !imagesLoadedRef.current.every((loaded) => loaded);
      const shouldContinue =
        (!isPaused && !reduceMotion) ||
        targetRotation !== null ||
        hasPendingAssets;

      if (shouldContinue) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    renderFrameRef.current = animate;
    animate();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      animationFrameRef.current = 0;
      renderFrameRef.current = () => {};
    };
  }, [
    icons,
    images,
    iconPositions,
    isPaused,
    targetRotation,
    inView,
    pageVisible,
    reduceMotion,
  ]);

  return (
    <div
      ref={containerRef}
      data-icon-cloud-state={
        !inView || !pageVisible
          ? "suspended"
          : isPaused || reduceMotion
            ? "paused"
            : "running"
      }
      className={cn(
        "relative inline-flex items-center justify-center",
        className,
      )}
    >
      <canvas
        ref={canvasRef}
        width={380}
        height={380}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={(event) => finishPointer(event, true)}
        onPointerCancel={(event) => finishPointer(event, false)}
        onLostPointerCapture={() => {
          draggingRef.current = false;
          requestDraw();
        }}
        className="w-full max-w-[380px] aspect-square cursor-grab active:cursor-grabbing rounded-xl touch-pan-y"
        aria-label="Interactive 3D Technology Icon Cloud"
        role="img"
      />
      {showControl && (
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={() => setIsPaused((prev) => !prev)}
          disabled={reduceMotion}
          aria-label={
            reduceMotion
              ? "Icon Cloud animation disabled by motion preference"
              : isPaused
                ? "Play Icon Cloud animation"
                : "Pause Icon Cloud animation"
          }
          className="absolute top-2 right-2 h-9 w-9 rounded-full border-white/15 bg-background/70 backdrop-blur-md hover:border-primary/40 hover:text-primary"
        >
          {isPaused ? (
            <Play className="h-3.5 w-3.5" />
          ) : (
            <Pause className="h-3.5 w-3.5" />
          )}
        </Button>
      )}
    </div>
  );
}
