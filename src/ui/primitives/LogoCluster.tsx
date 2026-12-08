import type { ReactNode } from "react";
import { cn } from "../cn";

interface LogoClusterProps {
  items: ReadonlyArray<{ id: string; label: string; mark: ReactNode }>;
  className?: string;
}

/** A small overlapping cluster of round marks (the "Works with" columns). */
export function LogoCluster({ items, className }: LogoClusterProps): ReactNode {
  return (
    <ul className={cn("flex items-center", className)}>
      {items.map((item, i) => (
        <li
          key={item.id}
          title={item.label}
          className="relative inline-flex size-11 items-center justify-center hari-liquid rounded-inner text-ink outline-4 outline-pearl [&:not(:first-child)]:-ml-2.5"
          style={{ zIndex: items.length - i }}
        >
          <span className="sr-only">{item.label}</span>
          <span aria-hidden className="inline-flex [&>svg]:size-5">
            {item.mark}
          </span>
        </li>
      ))}
    </ul>
  );
}
