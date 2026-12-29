import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`.trim()}>
      <div className="max-w-2xl">
        {eyebrow && (
          <div className="mb-5 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
              {eyebrow}
            </p>
          </div>
        )}
        <h2 className="text-[34px] font-normal leading-[1.08] text-[var(--color-text)] md:text-[48px]">
          {title}
        </h2>
        {description && (
          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-[var(--color-muted)] md:text-base">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
