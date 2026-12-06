import { Check } from "lucide-react";

interface CheckboxProps {
  id?: string;
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
}

export function Checkbox({ id, checked, onChange, ariaLabel }: CheckboxProps) {
  return (
    <label
      htmlFor={id}
      className="relative inline-flex items-center justify-center min-h-[44px] min-w-[44px] sm:min-h-8 sm:min-w-8 -m-2.5 sm:-m-1.5 cursor-pointer select-none"
    >
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        aria-label={ariaLabel}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors duration-100 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring ${
          checked
            ? "border-primary bg-primary text-primary-foreground"
            : "border-input bg-background text-transparent hover:border-primary/70"
        }`}
      >
        <Check className="h-3.5 w-3.5 stroke-[2.5]" />
      </span>
    </label>
  );
}
