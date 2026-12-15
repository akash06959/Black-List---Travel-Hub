"use client";

import {
  collection,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  doc,
  where,
  type DocumentData,
} from "firebase/firestore";
import { getFirestoreDb } from "@/lib/firebase";

export interface AdminOverview {
  totalPackages: number;
  publishedPackages: number;
  newEnquiries: number;
  confirmedBookings: number;
  upcomingTours: number;
  activeTours: number;
  availableVehicles: number;
  recentEnquiries: AdminEnquiry[];
  recentActivity: AdminActivity[];
}

export interface AdminEnquiry {
  id: string;
  customerName: string;
  phone: string;
  packageName: string;
  status: string;
  createdAt: string;
}

export interface AdminActivity {
  id: string;
  title: string;
  detail: string;
  createdAt: string;
}

function readString(data: DocumentData, keys: string[], fallback = ""): string {
  for (const key of keys) {
    const value = data[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return fallback;
}

function readTimestamp(data: DocumentData, keys: string[]): string {
  for (const key of keys) {
    const value = data[key];
    if (value?.toDate instanceof Function) {
      return value.toDate().toISOString();
    }
    if (typeof value === "string") return value;
  }
  return "";
}

async function countCollection(
  collectionName: string,
  field?: string,
  value?: unknown
): Promise<number> {
  const db = getFirestoreDb();
  if (!db) return 0;
  const reference = field
    ? query(collection(db, collectionName), where(field, "==", value))
    : collection(db, collectionName);
  const snapshot = await getCountFromServer(reference);
  return snapshot.data().count;
}

export async function isAdminUser(uid: string): Promise<boolean> {
  const db = getFirestoreDb();
  if (!db) return false;
  const snapshot = await getDoc(doc(db, "admins", uid));
  if (!snapshot.exists()) return false;
  return snapshot.data().active !== false;
}

export async function loadAdminOverview(): Promise<AdminOverview> {
  const db = getFirestoreDb();
  if (!db) {
    throw new Error("Firebase is not configured.");
  }

  const [
    totalPackages,
    publishedPackages,
    newEnquiries,
    confirmedBookings,
    upcomingTours,
    activeTours,
    availableVehicles,
  ] = await Promise.all([
    countCollection("packages"),
    countCollection("packages", "publicationStatus", "Published"),
    countCollection("enquiries", "status", "New"),
    countCollection("bookings", "bookingStatus", "Confirmed"),
    countCollection("tours", "tourStatus", "Upcoming"),
    countCollection("tours", "tourStatus", "Active"),
    countCollection("vehicles", "vehicleStatus", "Available"),
  ]);

  const recentEnquirySnapshot = await getDocs(
    query(collection(db, "enquiries"), orderBy("createdAt", "desc"), limit(5))
  );

  const recentEnquiries = recentEnquirySnapshot.docs.map((record) => {
    const data = record.data();
    return {
      id: record.id,
      customerName: readString(data, ["customerName", "name"]),
      phone: readString(data, ["customerPhone", "phone"]),
      packageName: readString(data, ["packageName", "interestedPackage"]),
      status: readString(data, ["status"], "New"),
      createdAt: readTimestamp(data, ["createdAt"]),
    };
  });

  let recentActivity: AdminActivity[] = [];
  try {
    const activitySnapshot = await getDocs(
      query(collection(db, "activityLogs"), orderBy("createdAt", "desc"), limit(8))
    );
    recentActivity = activitySnapshot.docs.map((record) => {
      const data = record.data();
      return {
        id: record.id,
        title: readString(data, ["title", "action"]),
        detail: readString(data, ["detail", "description"]),
        createdAt: readTimestamp(data, ["createdAt"]),
      };
    });
  } catch {
    recentActivity = [];
  }

  return {
    totalPackages,
    publishedPackages,
    newEnquiries,
    confirmedBookings,
    upcomingTours,
    activeTours,
    availableVehicles,
    recentEnquiries,
    recentActivity,
  };
}
