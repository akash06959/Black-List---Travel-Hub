"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type DocumentData,
  type QueryConstraint,
} from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase";

export interface AdminCollectionRecord {
  id: string;
  [key: string]: unknown;
}

export async function loadAdminCollection(
  collectionName: string,
  maxResults = 100
): Promise<AdminCollectionRecord[]> {
  const db = getFirestoreDb();
  if (!db) return [];

  const constraints: QueryConstraint[] = [limit(maxResults)];
  try {
    constraints.unshift(orderBy("updatedAt", "desc"));
  } catch {
    // Collection order is optional.
  }

  const snapshot = await getDocs(query(collection(db, collectionName), ...constraints));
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
}

export async function deleteAdminRecord(
  collectionName: string,
  id: string
): Promise<void> {
  const db = getFirestoreDb();
  if (!db) throw new Error("Firebase is not configured.");
  await deleteDoc(doc(db, collectionName, id));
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
