"use client";

import {
  getDownloadURL,
  ref,
  uploadBytesResumable,
  type StorageError,
} from "firebase/storage";
import { getFirebaseStorage, isFirebaseConfigured } from "@/lib/firebase";

/**
 * Direct-to-Firebase-Storage image uploads.
 *
 * Files are uploaded from the admin's browser straight to Firebase Storage
 * under `uploads/<folder>/...` and the resulting download URL is stored in
 * Firestore.
 */

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;

export const ACCEPTED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
];

export interface UploadedImage {
  url: string;
  path: string;
}

export function isImageUploadConfigured(): boolean {
  return isFirebaseConfigured();
}

interface UploadOptions {
  folder?: string;
  onProgress?: (percent: number) => void;
}

function validate(file: File): string {
  if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
    return "Choose a JPG, PNG, WebP or AVIF image.";
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return "Choose an image smaller than 10 MB.";
  }
  return "";
}

function sanitizeFileName(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || "image";
}

function formatStorageError(error: StorageError): string {
  switch (error.code) {
    case "storage/unauthorized":
      return "You do not have permission to upload images. Confirm your administrator account is active and Storage rules are deployed.";
    case "storage/canceled":
      return "The upload was cancelled.";
    case "storage/unauthenticated":
      return "Sign in with a Firebase administrator account before uploading images.";
    default:
      return error.message || "The image could not be uploaded. Please try again.";
  }
}

/**
 * Uploads one image to Firebase Storage and resolves with its public download URL.
 * Rejects with a message that can be shown directly in the admin panel.
 */
export function uploadImage(
  file: File,
  options: UploadOptions = {}
): Promise<UploadedImage> {
  const storage = getFirebaseStorage();
  if (!storage) {
    return Promise.reject(
      new Error(
        "Firebase Storage is not configured. Add your Firebase settings in .env.local to upload images."
      )
    );
  }

  const invalid = validate(file);
  if (invalid) return Promise.reject(new Error(invalid));

  const folder = (options.folder ?? "general")
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, "")
    .replace(/^\/+|\/+$/g, "");
  const uniquePrefix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const path = `uploads/${folder || "general"}/${uniquePrefix}-${sanitizeFileName(file.name)}`;
  const storageRef = ref(storage, path);

  return new Promise((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type,
    });

    task.on(
      "state_changed",
      (snapshot) => {
        if (!snapshot.totalBytes || !options.onProgress) return;
        options.onProgress(
          Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100)
        );
      },
      (error) => {
        reject(new Error(formatStorageError(error as StorageError)));
      },
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve({ url, path });
        } catch {
          reject(new Error("The image uploaded, but its download URL could not be retrieved."));
        }
      }
    );
  });
}
