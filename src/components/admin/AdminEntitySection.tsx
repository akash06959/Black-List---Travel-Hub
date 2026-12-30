"use client";

import { useEffect, useState, type FormEvent } from "react";
import { EmptyState } from "@/components/FeedbackStates";
import {
  AdminGalleryField,
  AdminImageField,
} from "@/components/admin/AdminImageFields";
import {
  deleteAdminRecord,
  loadCollectionRecords,
  saveAdminRecord,
  type AdminCollectionRecord,
} from "@/lib/adminCollections";
import { slugify } from "@/lib/links";

export type AdminEntityFieldType =
  | "text"
  | "number"
  | "date"
  | "textarea"
  | "select"
  | "lines"
  | "itinerary"
  | "image"
  | "gallery"
  | "boolean";

export interface AdminEntityFieldOption {
  label: string;
  value: string;
  /** Values applied to other fields when this option is selected. */
  autofill?: Record<string, string>;
}

export interface AdminEntityFieldAutoFill {
  /** Field names that trigger recalculation when changed. */
  from: string[];
  compute: (values: Record<string, string>) => string;
  /** Recalculate while editing an existing record (default true). */
  onEdit?: boolean;
}

export interface AdminEntityField {
  name: string;
  label: string;
  type?: AdminEntityFieldType;
  options?: Array<string | AdminEntityFieldOption>;
  required?: boolean;
  wide?: boolean;
  help?: string;
  placeholder?: string;
  /** Suggested values for text inputs (shown as a dropdown list). */
  suggestions?: string[];
  /** Recalculate this field from other fields until the user edits it manually. */
  autoFill?: AdminEntityFieldAutoFill;
}

function fieldOptions(field: AdminEntityField): AdminEntityFieldOption[] {
  return (field.options ?? []).map((option) =>
    typeof option === "string" ? { label: option, value: option } : option
  );
}

interface AdminEntitySectionProps {
  collectionName: string;
  title: string;
  description: string;
  primaryLabel: string;
  idField: string;
  fields: AdminEntityField[];
  seedRecords: AdminCollectionRecord[];
  listColumns: string[];
  liveMode: boolean;
}

function initialValue(field: AdminEntityField, record: AdminCollectionRecord | null): string {
  if (!record) {
    if (field.type === "boolean") return "false";
    if (field.type === "select") {
      return field.placeholder ? "" : fieldOptions(field)[0]?.value ?? "";
    }
    return "";
  }
  const raw = record[field.name];

  if (field.type === "lines") {
    return Array.isArray(raw) ? raw.map(String).join("\n") : "";
  }
  if (field.type === "itinerary") {
    if (!Array.isArray(raw)) return "";
    return raw
      .map((day) => {
        if (!day || typeof day !== "object") return "";
        const entry = day as Record<string, unknown>;
        return `${entry.day ?? ""} | ${entry.title ?? ""} | ${entry.description ?? ""}`;
      })
      .join("\n");
  }
  if (field.type === "gallery") {
    if (!Array.isArray(raw)) return "";
    return raw
      .map((image) => {
        if (!image || typeof image !== "object") return "";
        const entry = image as Record<string, unknown>;
        return `${entry.src ?? entry.url ?? ""} | ${entry.alt ?? ""}`;
      })
      .join("\n");
  }
  if (field.type === "boolean") {
    return raw === true || raw === "true" ? "true" : "false";
  }
  if (field.type === "select") {
    return typeof raw === "string" && raw ? raw : field.placeholder ? "" : fieldOptions(field)[0]?.value ?? "";
  }
  return typeof raw === "string" || typeof raw === "number" ? String(raw) : "";
}

function parseValue(field: AdminEntityField, value: string): unknown {
  switch (field.type) {
    case "number": {
      const parsed = Number(value);
      return value.trim() && Number.isFinite(parsed) ? parsed : 0;
    }
    case "lines":
      return value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean);
    case "gallery":
      return value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line) => {
          const [src, ...altParts] = line.split("|");
          return { src: src.trim(), alt: altParts.join("|").trim() };
        })
        .filter((image) => image.src.length > 0);
    case "itinerary":
      return value
        .split("\n")
        .map((line) => line.trim())
        .filter(Boolean)
        .map((line, index) => {
          const [dayPart, titlePart, ...descriptionParts] = line.split("|");
          const parsedDay = Number(dayPart);
          return {
            day: Number.isFinite(parsedDay) && parsedDay > 0 ? parsedDay : index + 1,
            title: (titlePart ?? "").trim(),
            description: descriptionParts.join("|").trim(),
          };
        });
    case "boolean":
      return value === "true";
    default:
      return value.trim();
  }
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value)) return `${value.length} item${value.length === 1 ? "" : "s"}`;
  if (typeof value === "object") return "—";
  return String(value);
}

export function AdminEntitySection({
  collectionName,
  title,
  description,
  primaryLabel,
  idField,
  fields,
  seedRecords,
  listColumns,
  liveMode,
}: AdminEntitySectionProps) {
  const [records, setRecords] = useState<AdminCollectionRecord[]>(seedRecords);
  const [loading, setLoading] = useState(liveMode);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<AdminCollectionRecord | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [manualFields, setManualFields] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  function openForm(record: AdminCollectionRecord | null) {
    const next: Record<string, string> = {};
    for (const field of fields) {
      next[field.name] = initialValue(field, record);
    }
    setEditing(record);
    setError("");
    setFormValues(next);
    setManualFields([]);
    setFormOpen(true);
  }

  function handleFieldChange(fieldName: string, value: string) {
    const changed = fields.find((field) => field.name === fieldName);
    const nextManual =
      changed?.autoFill && !manualFields.includes(fieldName)
        ? [...manualFields, fieldName]
        : manualFields;
    if (nextManual !== manualFields) setManualFields(nextManual);

    setFormValues((current) => {
      const next = { ...current, [fieldName]: value };
      const selected = changed
        ? fieldOptions(changed).find((option) => option.value === value)
        : undefined;
      if (selected?.autofill) Object.assign(next, selected.autofill);

      for (const target of fields) {
        if (!target.autoFill || target.name === fieldName) continue;
        if (!target.autoFill.from.includes(fieldName)) continue;
        if (editing && target.autoFill.onEdit === false) continue;
        if (nextManual.includes(target.name)) continue;
        next[target.name] = target.autoFill.compute(next);
      }
      return next;
    });
  }

  async function refresh() {
    if (!liveMode) return;
    setLoading(true);
    setError("");
    try {
      const remote = await loadCollectionRecords(collectionName);
      const merged = new Map<string, AdminCollectionRecord>();
      for (const seed of seedRecords) {
        merged.set(String(seed[idField] ?? seed.id), seed);
      }
      for (const record of remote) {
        const key = String(record[idField] ?? record.id);
        if (record.deleted === true) {
          merged.delete(key);
          continue;
        }
        merged.set(key, { ...(merged.get(key) ?? {}), ...record, id: record.id });
      }
      setRecords([...merged.values()]);
    } catch {
      setError(
        "Records could not be loaded. Check that Firestore is configured and your account is an active administrator."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!liveMode) {
      return;
    }

    let cancelled = false;
    loadCollectionRecords(collectionName)
      .then((remote) => {
        if (cancelled) return;
        const merged = new Map<string, AdminCollectionRecord>();
        for (const seed of seedRecords) {
          merged.set(String(seed[idField] ?? seed.id), seed);
        }
        for (const record of remote) {
          const key = String(record[idField] ?? record.id);
          if (record.deleted === true) {
            merged.delete(key);
            continue;
          }
          merged.set(key, { ...(merged.get(key) ?? {}), ...record, id: record.id });
        }
        setRecords([...merged.values()]);
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            "Records could not be loaded. Check that Firestore is configured and your account is an active administrator."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // Seed records are static module data and do not change at runtime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collectionName, idField, liveMode]);

  const visibleRecords = (liveMode ? records : seedRecords).filter((record) =>
    JSON.stringify(record).toLowerCase().includes(search.trim().toLowerCase())
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values: Record<string, unknown> = {};
    for (const field of fields) {
      values[field.name] = parseValue(field, String(form.get(field.name) ?? ""));
    }

    const typedId = String(values[idField] ?? "").trim();
    const generatedId = typedId || slugify(String(values.name ?? ""));
    const docId = editing?.id ?? generatedId;

    if (!docId) {
      setError("Enter an identifier or name before saving.");
      return;
    }
    if (!typedId && !editing) values[idField] = generatedId;

    const requiredMissing = fields.find(
      (field) =>
        field.required &&
        field.name !== idField &&
        !String(form.get(field.name) ?? "").trim()
    );
    if (requiredMissing) {
      setError(`${requiredMissing.label} is required.`);
      return;
    }

    if (
      !editing &&
      records.some((record) => String(record[idField] ?? record.id) === docId)
    ) {
      setError(
        `A ${primaryLabel.toLowerCase()} with this ${idField} already exists. Edit it from the list instead.`
      );
      return;
    }

    // Explicitly clear a previous delete tombstone so a recreated record is visible.
    values.deleted = false;

    setSaving(true);
    setError("");
    try {
      await saveAdminRecord(collectionName, docId, values, !editing);
      setEditing(null);
      setFormOpen(false);
      await refresh();
    } catch {
      setError(
        "The record could not be saved. Confirm your administrator account is active and Firestore rules are deployed."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record: AdminCollectionRecord) {
    if (!window.confirm(`Delete this ${primaryLabel.toLowerCase()}? This cannot be undone.`)) {
      return;
    }
    setSaving(true);
    setError("");
    try {
      const isSeed = seedRecords.some(
        (seed) => String(seed[idField] ?? seed.id) === record.id
      );
      if (isSeed) {
        await saveAdminRecord(collectionName, record.id, { deleted: true }, false);
      } else {
        await deleteAdminRecord(collectionName, record.id);
      }
      await refresh();
    } catch {
      setError("The record could not be deleted.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-sans text-base font-bold text-[#111827]">{title}</h2>
          <p className="mt-0.5 text-xs text-[#6b7280]">{description}</p>
        </div>
        <div className="flex gap-2">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search"
            className="h-9 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)] sm:w-44"
          />
          <button
            type="button"
            disabled={!liveMode}
            onClick={() => {
              openForm(null);
            }}
            className="h-9 whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            + {primaryLabel}
          </button>
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="border-b border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-5 py-3 text-sm text-[var(--color-error)]"
        >
          {error}
        </p>
      )}

      {loading ? (
        <p className="p-6 text-sm text-[var(--color-muted)]">Loading records...</p>
      ) : visibleRecords.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title={`No ${title.toLowerCase()} yet`}
            description="Add the first record or adjust your search."
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft-accent)] text-[11px] uppercase tracking-[0.04em] text-[var(--color-muted)]">
              <tr>
                {listColumns.slice(0, 5).map((column) => {
                  const field = fields.find((item) => item.name === column);
                  return (
                    <th key={column} className="px-5 py-3 font-medium">
                      {field?.label ?? column}
                    </th>
                  );
                })}
                {liveMode && (
                  <th className="px-5 py-3 text-right font-medium">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {visibleRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[var(--color-background)]">
                  {listColumns.slice(0, 5).map((column, index) => (
                    <td
                      key={column}
                      className={`px-5 py-3 ${
                        index === 0
                          ? "font-medium text-[var(--color-text)]"
                          : "text-[var(--color-muted)]"
                      }`}
                    >
                      {formatCell(record[column])}
                    </td>
                  ))}
                  {liveMode && (
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => {
                          openForm(record);
                        }}
                        className="mr-3 text-xs font-semibold text-[var(--color-primary)]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => handleDelete(record)}
                        className="text-xs font-semibold text-[var(--color-error)]"
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {formOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-5">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-t-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:rounded-[14px]">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-xl font-bold text-[var(--color-text)]">
                {editing ? "Edit" : "Create"} {primaryLabel}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setEditing(null);
                  setError("");
                }}
                className="grid h-8 w-8 place-items-center rounded-full border text-sm text-[var(--color-muted)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form
              key={editing?.id ?? "new-record"}
              onSubmit={handleSubmit}
              className="mt-5 grid gap-4 sm:grid-cols-2"
            >
              {fields.map((field) => {
                const initial = initialValue(field, editing);
                const value = formValues[field.name] ?? initial;
                const isTextarea =
                  field.type === "textarea" ||
                  field.type === "lines" ||
                  field.type === "itinerary";
                const isCustomUpload =
                  field.type === "image" || field.type === "gallery";
                const options =
                  field.type === "boolean"
                    ? [
                        { label: "Yes", value: "true" },
                        { label: "No", value: "false" },
                      ]
                    : fieldOptions(field);
                const spanClass =
                  field.wide || isTextarea || isCustomUpload
                    ? "sm:col-span-2"
                    : "";

                if (isCustomUpload) {
                  return (
                    <div key={field.name} className={spanClass}>
                      <span className="mb-1.5 block text-xs font-medium text-[var(--color-muted)]">
                        {field.label}
                        {field.required ? " *" : ""}
                      </span>

                      {field.type === "image" ? (
                        <AdminImageField
                          name={field.name}
                          defaultValue={initial}
                          folder={collectionName}
                          disabled={saving}
                        />
                      ) : (
                        <AdminGalleryField
                          name={field.name}
                          defaultValue={initial}
                          folder={`${collectionName}-gallery`}
                          disabled={saving}
                        />
                      )}

                      {field.help && (
                        <span className="mt-1.5 block text-[11px] leading-relaxed text-[var(--color-muted)]">
                          {field.help}
                        </span>
                      )}
                    </div>
                  );
                }

                return (
                  <label key={field.name} className={spanClass}>
                    <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                      {field.label}
                      {field.required ? " *" : ""}
                    </span>

                    {isTextarea ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        value={value}
                        onChange={(event) => handleFieldChange(field.name, event.target.value)}
                        rows={field.type === "itinerary" ? 6 : 4}
                        placeholder={field.placeholder}
                        className="w-full rounded-[8px] border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text)]"
                      />
                    ) : field.type === "select" || field.type === "boolean" ? (
                      <select
                        name={field.name}
                        required={field.required}
                        value={value}
                        onChange={(event) => handleFieldChange(field.name, event.target.value)}
                        className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                      >
                        {field.type === "select" && field.placeholder && (
                          <option value="">{field.placeholder}</option>
                        )}
                        {value && !options.some((option) => option.value === value) && (
                          <option value={value}>{value}</option>
                        )}
                        {options.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <>
                        <input
                          type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
                          name={field.name}
                          required={field.required}
                          value={value}
                          onChange={(event) => handleFieldChange(field.name, event.target.value)}
                          placeholder={field.placeholder}
                          list={
                            field.suggestions?.length
                              ? `${collectionName}-${field.name}-suggestions`
                              : undefined
                          }
                          readOnly={Boolean(editing) && field.name === idField}
                          className={`h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)] ${
                            editing && field.name === idField ? "bg-[var(--color-soft-accent)]" : ""
                          }`}
                        />
                        {field.suggestions?.length ? (
                          <datalist id={`${collectionName}-${field.name}-suggestions`}>
                            {field.suggestions.map((suggestion) => (
                              <option key={suggestion} value={suggestion} />
                            ))}
                          </datalist>
                        ) : null}
                      </>
                    )}

                    {field.help && (
                      <span className="mt-1 block text-[11px] leading-relaxed text-[var(--color-muted)]">
                        {field.help}
                      </span>
                    )}
                  </label>
                );
              })}

              {error && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-3 py-2 text-sm text-[var(--color-error)] sm:col-span-2"
                >
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => {
                    setFormOpen(false);
                    setEditing(null);
                    setError("");
                  }}
                  className="h-10 rounded-[8px] border border-[var(--color-border)] px-4 text-sm text-[var(--color-text)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 rounded-[8px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
