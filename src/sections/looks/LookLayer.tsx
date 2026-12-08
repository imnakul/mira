"use client";

import type { ReactNode } from "react";
import { NumbersTray } from "../NumbersTray";
import { useVariants } from "../variants/useVariant";
import { SideRail } from "./SideRail";

/** The page-wide look: the page is a Hari window, with Hari's sidebar as the navigation. */
export function LookLayer(): ReactNode {
  return <SideRail />;
}

/** The numbers tray, shown before the download band when bento=tray. */
export function TrayNumbers(): ReactNode {
  const { bento } = useVariants();
  return bento === "tray" ? <NumbersTray /> : null;
}
