"use client";

import { SectionHeading } from "@/components/SectionHeading";
import { useSiteContent, useSiteText } from "@/components/SiteContentProvider";

export function HomeWhySection() {
  const { strengths } = useSiteContent();

  return (
    <section id="why" className="border-b border-[var(--color-border)] bg-[var(--color-section-sage)]">
      <div className="mx-auto max-w-[var(--content-width)] px-5 py-20 sm:px-6 md:py-32 lg:px-8">
        <SectionHeading
          eyebrow={useSiteText("home.why.eyebrow", "Why travel with us")}
          title={useSiteText(
            "home.why.title",
            "Straightforward planning from first message to return"
          )}
        />

        <div className="mt-16 grid gap-x-16 gap-y-14 md:grid-cols-3">
          {strengths.map((item, idx) => (
            <div key={item.id} className="border-t border-[var(--color-accent-soft)] pt-8">
              <p className="font-[family-name:var(--font-serif)] text-[44px] leading-none text-[var(--color-accent)]">
                0{idx + 1}
              </p>
              <h3 className="mt-6 text-[27px] font-normal leading-snug text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.8] text-[var(--color-muted)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
