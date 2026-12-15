interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLES: Record<string, string> = {
  New: "border-[var(--color-badge-new-border)] bg-[var(--color-soft-accent)] text-[var(--color-primary)]",
  "In Discussion": "border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] text-[var(--color-warning)]",
  Quoted: "border-[var(--color-info-border)] bg-[var(--color-info-bg)] text-[var(--color-info)]",
  Confirmed: "border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]",
  Paid: "border-[var(--color-success-border)] bg-[var(--color-success-bg)] text-[var(--color-success)]",
  Partial: "border-[var(--color-warning-border)] bg-[var(--color-warning-bg)] text-[var(--color-warning)]",
  Pending: "border-[var(--color-badge-neutral-border)] bg-[var(--color-background)] text-[var(--color-muted)]",
  Closed: "border-[var(--color-badge-neutral-border)] bg-[var(--color-background)] text-[var(--color-muted)]",
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const style =
    STATUS_STYLES[status] ??
    "border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-text)]";

  return (
    <span
      className={`inline-flex items-center rounded-[var(--radius-control)] border px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] ${style}`}
    >
      {status}
    </span>
  );
}
