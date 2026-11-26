import React from "react";
import { cn } from "@/lib/utils";

type Option = {
  value: string;
  label: string;
};

type SelectFieldProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  options: (string | Option)[];
  placeholder?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
};

export function SelectField({
  label,
  options,
  placeholder,
  error,
  helperText,
  required,
  className,
  id,
  ...props
}: SelectFieldProps): React.JSX.Element {
  const selectId = id || label.toLowerCase().replace(/[^a-z0-9]+/g, "-");

  return (
    <div className="w-full space-y-1.5 text-left">
      <label
        htmlFor={selectId}
        className="block text-xs font-semibold text-text-primary uppercase tracking-wider"
      >
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </label>

      <div className="relative">
        <select
          id={selectId}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : helperText ? `${selectId}-helper` : undefined}
          className={cn(
            "w-full appearance-none rounded-lg border bg-surface px-3.5 py-2.5 text-sm text-text-primary transition-colors cursor-pointer pr-10",
            "focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent",
            error
              ? "border-error focus:ring-error focus:border-error bg-error-light/30"
              : "border-border hover:border-border-muted",
            className
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => {
            const val = typeof opt === "string" ? opt : opt.value;
            const text = typeof opt === "string" ? opt : opt.label;
            return (
              <option key={val} value={val}>
                {text}
              </option>
            );
          })}
        </select>
        {/* Custom Chevron Icon */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-text-secondary">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error ? (
        <p id={`${selectId}-error`} className="text-xs font-medium text-error flex items-center gap-1">
          {error}
        </p>
      ) : helperText ? (
        <p id={`${selectId}-helper`} className="text-xs text-text-secondary">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
