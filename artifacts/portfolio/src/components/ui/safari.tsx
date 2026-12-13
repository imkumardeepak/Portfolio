// Adapted from Magic UI Safari: https://magicui.design/docs/components/safari.
// DOM chrome keeps the original image fully visible and accessible at every size.
import { LockKeyhole } from "lucide-react";
import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

interface SafariProps extends HTMLAttributes<HTMLDivElement> {
  url?: string;
  imageSrc: string;
  imageAlt: string;
}

export function Safari({
  url = "Project preview",
  imageSrc,
  imageAlt,
  className,
  ...props
}: SafariProps) {
  return (
    <div
      {...props}
      className={cn(
        "w-full overflow-hidden rounded-xl border border-white/10 bg-black/30 shadow-lg shadow-black/20",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="flex h-10 items-center gap-3 border-b border-white/10 bg-white/[0.04] px-3 sm:px-4"
      >
        <div className="flex shrink-0 gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/15" />
        </div>
        <div className="mx-auto flex min-w-0 max-w-sm flex-1 items-center justify-center gap-2 rounded-md border border-white/5 bg-background/70 px-2 py-1.5 text-[10px] font-mono text-muted-foreground sm:text-xs">
          <LockKeyhole className="h-3 w-3 shrink-0" />
          <span className="truncate">{url}</span>
        </div>
      </div>
      <img
        src={imageSrc}
        alt={imageAlt}
        width={1200}
        height={675}
        decoding="async"
        className="block h-auto w-full object-contain"
      />
    </div>
  );
}
