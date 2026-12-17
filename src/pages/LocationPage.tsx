import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, MapPin, Minus, Plus } from 'lucide-react';
import {
  LOCATION_FAQS,
  SALON_CONTACT,
  SALON_IMAGES,
  SALON_SCHEDULE,
} from '../data/salonData';
import {
  AntiqueGoldSeal,
  SafeImage,
  TeapotFiligreeDivider,
} from '../components/BotanicalEngravings';
import { MagneticWrapper } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface LocationPageProps {
  onOpenReserve: () => void;
}

const MAP_LANDMARKS = [
  {
    id: 'parlor',
    label: 'The Tea Parlor',
    detail: 'Afternoon Tea served Tuesday–Friday, 1:00 PM–4:00 PM amidst heirloom porcelain and sunlit windows.',
    cx: 260,
    cy: 165,
  },
  {
    id: 'veranda',
    label: 'Southern Veranda',
    detail: 'Welcoming porch hospitality framing gentle afternoons in Zachary, Louisiana.',
    cx: 155,
    cy: 225,
  },
  {
    id: 'garden',
    label: 'Botanical Courtyard',
    detail: 'Shaded magnolia foliage and garden rose surroundings setting a tranquil arrival.',
    cx: 380,
    cy: 215,
  },
];

export const LocationPage: React.FC<LocationPageProps> = ({ onOpenReserve }) => {
  const pageRef = useRef<HTMLDivElement>(null);
  const [selectedLandmarkId, setSelectedLandmarkId] = useState(MAP_LANDMARKS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const selectedLandmark =
    MAP_LANDMARKS.find((l) => l.id === selectedLandmarkId) || MAP_LANDMARKS[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.loc-hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
      gsap.fromTo(
        '.hours-row-anim',
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.hours-band',
            start: 'top 78%',
            once: true,
          },
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC INTRODUCTION */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-[#1D2516] text-[#FBF7E9] pt-36 pb-16">
        <SafeImage
          src={SALON_IMAGES.southernPorch}
          alt="Silver serving tray with porcelain teacups and iced refreshments on the Zachary veranda"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#192213]/92 via-[#303E26]/70 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="loc-hero-stagger font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
            {SALON_CONTACT.location} • {SALON_CONTACT.established}
          </p>
          <h1 className="loc-hero-stagger mt-3 font-serif text-[clamp(3rem,5.5vw,5rem)] font-medium leading-[0.98]">
            Visit Our <em className="italic text-[#D9B4A2]">Zachary Salon</em>
          </h1>
          <p className="loc-hero-stagger mt-4 max-w-xl text-base text-[#F3EBD7]/85">
            Nestled in Zachary, Louisiana, USA—a peaceful haven for afternoon tea,
            midday lunch, Friday Happy Hours, and special weekend arrangements.
          </p>
        </div>
      </section>

      {/* 2. STYLED ILLUSTRATIVE MAP + LOCATION PRESENTATION */}
      <section className="bg-[#FBF7E9] py-20 sm:py-28 border-b border-[#AB9256]/25">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Interactive Engraved Illustrative Salon Map */}
            <div className="lg:col-span-7 border-2 border-[#AB9256]/60 p-2 bg-[#F3EBD7]">
              <div className="relative border border-[#AB9256]/45 bg-[#FBF7E9] p-5 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-label text-[10px] tracking-[0.24em] uppercase text-[#AB9256]">
                    Illustrative Parlor Atlas • Zachary, Louisiana
                  </span>
                  <Compass className="h-5 w-5 text-[#78232A]" />
                </div>

                <svg
                  viewBox="0 0 520 310"
                  className="w-full h-auto"
                  role="img"
                  aria-label="Illustrated map of Ms. Ruby's Cafe & Tea Salon grounds in Zachary, Louisiana"
                >
                  {/* Vintage Cartographic Grid */}
                  <rect
                    x="8"
                    y="8"
                    width="504"
                    height="294"
                    fill="#FBF7E9"
                    stroke="#AB9256"
                    strokeWidth="1"
                  />
                  <line x1="20" y1="95" x2="500" y2="95" stroke="#AB9256" strokeOpacity="0.25" strokeDasharray="4 4" />
                  <line x1="20" y1="260" x2="500" y2="260" stroke="#AB9256" strokeOpacity="0.25" strokeDasharray="4 4" />

                  {/* Avenue & Pathway Curves */}
                  <path
                    d="M25 250 C140 245, 220 215, 260 170 C310 120, 410 110, 495 105"
                    stroke="#657044"
                    strokeWidth="2.5"
                    strokeOpacity="0.45"
                    fill="none"
                  />
                  <path
                    d="M80 45 C140 95, 200 135, 260 170 C330 210, 395 230, 480 245"
                    stroke="#AB9256"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                    fill="none"
                  />

                  {/* Decorative Magnolia Canopy Rings */}
                  <circle cx="95" cy="95" r="28" fill="#657044" fillOpacity="0.1" stroke="#657044" strokeOpacity="0.35" />
                  <circle cx="430" cy="80" r="34" fill="#657044" fillOpacity="0.1" stroke="#657044" strokeOpacity="0.35" />
                  <circle cx="385" cy="220" r="36" fill="#D9B4A2" fillOpacity="0.18" stroke="#AB9256" strokeOpacity="0.45" />

                  {/* Compass Rose */}
                  <g transform="translate(460, 52)">
                    <circle cx="0" cy="0" r="18" stroke="#AB9256" strokeWidth="0.9" fill="none" />
                    <path d="M0 -15 L4 0 L0 15 L-4 0 Z" fill="#78232A" fillOpacity="0.7" />
                    <path d="M-15 0 L0 -4 L15 0 L0 4 Z" fill="#303E26" fillOpacity="0.55" />
                  </g>

                  {/* Clickable Interactive Landmarks */}
                  {MAP_LANDMARKS.map((lm) => {
                    const active = lm.id === selectedLandmarkId;
                    return (
                      <g
                        key={lm.id}
                        onClick={() => setSelectedLandmarkId(lm.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={lm.cx}
                          cy={lm.cy}
                          r={active ? 22 : 15}
                          fill={active ? '#78232A' : '#303E26'}
                          fillOpacity={active ? 0.16 : 0.1}
                        />
                        <circle
                          cx={lm.cx}
                          cy={lm.cy}
                          r={active ? 9 : 6.5}
                          fill={active ? '#78232A' : '#303E26'}
                          stroke="#FBF7E9"
                          strokeWidth="2"
                        />
                        <text
                          x={lm.cx}
                          y={lm.cy - 18}
                          textAnchor="middle"
                          fill="#292C22"
                          fontSize="11"
                          fontFamily="Cormorant Garamond, serif"
                          fontStyle="italic"
                          fontWeight="600"
                        >
                          {lm.label}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                {/* Active Landmark Dossier */}
                <div className="mt-4 border-t border-[#AB9256]/35 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-serif text-2xl text-[#303E26]">
                      {selectedLandmark.label}
                    </p>
                    <p className="text-xs leading-relaxed text-[#292C22]/80 mt-0.5">
                      {selectedLandmark.detail}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    {MAP_LANDMARKS.map((lm) => (
                      <button
                        key={lm.id}
                        type="button"
                        onClick={() => setSelectedLandmarkId(lm.id)}
                        className={`px-3 py-1.5 font-label text-[9px] tracking-[0.16em] uppercase border transition-colors ${
                          lm.id === selectedLandmarkId
                            ? 'bg-[#303E26] border-[#303E26] text-[#FBF7E9]'
                            : 'border-[#AB9256]/50 text-[#292C22]'
                        }`}
                      >
                        {lm.label.split(' ').pop()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Location Details + Directions CTA */}
            <div className="lg:col-span-5 space-y-6">
              <AntiqueGoldSeal className="h-24 w-24" />

              <div>
                <p className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
                  Where to Find Us
                </p>
                <h2 className="mt-2 font-serif text-4xl text-[#303E26]">
                  {SALON_CONTACT.location}
                </h2>
              </div>

              <div className="space-y-3 border-t border-b border-[#AB9256]/35 py-5 text-sm text-[#292C22]/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#78232A] mt-0.5 shrink-0" />
                  <span>{SALON_CONTACT.addressPlaceholder}</span>
                </p>
                <p className="text-xs text-[#657044]">
                  Exact street address, telephone, and direct map link placeholders can be
                  updated once final salon details are published.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="https://maps.google.com/?q=Zachary,Louisiana"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-luxury-secondary inline-flex items-center gap-2.5 border border-[#303E26] px-6 py-3.5 font-label text-xs font-semibold tracking-[0.18em] uppercase text-[#303E26]"
                >
                  <span>Directions to Zachary</span>
                  <ArrowRight className="h-4 w-4" />
                </a>

                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="btn-luxury-primary group inline-flex items-center gap-2.5 px-6 py-3.5 font-label text-xs font-semibold tracking-[0.18em] uppercase"
                  >
                    <span>Reserve a Table</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ANIMATED BUSINESS HOURS + ACCESSIBLE FAQ ACCORDION */}
      <section className="hours-band bg-[#F3EBD7] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Animated Service Hours */}
            <div className="lg:col-span-5 bg-[#303E26] text-[#FBF7E9] p-8 sm:p-10 space-y-6">
              <div>
                <p className="font-label text-[10px] tracking-[0.24em] uppercase text-[#AB9256]">
                  Parlor Hours
                </p>
                <h2 className="mt-1 font-serif text-3xl sm:text-4xl">
                  Service Schedule
                </h2>
              </div>

              <div className="divide-y divide-[#AB9256]/25 border-t border-b border-[#AB9256]/25">
                {SALON_SCHEDULE.map((item) => (
                  <div key={item.title} className="hours-row-anim py-4 space-y-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl text-[#FBF7E9]">{item.title}</h3>
                      <span className="font-label text-[11px] tracking-wider text-[#AB9256] tabular-nums shrink-0">
                        {item.hours}
                      </span>
                    </div>
                    <p className="text-xs text-[#D9B4A2]">{item.days}</p>
                    <p className="text-xs text-[#F3EBD7]/75 pt-0.5">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessible FAQ Accordion */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
                  Before You Arrive
                </p>
                <h2 className="mt-2 font-serif text-4xl text-[#303E26]">
                  Frequently Asked <em className="italic text-[#78232A]">Questions</em>
                </h2>
              </div>

              <div className="divide-y divide-[#AB9256]/35 border-t border-b border-[#AB9256]/35">
                {LOCATION_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="py-5">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left focus-visible:outline-none"
                      >
                        <span className="font-serif text-2xl text-[#303E26]">
                          {faq.question}
                        </span>
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#AB9256]/60 transition-colors ${
                            isOpen
                              ? 'bg-[#78232A] border-[#78232A] text-[#FBF7E9]'
                              : 'text-[#303E26]'
                          }`}
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>

                      <div
                        className={`overflow-hidden transition-all duration-400 ease-out ${
                          isOpen ? 'max-h-48 opacity-100 mt-3' : 'max-h-0 opacity-0'
                        }`}
                      >
                        <p className="text-sm leading-relaxed text-[#292C22]/85 pr-10">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <TeapotFiligreeDivider className="pt-4" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
