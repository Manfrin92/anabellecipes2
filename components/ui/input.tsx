import * as React from "react";

import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-xl border border-(--outline) bg-white px-4 py-2 text-base text-(--on-surface) shadow-[0_4px_12px_rgba(245,124,0,0.08)] outline-none transition-all placeholder:text-(--on-surface-variant) focus:border-(--primary-container) focus:ring-2 focus:ring-[rgba(245,124,0,0.2)]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
