import * as React from "react";

import { cn } from "@/lib/utils";

function Card({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[rgba(139,114,99,0.35)] bg-white shadow-[0_4px_12px_rgba(245,124,0,0.08)]",
        className,
      )}
      {...props}
    />
  );
}

export { Card };
