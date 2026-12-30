"use client";

/**
 * Direct-to-Cloudinary image uploads using an unsigned upload preset.
 *
 * Files are uploaded from the admin's browser straight to Cloudinary and the
 * resulting secure URL is stored in Firestore. Keep the upload preset
 * unsigned and restricted to the asset folder used on the Cloudinary side.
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

function cloudinaryConfig(): { cloudName: string; uploadPreset: string } | null {
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim();
  const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET?.trim();
  if (!cloudName || !uploadPreset) return null;
  return { cloudName, uploadPreset };
}

export function isImageUploadConfigured(): boolean {
  return cloudinaryConfig() !== null;
}

interface UploadOptions {
  /** Retained for call-site compatibility; the Cloudinary preset controls the asset folder. */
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

interface CloudinaryUploadResponse {
  secure_url?: string;
  public_id?: string;
  error?: { message?: string };
}

function formatCloudinaryError(status: number, data: CloudinaryUploadResponse): string {
  if (status === 400 || status === 401 || status === 403) {
    const detail = data.error?.message;
    return detail
      ? `Cloudinary rejected the upload: ${detail}`
      : "Cloudinary rejected the upload. Confirm the cloud name and that the upload preset is unsigned.";
  }
  if (status === 413) {
    return "Choose an image smaller than 10 MB.";
  }
  if (status === 429) {
    return "Too many uploads right now. Please wait a moment and try again.";
  }
  return "The image could not be uploaded. Please try again.";
}

/**
 * Uploads one image to Cloudinary and resolves with its public URL.
 * Rejects with a message that can be shown directly in the admin panel.
 */
export function uploadImage(
  file: File,
  options: UploadOptions = {}
): Promise<UploadedImage> {
  const config = cloudinaryConfig();
  if (!config) {
    return Promise.reject(
      new Error(
        "Cloudinary uploads are not configured. Add NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME and NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET to .env.local and rebuild the site."
      )
    );
  }

  const invalid = validate(file);
  if (invalid) return Promise.reject(new Error(invalid));

  const form = new FormData();
  form.append("file", file);
  form.append("upload_preset", config.uploadPreset);

  const endpoint = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    config.cloudName
  )}/image/upload`;

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("POST", endpoint);

    request.upload.onprogress = (event) => {
      if (!event.lengthComputable || event.total <= 0 || !options.onProgress) return;
      options.onProgress(Math.round((event.loaded / event.total) * 100));
    };

    request.onerror = () => {
      reject(
        new Error(
          "The image could not be uploaded. Check your internet connection and try again."
        )
      );
    };
    request.onabort = () => reject(new Error("The upload was cancelled."));
    request.ontimeout = () => reject(new Error("The upload timed out. Please try again."));

    request.onload = () => {
      let data: CloudinaryUploadResponse = {};
      try {
        data = JSON.parse(request.responseText) as CloudinaryUploadResponse;
      } catch {
        // Keep the default error message if the response is not JSON.
      }

      if (request.status >= 200 && request.status < 300 && data.secure_url) {
        resolve({
          url: data.secure_url,
          path: data.public_id ?? "",
        });
        return;
      }

      reject(new Error(formatCloudinaryError(request.status, data)));
    };

    request.send(form);
  });
}
