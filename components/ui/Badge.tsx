import React from "react";
import { cn } from "@/lib/utils";

type BadgeVariant =
  | "default"
  | "accent"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "outline"
  | "secondary";

type BadgeProps = {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  icon?: React.ReactNode;
};

export function Badge({
  children,
  variant = "default",
  className,
  icon,
}: BadgeProps): React.JSX.Element {
  const variantClasses: Record<BadgeVariant, string> = {
    default: "bg-surface-secondary text-text-primary border-border",
    accent: "bg-accent-light text-accent-dark border-transparent",
    success: "bg-success-lightest text-success-foreground border-success-light",
    warning: "bg-warning-light text-warning-foreground border-warning-light",
    error: "bg-error-light text-error-foreground border-error-light",
    info: "bg-info-lightest text-info-foreground border-info-light",
    outline: "bg-transparent text-text-secondary border-border",
    secondary: "bg-surface-muted text-text-secondary border-border-light",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide",
        variantClasses[variant],
        className
      )}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </span>
  );
}
