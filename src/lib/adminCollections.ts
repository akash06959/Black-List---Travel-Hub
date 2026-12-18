"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  type DocumentData,
} from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase";

export interface AdminCollectionRecord {
  id: string;
  [key: string]: unknown;
}

/** Tells the public site to reload Firestore content after an admin save. */
function notifyContentUpdated(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("blt:content-updated"));
}

function timestampValue(value: unknown): number {
  if (typeof value === "string") {
    const parsed = Date.parse(value);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (value && typeof value === "object" && "toDate" in value) {
    const toDate = (value as { toDate: unknown }).toDate;
    if (typeof toDate === "function") {
      const date = (toDate as () => Date).call(value);
      if (date instanceof Date) return date.getTime();
    }
  }
  return 0;
}

export async function loadAdminCollection(
  collectionName: string,
  maxResults = 100
): Promise<AdminCollectionRecord[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  // Sorting happens in the browser because records created by the public forms
  // may not have every timestamp field. A Firestore orderBy on a missing field
  // silently drops those documents.
  const snapshot = await getDocs(
    query(collection(db, collectionName), limit(maxResults))
  );
  const records: AdminCollectionRecord[] = snapshot.docs.map((record) => ({
    id: record.id,
    ...record.data(),
  }));
  return records.sort(
    (a, b) =>
      timestampValue(b.updatedAt ?? b.createdAt) -
      timestampValue(a.updatedAt ?? a.createdAt)
  );
}

export async function loadCollectionRecords(
  collectionName: string,
  maxResults = 500
): Promise<AdminCollectionRecord[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const snapshot = await getDocs(
    query(collection(db, collectionName), limit(maxResults))
  );
  return snapshot.docs.map((record) => ({
    id: record.id,
    ...record.data(),
  }));
}

export async function createAdminRecord(
  collectionName: string,
  values: Record<string, unknown>
): Promise<string> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  const reference = await addDoc(collection(db, collectionName), {
    ...values,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  notifyContentUpdated();
  return reference.id;
}

export async function updateAdminRecord(
  collectionName: string,
  id: string,
  values: Record<string, unknown>
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await updateDoc(doc(db, collectionName, id), {
    ...values,
    updatedAt: serverTimestamp(),
  });
  notifyContentUpdated();
}

/**
 * Creates or replaces a record with a known document id (for example a package
 * slug). Used by the content editors so public pages can fetch documents by
 * slug without an extra index query.
 */
export async function saveAdminRecord(
  collectionName: string,
  id: string,
  values: Record<string, unknown>,
  isCreate: boolean
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await setDoc(
    doc(db, collectionName, id),
    {
      ...values,
      ...(isCreate ? { createdAt: serverTimestamp() } : {}),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  notifyContentUpdated();
}

export async function deleteAdminRecord(
  collectionName: string,
  id: string
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, collectionName, id));
  notifyContentUpdated();
}

export function hasOverlappingTour(
  records: AdminCollectionRecord[],
  values: Record<string, unknown>,
  excludedId?: string
): boolean {
  if (values.assignedVehicleId && values.vehicleStatus === "Maintenance") return true;

  const start = String(values.departureDate ?? "");
  const end = String(values.returnDate ?? "");
  if (!start || !end) return false;

  return records.some((record) => {
    if (record.id === excludedId) return false;
    if (record.assignedVehicleId !== values.assignedVehicleId) return false;
    if (record.tourStatus === "Cancelled") return false;

    const otherStart = String(record.departureDate ?? "");
    const otherEnd = String(record.returnDate ?? "");
    if (!otherStart || !otherEnd) return false;

    return start <= otherEnd && end >= otherStart;
  });
}

export function normalizeAdminRecord(data: DocumentData): Record<string, unknown> {
  return { ...data };
}
