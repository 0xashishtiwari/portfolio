import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Plain section heading — bold text, nothing else.
 * No rules, labels, or ornaments; hierarchy comes from type alone.
 */
export default function SectionHeading({
  title,
  right,
  className,
}: {
  title: string;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <h2
        className={cn(
          "text-[clamp(1.375rem,1rem+1.5vw,1.5625rem)] font-bold leading-[1.2] tracking-tight text-foreground",
          className
        )}
      >
        {title}
      </h2>
      {right}
    </div>
  );
}
