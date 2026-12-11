"use client";

import { useEffect, useState } from "react";
import { OptimizedImage } from "./OptimizedImage";

type DataSavingNavigator = Navigator & {
  connection?: { saveData?: boolean };
};

const mobileViewport = "(max-width: 760px)";
const mobileVideo = "/assets/video/demolition-hero-mobile.mp4";
const desktopVideo = "/assets/video/demolition-hero-720p.mp4";
const mobilePoster = "/assets/video/demolition-hero-mobile.webp";

export function HeroMedia({ locale = "en" }: { locale?: "en" | "ar" }) {
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const [playingSrc, setPlayingSrc] = useState<string | null>(null);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const phone = window.matchMedia(mobileViewport);
    const connection = (navigator as DataSavingNavigator).connection;
    const updatePreference = () => {
      const source = phone.matches ? mobileVideo : desktopVideo;
      setVideoSrc(motionPreference.matches || connection?.saveData ? null : source);
      setPlayingSrc(null);
    };

    updatePreference();
    motionPreference.addEventListener("change", updatePreference);
    phone.addEventListener("change", updatePreference);
    return () => {
      motionPreference.removeEventListener("change", updatePreference);
      phone.removeEventListener("change", updatePreference);
    };
  }, []);

  const alt = locale === "ar"
    ? "حفارة هدم ثقيلة في موقع صناعي بأبوظبي"
    : "Heavy demolition excavator at an industrial site in Abu Dhabi";

  return (
    <div className="hero-media">
      <picture>
        <source media={mobileViewport} srcSet={mobilePoster} />
        <OptimizedImage
          className="hero-poster"
          src="/hero.jpg"
          alt={alt}
          fetchPriority="high"
          loading="eager"
          widths={[768, 1280, 1920]}
          quality={88}
        />
      </picture>
      {videoSrc ? (
        <video
          key={videoSrc}
          src={videoSrc}
          className={`hero-video${playingSrc === videoSrc ? " is-ready" : ""}`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlayingSrc(videoSrc)}
          onError={() => setPlayingSrc(null)}
        />
      ) : null}
    </div>
  );
}
