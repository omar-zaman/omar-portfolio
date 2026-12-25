"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** Leaves its children out on the homepage and shows them everywhere else. */
export function HideOnHome({ children }: { children: ReactNode }) {
  return usePathname() === "/" ? null : children;
}
