"use client";

import { signInWithEmailAndPassword, signOut, type User } from "firebase/auth";
import { getFirebaseAuth } from "@/lib/firebase";

const SESSION_STORAGE_KEY = "blt_admin_session";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000;

export interface AdminSession {
  email: string;
  expiresAt: number;
}

export function isAdminAuthConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_ADMIN_EMAIL?.trim() &&
      process.env.NEXT_PUBLIC_ADMIN_PASSWORD_HASH?.trim()
  );
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function verifyAdminCredentials(email: string, password: string): Promise<boolean> {
  const expectedEmail = normalizeEmail(process.env.NEXT_PUBLIC_ADMIN_EMAIL ?? "");
  const expectedHash = (process.env.NEXT_PUBLIC_ADMIN_PASSWORD_HASH ?? "").trim().toLowerCase();
  if (!expectedEmail || !expectedHash) return false;

  const normalizedEmail = normalizeEmail(email);
  const actualHash = await sha256Hex(`${normalizedEmail}:${password}`);
  return normalizedEmail === expectedEmail && actualHash === expectedHash;
}

export function getAdminSession(): AdminSession | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (
      typeof parsed.email !== "string" ||
      typeof parsed.expiresAt !== "number" ||
      parsed.expiresAt <= Date.now()
    ) {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return null;
    }

    return { email: parsed.email, expiresAt: parsed.expiresAt };
  } catch {
    return null;
  }
}

export function createAdminSession(email: string): AdminSession {
  const session: AdminSession = {
    email: normalizeEmail(email),
    expiresAt: Date.now() + SESSION_DURATION_MS,
  };
  window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(session));
  return session;
}

export function clearAdminSession(): void {
  if (typeof window === "undefined") return;
  window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
}

/**
 * Authenticates against Firebase so Firestore security rules can verify the
 * administrator. Throws when Firebase is not configured or the account does
 * not exist / the password is wrong.
 */
export async function signInFirebaseAdmin(
  email: string,
  password: string
): Promise<User | null> {
  const auth = getFirebaseAuth();
  if (!auth) return null;
  const credential = await signInWithEmailAndPassword(
    auth,
    email.trim().toLowerCase(),
    password
  );
  return credential.user;
}

export async function signOutFirebaseAdmin(): Promise<void> {
  const auth = getFirebaseAuth();
  if (auth) await signOut(auth);
}

