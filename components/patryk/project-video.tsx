"use client";

import { useEffect, useRef } from "react";

type ProjectVideoProps = {
  className?: string;
};

export function ProjectVideo({ className }: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!video || reduceMotion.matches) return;

    void video.play().catch(() => {
      // Autoplay can be disabled by the browser; native controls remain available.
    });
  }, []);

  return (
    <video
      ref={videoRef}
      className={className}
      controls
      loop
      muted
      playsInline
      preload="metadata"
      poster="/patryk/projects/blacklist-poster.jpg"
      aria-label="Fragment materiału promującego pierwszy sezon serwera BlackList Racing"
    >
      <source src="/patryk/projects/blacklist-season-one.mp4" type="video/mp4" />
      Twoja przeglądarka nie obsługuje odtwarzania wideo.
    </video>
  );
}
