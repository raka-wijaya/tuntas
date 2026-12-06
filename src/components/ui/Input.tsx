import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({ hasError = false, className = "", ...props }: InputProps) {
  return (
    <input
      className={`w-full min-h-[44px] sm:min-h-0 sm:h-10 rounded-[var(--radius)] border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 ${
        hasError ? "border-destructive focus-visible:outline-destructive" : "border-input"
      } ${className}`}
      {...props}
    />
  );
}

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export function Textarea({
  hasError = false,
  className = "",
  ...props
}: TextareaProps) {
  return (
    <textarea
      className={`w-full rounded-[var(--radius)] border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-50 ${
        hasError ? "border-destructive focus-visible:outline-destructive" : "border-input"
      } ${className}`}
      {...props}
    />
  );
}
