import React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps): React.JSX.Element {
  const variantStyles = {
    primary: "bg-accent text-white hover:bg-accent-hover shadow-xs border-transparent",
    outline: "border-border bg-surface text-text-primary hover:bg-surface-secondary hover:border-text-secondary/40",
    secondary: "bg-surface-secondary text-text-primary hover:bg-surface-muted border-border",
    ghost: "bg-transparent text-text-secondary hover:text-text-darkest hover:bg-surface-secondary border-transparent",
  };

  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs rounded-xl",
    md: "px-4 py-2 text-sm rounded-xl font-medium",
    lg: "px-5 py-2.5 text-base rounded-2xl font-semibold",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-colors border cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
