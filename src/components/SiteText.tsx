"use client";

import { useSiteText } from "@/components/SiteContentProvider";

interface SiteTextProps {
  k: string;
  fallback: string;
  className?: string;
}

/**
 * Renders admin-editable website text. Kept as an inline span so it can sit
 * inside headings, paragraphs, and list items without changing markup validity.
 */
export function SiteText({ k, fallback, className }: SiteTextProps) {
  const value = useSiteText(k, fallback);
  return <span className={className}>{value}</span>;
}
