"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import CarouselViewer from "./CarouselViewer";

export interface ProjectImage {
  src: string;
  alt: string;
}

interface CarouselProps {
  images: ProjectImage[];
  linear?: boolean;
}

export default function Carousel({ images, linear = false }: CarouselProps) {
  if (linear) return <LinearCarousel images={images} />;

  // Clone first and last for infinite loop: [last, ...images, first]
  const extended = [images[images.length - 1], ...images, images[0]];
  const total = extended.length;

  const [index, setIndex] = useState(1);
  const [transitioning, setTransitioning] = useState(true);
  // null = closed; number = open at that index
  const [viewerStart, setViewerStart] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback(
    (next: number, withTransition = true) => {
      setTransitioning(withTransition);
      setIndex(next);
    },
    []
  );

  const prev = useCallback(() => goTo(index - 1), [goTo, index]);
  const next = useCallback(() => goTo(index + 1), [goTo, index]);

  useEffect(() => {
    if (!transitioning) return;
    if (index === 0) {
      const t = setTimeout(() => goTo(images.length, false), 420);
      return () => clearTimeout(t);
    }
    if (index === total - 1) {
      const t = setTimeout(() => goTo(1, false), 420);
      return () => clearTimeout(t);
    }
  }, [index, transitioning, total, images.length, goTo]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (viewerStart !== null) return; // viewer handles its own keys
      if (e.key === "ArrowLeft") next();
      if (e.key === "ArrowRight") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev, viewerStart]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) {
      delta > 0 ? next() : prev();
    }
    touchStartX.current = null;
  };

  const realIndex = index === 0 ? images.length - 1 : index === total - 1 ? 0 : index - 1;

  if (images.length === 1) {
    return (
      <>
        <div className="relative rounded-2xl overflow-hidden bg-[#EEEEE8]">
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={900}
            height={1200}
            className="w-full h-auto object-contain max-h-[80vh] block"
            sizes="(max-width: 768px) 100vw, 1280px"
            priority
          />
          <div
            className="absolute inset-0 cursor-pointer"
            style={{ touchAction: "manipulation" }}
            onClick={() => setViewerStart(0)}
          />
        </div>
        {viewerStart !== null && (
          <CarouselViewer
            images={images}
            startIndex={viewerStart}
            onClose={() => setViewerStart(null)}
          />
        )}
      </>
    );
  }

  return (
    <>
      <div className="relative select-none" ref={containerRef}>
        {/* Slide track */}
        <div
          className="overflow-hidden rounded-2xl bg-[#EEEEE8]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(${index * (100 / total)}%)`,
              width: `${total * 100}%`,
              transition: transitioning ? "transform 0.42s cubic-bezier(0.4,0,0.2,1)" : "none",
            }}
          >
            {extended.map((img, i) => (
              <div
                key={`${img.src}-${i}`}
                className="relative flex items-center justify-center bg-[#EEEEE8]"
                style={{ width: `${100 / total}%` }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={900}
                  height={1200}
                  className="w-full h-auto object-contain max-h-[80vh] block"
                  sizes="(max-width: 768px) 100vw, 1280px"
                  priority={i === 1}
                  draggable={false}
                />
                <div
                  className="absolute inset-0 cursor-pointer"
                  style={{ touchAction: "manipulation" }}
                  onClick={() => setViewerStart(realIndex)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Prev arrow — RTL: right side */}
        <button
          onClick={(e) => { e.stopPropagation(); prev(); }}
          aria-label="הקודם"
          className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 z-10
                     w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E6E6E4]
                     flex items-center justify-center shadow-md
                     hover:bg-white hover:shadow-lg transition-all duration-200 active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M10 12L6 8l4-4" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Next arrow — RTL: left side */}
        <button
          onClick={(e) => { e.stopPropagation(); next(); }}
          aria-label="הבא"
          className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 z-10
                     w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E6E6E4]
                     flex items-center justify-center shadow-md
                     hover:bg-white hover:shadow-lg transition-all duration-200 active:scale-95"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 4l4 4-4 4" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5" role="tablist" aria-label="ניווט שקופיות">
          {images.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === realIndex}
              aria-label={`שקופית ${i + 1}`}
              onClick={(e) => { e.stopPropagation(); goTo(i + 1); }}
              className="transition-all duration-300"
              style={{
                width: i === realIndex ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: i === realIndex ? "#D7B94B" : "rgba(26,26,26,0.18)",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {viewerStart !== null && (
        <CarouselViewer
          images={images}
          startIndex={viewerStart}
          onClose={() => setViewerStart(null)}
        />
      )}
    </>
  );
}

function LinearCarousel({ images }: { images: ProjectImage[] }) {
  const n = images.length;
  const [index, setIndex] = useState(0);
  const [viewerStart, setViewerStart] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const prev = useCallback(() => setIndex(i => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIndex(i => Math.min(n - 1, i + 1)), [n]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (viewerStart !== null) return;
      if (e.key === "ArrowLeft") setIndex(i => Math.min(n - 1, i + 1));
      if (e.key === "ArrowRight") setIndex(i => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, viewerStart]);

  const onTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 40) delta > 0 ? next() : prev();
    touchStartX.current = null;
  };

  if (n === 1) {
    return (
      <>
        <div className="relative rounded-2xl overflow-hidden bg-[#EEEEE8]">
          <Image
            src={images[0].src}
            alt={images[0].alt}
            width={900}
            height={1200}
            className="w-full h-auto object-contain max-h-[80vh] block"
            sizes="(max-width: 768px) 100vw, 1280px"
            priority
          />
          <div
            className="absolute inset-0 cursor-pointer"
            style={{ touchAction: "manipulation" }}
            onClick={() => setViewerStart(0)}
          />
        </div>
        {viewerStart !== null && (
          <CarouselViewer images={images} startIndex={0} linear onClose={() => setViewerStart(null)} />
        )}
      </>
    );
  }

  return (
    <>
      <div className="relative select-none">
        <div
          className="overflow-hidden rounded-2xl bg-[#EEEEE8]"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="flex"
            style={{
              transform: `translateX(${index * (100 / n)}%)`,
              width: `${n * 100}%`,
              transition: "transform 0.42s cubic-bezier(0.4,0,0.2,1)",
            }}
          >
            {images.map((img, i) => (
              <div
                key={img.src}
                className="relative flex items-center justify-center bg-[#EEEEE8]"
                style={{ width: `${100 / n}%` }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={900}
                  height={1200}
                  className="w-full h-auto object-contain max-h-[80vh] block"
                  sizes="(max-width: 768px) 100vw, 1280px"
                  priority={i === 0}
                  draggable={false}
                />
                <div
                  className="absolute inset-0 cursor-pointer"
                  style={{ touchAction: "manipulation" }}
                  onClick={() => setViewerStart(index)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Prev arrow — RTL: right side; hidden at first image */}
        {index > 0 && (
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="הקודם"
            className="absolute top-1/2 -translate-y-1/2 right-0 translate-x-1/2 z-10
                       w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E6E6E4]
                       flex items-center justify-center shadow-md
                       hover:bg-white hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M10 12L6 8l4-4" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {/* Next arrow — RTL: left side; hidden at last image */}
        {index < n - 1 && (
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="הבא"
            className="absolute top-1/2 -translate-y-1/2 left-0 -translate-x-1/2 z-10
                       w-11 h-11 rounded-full bg-white/90 backdrop-blur-sm border border-[#E6E6E4]
                       flex items-center justify-center shadow-md
                       hover:bg-white hover:shadow-lg transition-all duration-200 active:scale-95"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M6 4l4 4-4 4" stroke="#1A1A1A" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        )}

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-5" role="tablist" aria-label="ניווט שקופיות">
          {images.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={i === index}
              aria-label={`שקופית ${i + 1}`}
              onClick={(e) => { e.stopPropagation(); setIndex(i); }}
              className="transition-all duration-300"
              style={{
                width: i === index ? 20 : 6,
                height: 6,
                borderRadius: 3,
                background: i === index ? "#D7B94B" : "rgba(26,26,26,0.18)",
                border: "none",
                cursor: "pointer",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {viewerStart !== null && (
        <CarouselViewer
          images={images}
          startIndex={viewerStart}
          linear
          onClose={() => setViewerStart(null)}
        />
      )}
    </>
  );
}
