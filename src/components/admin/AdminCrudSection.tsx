"use client";

import { useEffect, useState, type FormEvent } from "react";
import { isFirebaseConfigured } from "@/lib/firebase";
import {
  createAdminRecord,
  deleteAdminRecord,
  hasOverlappingTour,
  loadAdminCollection,
  updateAdminRecord,
  type AdminCollectionRecord,
} from "@/lib/adminCollections";
import { EmptyState } from "@/components/FeedbackStates";
import { AdminImageField } from "@/components/admin/AdminImageFields";

export interface AdminFieldOption {
  label: string;
  value: string;
  /** Values applied to other fields when this option is selected. */
  autofill?: Record<string, string>;
}

export interface AdminField {
  name: string;
  label: string;
  type?: "text" | "number" | "date" | "textarea" | "select" | "image";
  required?: boolean;
  options?: Array<string | AdminFieldOption>;
  /** Suggested values for text inputs (shown as a dropdown list). */
  suggestions?: string[];
  placeholder?: string;
  /** Minimum value for date inputs (YYYY-MM-DD). */
  min?: string;
  /** Copy this field's value into other fields when the record is saved. */
  copyTo?: string[];
  wide?: boolean;
  help?: string;
}

function fieldOptions(field: AdminField): AdminFieldOption[] {
  return (field.options ?? []).map((option) =>
    typeof option === "string"
      ? { label: option, value: option }
      : option
  );
}

interface AdminCrudSectionProps {
  collectionName: string;
  title: string;
  description: string;
  fields: AdminField[];
  previewRecords?: AdminCollectionRecord[];
  primaryLabel: string;
  overlapCheck?: boolean;
  liveMode?: boolean;
  /** Allow creating new records from the admin panel. */
  allowCreate?: boolean;
  /** Values applied when the create form opens, such as a generated reference code. */
  getDefaultValues?: () => Record<string, string>;
}

export function AdminCrudSection({
  collectionName,
  title,
  description,
  fields,
  previewRecords = [],
  primaryLabel,
  overlapCheck = false,
  liveMode = isFirebaseConfigured(),
  allowCreate = true,
  getDefaultValues,
}: AdminCrudSectionProps) {
  const [records, setRecords] = useState<AdminCollectionRecord[]>([]);
  const [loading, setLoading] = useState(liveMode);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<AdminCollectionRecord | null>(null);
  const [creating, setCreating] = useState(false);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [viewing, setViewing] = useState<AdminCollectionRecord | null>(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState("");

  async function refresh() {
    if (!liveMode) return;
    setLoading(true);
    setError("");
    try {
      setRecords(await loadAdminCollection(collectionName));
    } catch {
      setError("Records could not be loaded. Check the collection and administrator rules.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    let cancelled = false;
    if (!liveMode) return;

    loadAdminCollection(collectionName)
      .then((next) => {
        if (!cancelled) setRecords(next);
      })
      .catch(() => {
        if (!cancelled) setError("Records could not be loaded. Check the collection and administrator rules.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [collectionName, liveMode]);

  const visibleRecords = liveMode ? records : previewRecords;
  const filteredRecords = visibleRecords.filter((record) =>
    JSON.stringify(record).toLowerCase().includes(search.toLowerCase())
  );

  function initialFormValues(record: AdminCollectionRecord | null): Record<string, string> {
    const values: Record<string, string> = {};
    const defaults = record ? {} : getDefaultValues?.() ?? {};
    fields.forEach((field) => {
      const options = fieldOptions(field);
      const raw =
        record && field.name === "referenceCode" && !record[field.name]
          ? record.id
          : record
            ? record[field.name]
            : defaults[field.name];
      if (typeof raw === "string" || typeof raw === "number" || typeof raw === "boolean") {
        values[field.name] = String(raw);
      } else if (field.type === "select" && !field.placeholder) {
        values[field.name] = options[0]?.value ?? "";
      } else {
        values[field.name] = "";
      }
    });
    return values;
  }

  function handleFieldChange(field: AdminField, value: string) {
    const selected = fieldOptions(field).find((option) => option.value === value);
    setFormValues((current) => {
      const next = { ...current, [field.name]: value };
      if (selected?.autofill) Object.assign(next, selected.autofill);
      return next;
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const values: Record<string, unknown> = {};
    fields.forEach((field) => {
      const value = String(form.get(field.name) ?? "").trim();
      values[field.name] =
        field.type === "number" && value ? Number(value) : value;
      field.copyTo?.forEach((target) => {
        values[target] = values[field.name];
      });
    });

    if (overlapCheck && hasOverlappingTour(records, values, editing?.id)) {
      setError("This vehicle is already assigned to an overlapping tour.");
      return;
    }

    setSaving(true);
    setError("");
    try {
      if (editing) {
        await updateAdminRecord(collectionName, editing.id, values);
      } else {
        await createAdminRecord(collectionName, values);
      }
      setEditing(null);
      setCreating(false);
      await refresh();
    } catch {
      setError("The record could not be saved.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record: AdminCollectionRecord) {
    if (!window.confirm("Delete this record permanently?")) return;
    setSaving(true);
    setError("");
    try {
      await deleteAdminRecord(collectionName, record.id);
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
          {allowCreate && (
            <button
              type="button"
              disabled={!liveMode}
              onClick={() => {
                setEditing(null);
                setError("");
                setFormValues(initialFormValues(null));
                setCreating(true);
              }}
              className="h-9 whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              + {primaryLabel}
            </button>
          )}
        </div>
      </div>

      {error && (
        <p role="alert" className="border-b border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-5 py-3 text-sm text-[var(--color-error)]">
          {error}
        </p>
      )}

      {loading ? (
        <p className="p-6 text-sm text-[var(--color-muted)]">Loading records...</p>
      ) : filteredRecords.length === 0 ? (
        <div className="p-6">
          <EmptyState
            title={`No ${title.toLowerCase()} found`}
            description="Add the first record or adjust your search."
          />
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft-accent)] text-[11px] uppercase tracking-[0.04em] text-[var(--color-muted)]">
              <tr>
                {fields.slice(0, 4).map((field) => (
                  <th key={field.name} className="px-5 py-3 font-medium">
                    {field.label}
                  </th>
                ))}
                {liveMode && (
                  <th className="px-5 py-3 text-right font-medium">Actions</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[var(--color-background)]">
                  {fields.slice(0, 4).map((field, index) => (
                    <td key={field.name} className={`px-5 py-3 ${index === 0 ? "font-medium text-[var(--color-text)]" : "text-[var(--color-muted)]"}`}>
                      {String(
                        (field.name === "referenceCode" && !record[field.name]
                          ? record.id
                          : record[field.name]) ?? "—"
                      )}
                    </td>
                  ))}
                  {liveMode && (
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setViewing(record)}
                        className="mr-3 text-xs font-semibold text-[var(--color-muted)] hover:text-[var(--color-primary)]"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(record);
                          setError("");
                          setFormValues(initialFormValues(record));
                          setCreating(true);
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

      {viewing && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-5">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:rounded-[14px]">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-xl font-bold text-[var(--color-text)]">
                {primaryLabel} details
              </h3>
              <button
                type="button"
                onClick={() => setViewing(null)}
                className="grid h-8 w-8 place-items-center rounded-full border text-sm text-[var(--color-muted)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <dl className="mt-5 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => {
                const raw =
                  field.name === "referenceCode" && !viewing[field.name]
                    ? viewing.id
                    : viewing[field.name];
                const display =
                  raw === undefined || raw === null || raw === ""
                    ? "—"
                    : String(raw);
                return (
                  <div key={field.name} className={field.wide ? "sm:col-span-2" : ""}>
                    <dt className="text-xs font-medium text-[var(--color-muted)]">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-[var(--color-text)]">
                      {display}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </div>
      )}

      {creating && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-5">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:rounded-[14px]">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-xl font-bold text-[var(--color-text)]">
                {editing ? "Edit" : "Create"} {title.replace(/ records| list/i, "")}
              </h3>
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(null);
                  setError("");
                }}
                className="grid h-8 w-8 place-items-center rounded-full border text-sm text-[var(--color-muted)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => {
                const options = fieldOptions(field);
                const currentValue = formValues[field.name] ?? "";
                return (
                  <label key={field.name} className={field.wide || field.type === "image" ? "sm:col-span-2" : ""}>
                    <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">{field.label}</span>
                    {field.type === "image" ? (
                      <AdminImageField
                        key={`${field.name}-${editing?.id ?? "new"}`}
                        name={field.name}
                        defaultValue={currentValue}
                        folder={collectionName}
                        disabled={saving}
                      />
                    ) : field.type === "textarea" ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        value={currentValue}
                        onChange={(event) => handleFieldChange(field, event.target.value)}
                        rows={3}
                        className="w-full rounded-[8px] border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text)]"
                      />
                    ) : field.type === "select" ? (
                      <select
                        name={field.name}
                        required={field.required}
                        value={currentValue}
                        onChange={(event) => handleFieldChange(field, event.target.value)}
                        className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                      >
                        {field.placeholder && (
                          <option value="">{field.placeholder}</option>
                        )}
                        {currentValue && !options.some((option) => option.value === currentValue) && (
                          <option value={currentValue}>{currentValue}</option>
                        )}
                        {options.map((option) => (
                          <option key={option.value} value={option.value}>{option.label}</option>
                        ))}
                      </select>
                    ) : (
                      <>
                        <input
                          type={field.type ?? "text"}
                          name={field.name}
                          required={field.required}
                          min={field.min}
                          list={
                            field.suggestions?.length
                              ? `${collectionName}-${field.name}-suggestions`
                              : undefined
                          }
                          value={currentValue}
                          onChange={(event) => handleFieldChange(field, event.target.value)}
                          className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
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
                    setCreating(false);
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
                  {saving ? "Saving..." : "Save record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
