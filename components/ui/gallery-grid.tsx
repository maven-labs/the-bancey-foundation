"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { GalleryAsset } from "@/lib/hygraph";

function GalleryGrid({ images }: { images: GalleryAsset[] }) {
  const [selected, setSelected] = useState<GalleryAsset | null>(null);

  // Tile the images to fill the strip (aim for ~38 items)
  const tiles: GalleryAsset[] = [];
  while (tiles.length < 38) {
    tiles.push(...images);
  }
  const galleryTiles = tiles.slice(0, Math.max(38, images.length));

  useEffect(() => {
    if (!selected) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selected]);

  return (
    <>
      <div className="relative left-1/2 mt-6 h-[50svh] min-h-80 w-screen -translate-x-1/2 overflow-hidden bg-foreground p-1 md:mt-8 md:min-h-88 lg:min-h-96">
        <div className="columns-3 gap-1 sm:columns-4 md:columns-6 lg:columns-8">
          {galleryTiles.map((image, index) => {
            const isPortrait = image.height > image.width * 1.2;
            const isLandscape = image.width > image.height * 1.2;
            const w = isPortrait ? 360 : isLandscape ? 540 : 360;
            const h = isPortrait ? 540 : isLandscape ? 360 : 360;

            return (
              <button
                key={`${image.id}-${index}`}
                type="button"
                onClick={() => setSelected(image)}
                className="group relative mb-1 block w-full break-inside-avoid overflow-hidden bg-muted text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                aria-label={`View image: ${image.alt ?? image.fileName}`}
              >
                <Image
                  src={image.url}
                  alt={image.alt ?? image.fileName}
                  width={w}
                  height={h}
                  sizes="(min-width: 1024px) 13vw, (min-width: 768px) 17vw, (min-width: 640px) 25vw, 33vw"
                  loading={index < 4 ? "eager" : "lazy"}
                  className="h-auto w-full transition duration-700 ease-out group-hover:scale-105 group-hover:opacity-95"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/0 transition duration-300 group-hover:bg-black/10" />
              </button>
            );
          })}
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selected.alt ?? selected.fileName}
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[92svh] w-full max-w-4xl overflow-hidden bg-background shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6 border-b p-4 md:p-5">
              <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                {selected.alt ?? selected.fileName}
              </p>
              <button
                type="button"
                className="shrink-0 text-2xl leading-none text-muted-foreground transition hover:text-foreground"
                onClick={() => setSelected(null)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <div className="max-h-[72svh] bg-muted">
              <Image
                src={selected.url}
                alt={selected.alt ?? selected.fileName}
                width={selected.width ?? 1200}
                height={selected.height ?? 800}
                className="max-h-[72svh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default GalleryGrid;
