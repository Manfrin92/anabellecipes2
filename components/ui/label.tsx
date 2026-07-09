import * as React from "react";

import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={cn(
        "text-sm font-semibold uppercase tracking-wide text-(--on-surface)",
        className,
      )}
      {...props}
    />
  );
}

export { Label };
