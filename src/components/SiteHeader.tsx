"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PrimaryButton } from "./Buttons";

const NAV_LINKS = [
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

interface SiteHeaderProps {
  overlay?: boolean;
}

export function SiteHeader({ overlay = false }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!overlay) return;

    function onScroll() {
      setScrolled(window.scrollY > 36);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [overlay]);

  const isTransparent = overlay && !scrolled && !menuOpen;

  const headerClass = overlay
    ? `fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        isTransparent
          ? "bg-gradient-to-b from-black/35 to-transparent text-white"
          : "border-b border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]"
      }`
    : "border-b border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)]";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-18 w-full max-w-[var(--content-width)] items-center justify-between px-5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={`flex items-center gap-2.5 ${
            isTransparent ? "text-white" : "text-[var(--color-text)]"
          }`}
          onClick={() => setMenuOpen(false)}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-primary)] font-[family-name:var(--font-serif)] text-xl italic text-white">
            BL
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-[family-name:var(--font-serif)] text-lg tracking-tight">
              Black List
            </span>
            <span
              className={`text-xs uppercase tracking-[0.14em] ${
                isTransparent ? "text-white/80" : "text-[var(--color-muted)]"
              }`}
            >
              Travel Hub
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[15px] font-medium transition-colors ${
                isTransparent
                  ? "text-white/95 hover:text-white"
                  : "text-[var(--color-text)] hover:text-[var(--color-primary)]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <Link
            href="/auth/sign-in"
            className={`text-sm font-medium transition-colors ${
              isTransparent
                ? "text-white/90 hover:text-white"
                : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            Sign in
          </Link>
          <PrimaryButton href="/contact" className="px-4 py-2 text-sm">
            Talk to us
          </PrimaryButton>
        </div>

        <button
          type="button"
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-control)] border px-3 text-sm font-medium md:hidden ${
            isTransparent
              ? "border-white/40 bg-black/25 text-white"
              : "border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text)]"
          }`}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-[var(--color-text)] md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 text-base font-medium text-[var(--color-text)] hover:bg-[var(--color-soft-accent)]"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/auth/sign-in"
              className="flex min-h-[44px] items-center rounded-[var(--radius-control)] px-3 text-base font-medium text-[var(--color-muted)] hover:bg-[var(--color-soft-accent)]"
              onClick={() => setMenuOpen(false)}
            >
              Sign in / My Enquiries
            </Link>
          </nav>
          <div className="mt-3 border-t border-[var(--color-border)] pt-3">
            <PrimaryButton
              href="/contact"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Talk to us
            </PrimaryButton>
          </div>
        </div>
      )}
    </header>
  );
}
