import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface BaseButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  external?: boolean;
}

type ButtonElementProps = BaseButtonProps & ButtonHTMLAttributes<HTMLButtonElement>;

const primaryStyles =
  "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-primary)] bg-[var(--color-primary)] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:border-[var(--color-primary-hover)] hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50";

const secondaryStyles =
  "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-transparent px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-text)] transition-colors duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] disabled:cursor-not-allowed disabled:opacity-50";

export function PrimaryButton({
  children,
  href,
  className = "",
  external = false,
  type = "button",
  onClick,
  ...rest
}: ButtonElementProps) {
  const classes = `${primaryStyles} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  children,
  href,
  className = "",
  external = false,
  type = "button",
  onClick,
  ...rest
}: ButtonElementProps) {
  const classes = `${secondaryStyles} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={classes}
          onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        >
          {children}
        </a>
      );
    }
    return (
      <Link
        href={href}
        className={classes}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
