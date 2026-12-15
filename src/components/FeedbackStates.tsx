import type { ReactNode } from "react";

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center"
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-muted)]">
        {message}
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] px-8 py-12 text-center">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
        Nothing here yet
      </p>
      <h3 className="mx-auto mt-3 max-w-md text-[26px] font-normal leading-[1.2] text-[var(--color-text)]">
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-[1.75] text-[var(--color-muted)]">
        {description}
      </p>
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  description,
  action,
}: {
  title?: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className="rounded-[var(--radius-card)] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] p-6 text-left"
    >
      <h3 className="text-[20px] font-normal leading-tight text-[var(--color-error-dark)]">{title}</h3>
      <p className="mt-2 text-sm leading-[1.7] text-[var(--color-error-dark)]">{description}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
