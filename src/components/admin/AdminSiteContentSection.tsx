"use client";

import { useEffect, useState } from "react";
import { AdminCrudSection } from "@/components/admin/AdminCrudSection";
import { loadSiteTexts } from "@/lib/content";
import { saveAdminRecord } from "@/lib/adminCollections";
import { DEFAULT_HERO_SLIDES } from "@/data/home";
import { AGENCY_STRENGTHS } from "@/data/travel";
import { SITE_TEXT_GROUPS, type SiteTextGroupDef } from "@/lib/siteTexts";
import { SITE_IMAGE_SLOTS } from "@/lib/siteImages";

type ContentSectionKey =
  | "hero-slides"
  | "home-sections"
  | "strengths"
  | "about"
  | "packages"
  | "destinations"
  | "contact"
  | "footer";

const SECTION_TABS: { key: ContentSectionKey; label: string }[] = [
  { key: "hero-slides", label: "Home · Hero slides" },
  { key: "home-sections", label: "Home · Section headings" },
  { key: "strengths", label: "Home · Why travel cards" },
  { key: "about", label: "About page" },
  { key: "packages", label: "Packages page" },
  { key: "destinations", label: "Destinations page" },
  { key: "contact", label: "Contact page" },
  { key: "footer", label: "Footer" },
];

function SiteTextGroupEditor({
  group,
  liveMode,
}: {
  group: SiteTextGroupDef;
  liveMode: boolean;
}) {
  const defaults = Object.fromEntries(
    group.fields.map((field) => [field.key, field.defaultValue])
  );
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [draft, setDraft] = useState<Record<string, string>>(defaults);
  const [loading, setLoading] = useState(liveMode);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!liveMode) return;
    let cancelled = false;

    loadSiteTexts()
      .then((texts) => {
        if (cancelled) return;
        const next = Object.fromEntries(
          group.fields.map((field) => [
            field.key,
            texts[field.key]?.trim() ? texts[field.key] : field.defaultValue,
          ])
        );
        setValues(next);
        setDraft(next);
      })
      .catch(() => {
        if (!cancelled) {
          setError("Website text could not be loaded. Check Firestore rules.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [group.fields, liveMode]);

  async function handleSave() {
    if (!liveMode) return;
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await Promise.all(
        group.fields.map((field) => {
          const value = (draft[field.key] ?? "").trim();
          return saveAdminRecord(
            "siteTexts",
            field.key,
            {
              key: field.key,
              section: group.label,
              label: field.label,
              value,
            },
            false
          );
        })
      );
      setValues(draft);
      setEditing(false);
      setSaved(true);
    } catch {
      setError(
        "Could not save the text. Check that the siteTexts Firestore rule is published."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-sans text-base font-bold text-[#111827]">
            {group.label}
          </h2>
          <p className="mt-0.5 text-xs text-[#6b7280]">{group.description}</p>
        </div>
        <div className="flex gap-2">
          {editing ? (
            <>
              <button
                type="button"
                onClick={() => {
                  setDraft(values);
                  setEditing(false);
                  setError("");
                }}
                className="h-9 rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={saving || !liveMode}
                onClick={handleSave}
                className="h-9 rounded-[8px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white disabled:opacity-50"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={loading}
              onClick={() => {
                setDraft(values);
                setEditing(true);
                setSaved(false);
                setError("");
              }}
              className="h-9 rounded-[8px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white disabled:opacity-50"
            >
              Edit
            </button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="border-b border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-5 py-3 text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}

      {saved && (
        <p className="border-b border-[var(--color-success-border)] bg-[var(--color-success-bg)] px-5 py-3 text-sm text-[var(--color-success)]">
          Saved. The website has been updated.
        </p>
      )}

      {loading ? (
        <p className="p-6 text-sm text-[var(--color-muted)]">Loading text...</p>
      ) : editing ? (
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {group.fields.map((field) => (
            <label
              key={field.key}
              className={field.multiline ? "sm:col-span-2" : ""}
            >
              <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                {field.label}
              </span>
              {field.multiline ? (
                <textarea
                  rows={3}
                  value={draft[field.key] ?? ""}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      [field.key]: event.target.value,
                    }))
                  }
                  className="w-full rounded-[8px] border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text)]"
                />
              ) : (
                <input
                  type="text"
                  value={draft[field.key] ?? ""}
                  onChange={(event) =>
                    setDraft((current) => ({
                      ...current,
                      [field.key]: event.target.value,
                    }))
                  }
                  className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                />
              )}
              <span className="mt-1 block text-[11px] text-[var(--color-muted)]">
                Leave empty to use the default text.
              </span>
            </label>
          ))}
        </div>
      ) : (
        <dl className="divide-y divide-[var(--color-border)]">
          {group.fields.map((field) => (
            <div
              key={field.key}
              className="grid gap-1 px-5 py-3 sm:grid-cols-[220px_1fr] sm:gap-4"
            >
              <dt className="text-xs font-medium text-[var(--color-muted)]">
                {field.label}
              </dt>
              <dd className="whitespace-pre-wrap break-words text-sm text-[var(--color-text)]">
                {values[field.key]?.trim() || field.defaultValue}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export function AdminSiteContentSection({ liveMode }: { liveMode: boolean }) {
  const [active, setActive] = useState<ContentSectionKey>("hero-slides");
  const activeGroup = SITE_TEXT_GROUPS.find((group) => group.id === active);

  return (
    <div className="space-y-4">
      <div className="rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
        <p className="px-1 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-muted)]">
          Website content sections
        </p>
        <div className="flex flex-wrap gap-2">
          {SECTION_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={`rounded-[8px] border px-3 py-2 text-xs font-medium transition-colors ${
                active === tab.key
                  ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                  : "border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {active === "hero-slides" && (
        <AdminCrudSection
          key="hero-slides"
          collectionName="heroSlides"
          liveMode={liveMode}
          title="Hero slides"
          description="Slides shown in the full-screen homepage carousel. Add, view, edit, or remove slides."
          primaryLabel="Slide"
          previewRecords={DEFAULT_HERO_SLIDES.map((slide) => ({
            id: slide.id,
            heading: slide.heading,
            label: slide.label,
            status: "Published",
            image: slide.image,
            description: slide.description,
            quote: slide.quote ?? "",
            imageAlt: slide.imageAlt,
            imageKey: slide.imageKey ?? "",
            order: slide.order,
          }))}
          fields={[
            { name: "heading", label: "Heading", required: true, wide: true },
            { name: "label", label: "Eyebrow label", placeholder: "KERALA · BACKWATERS & PALMS" },
            { name: "status", label: "Show on website", type: "select", required: true, options: ["Published", "Draft"] },
            {
              name: "image",
              label: "Slide image",
              type: "image",
              required: true,
              wide: true,
              help: "Upload the slide image from your device. Wide landscape photos (1920×1080) look best.",
            },
            { name: "description", label: "Description", type: "textarea", required: true, wide: true },
            {
              name: "quote",
              label: "Travel-note quote",
              type: "textarea",
              wide: true,
              placeholder: "Some sunsets you don't photograph. You simply sit inside them.",
              help: "Short editorial line shown in the glass quote card beside the headline on desktop and below the description on mobile.",
            },
            { name: "imageAlt", label: "Image alt text" },
            {
              name: "imageKey",
              label: "Site Images override (optional)",
              type: "select",
              placeholder: "No website image override",
              options: SITE_IMAGE_SLOTS.map((slot) => ({
                label: `${slot.label} (${slot.key})`,
                value: slot.key,
              })),
              help: "When set, the matching image from the Site Images tab replaces the uploaded slide image.",
            },
            { name: "order", label: "Display order", type: "number" },
          ]}
        />
      )}

      {active === "strengths" && (
        <AdminCrudSection
          key="strengths"
          collectionName="strengths"
          liveMode={liveMode}
          title="Why travel cards"
          description="Cards shown in the homepage “Why travel with us” section and the About page service approach."
          primaryLabel="Card"
          previewRecords={AGENCY_STRENGTHS.map((item, index) => ({
            id: `preview-${index + 1}`,
            title: item.title,
            status: "Published",
            order: index + 1,
            description: item.description,
          }))}
          fields={[
            { name: "title", label: "Title", required: true, wide: true },
            { name: "status", label: "Show on website", type: "select", required: true, options: ["Published", "Draft"] },
            { name: "order", label: "Display order", type: "number" },
            { name: "description", label: "Description", type: "textarea", required: true, wide: true },
          ]}
        />
      )}

      {activeGroup && (
        <SiteTextGroupEditor
          key={activeGroup.id}
          group={activeGroup}
          liveMode={liveMode}
        />
      )}
    </div>
  );
}
