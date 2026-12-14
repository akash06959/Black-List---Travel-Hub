interface ImageGalleryProps {
  images: { src: string; alt: string }[];
}

export function ImageGallery({ images }: ImageGalleryProps) {
  if (images.length === 0) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {images.map((image) => (
        <div
          key={image.src}
          className="aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-soft-accent)]"
        >
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      ))}
    </div>
  );
}
