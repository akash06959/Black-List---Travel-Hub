interface InclusionListProps {
  inclusions: string[];
  exclusions: string[];
}

export function InclusionList({ inclusions, exclusions }: InclusionListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h3 className="text-xl text-[var(--color-text)]">What’s included</h3>
        <ul className="mt-4 space-y-2.5 text-[15px] text-[var(--color-text)]">
          {inclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-primary)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h3 className="text-xl text-[var(--color-text)]">What’s excluded</h3>
        <ul className="mt-4 space-y-2.5 text-[15px] text-[var(--color-muted)]">
          {exclusions.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-[var(--color-border)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
