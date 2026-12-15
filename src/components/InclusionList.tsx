interface InclusionListProps {
  inclusions: string[];
  exclusions: string[];
}

export function InclusionList({ inclusions, exclusions }: InclusionListProps) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-9">
        <h3 className="text-[24px] font-normal text-[var(--color-text)]">What’s included</h3>
        <ul className="mt-6 space-y-3.5 text-[15px] text-[var(--color-text)]">
          {inclusions.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-px w-3 shrink-0 bg-[var(--color-accent)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-8 md:p-9">
        <h3 className="text-[24px] font-normal text-[var(--color-text)]">What’s excluded</h3>
        <ul className="mt-6 space-y-3.5 text-[15px] text-[var(--color-muted)]">
          {exclusions.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-2.5 h-px w-3 shrink-0 bg-[var(--color-border)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
