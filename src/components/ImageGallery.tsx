interface ImageGalleryProps {
  images: { src: string; alt: string }[];
}

import Image from "next/image";

export function ImageGallery({ images }: ImageGalleryProps) {
  if (images.length === 0) return null;

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      {images.map((image) => (
        <div
          key={image.src}
          className="relative aspect-[16/10] overflow-hidden border border-[var(--color-border)] bg-[var(--color-soft-accent)]"
        >
          <Image
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 border border-white/20"
          />
        </div>
      ))}
    </div>
  );
}
