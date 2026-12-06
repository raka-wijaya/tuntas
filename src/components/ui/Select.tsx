import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  hasError?: boolean;
}

export function Select({
  hasError = false,
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <select
      className={`w-full min-h-[44px] sm:min-h-0 sm:h-10 rounded-[var(--radius)] border bg-background px-3 py-2 text-sm text-foreground transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 ${
        hasError ? "border-destructive focus-visible:outline-destructive" : "border-input"
      } ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}
