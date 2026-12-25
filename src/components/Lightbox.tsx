"use client";

import { useEffect, useRef } from "react";

export type LightboxPhoto = {
  src: string;
  file: string;
  caption: string;
};

export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: readonly LightboxPhoto[];
  index: number;
  onClose: () => void;
  onIndex: (next: number) => void;
}) {
  const photo = photos[index];
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onIndex((index + 1) % photos.length);
      if (event.key === "ArrowLeft") onIndex((index - 1 + photos.length) % photos.length);
    }
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, onClose, onIndex, photos.length]);

  if (!photo) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onTouchStart={(event) => {
        touchX.current = event.changedTouches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (touchX.current == null) return;
        const delta = (event.changedTouches[0]?.clientX ?? 0) - touchX.current;
        touchX.current = null;
        if (delta > 50) onIndex((index - 1 + photos.length) % photos.length);
        if (delta < -50) onIndex((index + 1) % photos.length);
      }}
    >
      <div className="lightbox-bar">
        <p>
          {index + 1} / {photos.length}
        </p>
        <button className="icon-btn" type="button" onClick={onClose} aria-label="Close photo">
          ✕
        </button>
      </div>
      <div className="lightbox-stage">
        <button
          className="icon-btn lightbox-nav prev"
          type="button"
          aria-label="Previous photo"
          onClick={() => onIndex((index - 1 + photos.length) % photos.length)}
        >
          ‹
        </button>
        <img src={photo.src} alt={photo.caption} />
        <button
          className="icon-btn lightbox-nav next"
          type="button"
          aria-label="Next photo"
          onClick={() => onIndex((index + 1) % photos.length)}
        >
          ›
        </button>
      </div>
      <div className="lightbox-footer">
        <p>{photo.caption}</p>
        <a className="ghost-btn" href={photo.src} download={photo.file}>
          Download
        </a>
      </div>
    </div>
  );
}
