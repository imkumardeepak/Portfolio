// Adapted from https://magicui.design/docs/components/shimmer-button.
import React, {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type CSSProperties,
} from "react";

import { cn } from "@/lib/utils";

interface ShimmerBaseProps {
  shimmerColor?: string;
  shimmerSize?: string;
  borderRadius?: string;
  shimmerDuration?: string;
  background?: string;
  className?: string;
  children?: React.ReactNode;
}

type ShimmerAsButtonProps = ShimmerBaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ShimmerAsLinkProps = ShimmerBaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ShimmerButtonProps = ShimmerAsButtonProps | ShimmerAsLinkProps;

/** Button or anchor CTA with a conic-gradient shimmer border sweep. */
export const ShimmerButton = React.forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ShimmerButtonProps
>(
  (
    {
      shimmerColor = "#ffffff",
      shimmerSize = "0.06em",
      shimmerDuration = "3s",
      borderRadius = "9999px",
      background = "hsl(260 90% 56%)",
      className,
      children,
      style,
      ...props
    },
    ref,
  ) => {
    const sharedStyle = {
      "--spread": "90deg",
      "--shimmer-color": shimmerColor,
      "--radius": borderRadius,
      "--speed": shimmerDuration,
      "--cut": shimmerSize,
      "--bg": background,
      ...style,
    } as CSSProperties;

    const sharedClassName = cn(
      "group relative z-0 inline-flex cursor-pointer items-center justify-center overflow-hidden [border-radius:var(--radius)] border border-white/15 px-6 py-3 whitespace-nowrap text-white [background:var(--bg)]",
      "transform-gpu transition-transform duration-300 ease-in-out active:translate-y-px disabled:pointer-events-none disabled:opacity-60",
      className,
    );

    const innerContent = (
      <>
        <div
          aria-hidden="true"
          className={cn(
            "-z-30 blur-[2px] motion-reduce:hidden",
            "@container-[size] absolute inset-0 overflow-visible",
          )}
        >
          <div className="animate-shimmer-slide absolute inset-0 aspect-[1] h-[100cqh] rounded-none [mask:none]">
            <div className="animate-spin-around absolute -inset-full w-auto [translate:0_0] rotate-0 [background:conic-gradient(from_calc(270deg-(var(--spread)*0.5)),transparent_0,var(--shimmer-color)_var(--spread),transparent_var(--spread))]" />
          </div>
        </div>

        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>

        <div
          aria-hidden="true"
          className={cn(
            "absolute inset-0 size-full",
            "[border-radius:var(--radius)] px-4 py-1.5 text-sm font-medium shadow-[inset_0_-8px_10px_#ffffff1f]",
            "transform-gpu transition-all duration-300 ease-in-out",
            "group-hover:shadow-[inset_0_-6px_10px_#ffffff3f]",
            "group-active:shadow-[inset_0_-10px_10px_#ffffff3f]",
          )}
        />

        <div
          aria-hidden="true"
          className="absolute inset-(--cut) -z-20 [border-radius:var(--radius)] [background:var(--bg)]"
        />
      </>
    );

    if ("href" in props && props.href !== undefined) {
      const { href, ...anchorProps } = props;
      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          style={sharedStyle}
          className={sharedClassName}
          {...anchorProps}
        >
          {innerContent}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        style={sharedStyle}
        className={sharedClassName}
        {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {innerContent}
      </button>
    );
  },
);

ShimmerButton.displayName = "ShimmerButton";
