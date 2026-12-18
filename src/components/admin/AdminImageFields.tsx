"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageUploadButton } from "@/components/admin/ImageUploadButton";

interface AdminImageFieldProps {
  name: string;
  defaultValue: string;
  folder: string;
  disabled?: boolean;
}

/**
 * Single-image upload field with live preview, replacing raw URL text inputs.
 * Submits the uploaded download URL (or existing path) via a hidden input.
 */
export function AdminImageField({
  name,
  defaultValue,
  folder,
  disabled = false,
}: AdminImageFieldProps) {
  const [url, setUrl] = useState(defaultValue);
  const [uploadError, setUploadError] = useState("");

  return (
    <div className="space-y-2.5">
      <input type="hidden" name={name} value={url} />

      {url ? (
        <div className="relative aspect-[16/9] max-w-sm overflow-hidden rounded-[8px] border border-[var(--color-border)] bg-[var(--color-soft-accent)]">
          <Image
            src={url}
            alt="Uploaded preview"
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, 384px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="flex aspect-[16/9] max-w-sm items-center justify-center rounded-[8px] border border-dashed border-[var(--color-border)] bg-[var(--color-background)] px-4 text-center text-xs text-[var(--color-muted)]">
          No image selected. Upload an image from your device.
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <ImageUploadButton
          folder={folder}
          disabled={disabled}
          label={url ? "Replace image" : "Upload image"}
          onUploaded={(uploadedUrl) => {
            setUrl(uploadedUrl);
            setUploadError("");
          }}
          onError={setUploadError}
        />
        {url && (
          <button
            type="button"
            disabled={disabled}
            onClick={() => {
              setUrl("");
              setUploadError("");
            }}
            className="text-xs font-semibold text-[var(--color-error)] disabled:opacity-50"
          >
            Remove
          </button>
        )}
      </div>

      {uploadError && (
        <p role="alert" className="text-xs text-[var(--color-error)]">
          {uploadError}
        </p>
      )}
    </div>
  );
}

interface GalleryItem {
  src: string;
  alt: string;
}

function parseGalleryLines(raw: string): GalleryItem[] {
  return raw
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [src, ...altParts] = line.split("|");
      return { src: src.trim(), alt: altParts.join("|").trim() };
    })
    .filter((item) => item.src.length > 0);
}

function serializeGalleryItems(items: GalleryItem[]): string {
  return items
    .filter((item) => item.src.trim().length > 0)
    .map((item) => `${item.src.trim()} | ${item.alt.trim()}`)
    .join("\n");
}

interface AdminGalleryFieldProps {
  name: string;
  defaultValue: string;
  folder: string;
  disabled?: boolean;
}

/**
 * Multi-image gallery uploader with thumbnails and per-image alt text.
 * Serializes back to `url | alt` lines in a hidden input for form submission.
 */
export function AdminGalleryField({
  name,
  defaultValue,
  folder,
  disabled = false,
}: AdminGalleryFieldProps) {
  const [items, setItems] = useState<GalleryItem[]>(() =>
    parseGalleryLines(defaultValue)
  );
  const [uploadError, setUploadError] = useState("");

  function updateAlt(index: number, alt: string) {
    setItems((current) =>
      current.map((item, idx) => (idx === index ? { ...item, alt } : item))
    );
  }

  function removeItem(index: number) {
    setItems((current) => current.filter((_, idx) => idx !== index));
  }

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={serializeGalleryItems(items)} />

      {items.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {items.map((item, index) => (
            <div
              key={`${item.src}-${index}`}
              className="rounded-[8px] border border-[var(--color-border)] bg-[var(--color-background)] p-2.5"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] border border-[var(--color-border)] bg-[var(--color-soft-accent)]">
                <Image
                  src={item.src}
                  alt={item.alt || `Gallery photo ${index + 1}`}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 100vw, 280px"
                  className="object-cover"
                />
              </div>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="text"
                  value={item.alt}
                  disabled={disabled}
                  onChange={(event) => updateAlt(index, event.target.value)}
                  placeholder="Image description (alt text)"
                  className="h-8 w-full rounded-[6px] border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 text-xs text-[var(--color-text)]"
                />
                <button
                  type="button"
                  disabled={disabled}
                  onClick={() => removeItem(index)}
                  className="shrink-0 text-xs font-semibold text-[var(--color-error)] disabled:opacity-50"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[8px] border border-dashed border-[var(--color-border)] bg-[var(--color-background)] px-4 py-5 text-center text-xs text-[var(--color-muted)]">
          No gallery photos yet. Upload one or more images from your device.
        </div>
      )}

      <ImageUploadButton
        folder={folder}
        disabled={disabled}
        multiple
        label="Upload gallery images"
        onUploaded={(uploadedUrl) => {
          setItems((current) => [...current, { src: uploadedUrl, alt: "" }]);
          setUploadError("");
        }}
        onError={setUploadError}
      />

      {uploadError && (
        <p role="alert" className="text-xs text-[var(--color-error)]">
          {uploadError}
        </p>
      )}
    </div>
  );
}
