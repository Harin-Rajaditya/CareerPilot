import React from "react";
import { cn } from "@/lib/utils";

type FormFieldProps = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  helperText?: string;
  required?: boolean;
};

export function FormField({
  label,
  error,
  helperText,
  required,
  className,
  id,
  ...props
}: FormFieldProps): React.JSX.Element {
  const inputId = id || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className="w-full space-y-1.5 text-left">
      <label
        htmlFor={inputId}
        className="block text-xs font-semibold text-text-primary uppercase tracking-wider"
      >
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </label>

      <input
        id={inputId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
        className={cn(
          "w-full rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-text-primary placeholder:text-text-muted transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent",
          error
            ? "border-error focus:ring-error focus:border-error bg-error-light/30"
            : "border-border hover:border-border-muted",
          className
        )}
        {...props}
      />

      {error ? (
        <p id={`${inputId}-error`} className="text-xs font-medium text-error flex items-center gap-1">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${inputId}-helper`} className="text-xs text-text-secondary">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
