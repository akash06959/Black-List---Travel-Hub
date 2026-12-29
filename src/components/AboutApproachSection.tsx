"use client";

import { useSiteContent, useSiteText } from "@/components/SiteContentProvider";

export function AboutApproachSection() {
  const { strengths } = useSiteContent();

  return (
    <section className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-px w-8 bg-[var(--color-accent)]" />
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            {useSiteText("about.approach.eyebrow", "How we work")}
          </p>
        </div>
        <h2 className="mt-4 text-[34px] font-normal leading-[1.1] text-[var(--color-text)] md:text-[42px]">
          {useSiteText("about.approach.heading", "Our service approach")}
        </h2>
      </div>

      <div className="mt-14 grid gap-px border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-3">
        {strengths.map((item, index) => (
          <div key={item.id} className="bg-[var(--color-surface)] p-9 md:p-10">
            <span className="font-[family-name:var(--font-serif)] text-[15px] tracking-[0.1em] text-[var(--color-accent-soft)]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-4 text-[24px] font-normal leading-[1.2] text-[var(--color-text)]">
              {item.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.75] text-[var(--color-muted)]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
