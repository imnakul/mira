import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "../cn";

interface HariEmblemProps {
  size?: number;
  priority?: boolean;
  className?: string;
}

/** Hari's peacock-feather emblem (brand asset). */
export function HariEmblem({ size = 32, priority = false, className }: HariEmblemProps): ReactNode {
  return (
    <Image
      src="/brand/hari-logo.png"
      alt="Hari"
      width={size}
      height={size}
      priority={priority}
      className={cn("hari-sheen-ring shrink-0 object-contain", className)}
    />
  );
}
