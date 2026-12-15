"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { StatusBadge } from "@/components/StatusBadge";
import {
  DESTINATIONS,
  FLEET_VEHICLES,
  PUBLIC_PACKAGES,
  SAMPLE_BOOKINGS,
  SAMPLE_ENQUIRIES,
  type BookingRecord,
  type Destination,
  type EnquiryRecord,
  type TravelPackage,
} from "@/data/travel";
import { getFirebaseAuth, isFirebaseConfigured } from "@/lib/firebase";
import {
  isAdminUser,
  loadAdminOverview,
  type AdminOverview,
} from "@/lib/admin";
import {
  clearAdminSession,
  getAdminSession,
  type AdminSession,
} from "@/lib/adminAuth";
import { AdminCrudSection } from "@/components/admin/AdminCrudSection";

type AdminTab =
  | "overview"
  | "enquiries"
  | "bookings"
  | "packages"
  | "destinations"
  | "vehicles"
  | "tours"
  | "customers"
  | "settings";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function NavIcon({ tab }: { tab: AdminTab }) {
  const cls = "h-4 w-4 shrink-0";
  if (tab === "overview") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M3 11l9-8 9 8" />
        <path d="M5 10v10h14V10" />
      </svg>
    );
  }
  if (tab === "enquiries") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M4 4h16v12H8l-4 4z" />
      </svg>
    );
  }
  if (tab === "bookings") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </svg>
    );
  }
  if (tab === "packages") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <path d="M21 8l-9-5-9 5v8l9 5 9-5z" />
        <path d="M3 8l9 5 9-5M12 13v8" />
      </svg>
    );
  }
  if (tab === "destinations") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
      </svg>
    );
  }
  if (tab === "tours") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2M8 21l4-4 4 4" />
      </svg>
    );
  }
  if (tab === "customers") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <circle cx="9" cy="8" r="4" />
        <path d="M2 21a7 7 0 0114 0M16 3a4 4 0 010 8M17 15a6 6 0 015 6" />
      </svg>
    );
  }
  if (tab === "settings") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.7 1.7 0 00.3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 00-1.9-.3 1.7 1.7 0 00-1 1.6v.2h-2.6V20a1.7 1.7 0 00-1-1.6 1.7 1.7 0 00-1.9.3l-.1.1L7.6 17l.1-.1a1.7 1.7 0 00.3-1.9A1.7 1.7 0 006.4 14H6v-2.6h.4A1.7 1.7 0 008 10.4a1.7 1.7 0 00-.3-1.9L7.6 8l1.8-1.8.1.1a1.7 1.7 0 001.9.3A1.7 1.7 0 0012.4 5v-.2H15V5a1.7 1.7 0 001 1.6 1.7 1.7 0 001.9-.3l.1-.1L19.8 8l-.1.1a1.7 1.7 0 00-.3 1.9 1.7 1.7 0 001.6 1h.2V14H21a1.7 1.7 0 00-1.6 1z" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={cls}>
      <rect x="3" y="7" width="18" height="10" rx="2" />
      <circle cx="7.5" cy="17" r="1.5" />
      <circle cx="16.5" cy="17" r="1.5" />
    </svg>
  );
}

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [searchQuery, setSearchQuery] = useState("");
  const firebaseReady = isFirebaseConfigured();
  const [adminSession, setAdminSession] = useState<AdminSession | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const [firebaseAdmin, setFirebaseAdmin] = useState(false);
  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [overviewError, setOverviewError] = useState("");

  const [enquiries] = useState<EnquiryRecord[]>(SAMPLE_ENQUIRIES);
  const [packages] = useState<TravelPackage[]>(PUBLIC_PACKAGES);
  const [destinations] = useState<Destination[]>(DESTINATIONS);
  const [bookings] = useState<BookingRecord[]>(SAMPLE_BOOKINGS);

  const isAuthorized = Boolean(adminSession);
  const liveData = firebaseReady && firebaseAdmin;

  useEffect(() => {
    let cancelled = false;

    queueMicrotask(() => {
      if (cancelled) return;

      const session = getAdminSession();
      if (!session) {
        router.replace("/admin/login");
        return;
      }

      setAdminSession(session);
      setSessionChecked(true);
    });

    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (!firebaseReady) {
      return;
    }

    const auth = getFirebaseAuth();
    if (!auth) {
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setFirebaseAdmin(false);
        return;
      }

      try {
        setFirebaseAdmin(await isAdminUser(user.uid));
      } catch {
        setFirebaseAdmin(false);
      }
    });

    return () => unsubscribe();
  }, [firebaseReady]);

  useEffect(() => {
    if (!isAuthorized || !liveData) return;

    let cancelled = false;

    loadAdminOverview()
      .then((nextOverview) => {
        if (!cancelled) setOverview(nextOverview);
      })
      .catch(() => {
        if (!cancelled) {
          setOverviewError(
            "Overview data could not be loaded. Check Firestore configuration and administrator rules."
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [isAuthorized, liveData]);

  function handleAdminSignOut() {
    clearAdminSession();
    setAdminSession(null);
    const auth = getFirebaseAuth();
    if (auth) {
      void signOut(auth);
    }
    router.replace("/admin/login");
  }

  function selectTab(tab: AdminTab) {
    setActiveTab(tab);
    setSidebarOpen(false);
  }

  function exportBookings() {
    const q = searchQuery.toLowerCase();
    const filteredBookings = bookings.filter((booking) =>
      [booking.customerName, booking.referenceCode, booking.packageName]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
    const rows = [
      ["Booking", "Traveller", "Package", "Departure", "Travellers", "Value", "Status", "Payment"],
      ...filteredBookings.map((booking) => [
        booking.referenceCode,
        booking.customerName,
        booking.packageName,
        booking.departureDate,
        String(booking.travellers),
        booking.totalGuidance,
        booking.bookingStatus,
        booking.paymentStatus,
      ]),
    ];
    const csv = rows
      .map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "bookings.csv";
    link.click();
    URL.revokeObjectURL(url);
  }


  const surfaceCls = darkMode
    ? "bg-[#171a21] text-[#d1d5db] border-[#2a2f3a]"
    : "bg-[var(--color-surface)] text-[var(--color-text)] border-[var(--color-border)]";
  const shellBgCls = darkMode ? "bg-[#0f1115] text-[#d1d5db]" : "bg-[var(--color-background)] text-[var(--color-text)]";
  const sidebarBgCls = darkMode
    ? "bg-[#171a21] border-[#2a2f3a] text-[#d1d5db]"
    : "bg-[var(--color-section-sage)] border-[var(--color-border)] text-[var(--color-muted)]";
  const headingCls = darkMode ? "text-[#f3f4f6]" : "text-[var(--color-text)]";
  const mutedCls = darkMode ? "text-[#9ca3af]" : "text-[var(--color-muted)]";
  const tableHeadCls = darkMode ? "bg-[#1e222b] text-[#9ca3af] border-[#2a2f3a]" : "bg-[var(--color-soft-accent)] text-[var(--color-muted)] border-[var(--color-border)]";
  const rowHoverCls = darkMode ? "hover:bg-[#1e222b] divide-[#2a2f3a]" : "hover:bg-[var(--color-background)] divide-[var(--color-border)]";
  const inputCls = darkMode
    ? "bg-[#1e222b] border-[#2a2f3a] text-[#f3f4f6]"
    : "bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-text)]";

  const mainNav: { key: AdminTab; label: string; count?: number }[] = [
    { key: "overview", label: "Overview" },
    { key: "enquiries", label: "Enquiries", count: enquiries.length },
    { key: "bookings", label: "Bookings", count: bookings.length },
    { key: "packages", label: "Packages", count: packages.length },
    { key: "destinations", label: "Destinations", count: destinations.length },
    { key: "tours", label: "Tours" },
    { key: "customers", label: "Customers" },
  ];

  const toolsNav: { key: AdminTab; label: string; count?: number }[] = [
    { key: "vehicles", label: "Fleet & Vehicles", count: FLEET_VEHICLES.length },
  ];

  const administrationNav: { key: AdminTab; label: string }[] = [
    { key: "settings", label: "Settings" },
  ];

  const sidebarContent: ReactNode = (
    <div className="flex h-full flex-col px-3.5 py-4">
      <Link href="/admin" className="flex items-center gap-2.5 px-2 py-1">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-[var(--color-primary)] font-sans text-sm font-bold text-white">
          BL
        </span>
        <span className="leading-tight">
          <span className={`block font-sans text-base font-bold ${headingCls}`}>
            Black List
          </span>
          <span className={`block text-[11px] ${mutedCls}`}>Kerala Operations</span>
        </span>
      </Link>

      <nav aria-label="Admin navigation" className="mt-5 flex-1 space-y-1">
        <p className={`px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${mutedCls}`}>
          Main
        </p>
        {mainNav.map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => selectTab(item.key)}
              className={`flex min-h-[38px] w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-left text-sm transition-colors ${
                active
                  ? "bg-[var(--color-primary)] font-semibold text-white"
                  : `${darkMode ? "hover:bg-white/5" : "hover:bg-[var(--color-soft-accent)]"} opacity-90 hover:opacity-100`
              }`}
            >
              <span className="flex items-center gap-2.5">
                <NavIcon tab={item.key} />
                <span>{item.label}</span>
              </span>
              {typeof item.count === "number" && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                    active ? "bg-white/15 text-white" : `${mutedCls}`
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}

        <p className={`px-2.5 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${mutedCls}`}>
          Fleet &amp; Operations
        </p>
        {toolsNav.map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => selectTab(item.key)}
              className={`flex min-h-[38px] w-full items-center justify-between rounded-[10px] px-2.5 py-2 text-left text-sm transition-colors ${
                active
                  ? "bg-[var(--color-primary)] font-semibold text-white"
                  : `${darkMode ? "hover:bg-white/5" : "hover:bg-[var(--color-soft-accent)]"} opacity-90 hover:opacity-100`
              }`}
            >
              <span className="flex items-center gap-2.5">
                <NavIcon tab={item.key} />
                <span>{item.label}</span>
              </span>
              {typeof item.count === "number" && (
                <span
                  className={`rounded-md px-1.5 py-0.5 text-[11px] font-medium ${
                    active ? "bg-white/15 text-white" : `${mutedCls}`
                  }`}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
        <p className={`px-2.5 pt-4 pb-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${mutedCls}`}>
          Administration
        </p>
        {administrationNav.map((item) => {
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => selectTab(item.key)}
              className={`flex min-h-[38px] w-full items-center gap-2.5 rounded-[10px] px-2.5 py-2 text-left text-sm transition-colors ${
                active
                  ? "bg-[var(--color-primary)] font-semibold text-white"
                  : `${darkMode ? "hover:bg-white/5" : "hover:bg-[var(--color-soft-accent)]"} opacity-90 hover:opacity-100`
              }`}
            >
              <NavIcon tab={item.key} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className={`mt-auto border-t pt-3 text-xs ${darkMode ? "border-[#2a2f3a]" : "border-[var(--color-border)]"}`}>
        <Link
          href="/"
          className="flex items-center gap-2 rounded-[10px] px-2.5 py-2 font-medium opacity-80 transition-opacity hover:opacity-100"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back to public site</span>
        </Link>
        <button
          type="button"
          onClick={handleAdminSignOut}
          className="mt-1 flex w-full items-center gap-2 rounded-[10px] px-2.5 py-2 text-left font-medium opacity-80 transition-opacity hover:opacity-100"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
            <path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4" />
          </svg>
          <span>Sign out</span>
        </button>
      </div>
    </div>
  );

  if (!sessionChecked || !isAuthorized) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6f7f9] px-5 text-[#374151]">
        <p className="text-sm">Checking administrator access...</p>
      </div>
    );
  }

  return (
    <div className={`flex min-h-screen ${shellBgCls}`}>
      {/* Desktop Sidebar */}
      <aside className={`hidden w-56 shrink-0 border-r lg:sticky lg:top-0 lg:block lg:h-screen lg:overflow-y-auto ${sidebarBgCls}`}>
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
          <aside className={`relative z-10 w-56 border-r ${sidebarBgCls}`}>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Sticky Topbar */}
          <header
            className={`sticky top-0 z-20 flex h-16 items-center gap-3 border-b px-5 backdrop-blur-md sm:px-7 ${
              darkMode
                ? "border-[#2a2f3a] bg-[#0f1115]/90"
                : "border-[var(--color-border)] bg-[var(--color-background)]/90"
            }`}
          >
            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setSidebarOpen(true)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-[10px] border lg:hidden ${surfaceCls}`}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>

          <label className={`flex max-w-md flex-1 items-center gap-2 rounded-[10px] border px-3 py-1.5 text-sm ${inputCls}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${mutedCls}`}>
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" />
            </svg>
            <input
              type="search"
              aria-label="Search admin records"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bookings, enquiries, packages..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>

          <div className="ml-auto flex items-center gap-2.5">
              <button
                type="button"
                aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
                onClick={() => setDarkMode((prev) => !prev)}
                className={`grid h-9 w-9 place-items-center rounded-[10px] border transition-colors ${surfaceCls}`}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${mutedCls}`}>
                  <path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z" />
                </svg>
              </button>

              <button
                type="button"
                aria-label="View enquiries"
                onClick={() => selectTab("enquiries")}
                className={`relative grid h-9 w-9 place-items-center rounded-[10px] border transition-colors ${surfaceCls}`}
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={`h-4 w-4 ${mutedCls}`}>
                  <path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8" />
                  <path d="M10 20a2 2 0 004 0" />
                </svg>
                <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[var(--color-primary)]" />
              </button>

            <span
              aria-label="Admin profile"
              className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-soft-accent)] text-xs font-bold text-[var(--color-primary)]"
            >
              BL
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1600px] flex-1 space-y-5 p-5 sm:p-6">
          {/* Page Head */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className={`font-sans text-2xl font-bold tracking-tight sm:text-[26px] ${headingCls}`}>
                {activeTab === "overview" && "Good morning"}
                {activeTab === "enquiries" && "Customer Enquiries"}
                {activeTab === "bookings" && "Bookings"}
                {activeTab === "packages" && "Kerala Package Catalogue"}
                {activeTab === "destinations" && "Destinations"}
                {activeTab === "vehicles" && "Fleet & Vehicles"}
                {activeTab === "tours" && "Tours"}
                {activeTab === "customers" && "Customers"}
                {activeTab === "settings" && "Settings"}
              </h1>
              <p className={`mt-1 text-sm ${mutedCls}`}>
                {activeTab === "overview"
                  ? "Trips, bookings, travellers and suppliers for your travel agency."
                  : activeTab === "bookings"
                    ? "Trips your customers have booked."
                    : "Kerala tours, enquiries, vehicles, and bookings for Black List Travel Hub."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {activeTab === "bookings" && (
                <button
                  type="button"
                  onClick={exportBookings}
                  className={`inline-flex min-h-[38px] items-center gap-2 rounded-[10px] border px-3.5 py-2 text-sm font-medium ${surfaceCls}`}
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v4h14v-4" />
                  </svg>
                  Export
                </button>
              )}
              {activeTab !== "bookings" && (
                <select
                  aria-label="Date range"
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  className={`min-h-[38px] rounded-[10px] border px-3 text-sm ${inputCls}`}
                >
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                  <option>This year</option>
                </select>
              )}
              <Link
                href="/#book-a-tour"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[10px] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-95"
              >
                <span>+ New booking</span>
              </Link>
            </div>
          </div>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <>
              {!liveData && (
                <div className="rounded-[14px] border border-[#d6e3d8] bg-[#eef5ef] px-5 py-4 text-sm text-[#315c4b]">
                  Preview mode: these module screens show sample records until Firebase is configured.
                </div>
              )}

              {liveData && !overview && !overviewError && (
                <div className={`rounded-[14px] border p-5 text-sm ${surfaceCls}`}>
                  Loading live overview data...
                </div>
              )}
              {overviewError && (
                <div className="rounded-[14px] border border-[var(--color-error-border)] bg-[var(--color-error-bg)] p-5 text-sm text-[var(--color-error)]">
                  {overviewError}
                </div>
              )}

              {(!liveData || overview) && (
                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    { label: "Total packages", value: overview?.totalPackages ?? packages.length, tab: "packages" as AdminTab },
                    { label: "Published packages", value: overview?.publishedPackages ?? packages.length, tab: "packages" as AdminTab },
                    { label: "New enquiries", value: overview?.newEnquiries ?? enquiries.filter((item) => item.status === "New").length, tab: "enquiries" as AdminTab },
                    { label: "Confirmed bookings", value: overview?.confirmedBookings ?? bookings.filter((item) => item.bookingStatus === "Confirmed").length, tab: "bookings" as AdminTab },
                  ].map((card) => (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => selectTab(card.tab)}
                      className={`rounded-[14px] border p-5 text-left shadow-xs transition-colors hover:border-[var(--color-primary)] ${surfaceCls}`}
                    >
                      <p className={`text-xs font-medium ${mutedCls}`}>{card.label}</p>
                      <p className={`mt-2 font-serif text-3xl font-bold ${headingCls}`}>{card.value}</p>
                    </button>
                  ))}
                </div>
              )}

              {(!liveData || overview) && (
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    { label: "Upcoming tours", value: overview?.upcomingTours ?? 0 },
                    { label: "Active tours", value: overview?.activeTours ?? 0 },
                    { label: "Available vehicles", value: overview?.availableVehicles ?? FLEET_VEHICLES.length },
                  ].map((card) => (
                    <div key={card.label} className={`rounded-[14px] border p-5 ${surfaceCls}`}>
                      <p className={`text-xs font-medium ${mutedCls}`}>{card.label}</p>
                      <p className={`mt-2 font-serif text-3xl font-bold ${headingCls}`}>{card.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Recent Enquiries + Latest Activity 2:1 Row */}
              <div className="grid gap-5 lg:grid-cols-3">
                <div className={`overflow-hidden rounded-[14px] border shadow-xs lg:col-span-2 ${surfaceCls}`}>
                  <div className="flex items-center justify-between px-5 py-4">
                    <h2 className={`text-base font-semibold ${headingCls}`}>Recent enquiries</h2>
                    <button
                      type="button"
                      onClick={() => selectTab("enquiries")}
                      className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      View all
                    </button>                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead className={`border-y text-xs uppercase tracking-[0.04em] ${tableHeadCls}`}>
                        <tr>
                          <th className="px-5 py-2.5">Enquiry</th>
                          <th className="px-5 py-2.5">Traveller</th>
                          <th className="px-5 py-2.5">Package</th>
                          <th className="px-5 py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className={`divide-y ${rowHoverCls}`}>
                        {(liveData ? overview?.recentEnquiries ?? [] : enquiries).slice(0, 5).map((enq) => (
                          <tr key={enq.id}>
                            <td className={`px-5 py-3 font-mono text-xs font-semibold ${headingCls}`}>
                              {enq.id}
                            </td>
                            <td className="px-5 py-3">
                              <div className="flex items-center gap-2.5">
                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#DCE6DF] text-[11px] font-bold text-[var(--color-primary)]">
                                  {getInitials(enq.customerName)}
                                </span>
                                <span className={`font-medium ${headingCls}`}>{enq.customerName}</span>
                              </div>
                            </td>
                            <td className="px-5 py-3">{enq.packageName}</td>
                            <td className="px-5 py-3">
                              <StatusBadge status={enq.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className={`rounded-[14px] border p-5 shadow-xs ${surfaceCls}`}>
                  <div className="mb-3 flex items-center justify-between">
                    <h2 className={`text-base font-semibold ${headingCls}`}>Latest activity</h2>
                    <button
                      type="button"
                      onClick={() => selectTab("bookings")}
                      className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                    >
                      Bookings
                    </button>
                  </div>
                  {liveData ? (
                    overview?.recentActivity.length ? (
                      <ul className={`divide-y ${darkMode ? "divide-[#2a2f3a]" : "divide-[var(--color-border)]"}`}>
                        {overview.recentActivity.map((item) => (
                          <li key={item.id} className="py-3 first:pt-1 last:pb-0">
                            <p className={`text-sm font-semibold ${headingCls}`}>{item.title}</p>
                            {item.detail && <p className={`text-xs ${mutedCls}`}>{item.detail}</p>}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={`text-sm ${mutedCls}`}>No recorded activity yet.</p>
                    )
                  ) : (
                    <p className={`text-sm ${mutedCls}`}>Activity history will appear after Firebase is configured.</p>
                  )}
                </div>
              </div>
            </>
          )}

          {/* ENQUIRIES TAB */}
          {activeTab === "enquiries" && (
            <AdminCrudSection
              collectionName="enquiries"
              liveMode={liveData}
              title="Enquiries"
              description="Review WhatsApp enquiries, update their status and retain internal notes."
              primaryLabel="Enquiry"
              previewRecords={SAMPLE_ENQUIRIES.map((enquiry) => ({
                id: enquiry.id,
                customerName: enquiry.customerName,
                customerPhone: enquiry.customerPhone,
                packageName: enquiry.packageName,
                status: enquiry.status,
              }))}
              fields={[
                { name: "customerName", label: "Customer name", required: true, wide: true },
                { name: "customerEmail", label: "Email" },
                { name: "customerPhone", label: "Phone", required: true },
                { name: "packageName", label: "Interested package" },
                { name: "packageId", label: "Package ID" },
                { name: "customerId", label: "Customer ID" },
                { name: "travelDates", label: "Preferred travel date" },
                { name: "travellers", label: "Number of travellers", type: "number" },
                { name: "status", label: "Enquiry status", type: "select", required: true, options: ["New", "Contacted", "Discussion", "Quoted", "Converted", "Closed"] },
                { name: "notes", label: "Notes", type: "textarea", wide: true },
                { name: "internalNotes", label: "Internal notes", type: "textarea", wide: true },
              ]}
            />
          )}

          {/* BOOKINGS TAB */}
          {activeTab === "bookings" && (
            <AdminCrudSection
              collectionName="bookings"
              liveMode={liveData}
              title="Bookings"
              description="Create manual bookings and track payments outside the online checkout."
              primaryLabel="Booking"
              previewRecords={SAMPLE_BOOKINGS.map((booking) => ({
                id: booking.id,
                referenceCode: booking.referenceCode,
                customerName: booking.customerName,
                packageName: booking.packageName,
                travelDate: booking.departureDate,
                travellerCount: booking.travellers,
                bookingStatus: booking.bookingStatus,
                paymentStatus: booking.paymentStatus,
              }))}
              fields={[
                { name: "referenceCode", label: "Booking reference", required: true, wide: true },
                { name: "customerId", label: "Customer ID", required: true },
                { name: "customerName", label: "Customer name", required: true },
                { name: "customerPhone", label: "Customer phone" },
                { name: "enquiryId", label: "Associated enquiry ID" },
                { name: "packageId", label: "Package ID", required: true },
                { name: "packageName", label: "Package name", required: true },
                { name: "tourId", label: "Tour ID" },
                { name: "travellerCount", label: "Number of travellers", type: "number", required: true },
                { name: "travelDate", label: "Travel date", type: "date", required: true },
                { name: "agreedTotalAmount", label: "Agreed total amount", type: "number" },
                { name: "amountReceived", label: "Amount received", type: "number" },
                { name: "bookingStatus", label: "Booking status", type: "select", required: true, options: ["Pending Confirmation", "Confirmed", "Cancelled", "Completed"] },
                { name: "paymentStatus", label: "Payment status", type: "select", required: true, options: ["Unpaid", "Advance Paid", "Partially Paid", "Paid"] },
                { name: "paymentMethod", label: "Payment method" },
                { name: "paymentDate", label: "Payment date", type: "date" },
                { name: "internalNotes", label: "Internal notes", type: "textarea", wide: true },
              ]}
            />
          )}

          {/* PACKAGES TAB */}
          {activeTab === "packages" && (
            <AdminCrudSection
              collectionName="packages"
              liveMode={liveData}
              title="Package catalogue"
              description="Manage advertised packages and keep publication and availability separate."
              primaryLabel="Package"
              previewRecords={PUBLIC_PACKAGES.map((pkg) => ({
                id: pkg.slug,
                name: pkg.name,
                destinationName: pkg.destinationName,
                duration: pkg.duration,
                publicationStatus: "Published",
                availabilityStatus: "Available",
              }))}
              fields={[
                { name: "name", label: "Package name", required: true, wide: true },
                { name: "destinationName", label: "Destination", required: true },
                { name: "destinationId", label: "Destination ID" },
                { name: "duration", label: "Duration", required: true },
                { name: "summary", label: "Short description", type: "textarea", wide: true },
                { name: "coverImage", label: "Cover image path", wide: true },
                { name: "publicationStatus", label: "Publication", type: "select", required: true, options: ["Draft", "Published", "Unpublished"] },
                { name: "availabilityStatus", label: "Availability", type: "select", required: true, options: ["Available", "Limited Availability", "Fully Booked", "Temporarily Unavailable"] },
                { name: "featured", label: "Featured", type: "select", options: ["true", "false"] },
              ]}
            />
          )}

          {/* DESTINATIONS TAB */}
          {activeTab === "destinations" && (
            <AdminCrudSection
              collectionName="destinations"
              liveMode={liveData}
              title="Destinations"
              description="Maintain destinations shown on the public website."
              primaryLabel="Destination"
              previewRecords={DESTINATIONS.map((destination) => ({
                id: destination.slug,
                name: destination.name,
                country: "India",
                region: destination.region,
                publicationStatus: "Published",
                featured: destination.slug === "kerala",
              }))}
              fields={[
                { name: "name", label: "Destination name", required: true, wide: true },
                { name: "country", label: "Country", required: true },
                { name: "region", label: "Region", required: true },
                { name: "shortDescription", label: "Short description", type: "textarea", wide: true },
                { name: "detailedDescription", label: "Detailed description", type: "textarea", wide: true },
                { name: "coverImage", label: "Cover image path", wide: true },
                { name: "publicationStatus", label: "Publication", type: "select", required: true, options: ["Draft", "Published", "Unpublished"] },
                { name: "featured", label: "Featured", type: "select", options: ["true", "false"] },
              ]}
            />
          )}

          {/* VEHICLES TAB */}
          {activeTab === "vehicles" && (
            <AdminCrudSection
              collectionName="vehicles"
              liveMode={liveData}
              title="Vehicles"
              description="Maintain vehicle details, status and assignment availability."
              primaryLabel="Vehicle"
              previewRecords={FLEET_VEHICLES.map((vehicle) => ({
                id: vehicle.id,
                name: vehicle.name,
                modelName: vehicle.modelName,
                registrationNumber: "Not configured",
                seatingCapacity: vehicle.capacity,
                vehicleStatus: "Available",
              }))}
              fields={[
                { name: "name", label: "Vehicle name / model", required: true, wide: true },
                { name: "registrationNumber", label: "Registration number", required: true },
                { name: "vehicleType", label: "Vehicle type", required: true },
                { name: "seatingCapacity", label: "Seating capacity", type: "number", required: true },
                { name: "driverName", label: "Driver name" },
                { name: "driverContact", label: "Driver contact" },
                { name: "vehicleStatus", label: "Vehicle status", type: "select", required: true, options: ["Available", "Assigned", "On Trip", "Maintenance"] },
                { name: "internalNotes", label: "Internal notes", type: "textarea", wide: true },
              ]}
            />
          )}

          {activeTab === "tours" && (
            <AdminCrudSection
              collectionName="tours"
              liveMode={liveData}
              title="Tours"
              description="Schedule package departures and prevent overlapping vehicle assignments."
              primaryLabel="Tour"
              overlapCheck
              fields={[
                { name: "name", label: "Tour name", required: true, wide: true },
                { name: "packageId", label: "Associated package ID", required: true },
                { name: "departureDate", label: "Departure date", type: "date", required: true },
                { name: "returnDate", label: "Return date", type: "date", required: true },
                { name: "departureLocation", label: "Departure location", required: true },
                { name: "maximumCapacity", label: "Maximum capacity", type: "number", required: true },
                { name: "confirmedTravellerCount", label: "Confirmed travellers", type: "number" },
                { name: "assignedVehicleId", label: "Assigned vehicle ID" },
                { name: "assignedDriver", label: "Assigned driver" },
                { name: "tourCoordinator", label: "Tour coordinator" },
                { name: "tourStatus", label: "Tour status", type: "select", required: true, options: ["Upcoming", "Active", "Completed", "Cancelled"] },
                { name: "internalNotes", label: "Internal notes", type: "textarea", wide: true },
              ]}
            />
          )}

          {activeTab === "customers" && (
            <AdminCrudSection
              collectionName="customers"
              liveMode={liveData}
              title="Customers"
              description="Maintain one customer record per phone or email where possible."
              primaryLabel="Customer"
              previewRecords={SAMPLE_ENQUIRIES.map((enquiry) => ({
                id: enquiry.id,
                name: enquiry.customerName,
                phone: enquiry.customerPhone,
                email: enquiry.customerEmail,
                internalNotes: "",
              }))}
              fields={[
                { name: "name", label: "Customer name", required: true, wide: true },
                { name: "phone", label: "Phone number", required: true },
                { name: "email", label: "Email" },
                { name: "internalNotes", label: "Internal notes", type: "textarea", wide: true },
              ]}
            />
          )}

          {activeTab === "settings" && (
            <AdminCrudSection
              collectionName="settings"
              liveMode={liveData}
              title="Agency settings"
              description="Maintain agency contact information and operational preferences."
              primaryLabel="Setting"
              fields={[
                { name: "name", label: "Setting name", required: true, wide: true },
                { name: "agencyName", label: "Agency name" },
                { name: "whatsappNumber", label: "WhatsApp business number" },
                { name: "phone", label: "Public phone" },
                { name: "email", label: "Public email" },
                { name: "address", label: "Office address", type: "textarea", wide: true },
              ]}
            />
          )}
        </main>
      </div>

    </div>
  );
}
