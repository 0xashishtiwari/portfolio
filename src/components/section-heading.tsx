import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Compact section heading sitting on the dashed rule above each section. */
export default function SectionHeading({
  title,
  id,
  right,
  className,
}: {
  title: string;
  id?: string;
  right?: ReactNode;
  className?: string;
}) {
  return (
    <div className="flex items-baseline justify-between gap-4 px-6">
      <h2
        id={id}
        className={cn(
          "text-lg font-semibold tracking-tight text-foreground",
          className
        )}
      >
        {title}
      </h2>
      {right}
    </div>
  );
}
