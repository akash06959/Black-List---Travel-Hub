"use client";

import Link from "next/link";
import { useMemo, useState, type ReactNode } from "react";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/FeedbackStates";
import { SecondaryButton } from "@/components/Buttons";
import {
  DESTINATIONS,
  PACKAGES,
  SAMPLE_BOOKINGS,
  SAMPLE_ENQUIRIES,
  type BookingRecord,
  type Destination,
  type EnquiryRecord,
  type EnquiryStatus,
  type PaymentStatus,
  type TravelPackage,
} from "@/data/travel";

type AdminTab = "enquiries" | "packages" | "destinations" | "bookings";

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  "New",
  "In Discussion",
  "Quoted",
  "Confirmed",
  "Closed",
];

const PAYMENT_STATUSES: PaymentStatus[] = [
  "Pending",
  "Partial",
  "Paid",
  "Not Applicable",
];

function NavIcon({ tab }: { tab: AdminTab }) {
  const cls = "h-4 w-4 shrink-0";
  if (tab === "enquiries") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    );
  }
  if (tab === "packages") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.29 7 12 12 20.71 7" />
        <line x1="12" y1="22" x2="12" y2="12" />
      </svg>
    );
  }
  if (tab === "destinations") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={cls}>
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

const TAB_TITLES: Record<AdminTab, { title: string; subtitle: string }> = {
  enquiries: {
    title: "Customer enquiries",
    subtitle: "Review incoming trip requests and update their discussion status.",
  },
  packages: {
    title: "Package catalogue",
    subtitle: "Inspect published routes, pricing guidance, and active listings.",
  },
  destinations: {
    title: "Destinations",
    subtitle: "Manage regional guides and destination landing pages.",
  },
  bookings: {
    title: "Booking & payment records",
    subtitle: "Track confirmed departures and update payment status.",
  },
};

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("enquiries");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(SAMPLE_ENQUIRIES);
  const [packages, setPackages] = useState<TravelPackage[]>(PACKAGES);
  const [destinations, setDestinations] = useState<Destination[]>(DESTINATIONS);
  const [bookings, setBookings] = useState<BookingRecord[]>(SAMPLE_BOOKINGS);

  const [confirmDelete, setConfirmDelete] = useState<{
    type: "package" | "destination";
    slug: string;
    name: string;
  } | null>(null);

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesQuery =
        item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.packageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [enquiries, searchQuery, statusFilter]);

  const filteredPackages = useMemo(() => {
    return packages.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        pkg.destinationName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [packages, searchQuery]);

  const filteredDestinations = useMemo(() => {
    return destinations.filter(
      (dest) =>
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.region.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [destinations, searchQuery]);

  const filteredBookings = useMemo(() => {
    return bookings.filter(
      (bk) =>
        bk.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bk.referenceCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        bk.packageName.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [bookings, searchQuery]);

  function selectTab(tab: AdminTab) {
    setActiveTab(tab);
    setSearchQuery("");
    setStatusFilter("all");
    setSidebarOpen(false);
  }

  function updateEnquiryStatus(id: string, status: EnquiryStatus) {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
  }

  function updatePaymentStatus(id: string, paymentStatus: PaymentStatus) {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, paymentStatus } : b)));
  }

  function handleConfirmDelete() {
    if (!confirmDelete) return;
    if (confirmDelete.type === "package") {
      setPackages((prev) => prev.filter((p) => p.slug !== confirmDelete.slug));
    } else {
      setDestinations((prev) => prev.filter((d) => d.slug !== confirmDelete.slug));
    }
    setConfirmDelete(null);
  }

  const navItems: { key: AdminTab; label: string; count: number }[] = [
    { key: "enquiries", label: "Enquiries", count: enquiries.length },
    { key: "packages", label: "Packages", count: packages.length },
    { key: "destinations", label: "Destinations", count: destinations.length },
    { key: "bookings", label: "Bookings", count: bookings.length },
  ];

  const sidebarContent: ReactNode = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center gap-2.5 border-b border-[var(--color-border)] px-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-primary)] font-serif text-base italic text-white">
          BL
        </span>
        <div className="flex flex-col leading-none">
          <span className="font-serif text-base text-[var(--color-text)]">Black List</span>
          <span className="mt-0.5 text-xs uppercase tracking-[0.12em] text-[var(--color-muted)]">
            Operations
          </span>
        </div>
      </div>

      <nav aria-label="Admin sections" className="flex-1 space-y-1 px-3 py-5">
        <p className="px-3 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-muted)]">
          Workspace
        </p>
        {navItems.map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => selectTab(item.key)}
              className={`flex min-h-[42px] w-full items-center justify-between rounded-[var(--radius-control)] px-3 py-2 text-left text-sm font-medium transition-colors ${
                active
                  ? "bg-[var(--color-primary)] text-white"
                  : "text-[var(--color-text)] hover:bg-[var(--color-soft-accent)]"
              }`}
            >
              <span className="flex items-center gap-2.5">
                <NavIcon tab={item.key} />
                <span>{item.label}</span>
              </span>
              <span
                className={`rounded-[var(--radius-control)] px-2 py-0.5 text-xs font-medium ${
                  active
                    ? "bg-white/15 text-white"
                    : "bg-[var(--color-background)] text-[var(--color-muted)]"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
      </nav>

      <div className="border-t border-[var(--color-border)] p-3">
        <Link
          href="/"
          className="flex min-h-[40px] items-center gap-2 rounded-[var(--radius-control)] px-3 py-2 text-sm font-medium text-[var(--color-muted)] transition-colors hover:bg-[var(--color-soft-accent)] hover:text-[var(--color-text)]"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back to public site</span>
        </Link>
      </div>
    </div>
  );

  const activeMeta = TAB_TITLES[activeTab];

  return (
    <div className="flex min-h-screen bg-[var(--color-background)]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-[var(--color-border)] bg-[var(--color-surface)] lg:sticky lg:top-0 lg:block lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            aria-hidden="true"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-64 border-r border-[var(--color-border)] bg-[var(--color-surface)]">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)] px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Open admin navigation"
              onClick={() => setSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-control)] border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-soft-accent)] lg:hidden"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
            <div>
              <h1 className="text-xl leading-tight text-[var(--color-text)]">{activeMeta.title}</h1>
            </div>
          </div>

          <Link
            href="/"
            className="text-sm font-medium text-[var(--color-primary)] hover:underline lg:hidden"
          >
            Public site
          </Link>
        </header>

        <main className="flex-1 space-y-6 p-5 sm:p-8">
          {/* Overview Metrics */}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {navItems.map((item) => {
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => selectTab(item.key)}
                  className={`rounded-[var(--radius-card)] border bg-[var(--color-surface)] p-4 text-left transition-colors ${
                    active
                      ? "border-[var(--color-primary)]"
                      : "border-[var(--color-border)] hover:border-[var(--color-primary)]"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-muted)]">
                    <span>{item.label}</span>
                    <NavIcon tab={item.key} />
                  </div>
                  <p className="mt-2 font-serif text-2xl text-[var(--color-text)]">{item.count}</p>
                </button>
              );
            })}
          </div>

          {/* Search & Filter Toolbar */}
          <div className="flex flex-col gap-3 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <input
              type="search"
              aria-label="Search records"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="min-h-[42px] w-full rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3.5 text-sm text-[var(--color-text)] sm:max-w-xs"
            />

            {activeTab === "enquiries" && (
              <select
                aria-label="Filter enquiries by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="min-h-[42px] rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-3 text-sm text-[var(--color-text)]"
              >
                <option value="all">All statuses</option>
                {ENQUIRY_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            )}
          </div>

          {activeTab === "enquiries" && (
            <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="border-b border-[var(--color-border)] px-5 py-4">
                <h2 className="text-lg text-[var(--color-text)]">{activeMeta.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{activeMeta.subtitle}</p>
              </div>

              {filteredEnquiries.length === 0 ? (
                <div className="p-6">
                  <EmptyState
                    title="No enquiries found"
                    description="No enquiry records match your current search or status filter."
                  />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[var(--color-border)] bg-[var(--color-background)] text-xs uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      <tr>
                        <th className="px-4 py-3">Enquiry</th>
                        <th className="px-4 py-3">Package &amp; Dates</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">Update</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {filteredEnquiries.map((enq) => (
                        <tr key={enq.id}>
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-[var(--color-text)]">
                              {enq.customerName}
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">
                              {enq.id} · {enq.customerPhone}
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="text-[var(--color-text)]">{enq.packageName}</p>
                            <p className="text-xs text-[var(--color-muted)]">
                              {enq.travelDates} · {enq.travellers} travellers
                            </p>
                          </td>
                          <td className="px-4 py-3.5">
                            <StatusBadge status={enq.status} />
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              aria-label={`Update status for ${enq.customerName}`}
                              value={enq.status}
                              onChange={(e) =>
                                updateEnquiryStatus(enq.id, e.target.value as EnquiryStatus)
                              }
                              className="min-h-[38px] rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-2.5 text-xs text-[var(--color-text)]"
                            >
                              {ENQUIRY_STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {activeTab === "packages" && (
            <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="border-b border-[var(--color-border)] px-5 py-4">
                <h2 className="text-lg text-[var(--color-text)]">{activeMeta.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{activeMeta.subtitle}</p>
              </div>

              {filteredPackages.length === 0 ? (
                <div className="p-6">
                  <EmptyState
                    title="No packages match"
                    description="Adjust your search query to view packages."
                  />
                </div>
              ) : (
                <div className="divide-y divide-[var(--color-border)]">
                  {filteredPackages.map((pkg) => (
                    <div
                      key={pkg.slug}
                      className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-medium text-[var(--color-text)]">{pkg.name}</p>
                        <p className="text-xs text-[var(--color-muted)]">
                          {pkg.destinationName} · {pkg.duration} · {pkg.priceDisplay}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/packages/${pkg.slug}`}
                          className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                        >
                          View page
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              type: "package",
                              slug: pkg.slug,
                              name: pkg.name,
                            })
                          }
                          className="rounded-[var(--radius-control)] border border-[var(--color-error-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-error)] hover:bg-[var(--color-error-bg)]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "destinations" && (
            <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="border-b border-[var(--color-border)] px-5 py-4">
                <h2 className="text-lg text-[var(--color-text)]">{activeMeta.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{activeMeta.subtitle}</p>
              </div>

              {filteredDestinations.length === 0 ? (
                <div className="p-6">
                  <EmptyState
                    title="No destinations match"
                    description="Adjust your search query to view destinations."
                  />
                </div>
              ) : (
                <div className="divide-y divide-[var(--color-border)]">
                  {filteredDestinations.map((dest) => (
                    <div
                      key={dest.slug}
                      className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <p className="font-medium text-[var(--color-text)]">{dest.name}</p>
                        <p className="text-xs text-[var(--color-muted)]">
                          {dest.region} · {dest.tagline}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/destinations/${dest.slug}`}
                          className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                        >
                          View page
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDelete({
                              type: "destination",
                              slug: dest.slug,
                              name: dest.name,
                            })
                          }
                          className="rounded-[var(--radius-control)] border border-[var(--color-error-border)] px-3 py-1.5 text-xs font-medium text-[var(--color-error)] hover:bg-[var(--color-error-bg)]"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          )}

          {activeTab === "bookings" && (
            <section className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]">
              <div className="border-b border-[var(--color-border)] px-5 py-4">
                <h2 className="text-lg text-[var(--color-text)]">{activeMeta.title}</h2>
                <p className="mt-0.5 text-xs text-[var(--color-muted)]">{activeMeta.subtitle}</p>
              </div>

              {filteredBookings.length === 0 ? (
                <div className="p-6">
                  <EmptyState
                    title="No bookings match"
                    description="No booking records match your current search."
                  />
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[var(--color-border)] bg-[var(--color-background)] text-xs uppercase tracking-[0.08em] text-[var(--color-muted)]">
                      <tr>
                        <th className="px-4 py-3">Reference</th>
                        <th className="px-4 py-3">Customer &amp; Trip</th>
                        <th className="px-4 py-3">Guidance</th>
                        <th className="px-4 py-3">Payment</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {filteredBookings.map((bk) => (
                        <tr key={bk.id}>
                          <td className="px-4 py-3.5">
                            <p className="font-medium text-[var(--color-text)]">
                              {bk.referenceCode}
                            </p>
                            <p className="text-xs text-[var(--color-muted)]">{bk.departureDate}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <p className="text-[var(--color-text)]">{bk.customerName}</p>
                            <p className="text-xs text-[var(--color-muted)]">
                              {bk.packageName} · {bk.travellers} travellers
                            </p>
                          </td>
                          <td className="px-4 py-3.5 text-[var(--color-text)]">
                            {bk.totalGuidance}
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <StatusBadge status={bk.paymentStatus} />
                              <select
                                aria-label={`Payment status for ${bk.referenceCode}`}
                                value={bk.paymentStatus}
                                onChange={(e) =>
                                  updatePaymentStatus(bk.id, e.target.value as PaymentStatus)
                                }
                                className="min-h-[34px] rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-background)] px-2 text-xs text-[var(--color-text)]"
                              >
                                {PAYMENT_STATUSES.map((status) => (
                                  <option key={status} value={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}
        </main>
      </div>

      {/* Confirmation dialog for destructive actions */}
      {confirmDelete && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-delete-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
          <div className="w-full max-w-md rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <h2 id="confirm-delete-title" className="text-xl text-[var(--color-text)]">
              Confirm removal
            </h2>
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              Are you sure you want to remove <strong>{confirmDelete.name}</strong> from this view?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <SecondaryButton type="button" onClick={() => setConfirmDelete(null)}>
                Cancel
              </SecondaryButton>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="min-h-[44px] rounded-[var(--radius-control)] bg-[var(--color-error)] px-4 py-2 text-sm font-medium text-white hover:bg-[var(--color-error-dark)]"
              >
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
