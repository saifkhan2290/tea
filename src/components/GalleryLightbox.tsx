import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto } from '../data/salonData';
import { SafeImage } from './BotanicalEngravings';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const GalleryLightbox: React.FC<GalleryLightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeIndex, photos.length, onClose, onChangeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.fromTo(
      backdropRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.28, ease: 'power2.out' }
    );
    gsap.fromTo(
      frameRef.current,
      { opacity: 0, scale: 0.96, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.36, ease: 'power3.out' }
    );
  }, [activeIndex]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label="Tea Salon Photography Lightbox"
      onClick={onClose}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#182012]/95 p-4 sm:p-8 backdrop-blur-sm"
    >
      {/* Top Bar */}
      <div
        className="absolute top-0 inset-x-0 flex items-center justify-between px-5 sm:px-10 py-5 text-[#FBF7E9]"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-label text-xs tracking-[0.25em] uppercase text-[#AB9256] tabular-nums">
          0{activeIndex + 1} / 0{photos.length} • {photo.category}
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#AB9256]/50 text-[#FBF7E9] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main Image Frame */}
      <div
        ref={frameRef}
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-5xl w-full flex flex-col items-center"
      >
        <div className="relative w-full max-h-[75vh] overflow-hidden border border-[#AB9256]/55 bg-[#292C22] p-1.5 sm:p-2">
          <SafeImage
            src={photo.src}
            alt={photo.alt}
            loading="eager"
            className="mx-auto max-h-[70vh] w-full object-contain"
          />
        </div>

        <div className="mt-5 flex w-full items-center justify-between gap-4 text-[#FBF7E9]">
          <button
            type="button"
            onClick={() =>
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length)
            }
            className="inline-flex items-center gap-2 border border-[#AB9256]/45 px-4 py-2.5 text-xs font-label uppercase tracking-widest hover:bg-[#AB9256] hover:text-[#292C22] transition-colors shrink-0"
            aria-label="Previous photograph"
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          <p className="font-serif italic text-lg sm:text-xl text-center text-[#F3EBD7]">
            {photo.caption}
          </p>

          <button
            type="button"
            onClick={() => onChangeIndex((activeIndex + 1) % photos.length)}
            className="inline-flex items-center gap-2 border border-[#AB9256]/45 px-4 py-2.5 text-xs font-label uppercase tracking-widest hover:bg-[#AB9256] hover:text-[#292C22] transition-colors shrink-0"
            aria-label="Next photograph"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
