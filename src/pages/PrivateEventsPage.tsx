import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Plus } from 'lucide-react';
import { GALLERY_PHOTOS, SALON_CONTACT, SALON_IMAGES } from '../data/salonData';
import {
  MagnoliaSprigEngraving,
  RoseSprayOrnament,
  SafeImage,
  TeapotFiligreeDivider,
} from '../components/BotanicalEngravings';
import { MagneticWrapper } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface PrivateEventsPageProps {
  onOpenLightbox: (index: number) => void;
  onOpenReserve: () => void;
}

const GATHERING_TYPES = [
  {
    folio: '01',
    title: 'Bridal Teas & Showers',
    detail:
      'Celebrate the bride-to-be surrounded by blush garden roses, mismatched heirloom porcelain, and unhurried afternoon tea service.',
  },
  {
    folio: '02',
    title: 'Milestone Celebrations',
    detail:
      'Honor birthdays, anniversaries, baby showers, and cherished family milestones in an intimate parlor atmosphere.',
  },
  {
    folio: '03',
    title: 'Saturday & Sunday Special Arrangements',
    detail:
      'Weekends at Ms. Ruby’s are reserved exclusively by special arrangement for bespoke private tea parties and club gatherings.',
  },
];

export const PrivateEventsPage: React.FC<PrivateEventsPageProps> = ({
  onOpenLightbox,
  onOpenReserve,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  const [hostName, setHostName] = useState('');
  const [email, setEmail] = useState('');
  const [occasion, setOccasion] = useState('Bridal Tea / Shower');
  const [preferredDate, setPreferredDate] = useState('');
  const [details, setDetails] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const eventGalleryIndices = [0, 1, 2, 5];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.events-hero-line',
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.event-occasion-row',
        { opacity: 0, x: -24 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.events-occasions-band',
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!hostName.trim() || !email.trim()) {
      setError('Please enter your name and email address to preview the inquiry confirmation.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div ref={pageRef}>
      {/* 1. FULL-WIDTH CINEMATIC PHOTOGRAPHIC HERO */}
      <section className="relative min-h-[72vh] flex items-end overflow-hidden bg-[#212B1A] text-[#FBF7E9] pt-36 pb-16 sm:pb-22">
        <SafeImage
          src={SALON_IMAGES.heroSlide3}
          alt="Sunlit private afternoon tea celebration table adorned with roses and porcelain"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#192213]/92 via-[#303E26]/68 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <p className="font-label text-[11px] font-medium tracking-[0.26em] uppercase text-[#AB9256]">
              Private Events &amp; Tea Parties • {SALON_CONTACT.location}
            </p>
            <h1 className="mt-3 font-serif text-[clamp(3rem,5.8vw,5.4rem)] font-medium leading-[0.96]">
              <span className="block overflow-hidden pb-1">
                <span className="events-hero-line block">Beautiful Gatherings.</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="events-hero-line block italic text-[#D9B4A2]">
                  Timeless Memories.
                </span>
              </span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#F3EBD7]/85">
              Intimate bridal teas, garden celebrations, and weekend special arrangements
              graciously hosted in our Zachary tea salon.
            </p>
          </div>
        </div>
      </section>

      {/* 2. ELEGANT GATHERING PRESENTATION */}
      <section className="events-occasions-band bg-[#FBF7E9] py-20 sm:py-28 border-b border-[#AB9256]/25">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <RoseSprayOrnament className="h-12 w-12 text-[#78232A]" />
                <p className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
                  Bespoke Salon Hosting
                </p>
              </div>
              <h2 className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] text-[#303E26] leading-tight">
                Curated tables for every <em className="italic text-[#78232A]">cherished occasion</em>.
              </h2>

              <div className="divide-y divide-[#AB9256]/30 border-t border-b border-[#AB9256]/30">
                {GATHERING_TYPES.map((item) => (
                  <div key={item.folio} className="event-occasion-row py-6 flex gap-5">
                    <span className="font-serif italic text-3xl text-[#AB9256] shrink-0">
                      {item.folio}.
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl text-[#303E26]">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#292C22]/80">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="arch-frame overflow-hidden aspect-[4/4.8] max-w-lg mx-auto border border-[#AB9256]/60 bg-[#F3EBD7]">
                <SafeImage
                  src={SALON_IMAGES.teaSalonTable}
                  alt="Three-tier silver stand, floral porcelain teapot, and blush garden roses"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PRIVATE EVENT PHOTO GALLERY */}
      <section className="bg-[#303E26] text-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
                Salon Atmosphere
              </p>
              <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#FBF7E9]">
                Moments Around the <em className="italic text-[#D9B4A2]">Tea Table</em>
              </h2>
            </div>
            <p className="text-xs font-label tracking-widest uppercase text-[#F3EBD7]/75">
              Click any image to expand
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {eventGalleryIndices.map((galleryIdx) => {
              const photo = GALLERY_PHOTOS[galleryIdx];
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenLightbox(galleryIdx)}
                  className="group relative overflow-hidden aspect-[3/4] border border-[#AB9256]/45 text-left"
                >
                  <SafeImage
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#1A2413]/25 transition-colors duration-500 group-hover:bg-[#1A2413]/65" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#FBF7E9]/80 text-[#FBF7E9]">
                      <Plus className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#1A2413]/90 to-transparent">
                    <p className="font-serif italic text-lg text-[#FBF7E9]">
                      {photo.category}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ANIMATED EVENT INQUIRY FORM (FRONTEND DEMO) */}
      <section className="bg-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl border-2 border-[#AB9256]/60 p-1.5 bg-[#FBF7E9]">
            <div className="border border-[#AB9256]/45 p-7 sm:p-12">
              <div className="text-center space-y-3 mb-9">
                <MagnoliaSprigEngraving className="mx-auto h-14 w-14 text-[#303E26]" />
                <p className="font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
                  Private Event Inquiry
                </p>
                <h2 className="font-serif text-4xl text-[#303E26]">
                  Begin Planning Your <em className="italic text-[#78232A]">Gathering</em>
                </h2>
                <p className="text-sm text-[#292C22]/75 max-w-lg mx-auto">
                  Share your occasion and preferred date below. This demonstration form
                  operates locally in your browser without storing or transmitting personal
                  data.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#F3EBD7] border border-[#AB9256]/55 p-8 text-center space-y-4">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-[#78232A]" />
                  <h3 className="font-serif text-3xl text-[#303E26]">
                    Inquiry Preview Ready
                  </h3>
                  <p className="text-sm leading-relaxed text-[#292C22]/85 max-w-md mx-auto">
                    Thank you, <strong>{hostName}</strong>. Your private gathering inquiry for{' '}
                    <strong>{occasion}</strong>
                    {preferredDate ? ` on ${preferredDate}` : ''} was formatted in this
                    frontend demonstration.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDetails('');
                    }}
                    className="btn-luxury-primary px-6 py-3 font-label text-xs uppercase tracking-widest"
                  >
                    <span>Reset Demonstration Form</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                  {error && (
                    <p
                      role="alert"
                      className="border border-[#78232A]/45 bg-[#78232A]/10 px-4 py-3 text-xs text-[#78232A]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="relative pt-2">
                      <input
                        id="evt-host"
                        type="text"
                        placeholder=" "
                        value={hostName}
                        onChange={(e) => setHostName(e.target.value)}
                        className="peer w-full border-b border-[#AB9256]/60 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none transition-colors"
                      />
                      <label
                        htmlFor="evt-host"
                        className="pointer-events-none absolute left-0 top-0 font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#78232A]"
                      >
                        Host Name
                      </label>
                    </div>

                    <div className="relative pt-2">
                      <input
                        id="evt-email"
                        type="email"
                        placeholder=" "
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="peer w-full border-b border-[#AB9256]/60 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none transition-colors"
                      />
                      <label
                        htmlFor="evt-email"
                        className="pointer-events-none absolute left-0 top-0 font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-xs peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#78232A]"
                      >
                        Email Address
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="evt-occasion"
                        className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                      >
                        Occasion
                      </label>
                      <select
                        id="evt-occasion"
                        value={occasion}
                        onChange={(e) => setOccasion(e.target.value)}
                        className="w-full border-b border-[#AB9256]/60 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                      >
                        <option>Bridal Tea / Shower</option>
                        <option>Birthday or Milestone Tea</option>
                        <option>Baby Celebration</option>
                        <option>Weekend Special Arrangement</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="evt-date"
                        className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="evt-date"
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        className="w-full border-b border-[#AB9256]/60 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="evt-details"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Gathering Wishes &amp; Notes
                    </label>
                    <textarea
                      id="evt-details"
                      rows={3}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Share your vision, floral tones, or dietary considerations..."
                      className="w-full border border-[#AB9256]/50 bg-[#F3EBD7]/35 p-3.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="text-center pt-2">
                    <MagneticWrapper>
                      <button
                        type="submit"
                        className="btn-luxury-primary group inline-flex items-center gap-3 px-8 py-4 font-label text-xs font-semibold tracking-[0.18em] uppercase"
                      >
                        <span>Submit Event Inquiry</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </MagneticWrapper>
                  </div>
                </form>
              )}
            </div>
          </div>

          <TeapotFiligreeDivider className="my-14" />

          <div className="text-center space-y-4">
            <p className="font-serif italic text-2xl text-[#303E26]">
              Looking for an afternoon seating for two to six guests?
            </p>
            <button
              type="button"
              onClick={onOpenReserve}
              className="luxury-text-link font-serif text-xl italic text-[#78232A]"
            >
              <span>Reserve a Parlor Table</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
