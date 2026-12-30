"use client";

import { useEffect, useState, type FormEvent } from "react";
import { SAMPLE_BOOKINGS } from "@/data/travel";
import { EmptyState } from "@/components/FeedbackStates";
import { useSiteContent } from "@/components/SiteContentProvider";
import {
  createAdminRecord,
  deleteAdminRecord,
  loadCollectionRecords,
  saveAdminRecord,
  type AdminCollectionRecord,
} from "@/lib/adminCollections";
import { generateBookingReference } from "@/lib/content";

type FormState = Record<string, string>;

const BOOKING_STATUSES = [
  "Pending Confirmation",
  "Confirmed",
  "Completed",
  "Cancelled",
];

const PAYMENT_STATUSES = ["Unpaid", "Advance Paid", "Partially Paid", "Paid"];

function toText(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return fallback;
}

function emptyForm(): FormState {
  return {
    referenceCode: generateBookingReference(),
    enquiryId: "",
    enquiryReference: "",
    customerName: "",
    customerPhone: "",
    customerEmail: "",
    packageSlug: "",
    packageName: "",
    vehicleId: "",
    vehicleName: "",
    travelDate: "",
    travelDatesLabel: "",
    travellerCount: "2",
    agreedTotalAmount: "",
    amountReceived: "",
    bookingStatus: BOOKING_STATUSES[0],
    paymentStatus: PAYMENT_STATUSES[0],
    paymentMethod: "",
    internalNotes: "",
  };
}

function formFromRecord(record: AdminCollectionRecord): FormState {
  return {
    referenceCode: toText(record.referenceCode, record.id),
    enquiryId: toText(record.enquiryId),
    enquiryReference: toText(record.enquiryReference),
    customerName: toText(record.customerName),
    customerPhone: toText(record.customerPhone),
    customerEmail: toText(record.customerEmail),
    packageSlug: toText(record.packageSlug ?? record.packageId),
    packageName: toText(record.packageName),
    vehicleId: toText(record.vehicleId),
    vehicleName: toText(record.vehicleName),
    travelDate: toText(record.travelDate),
    travelDatesLabel: toText(record.travelDatesLabel),
    travellerCount: toText(record.travellerCount ?? record.travellers, "2"),
    agreedTotalAmount: toText(record.agreedTotalAmount),
    amountReceived: toText(record.amountReceived),
    bookingStatus: toText(record.bookingStatus, BOOKING_STATUSES[0]),
    paymentStatus: toText(record.paymentStatus, PAYMENT_STATUSES[0]),
    paymentMethod: toText(record.paymentMethod),
    internalNotes: toText(record.internalNotes ?? record.notes),
  };
}

function formatAmount(value: unknown): string {
  if (typeof value === "string" && value.trim() && !Number.isFinite(Number(value))) {
    return value.trim();
  }
  const amount =
    typeof value === "number" ? value : Number(String(value ?? "").trim());
  if (!Number.isFinite(amount) || amount <= 0) return "—";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function previewRecords(): AdminCollectionRecord[] {
  return SAMPLE_BOOKINGS.map((booking) => ({
    id: booking.id,
    referenceCode: booking.referenceCode,
    customerName: booking.customerName,
    packageName: booking.packageName,
    travelDate: booking.departureDate,
    travellerCount: booking.travellers,
    agreedTotalAmount: booking.totalGuidance,
    paymentStatus: booking.paymentStatus,
    bookingStatus: booking.bookingStatus,
  }));
}

export function AdminBookingsSection({ liveMode }: { liveMode: boolean }) {
  const { packages, vehicles } = useSiteContent();

  const [records, setRecords] = useState<AdminCollectionRecord[]>(() =>
    liveMode ? [] : previewRecords()
  );
  const [loading, setLoading] = useState(liveMode);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<AdminCollectionRecord | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [enquiries, setEnquiries] = useState<AdminCollectionRecord[]>([]);
  const [customers, setCustomers] = useState<AdminCollectionRecord[]>([]);

  async function refresh() {
    if (!liveMode) {
      setRecords(previewRecords());
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const remote = await loadCollectionRecords("bookings");
      setRecords(remote);
    } catch {
      setError(
        "Bookings could not be loaded. Confirm Firestore is configured and your account is an active administrator."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!liveMode) return;

    let cancelled = false;
    loadCollectionRecords("bookings")
      .then((remote) => {
        if (!cancelled) setRecords(remote);
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            "Bookings could not be loaded. Confirm Firestore is configured and your account is an active administrator."
          );
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [liveMode]);

  useEffect(() => {
    if (!liveMode) return;

    let cancelled = false;
    function loadReferenceLists() {
      Promise.allSettled([
        loadCollectionRecords("enquiries"),
        loadCollectionRecords("customers"),
      ]).then(([enquiryResult, customerResult]) => {
        if (cancelled) return;
        if (enquiryResult.status === "fulfilled") {
          setEnquiries(enquiryResult.value);
        }
        if (customerResult.status === "fulfilled") {
          setCustomers(customerResult.value);
        }
      });
    }

    loadReferenceLists();
    window.addEventListener("blt:content-updated", loadReferenceLists);
    return () => {
      cancelled = true;
      window.removeEventListener("blt:content-updated", loadReferenceLists);
    };
  }, [liveMode]);

  function updateField(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function openNewBooking() {
    setEditing(null);
    setForm(emptyForm());
    setError("");
    setFormOpen(true);
  }

  function openEdit(record: AdminCollectionRecord) {
    setEditing(record);
    setForm(formFromRecord(record));
    setError("");
    setFormOpen(true);
  }

  function closeForm() {
    if (saving) return;
    setFormOpen(false);
    setEditing(null);
    setError("");
  }

  function applyEnquiryRecord(record: AdminCollectionRecord) {
    const data = record as Record<string, unknown>;
    const customerName = toText(data.customerName);
    const packageSlug = toText(data.packageSlug ?? data.packageId);

    setForm((current) => ({
      ...current,
      enquiryId: record.id,
      enquiryReference: toText(data.referenceCode, record.id),
      customerName: customerName || current.customerName,
      customerPhone: toText(data.customerPhone, current.customerPhone),
      customerEmail: toText(data.customerEmail, current.customerEmail),
      packageSlug: packageSlug || current.packageSlug,
      packageName: toText(data.packageName, current.packageName),
      travelDatesLabel: toText(data.travelDates, current.travelDatesLabel),
      travellerCount: toText(data.travellers, current.travellerCount || "2"),
      internalNotes: toText(data.notes, current.internalNotes),
    }));
  }

  function handleEnquirySelect(enquiryId: string) {
    if (!enquiryId) {
      setForm((current) => ({
        ...current,
        enquiryId: "",
        enquiryReference: "",
      }));
      return;
    }
    const record = enquiries.find((item) => item.id === enquiryId);
    if (record) applyEnquiryRecord(record);
  }

  function handleCustomerSelect(customerId: string) {
    if (!customerId) return;
    const record = customers.find((item) => item.id === customerId);
    if (!record) return;
    setForm((current) => ({
      ...current,
      customerName: toText(record.name, current.customerName),
      customerPhone: toText(record.phone, current.customerPhone),
      customerEmail: toText(record.email, current.customerEmail),
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.customerName.trim()) {
      setError("Customer name is required.");
      return;
    }

    const values = {
      referenceCode: form.referenceCode.trim() || generateBookingReference(),
      enquiryId: form.enquiryId.trim(),
      enquiryReference: form.enquiryReference.trim(),
      customerName: form.customerName.trim(),
      customerPhone: form.customerPhone.trim(),
      customerEmail: form.customerEmail.trim(),
      packageSlug: form.packageSlug.trim(),
      packageId: form.packageSlug.trim(),
      packageName: form.packageName.trim(),
      vehicleId: form.vehicleId.trim(),
      vehicleName: form.vehicleName.trim(),
      travelDate: form.travelDate.trim(),
      travelDatesLabel: form.travelDatesLabel.trim(),
      travellerCount: Number(form.travellerCount) || 1,
      agreedTotalAmount: Number(form.agreedTotalAmount) || 0,
      amountReceived: Number(form.amountReceived) || 0,
      bookingStatus: form.bookingStatus || BOOKING_STATUSES[0],
      paymentStatus: form.paymentStatus || PAYMENT_STATUSES[0],
      paymentMethod: form.paymentMethod.trim(),
      internalNotes: form.internalNotes.trim(),
    };

    const docId = editing?.id ?? values.referenceCode;

    setSaving(true);
    try {
      if (editing) {
        await saveAdminRecord("bookings", docId, values, false);
      } else {
        await createAdminRecord("bookings", values);
      }
      setFormOpen(false);
      setEditing(null);
      await refresh();
    } catch {
      setError(
        "The booking could not be saved. Confirm your administrator account is active and the Firestore rules are deployed."
      );
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record: AdminCollectionRecord) {
    if (
      !window.confirm(
        `Delete booking ${toText(record.referenceCode, record.id)}? This cannot be undone.`
      )
    ) {
      return;
    }

    setDeletingId(record.id);
    setError("");
    try {
      await deleteAdminRecord("bookings", record.id);
      await refresh();
    } catch {
      setError("The booking could not be deleted.");
    } finally {
      setDeletingId("");
    }
  }

  const visibleRecords = records.filter((record) =>
    JSON.stringify(record).toLowerCase().includes(search.trim().toLowerCase())
  );

  const balance =
    (Number(form.agreedTotalAmount) || 0) - (Number(form.amountReceived) || 0);

  const enquiryOptions = enquiries
    .filter((record) => record.deleted !== true)
    .map((record) => ({
      value: record.id,
      label: [
        toText(record.referenceCode, record.id),
        toText(record.customerName),
        toText(record.packageName),
      ]
        .filter(Boolean)
        .join(" · "),
    }));

  const customerList = customers
    .filter((record) => record.deleted !== true)
    .map((record) => {
      const name = toText(record.name);
      const phone = toText(record.phone);
      const email = toText(record.email);
      return {
        id: record.id,
        label: phone ? `${name || "Customer"} · ${phone}` : name || email || record.id,
      };
    });

  return (
    <section className="space-y-5">
      <div className="overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="flex flex-col justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-sans text-base font-bold text-[#111827]">
              Bookings
            </h2>
            <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-[#6b7280]">
              Create a booking from an enquiry number, then set the package,
              vehicle and agreed price. Saved bookings are stored in Firestore
              and can be edited at any time.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search bookings"
              className="h-9 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)] sm:w-48"
            />
            <button
              type="button"
              disabled={!liveMode}
              onClick={openNewBooking}
              className="h-9 whitespace-nowrap rounded-[8px] bg-[var(--color-primary)] px-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              + Manual booking
            </button>
          </div>
        </div>

        {!liveMode && (
          <p className="border-b border-[#d6e3d8] bg-[#eef5ef] px-5 py-3 text-xs text-[#315c4b]">
            Preview mode: sample bookings are shown and saving is disabled.
            Sign in with a Firebase administrator account to create real
            bookings.
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="border-b border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-5 py-3 text-sm text-[var(--color-error)]"
          >
            {error}
          </p>
        )}

        {loading ? (
          <p className="p-6 text-sm text-[var(--color-muted)]">
            Loading bookings...
          </p>
        ) : visibleRecords.length === 0 ? (
          <div className="p-6">
            <EmptyState
              title="No bookings yet"
              description="Create a manual booking from an enquiry, or adjust your search."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--color-border)] bg-[var(--color-soft-accent)] text-[11px] uppercase tracking-[0.04em] text-[var(--color-muted)]">
                <tr>
                  <th className="px-5 py-3 font-medium">Reference</th>
                  <th className="px-5 py-3 font-medium">Customer</th>
                  <th className="px-5 py-3 font-medium">Package</th>
                  <th className="px-5 py-3 font-medium">Travel date</th>
                  <th className="px-5 py-3 font-medium">Total</th>
                  <th className="px-5 py-3 font-medium">Booking</th>
                  <th className="px-5 py-3 font-medium">Payment</th>
                  {liveMode && (
                    <th className="px-5 py-3 text-right font-medium">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {visibleRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-[var(--color-background)]">
                    <td className="whitespace-nowrap px-5 py-3 font-medium text-[var(--color-text)]">
                      {toText(record.referenceCode, record.id)}
                    </td>
                    <td className="px-5 py-3 text-[var(--color-muted)]">
                      {toText(record.customerName, "—")}
                    </td>
                    <td className="px-5 py-3 text-[var(--color-muted)]">
                      {toText(record.packageName, "—")}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-[var(--color-muted)]">
                      {toText(record.travelDate ?? record.travelDatesLabel, "—")}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-[var(--color-muted)]">
                      {formatAmount(record.agreedTotalAmount)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-[var(--color-muted)]">
                      {toText(record.bookingStatus, "—")}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-[var(--color-muted)]">
                      {toText(record.paymentStatus, "—")}
                    </td>
                    {liveMode && (
                      <td className="whitespace-nowrap px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => openEdit(record)}
                          className="mr-3 text-xs font-semibold text-[var(--color-primary)]"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={deletingId === record.id}
                          onClick={() => handleDelete(record)}
                          className="text-xs font-semibold text-[var(--color-error)] disabled:opacity-50"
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
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-5">
          <div className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-t-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:rounded-[14px]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-sans text-xl font-bold text-[var(--color-text)]">
                  {editing ? "Edit booking" : "New manual booking"}
                </h3>
                <p className="mt-1 text-xs text-[var(--color-muted)]">
                  Reference:{" "}
                  <span className="font-mono font-semibold text-[var(--color-text)]">
                    {form.referenceCode}
                  </span>
                </p>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="grid h-8 w-8 place-items-center rounded-full border text-sm text-[var(--color-muted)]"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {!editing && (
              <div className="mt-5 rounded-[10px] border border-[var(--color-border)] bg-[var(--color-background)] p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Start from an enquiry
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[var(--color-muted)]">
                  Pick the enquiry the customer submitted. Their details and the
                  requested trip are filled in automatically.
                </p>
                <div className="mt-3">
                  <select
                    value={form.enquiryId}
                    onChange={(event) => handleEnquirySelect(event.target.value)}
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)] sm:max-w-xl"
                  >
                    <option value="">Select an enquiry…</option>
                    {form.enquiryId &&
                      !enquiryOptions.some((option) => option.value === form.enquiryId) && (
                        <option value={form.enquiryId}>
                          {form.enquiryReference || form.enquiryId}
                        </option>
                      )}
                    {enquiryOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  {enquiryOptions.length === 0 && (
                    <p className="mt-2 text-xs text-[var(--color-muted)]">
                      No enquiries found yet. You can still fill in the customer
                      details below.
                    </p>
                  )}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-6">
              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Customer
                </legend>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Choose existing customer (optional)
                  </span>
                  <select
                    value=""
                    onChange={(event) => handleCustomerSelect(event.target.value)}
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    <option value="">Select a customer…</option>
                    {customerList.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Customer name *
                  </span>
                  <input
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(event) =>
                      updateField("customerName", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Phone
                  </span>
                  <input
                    type="tel"
                    value={form.customerPhone}
                    onChange={(event) =>
                      updateField("customerPhone", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Email
                  </span>
                  <input
                    type="email"
                    value={form.customerEmail}
                    onChange={(event) =>
                      updateField("customerEmail", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
              </fieldset>

              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Trip &amp; assignment
                </legend>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Package
                  </span>
                  <select
                    value={form.packageSlug}
                    onChange={(event) => {
                      const slug = event.target.value;
                      const pkg = packages.find((item) => item.slug === slug);
                      setForm((current) => ({
                        ...current,
                        packageSlug: slug,
                        packageName: pkg?.name ?? current.packageName,
                      }));
                    }}
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    <option value="">Custom / no catalogue package</option>
                    {packages.map((pkg) => (
                      <option key={pkg.slug} value={pkg.slug}>
                        {pkg.name} ({pkg.duration})
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Package name shown on the booking
                  </span>
                  <input
                    type="text"
                    value={form.packageName}
                    onChange={(event) =>
                      updateField("packageName", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Vehicle
                  </span>
                  <select
                    value={form.vehicleId}
                    onChange={(event) => {
                      const id = event.target.value;
                      const vehicle = vehicles.find((item) => item.id === id);
                      setForm((current) => ({
                        ...current,
                        vehicleId: id,
                        vehicleName: vehicle?.name ?? current.vehicleName,
                      }));
                    }}
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    <option value="">Not assigned</option>
                    {vehicles.map((vehicle) => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {vehicle.name} · {vehicle.capacity}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Travel date
                  </span>
                  <input
                    type="date"
                    value={form.travelDate}
                    onChange={(event) =>
                      updateField("travelDate", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Number of travellers
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={form.travellerCount}
                    onChange={(event) =>
                      updateField("travellerCount", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Dates requested by customer
                  </span>
                  <input
                    type="text"
                    value={form.travelDatesLabel}
                    onChange={(event) =>
                      updateField("travelDatesLabel", event.target.value)
                    }
                    placeholder="For example 10–16 Nov 2026"
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Linked enquiry
                  </span>
                  <select
                    value={form.enquiryId}
                    onChange={(event) => handleEnquirySelect(event.target.value)}
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    <option value="">Not linked</option>
                    {form.enquiryId &&
                      !enquiryOptions.some((option) => option.value === form.enquiryId) && (
                        <option value={form.enquiryId}>
                          {form.enquiryReference || form.enquiryId}
                        </option>
                      )}
                    {enquiryOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </fieldset>

              <fieldset className="grid gap-4 sm:grid-cols-2">
                <legend className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Price &amp; payment
                </legend>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Agreed total (₹)
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={form.agreedTotalAmount}
                    onChange={(event) =>
                      updateField("agreedTotalAmount", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Amount received (₹)
                  </span>
                  <input
                    type="number"
                    min="0"
                    value={form.amountReceived}
                    onChange={(event) =>
                      updateField("amountReceived", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                </label>
                <p className="text-xs text-[var(--color-muted)] sm:col-span-2">
                  Balance due:{" "}
                  <span className="font-semibold text-[var(--color-text)]">
                    {balance > 0 ? formatAmount(balance) : "—"}
                  </span>
                </p>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Booking status
                  </span>
                  <select
                    value={form.bookingStatus}
                    onChange={(event) =>
                      updateField("bookingStatus", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    {BOOKING_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Payment status
                  </span>
                  <select
                    value={form.paymentStatus}
                    onChange={(event) =>
                      updateField("paymentStatus", event.target.value)
                    }
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  >
                    {PAYMENT_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Payment method / notes
                  </span>
                  <input
                    type="text"
                    value={form.paymentMethod}
                    list="booking-payment-methods"
                    onChange={(event) =>
                      updateField("paymentMethod", event.target.value)
                    }
                    placeholder="UPI, bank transfer, cash…"
                    className="h-10 w-full rounded-[8px] border border-[var(--color-border)] px-3 text-sm text-[var(--color-text)]"
                  />
                  <datalist id="booking-payment-methods">
                    {["UPI", "Bank Transfer", "Cash", "Card", "Cheque"].map((method) => (
                      <option key={method} value={method} />
                    ))}
                  </datalist>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block text-xs font-medium text-[var(--color-muted)]">
                    Internal notes
                  </span>
                  <textarea
                    value={form.internalNotes}
                    onChange={(event) =>
                      updateField("internalNotes", event.target.value)
                    }
                    rows={3}
                    className="w-full rounded-[8px] border border-[var(--color-border)] px-3 py-2 text-sm text-[var(--color-text)]"
                  />
                </label>
              </fieldset>

              {error && (
                <p
                  role="alert"
                  className="rounded-[8px] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] px-3 py-2 text-sm text-[var(--color-error)]"
                >
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={closeForm}
                  className="h-10 rounded-[8px] border border-[var(--color-border)] px-4 text-sm text-[var(--color-text)]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!liveMode || saving}
                  className="h-10 rounded-[8px] bg-[var(--color-primary)] px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {saving ? "Saving..." : editing ? "Save changes" : "Save booking"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
