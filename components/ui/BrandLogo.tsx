import React from "react";
import { cn } from "@/lib/utils";

interface BrandSymbolProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  className?: string;
}

/**
 * CareerPilot Brand Symbol
 * Custom geometric waypoint & trajectory mark.
 * Represents a clear baseline origin, structured curriculum path, and placement milestone destination.
 */
export function BrandSymbol({
  size = 24,
  className,
  ...props
}: BrandSymbolProps): React.JSX.Element {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      {/* Foundational Origin Waypoint */}
      <circle cx="4.75" cy="19.25" r="2.25" fill="currentColor" />
      {/* Structured Trajectory Route */}
      <path
        d="M4.75 19.25H10.5L15.5 14.25"
        stroke="currentColor"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Destination Career Milestone */}
      <path
        d="M16.5 3L21 7.5L16.5 12L12 7.5Z"
        className="fill-accent-steel text-accent-steel"
        fill="#456B84"
      />
      {/* Waypoint Core Aperture */}
      <circle cx="16.5" cy="7.5" r="1.35" fill="#FFFFFF" />
    </svg>
  );
}

interface BrandLogoProps {
  variant?: "full" | "symbol";
  size?: "sm" | "md" | "lg";
  className?: string;
  symbolClassName?: string;
  textClassName?: string;
}

const SIZE_CONFIG = {
  sm: {
    symbolSize: 18,
    textClass: "text-sm font-bold tracking-tight",
    gapClass: "gap-2",
  },
  md: {
    symbolSize: 22,
    textClass: "text-base font-bold tracking-tight",
    gapClass: "gap-2.5",
  },
  lg: {
    symbolSize: 32,
    textClass: "text-2xl font-bold tracking-tight sm:text-3xl",
    gapClass: "gap-3",
  },
};

/**
 * CareerPilot Brand Logo Lockup
 * Primary wordmark + symbol lockup for navigation, headers, and hero presentation.
 */
export function BrandLogo({
  variant = "full",
  size = "md",
  className,
  symbolClassName,
  textClassName,
}: BrandLogoProps): React.JSX.Element {
  const config = SIZE_CONFIG[size];

  if (variant === "symbol") {
    return (
      <BrandSymbol
        size={config.symbolSize}
        className={cn("text-ink-primary", symbolClassName, className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center select-none text-ink-primary",
        config.gapClass,
        className
      )}
    >
      <BrandSymbol
        size={config.symbolSize}
        className={cn("text-ink-primary", symbolClassName)}
      />
      <span
        className={cn(
          "font-display leading-none text-ink-primary",
          config.textClass,
          textClassName
        )}
      >
        CareerPilot
      </span>
    </div>
  );
}
