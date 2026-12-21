"use client";

import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import photos from "./piling-photos.json";
import { PhotoViewer } from "./PhotoViewer";

const baseUrl = "https://raw.githubusercontent.com/Kirolos-Naeim/PilingPics/refs/heads/main/";
export const pilingCount = photos.length;

function wrap(index: number) {
  return (index + pilingCount) % pilingCount;
}

function PilingPhoto({ index, arabic }: { index: number; arabic: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <span className="piling-unavailable">{arabic ? "تعذّر تحميل الصورة" : "Photo unavailable"}</span>;
  }
  return (
    <OptimizedImage
      src={baseUrl + encodeURIComponent(photos[index])}
      alt={arabic ? `أعمال الخوازيق، صورة ${index + 1}` : `Piling work, photograph ${index + 1}`}
      loading="lazy"
      draggable={false}
      onError={() => setFailed(true)}
    />
  );
}

export function PilingGallery({ locale }: { locale: "en" | "ar" }) {
  const arabic = locale === "ar";
  const title = arabic ? "أعمال الخوازيق" : "Piling Work";
  const [index, setIndex] = useState<number | null>(null);
  function move(step: number) {
    setIndex(current => current === null ? null : wrap(current + step));
  }

  return (
    <section id="piling-work" className="piling-gallery" dir={arabic ? "rtl" : "ltr"} aria-label={title}>
      <h2>{title}</h2>
      <div className="piling-grid">
        {photos.map((photo, position) => (
          <button
            type="button"
            key={photo}
            aria-label={arabic ? `تكبير صورة الخوازيق ${position + 1}` : `Enlarge piling photo ${position + 1}`}
            onClick={() => setIndex(position)}
          >
            <PilingPhoto index={position} arabic={arabic} />
            <Maximize2 aria-hidden="true" />
          </button>
        ))}
      </div>
      {index !== null && <PhotoViewer arabic={arabic} title={title} index={index} count={pilingCount} move={move} close={() => setIndex(null)}>
        <PilingPhoto key={photos[index]} index={index} arabic={arabic} />
      </PhotoViewer>}
    </section>
  );
}
