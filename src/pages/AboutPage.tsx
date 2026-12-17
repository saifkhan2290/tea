import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { PageId, SALON_CONTACT, SALON_IMAGES } from '../data/salonData';
import {
  AntiqueGoldSeal,
  BotanicalBranchSVG,
  MagnoliaSprigEngraving,
  RoseSprayOrnament,
  SafeImage,
  TeapotFiligreeDivider,
} from '../components/BotanicalEngravings';
import { MagneticWrapper } from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  onNavigate: (page: PageId, target?: string) => void;
  onOpenReserve: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenReserve,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-hero-title',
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
        '.about-arch-reveal',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.about-passion-section',
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.to('.about-seal-spin', {
        rotation: 65,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-hospitality-band',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.lagniappe-card',
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.lagniappe-section',
            start: 'top 75%',
            once: true,
          },
        }
      );
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1. CINEMATIC INNER HERO */}
      <section className="relative min-h-[68vh] flex items-end overflow-hidden bg-[#232F1B] text-[#FBF7E9] pt-36 pb-16 sm:pb-20">
        <SafeImage
          src={SALON_IMAGES.salonInterior}
          alt="Sunlit interior of Ms. Ruby's tea salon with deep forest wainscoting and fine china"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#192213]/95 via-[#303E26]/65 to-[#192213]/55"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="font-label text-[11px] font-medium tracking-[0.26em] uppercase text-[#AB9256]">
            {SALON_CONTACT.location} • {SALON_CONTACT.established}
          </p>
          <h1 className="mt-3 font-serif text-[clamp(3rem,6vw,5.5rem)] font-medium leading-[0.95] text-[#FBF7E9] max-w-4xl">
            <span className="block overflow-hidden pb-1">
              <span className="about-hero-title block">A Sanctuary of</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="about-hero-title block italic text-[#D9B4A2]">
                Tea &amp; Southern Grace
              </span>
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F3EBD7]/85">
            Where the timeless discipline of English afternoon tea meets the unhurried
            warmth of Louisiana hospitality.
          </p>
        </div>
      </section>

      {/* 2. OUR PASSION FOR TEA — OVERLAPPING EDITORIAL SPREAD */}
      <section className="about-passion-section relative overflow-hidden bg-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
                  01. Our Passion for Tea
                </span>
                <div className="h-px flex-1 bg-[#AB9256]/35" />
              </div>

              <h2 className="font-serif text-[clamp(2.4rem,4vw,3.6rem)] font-medium leading-[1.04] text-[#303E26]">
                Whole leaves, quiet patience, and <em className="italic text-[#78232A]">fine porcelain</em>.
              </h2>

              <p className="editorial-dropcap text-base leading-[1.85] text-[#292C22]/85">
                At Ms. Ruby&apos;s Cafe &amp; Tea Salon, tea is never an afterthought—it is
                the heart of the table. We source whole-leaf black, green, white, and
                caffeine-free herbal botanicals selected for fragrance, clarity, and gentle
                elegance on the palate.
              </p>

              <p className="text-base leading-[1.85] text-[#292C22]/80">
                Every pot is steeped to the rhythm of the leaf itself. Delicate white
                spring buds rest at softer temperatures while structured black harvests
                bloom into luminous amber—served in warmed porcelain beside crisp linen
                and fresh blooms.
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('home', 'tea-experience')}
                  className="luxury-text-link group font-serif text-2xl italic text-[#303E26] hover:text-[#78232A]"
                >
                  <span>Explore Our Tea Categories</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>

            {/* Overlapping Portrait Photography */}
            <div className="lg:col-span-6 relative pb-10">
              <div className="pointer-events-none absolute -right-8 -top-10 text-[#657044]/25">
                <BotanicalBranchSVG className="h-80 w-64" />
              </div>
              <div className="about-arch-reveal relative z-10 ml-auto max-w-md arch-frame overflow-hidden aspect-[3/4] border border-[#AB9256]/60 bg-[#F3EBD7]">
                <SafeImage
                  src={SALON_IMAGES.looseLeafRitual}
                  alt="Heirloom silver tea caddy and brass scoop of rose-petal tea beside a steaming porcelain cup"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative z-20 -mt-28 w-48 sm:w-56 border-4 border-[#FBF7E9] bg-[#F3EBD7] shadow-xl">
                <div className="overflow-hidden aspect-[4/5] border border-[#AB9256]/55">
                  <SafeImage
                    src={SALON_IMAGES.teaWhite}
                    alt="Silver needle white tea buds beside luminous champagne teacup"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TRADITIONAL HOSPITALITY — DEEP FOREST GREEN BAND */}
      <section className="about-hospitality-band relative overflow-hidden bg-[#303E26] text-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <div className="about-seal-spin">
                <AntiqueGoldSeal className="h-28 w-28" />
              </div>
              <p className="font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
                02. Traditional Hospitality
              </p>
              <h2 className="font-serif text-[clamp(2.3rem,4vw,3.5rem)] leading-[1.04]">
                An invitation to <em className="italic text-[#D9B4A2]">linger awhile</em>.
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l lg:border-[#AB9256]/30 lg:pl-12">
              <div className="space-y-3 border-t border-[#AB9256]/30 pt-5">
                <span className="font-serif italic text-2xl text-[#AB9256]">I.</span>
                <h3 className="font-serif text-2xl text-[#FBF7E9]">Unhurried Rhythm</h3>
                <p className="text-sm leading-relaxed text-[#F3EBD7]/80">
                  Our parlor is designed for unhurried conversation. Clocks soften when
                  the tea service arrives, allowing afternoons in Zachary to unfold gently.
                </p>
              </div>
              <div className="space-y-3 border-t border-[#AB9256]/30 pt-5">
                <span className="font-serif italic text-2xl text-[#AB9256]">II.</span>
                <h3 className="font-serif text-2xl text-[#FBF7E9]">Porcelain &amp; Linen</h3>
                <p className="text-sm leading-relaxed text-[#F3EBD7]/80">
                  Every setting pairs pressed table linen, silver service pieces, and
                  delicate bone china cups chosen to honor the timeless ritual of tea.
                </p>
              </div>
              <div className="space-y-3 border-t border-[#AB9256]/30 pt-5">
                <span className="font-serif italic text-2xl text-[#AB9256]">III.</span>
                <h3 className="font-serif text-2xl text-[#FBF7E9]">Gracious Warmth</h3>
                <p className="text-sm leading-relaxed text-[#F3EBD7]/80">
                  Whether it is your very first afternoon tea or a cherished seasonal
                  tradition, every guest is greeted with sincerity and attentive care.
                </p>
              </div>
              <div className="space-y-3 border-t border-[#AB9256]/30 pt-5">
                <span className="font-serif italic text-2xl text-[#AB9256]">IV.</span>
                <h3 className="font-serif text-2xl text-[#FBF7E9]">Botanical Beauty</h3>
                <p className="text-sm leading-relaxed text-[#F3EBD7]/80">
                  Blush garden roses, magnolia foliage, and soft afternoon light bring
                  the quiet poetry of a Southern garden directly to your table.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LAGNIAPPE STORYTELLING SECTION */}
      <section className="lagniappe-section bg-[#F3EBD7] py-20 sm:py-28 border-t border-[#AB9256]/30">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="arch-frame overflow-hidden aspect-[3/4] border border-[#AB9256]/60 bg-[#FBF7E9]">
                <SafeImage
                  src={SALON_IMAGES.southernPorch}
                  alt="Silver serving tray with porcelain teacups and iced refreshments on a sunlit Louisiana veranda"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lagniappe-card lg:col-span-7 bg-[#FBF7E9] border border-[#AB9256]/55 p-8 sm:p-12 lg:p-14 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <span className="font-script text-4xl sm:text-5xl text-[#78232A]">
                  Lagniappe
                </span>
                <MagnoliaSprigEngraving className="h-16 w-16 text-[#303E26]" />
              </div>

              <p className="font-label text-[10px] font-semibold tracking-[0.26em] uppercase text-[#AB9256]">
                03. A Little Something Extra
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#303E26]">
                The Louisiana spirit woven into every parlor visit.
              </h2>

              <p className="text-base leading-[1.85] text-[#292C22]/85">
                In Louisiana, <em className="italic font-serif text-lg">lagniappe</em>{' '}
                means a small, unexpected gift given simply out of generosity—a warm extra
                touch that makes a guest feel genuinely treasured.
              </p>

              <p className="text-base leading-[1.85] text-[#292C22]/80">
                Inside Ms. Ruby&apos;s, lagniappe lives in the unhurried extra pour, the
                attentive greeting at the door, and the thoughtful details that turn an
                ordinary Tuesday or Friday afternoon into a memory carried home long after
                the last teacup is cleared.
              </p>

              <TeapotFiligreeDivider className="pt-2" />

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="font-serif italic text-xl text-[#657044]">
                  Join us in Zachary, Louisiana
                </span>
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="btn-luxury-primary group inline-flex items-center gap-3 px-7 py-3.5 font-label text-xs font-semibold tracking-[0.18em] uppercase"
                  >
                    <span>Reserve Your Table</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </MagneticWrapper>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
