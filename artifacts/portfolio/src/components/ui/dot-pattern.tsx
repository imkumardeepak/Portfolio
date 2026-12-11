// Adapted from https://magicui.design/docs/components/dot-pattern.
import { useId, type SVGProps } from "react";

import { cn } from "@/lib/utils";

interface DotPatternProps extends Omit<
  SVGProps<SVGSVGElement>,
  "width" | "height" | "cx" | "cy"
> {
  width?: number;
  height?: number;
  x?: number;
  y?: number;
  cx?: number;
  cy?: number;
  cr?: number;
}

export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  ...props
}: DotPatternProps) {
  const id = useId();

  return (
    <svg
      {...props}
      aria-hidden="true"
      data-dot-pattern=""
      className={cn(
        "pointer-events-none absolute inset-0 h-full w-full text-neutral-400/80",
        className,
      )}
    >
      <defs>
        <pattern
          id={id}
          width={Math.max(1, width)}
          height={Math.max(1, height)}
          x={x}
          y={y}
          patternUnits="userSpaceOnUse"
        >
          <circle cx={cx} cy={cy} r={Math.max(0, cr)} fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
