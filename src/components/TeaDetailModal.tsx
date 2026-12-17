import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, X } from 'lucide-react';
import { TeaCategory } from '../data/salonData';
import { RoseSprayOrnament, SafeImage } from './BotanicalEngravings';

interface TeaDetailModalProps {
  tea: TeaCategory | null;
  onClose: () => void;
  onReserve: () => void;
}

export const TeaDetailModal: React.FC<TeaDetailModalProps> = ({
  tea,
  onClose,
  onReserve,
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!tea) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, x: 40 },
        { opacity: 1, x: 0, duration: 0.42, ease: 'power3.out' }
      );
    }

    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [tea, onClose]);

  if (!tea) return null;

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${tea.name} Tasting Notes`}
      onClick={onClose}
      className="fixed inset-0 z-[92] flex justify-end bg-[#182012]/75 backdrop-blur-sm"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative h-full w-full max-w-2xl overflow-y-auto bg-[#FBF7E9] text-[#292C22] border-l-2 border-[#AB9256] shadow-2xl"
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#AB9256]/30 bg-[#FBF7E9]/95 px-6 sm:px-10 py-4 backdrop-blur-sm">
          <span className="font-label text-[11px] tracking-[0.24em] uppercase text-[#AB9256]">
            {tea.number} • Signature Tea Folio
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tea tasting notes"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AB9256]/50 text-[#292C22] hover:bg-[#303E26] hover:text-[#FBF7E9] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-5">
              <div className="arch-frame overflow-hidden aspect-[3/4] border border-[#AB9256]/60 bg-[#F3EBD7]">
                <SafeImage
                  src={tea.image}
                  alt={tea.alt}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="sm:col-span-7 space-y-3">
              <RoseSprayOrnament className="h-12 w-12 text-[#78232A]" />
              <p className="font-label text-[10px] tracking-[0.22em] uppercase text-[#657044]">
                {tea.subtitle}
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl text-[#303E26] leading-tight">
                {tea.name}
              </h2>
              <p className="text-sm leading-relaxed text-[#292C22]/85">
                {tea.shortDescription}
              </p>
            </div>
          </div>

          {/* Tasting Notes Specification Table (Zero Price/Purchase Controls) */}
          <div className="border-t border-b border-[#AB9256]/35 py-6 space-y-5">
            <div>
              <h3 className="font-label text-[10px] tracking-[0.2em] uppercase text-[#AB9256]">
                Tasting Profile
              </h3>
              <p className="mt-1.5 font-serif text-xl leading-relaxed text-[#292C22]">
                {tea.tastingProfile}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div>
                <h4 className="font-label text-[10px] tracking-[0.2em] uppercase text-[#657044]">
                  Aromatic Bouquet
                </h4>
                <p className="mt-1 text-sm text-[#292C22]/85">{tea.aroma}</p>
              </div>
              <div>
                <h4 className="font-label text-[10px] tracking-[0.2em] uppercase text-[#657044]">
                  Cup Clarity &amp; Liquor
                </h4>
                <p className="mt-1 text-sm text-[#292C22]/85">{tea.liquorHue}</p>
              </div>
            </div>

            <div>
              <h4 className="font-label text-[10px] tracking-[0.2em] uppercase text-[#657044]">
                Steeping Philosophy
              </h4>
              <p className="mt-1 text-sm text-[#292C22]/85">{tea.steepNote}</p>
            </div>
          </div>

          <div>
            <h3 className="font-label text-[10px] tracking-[0.2em] uppercase text-[#AB9256] mb-3">
              Illustrative Salon Selections
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#303E26]">
              {tea.sampleSelections.map((sample) => (
                <li
                  key={sample}
                  className="border border-[#AB9256]/35 bg-[#F3EBD7]/65 px-4 py-2.5 font-serif text-lg"
                >
                  {sample}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#AB9256]/30">
            <p className="font-serif italic text-lg text-[#657044]">
              Served Tuesday–Friday · 1:00 PM–4:00 PM
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onReserve();
              }}
              className="btn-luxury-primary inline-flex items-center gap-3 px-6 py-3.5 font-label text-xs font-semibold tracking-[0.18em] uppercase"
            >
              <span>Reserve a Table</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
