"use client";

import { useRef, useState, type ChangeEvent } from "react";
import {
  ACCEPTED_IMAGE_TYPES,
  isImageUploadConfigured,
  uploadImage,
} from "@/lib/uploads";

interface ImageUploadButtonProps {
  onUploaded: (url: string) => void;
  onError: (message: string) => void;
  disabled?: boolean;
  /** Firebase Storage subfolder under `uploads/`. */
  folder?: string;
  /** Button label when idle. */
  label?: string;
  /** Allow selecting multiple images at once. */
  multiple?: boolean;
  /** Small helper text shown next to the button. */
  hint?: string;
}

/**
 * File picker that uploads images directly from device storage to Firebase Storage
 * and returns each public download URL.
 */
export function ImageUploadButton({
  onUploaded,
  onError,
  disabled = false,
  folder = "general",
  label = "Upload image",
  multiple = false,
  hint = "JPG, PNG, WebP or AVIF · up to 10 MB",
}: ImageUploadButtonProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [batchStatus, setBatchStatus] = useState("");
  const configured = isImageUploadConfigured();

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    // Allow picking the same file again after a failed attempt.
    event.target.value = "";
    if (files.length === 0) return;

    setUploading(true);
    setProgress(0);
    setBatchStatus("");
    onError("");

    try {
      for (let index = 0; index < files.length; index += 1) {
        if (files.length > 1) {
          setBatchStatus(`${index + 1}/${files.length} `);
        }
        setProgress(0);
        const uploaded = await uploadImage(files[index], {
          folder,
          onProgress: setProgress,
        });
        onUploaded(uploaded.url);
      }
    } catch (error) {
      onError(
        error instanceof Error
          ? error.message
          : "The image could not be uploaded. Please try again."
      );
    } finally {
      setUploading(false);
      setProgress(0);
      setBatchStatus("");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        disabled={disabled || uploading || !configured}
        onClick={() => inputRef.current?.click()}
        className="h-9 rounded-[8px] border border-[var(--color-primary)] bg-[var(--color-surface)] px-3 text-sm font-semibold text-[var(--color-primary)] transition hover:bg-[var(--color-soft-accent)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {uploading ? `Uploading ${batchStatus}${progress}%` : label}
      </button>
      {!configured ? (
        <span className="text-[11px] text-[var(--color-muted)]">
          Add the Cloudinary cloud name and upload preset to .env.local to enable uploads.
        </span>
      ) : (
        hint &&
        !uploading && (
          <span className="text-[11px] text-[var(--color-muted)]">{hint}</span>
        )
      )}
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_IMAGE_TYPES.join(",")}
        multiple={multiple}
        onChange={(event) => void handleChange(event)}
        className="hidden"
      />
    </div>
  );
}
