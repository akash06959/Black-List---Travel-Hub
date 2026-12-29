"use client";

import { AGENCY_INFO } from "@/data/travel";
import { useSiteContent } from "@/components/SiteContentProvider";

export function HomeQuotesSection() {
  const { quotes } = useSiteContent();
  const visible = quotes.filter((item) => item.quote.trim().length > 0);
  const items =
    visible.length > 0
      ? visible
      : [
          {
            id: "fallback",
            quote: AGENCY_INFO.tagline,
            author: "Thekkady Road · Kumily · Kerala",
            order: 1,
          },
        ];

  if (items.length === 1) {
    const only = items[0];
    return (
      <section id="quote" className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-6 md:py-36 lg:px-8">
          <span aria-hidden="true" className="mx-auto block h-px w-14 bg-[var(--color-accent)]" />
          <blockquote className="mt-10 font-[family-name:var(--font-serif)] text-[30px] font-normal leading-[1.25] text-[var(--color-text)] md:text-[48px]">
            “{only.quote}”
          </blockquote>
          {only.author && (
            <p className="mt-9 text-[10px] font-medium uppercase tracking-[0.26em] text-[var(--color-muted)]">
              {only.author}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section id="quote" className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="text-center">
          <span aria-hidden="true" className="mx-auto block h-px w-14 bg-[var(--color-accent)]" />
          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--color-accent)]">
            In their words
          </p>
          <h2 className="mt-3 text-[32px] font-normal leading-[1.1] text-[var(--color-text)] md:text-[42px]">
            Notes from our travellers
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {items.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-background)] p-8"
            >
              <blockquote className="font-[family-name:var(--font-serif)] text-[24px] font-normal leading-[1.35] text-[var(--color-text)] md:text-[28px]">
                “{item.quote}”
              </blockquote>
              {item.author && (
                <figcaption className="mt-7 border-t border-[var(--color-border)] pt-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-muted)]">
                  {item.author}
                </figcaption>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
