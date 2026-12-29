"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";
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
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!auth) return;
    return onAuthStateChanged(auth, (user) => setSignedIn(Boolean(user)));
  }, []);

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
    ? `fixed top-0 left-0 right-0 z-40 transition-colors duration-500 ${
        isTransparent
          ? "bg-gradient-to-b from-black/45 via-black/10 to-transparent text-white"
          : "border-b border-[var(--color-border)] bg-[var(--color-background)]/95 text-[var(--color-text)] backdrop-blur-md"
      }`
    : "border-b border-[var(--color-border)] bg-[var(--color-background)]/95 text-[var(--color-text)] backdrop-blur-md";

  return (
    <header className={headerClass}>
      <div className="mx-auto flex h-20 w-full max-w-[var(--content-width)] items-center justify-between px-5 sm:px-6 md:grid md:grid-cols-3 lg:px-8">
        <Link
          href="/"
          aria-label="Black List Travel Hub — home"
          className="flex items-center md:justify-self-start"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={
              isTransparent
                ? "/images/logo/black-list-logo.png"
                : "/images/logo/black-list-logo-outline.png"
            }
            alt="Black List Travel Hub"
            width={640}
            height={320}
            priority
            className="h-10 w-auto rounded-[4px] sm:h-11"
          />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex md:justify-self-center">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                isTransparent
                  ? "text-white/85 hover:text-white"
                  : "text-[var(--color-text)] hover:text-[var(--color-accent)]"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100 ${
                  isTransparent ? "bg-white" : "bg-[var(--color-accent)]"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex md:justify-self-end">
          <Link
            href={signedIn ? "/profile" : "/auth/sign-in"}
            className={`text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
              isTransparent
                ? "text-white/75 hover:text-white"
                : "text-[var(--color-muted)] hover:text-[var(--color-accent)]"
            }`}
          >
            {signedIn ? "My profile" : "Sign in"}
          </Link>
          {isTransparent ? (
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center border border-white/60 px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[var(--color-primary)]"
            >
              Talk to us
            </Link>
          ) : (
            <PrimaryButton href="/contact" className="border-[var(--color-accent-soft)]">
              Talk to us
            </PrimaryButton>
          )}
        </div>

        <button
          type="button"
          className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[var(--radius-control)] border px-3 text-[10px] font-semibold uppercase tracking-[0.18em] md:hidden ${
            isTransparent
              ? "border-white/40 bg-black/25 text-white"
              : "border-[var(--color-border)] bg-transparent text-[var(--color-text)]"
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
          className="border-t border-[var(--color-border)] bg-[var(--color-background)] px-5 pb-6 pt-4 text-[var(--color-text)] md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex min-h-[52px] items-center border-b border-[var(--color-border)] font-[family-name:var(--font-serif)] text-[24px] font-normal text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={signedIn ? "/profile" : "/auth/sign-in"}
              className="flex min-h-[52px] items-center font-[family-name:var(--font-serif)] text-[24px] font-normal text-[var(--color-muted)] transition-colors hover:text-[var(--color-accent)]"
              onClick={() => setMenuOpen(false)}
            >
              {signedIn ? "My profile" : "Sign in / My Enquiries"}
            </Link>
          </nav>
          <div className="mt-5">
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
