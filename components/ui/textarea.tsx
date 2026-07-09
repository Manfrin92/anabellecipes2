import * as React from "react";

import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-24 w-full rounded-xl border border-(--outline) bg-white px-4 py-3 text-base text-(--on-surface) shadow-[0_4px_12px_rgba(245,124,0,0.08)] outline-none transition-all placeholder:text-(--on-surface-variant) focus:border-(--primary-container) focus:ring-2 focus:ring-[rgba(245,124,0,0.2)]",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
