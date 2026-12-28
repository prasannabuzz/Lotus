"use client";

import NextLink from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { conceptPattern } from "@/lib/designs";

/** The "/concept-N" prefix while a layout concept is being previewed, otherwise "". */
export function useConceptPrefix() {
  return usePathname().match(conceptPattern)?.[0] ?? "";
}

/** Pathname without the preview prefix. */
export function useSitePath() {
  return usePathname().replace(conceptPattern, "") || "/";
}

export const withPrefix = (prefix: string, href: string) =>
  prefix && href.startsWith("/") && !href.startsWith("/designs") && !conceptPattern.test(href)
    ? `${prefix}${href === "/" ? "" : href}`
    : href;

/**
 * Drop-in replacement for next/link. Inside a concept preview it keeps
 * internal links within that concept, so the whole site can be browsed in it.
 */
export default function Link({ href, ...rest }: ComponentProps<typeof NextLink>) {
  const prefix = useConceptPrefix();
  return <NextLink href={typeof href === "string" ? withPrefix(prefix, href) : href} {...rest} />;
}
