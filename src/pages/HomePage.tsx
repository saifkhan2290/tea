import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Plus,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  HERO_SLIDES,
  PageId,
  RITUAL_STEPS,
  SALON_IMAGES,
  TEA_CATEGORIES,
  TeaCategory,
} from '../data/salonData';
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

interface HomePageProps {
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
  onOpenReserve: () => void;
  onOpenTeaDetail: (tea: TeaCategory) => void;
  onOpenLightbox: (index: number) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenReserve,
  onOpenTeaDetail,
  onOpenLightbox,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);

  // Hero slideshow state
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressKey, setProgressKey] = useState(0);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroBotanicalRef = useRef<HTMLDivElement>(null);

  // Interactive Tea Collection hover/carousel state
  const [hoveredTeaIdx, setHoveredTeaIdx] = useState<number | null>(null);
  const [mobileTeaIdx, setMobileTeaIdx] = useState(0);
  const mobileTeaTrackRef = useRef<HTMLDivElement>(null);

  // Scroll-based Tea Ritual state (0..3)
  const ritualWrapperRef = useRef<HTMLDivElement>(null);
  const [activeRitualIdx, setActiveRitualIdx] = useState(0);
  const [ritualProgress, setRitualProgress] = useState(0);

  // Auto-advance hero slideshow
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
      setProgressKey((k) => k + 1);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  // Hero entrance / slide change GSAP sequence
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.hero-active-img',
        { scale: 1.08 },
        { scale: 1, duration: 1.8, ease: 'power2.out', clearProps: 'transform' }
      )
        .fromTo(
          '.hero-gold-line',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power3.inOut' },
          0.1
        )
        .fromTo(
          '.hero-label',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' },
          0.2
        )
        .fromTo(
          '.hero-line-inner',
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.26
        )
        .fromTo(
          '.hero-desc',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out', clearProps: 'transform,opacity' },
          0.48
        )
        .fromTo(
          '.hero-cta',
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          },
          0.6
        );
    }, heroContentRef);

    return () => ctx.revert();
  }, [slideIdx]);

  // Subtle mouse movement effect on hero botanical layer (desktop non-touch only)
  useEffect(() => {
    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isTouch || prefersReduced) return;

    const el = heroBotanicalRef.current;
    if (!el) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.8, ease: 'power2.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.8, ease: 'power2.out' });

    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 14;
      xTo(nx);
      yTo(ny);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // ScrollTrigger animations across Welcome, Ritual, Afternoon Tea, Gallery & Private Gatherings
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches;

    const ctx = gsap.context(() => {
      // 1. Welcome section: bottom-to-top clip-path reveal + side entry + rotating seal + botanical SVG draw
      gsap.fromTo(
        '.welcome-arch-reveal',
        { clipPath: 'inset(100% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.15,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 76%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.welcome-overlap-card',
        { opacity: 0, x: -36 },
        {
          opacity: 1,
          x: 0,
          duration: 0.9,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 70%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.welcome-word',
        { yPercent: 100, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 74%',
            once: true,
          },
        }
      );

      // Rotating gold circular seal on scroll
      gsap.to('.welcome-gold-seal', {
        rotation: 55,
        ease: 'none',
        scrollTrigger: {
          trigger: '.welcome-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      // Progressive botanical SVG stroke draw on scroll
      document.querySelectorAll<SVGGeometryElement>('.scroll-botanical-draw [data-draw="true"]').forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.3,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top 75%',
            once: true,
          },
        });
      });

      if (!isTouch) {
        gsap.to('.welcome-parallax-slow', {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
        gsap.to('.welcome-parallax-fast', {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.welcome-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // 2. Signature Tea Cards staggered entrance
      gsap.fromTo(
        '.tea-card-item',
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '#tea-experience',
            start: 'top 76%',
            once: true,
          },
        }
      );

      // 3. Sticky Scroll-Based Ritual of Tea (desktop natural scroll progress)
      if (ritualWrapperRef.current) {
        ScrollTrigger.create({
          trigger: ritualWrapperRef.current,
          start: 'top top+=80',
          end: 'bottom bottom-=80',
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            setRitualProgress(p);
            const idx = Math.min(
              RITUAL_STEPS.length - 1,
              Math.floor(p * RITUAL_STEPS.length)
            );
            setActiveRitualIdx(idx);
          },
        });
      }

      // 4. Afternoon Tea Feature Banner Parallax + Floating Panel Reveal
      if (!isTouch) {
        gsap.fromTo(
          '.afternoon-parallax-bg',
          { yPercent: -8 },
          {
            yPercent: 8,
            ease: 'none',
            scrollTrigger: {
              trigger: '.afternoon-feature-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.fromTo(
        '.afternoon-ivory-panel',
        { opacity: 0, y: 36, scale: 0.98 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.afternoon-feature-section',
            start: 'top 72%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.afternoon-gold-border-line',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.0,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.afternoon-ivory-panel',
            start: 'top 80%',
            once: true,
          },
        }
      );

      // 5. Gallery Masonry Stagger
      gsap.fromTo(
        '.gallery-tile',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.gallery-grid-section',
            start: 'top 78%',
            once: true,
          },
        }
      );

      // 6. Private Gatherings Overlapping Reveal
      gsap.fromTo(
        '.private-reveal-main',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.1,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: '.private-gatherings-section',
            start: 'top 76%',
            once: true,
          },
        }
      );
      gsap.fromTo(
        '.private-reveal-accent',
        { opacity: 0, y: 34 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.private-gatherings-section',
            start: 'top 76%',
            once: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const currentSlide = HERO_SLIDES[slideIdx];

  const goPrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  };

  const goNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgressKey((k) => k + 1);
  };

  const scrollMobileTea = (dir: number) => {
    const next = Math.max(0, Math.min(TEA_CATEGORIES.length - 1, mobileTeaIdx + dir));
    setMobileTeaIdx(next);
    const track = mobileTeaTrackRef.current;
    if (track && track.children[next]) {
      (track.children[next] as HTMLElement).scrollIntoView({
        behavior: 'smooth',
        inline: 'center',
        block: 'nearest',
      });
    }
  };

  const scrollToRitualStep = (index: number) => {
    const wrapper = ritualWrapperRef.current;
    if (!wrapper) {
      setActiveRitualIdx(index);
      return;
    }
    const rect = wrapper.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const scrollable = wrapper.offsetHeight - window.innerHeight;
    const targetY = top + (scrollable * (index + 0.15)) / RITUAL_STEPS.length;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      {/* =====================================================================
          01. FULL-SCREEN CINEMATIC HERO SLIDESHOW (100svh)
         ===================================================================== */}
      <section className="relative h-[100svh] min-h-[640px] max-h-[1080px] w-full overflow-hidden bg-[#212B1A] text-[#FBF7E9]">
        {/* Crossfading Background Photographs */}
        <div ref={heroBgRef} className="absolute inset-0">
          {HERO_SLIDES.map((slide, idx) => {
            const isCurrent = idx === slideIdx;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                <SafeImage
                  src={slide.image}
                  alt={slide.alt}
                  loading="eager"
                  className={`h-full w-full object-cover object-center ${
                    isCurrent ? 'hero-active-img' : ''
                  }`}
                />
              </div>
            );
          })}

          {/* Carefully tuned Dark Forest Green Left Directional Gradient */}
          <div
            className="absolute inset-0 z-20 bg-gradient-to-r from-[#1A2414]/92 via-[#303E26]/68 to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 z-20 bg-gradient-to-t from-[#1A2414]/75 via-transparent to-[#1A2414]/45"
            aria-hidden="true"
          />
        </div>

        {/* Subtle Layered Mouse-Tracking Botanical Silhouette */}
        <div
          ref={heroBotanicalRef}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-12 left-6 z-20 hidden lg:block opacity-15 text-[#F3EBD7]"
        >
          <BotanicalBranchSVG className="h-80 w-64" />
        </div>

        {/* Hero Foreground Content */}
        <div
          ref={heroContentRef}
          className="relative z-30 mx-auto flex h-full max-w-[1320px] flex-col justify-between px-5 pt-28 pb-8 sm:px-8 sm:pt-36 sm:pb-10 lg:px-12"
        >
          <div className="my-auto max-w-2xl">
            {/* Animated Label + Gold Line */}
            <div className="flex items-center gap-4 mb-5">
              <span className="hero-gold-line block h-[1.5px] w-12 origin-left bg-[#AB9256]" />
              <p className="hero-label font-label text-[10px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#F3EBD7]/90">
                {currentSlide.label}
              </p>
            </div>

            {/* Oversized Masked Editorial Display Heading (~90-112px desktop) */}
            <h1 className="font-serif text-[clamp(3.15rem,6.9vw,6.85rem)] font-medium leading-[0.94] tracking-[-0.02em] text-[#FBF7E9]">
              <span className="block overflow-hidden pb-1">
                <span className="hero-line-inner block">{currentSlide.titleTop}</span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span className="hero-line-inner block italic font-normal text-[#D9B4A2]">
                  {currentSlide.titleItalic}
                </span>
              </span>
            </h1>

            <p className="hero-desc mt-5 sm:mt-6 max-w-lg text-sm sm:text-base lg:text-[1.08rem] leading-[1.75] text-[#F3EBD7]/90">
              {currentSlide.description}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4 sm:gap-5">
              <MagneticWrapper className="hero-cta inline-block">
                <a
                  href="#tea-experience"
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById('tea-experience')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-luxury-primary group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 sm:py-4 font-label text-[11px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap"
                >
                  <span>Explore Our Tea Experience</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper className="hero-cta inline-block">
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="btn-luxury-secondary group inline-flex items-center gap-3 border border-[#F3EBD7]/65 px-6 sm:px-7 py-3.5 sm:py-4 font-label text-[11px] font-semibold tracking-[0.18em] uppercase text-[#FBF7E9] whitespace-nowrap"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </MagneticWrapper>
            </div>
          </div>

          {/* Bottom Slideshow Controls + Vertical Decorative Scroll Indicator */}
          <div className="flex items-end justify-between gap-6 border-t border-[#F3EBD7]/20 pt-5">
            {/* Slide Counter, Progress Bar, Prev/Next, Play/Pause */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <span className="font-label text-xs tracking-[0.22em] text-[#FBF7E9] tabular-nums">
                0{slideIdx + 1}{' '}
                <span className="text-[#AB9256]">/ 0{HERO_SLIDES.length}</span>
              </span>

              {/* Thin Gold Progress Line */}
              <div className="relative h-[2px] w-24 sm:w-36 overflow-hidden bg-[#FBF7E9]/25">
                <div
                  key={`${progressKey}-${isPlaying ? 'play' : 'pause'}`}
                  className="h-full bg-[#AB9256] origin-left"
                  style={{
                    animation: isPlaying ? 'heroSlideProgress 6.5s linear forwards' : 'none',
                    width: isPlaying ? '100%' : '35%',
                  }}
                />
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrevSlide}
                  aria-label="Previous hero slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBD7]/35 text-[#FBF7E9] hover:border-[#AB9256] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNextSlide}
                  aria-label="Next hero slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBD7]/35 text-[#FBF7E9] hover:border-[#AB9256] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Pause hero slideshow' : 'Play hero slideshow'}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F3EBD7]/35 text-[#FBF7E9] hover:border-[#AB9256] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Vertical Decorative Scroll Indicator */}
            <div className="hidden sm:flex flex-col items-center gap-2 text-[#F3EBD7]/80">
              <span className="font-label text-[9px] tracking-[0.28em] uppercase [writing-mode:vertical-rl]">
                Scroll
              </span>
              <span className="block h-10 w-px bg-gradient-to-b from-[#AB9256] to-transparent" />
            </div>
          </div>
        </div>

        <style>{`
          @keyframes heroSlideProgress {
            from { transform: scaleX(0); }
            to { transform: scaleX(1); }
          }
        `}</style>
      </section>

      {/* =====================================================================
          02. WELCOME SECTION — EDITORIAL STORYTELLING
         ===================================================================== */}
      <section className="welcome-section relative overflow-hidden bg-[#FBF7E9] py-20 sm:py-28 lg:py-32 border-b border-[#AB9256]/25">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* LEFT: Layered Arched Portrait + Overlapping Teacup + Rotating Gold Seal + Botanical SVG */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12">
              {/* Custom Botanical SVG Line Art Behind Images */}
              <div className="scroll-botanical-draw pointer-events-none absolute -left-8 -top-10 z-0 text-[#657044]/40">
                <BotanicalBranchSVG className="h-80 w-64" />
              </div>

              {/* Large Portrait-Oriented Arched Salon Photograph */}
              <div className="welcome-parallax-slow relative z-10 mx-auto max-w-md lg:ml-8">
                <div className="welcome-arch-reveal arch-frame overflow-hidden aspect-[3/4] border border-[#AB9256]/60 bg-[#F3EBD7]">
                  <SafeImage
                    src={SALON_IMAGES.salonInterior}
                    alt="Sunlit interior of Ms. Ruby's traditional tea salon with deep forest green wainscoting and linen tables"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Overlapping Smaller Teacup & Roses Photograph */}
              <div className="welcome-overlap-card welcome-parallax-fast relative z-20 -mt-28 sm:-mt-36 ml-2 sm:ml-0 max-w-[210px] sm:max-w-[240px] border-4 border-[#FBF7E9] shadow-xl bg-[#F3EBD7]">
                <div className="overflow-hidden aspect-[4/5] border border-[#AB9256]/55">
                  <SafeImage
                    src={SALON_IMAGES.teaSalonTable}
                    alt="Three-tier tea stand, porcelain teacup, and fresh blush roses"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Decorative Antique Gold Rotating Circular Seal */}
              <div className="welcome-gold-seal pointer-events-none absolute right-2 sm:right-6 bottom-4 z-30">
                <AntiqueGoldSeal className="h-28 w-28 sm:h-32 sm:w-32" />
              </div>
            </div>

            {/* RIGHT: Warm Southern Welcome Copy */}
            <div className="lg:col-span-6 lg:pl-8 space-y-6">
              <p className="font-label text-[11px] font-semibold tracking-[0.26em] uppercase text-[#AB9256]">
                A Warm Southern Welcome
              </p>

              <h2 className="font-serif text-[clamp(2.75rem,4.8vw,4.5rem)] font-medium leading-[0.98] text-[#303E26]">
                <span className="block overflow-hidden pb-1">
                  <span className="welcome-word inline-block">Welcome</span>{' '}
                  <span className="welcome-word inline-block">to</span>
                </span>
                <span className="block overflow-hidden pb-1">
                  <span className="welcome-word inline-block italic text-[#78232A]">
                    Ms. Ruby&apos;s
                  </span>
                </span>
              </h2>

              <p className="editorial-dropcap text-base sm:text-[1.05rem] leading-[1.85] text-[#292C22]/85 max-w-xl">
                Stepping across our threshold in Zachary, Louisiana feels like entering an
                unhurried sanctuary where Victorian tea craftsmanship meets genuine Southern
                grace. Every afternoon pot is steeped to order, poured into fine porcelain,
                and shared at the welcoming rhythm of warm conversation.
              </p>

              <p className="text-base leading-[1.85] text-[#292C22]/80 max-w-xl">
                Whether joining us for Tuesday-through-Friday Afternoon Tea, a quiet midday
                lunch, or an intimate celebration with loved ones, we delight in giving
                every guest a touch of <em className="font-serif italic text-lg text-[#78232A]">lagniappe</em>—that
                extra measure of heartfelt care.
              </p>

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="luxury-text-link group font-serif text-2xl italic text-[#303E26] hover:text-[#78232A] transition-colors"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          03. INTERACTIVE SIGNATURE TEA COLLECTION (DEEP FOREST GREEN)
         ===================================================================== */}
      <section
        id="tea-experience"
        className="relative overflow-hidden bg-[#303E26] text-[#FBF7E9] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-label text-[11px] font-medium tracking-[0.26em] uppercase text-[#AB9256]">
                Curated Leaf &amp; Blossom
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.5rem,4.5vw,4.1rem)] font-medium leading-[1.02] text-[#FBF7E9]">
                Discover Our <em className="italic text-[#D9B4A2]">World of Tea</em>
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#F3EBD7]/80">
              Select any tea category below to inspect curated tasting notes, aromatic
              bouquet, and steeping character.
            </p>
          </div>

          {/* DESKTOP: Smooth Expanding Hover Flex Cards */}
          <div className="hidden lg:flex gap-4 h-[540px] xl:h-[580px]">
            {TEA_CATEGORIES.map((tea, idx) => {
              const isHovered = hoveredTeaIdx === idx;
              const anyHovered = hoveredTeaIdx !== null;
              const flexWeight = isHovered
                ? 'flex-[2.15]'
                : anyHovered
                  ? 'flex-[0.82]'
                  : 'flex-1';

              return (
                <button
                  key={tea.id}
                  type="button"
                  onMouseEnter={() => setHoveredTeaIdx(idx)}
                  onMouseLeave={() => setHoveredTeaIdx(null)}
                  onFocus={() => setHoveredTeaIdx(idx)}
                  onBlur={() => setHoveredTeaIdx(null)}
                  onClick={() => onOpenTeaDetail(tea)}
                  className={`tea-card-item group relative overflow-hidden text-left transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${flexWeight} focus-visible:outline-none`}
                >
                  {/* Photography + Smooth Zoom */}
                  <SafeImage
                    src={tea.image}
                    alt={tea.alt}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />

                  {/* Dark Botanical Gradient Overlay */}
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#192213]/95 via-[#303E26]/40 to-[#192213]/35 transition-opacity duration-500 group-hover:via-[#303E26]/55"
                    aria-hidden="true"
                  />

                  {/* Animated Antique Gold Frame Inside Card */}
                  <div
                    className="pointer-events-none absolute inset-3 border border-[#AB9256]/30 transition-all duration-500 group-hover:inset-4 group-hover:border-[#AB9256]/90"
                    aria-hidden="true"
                  />

                  {/* Card Foreground Content */}
                  <div className="relative z-10 flex h-full flex-col justify-between p-7">
                    <div className="flex items-start justify-between gap-3">
                      <span className="font-serif italic text-3xl text-[#AB9256]">
                        {tea.number}.
                      </span>
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F3EBD7]/45 bg-[#192213]/35 text-[#FBF7E9] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#AB9256] group-hover:border-[#AB9256] group-hover:text-[#292C22]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div className="h-px w-10 bg-[#AB9256] transition-all duration-500 group-hover:w-20" />
                      <h3 className="font-serif text-3xl xl:text-4xl font-medium text-[#FBF7E9] transition-transform duration-500 group-hover:-translate-y-1">
                        {tea.name}
                      </h3>
                      <p className="font-label text-[10px] tracking-[0.2em] uppercase text-[#D9B4A2]">
                        {tea.subtitle}
                      </p>
                      <p className="max-w-md text-sm leading-relaxed text-[#F3EBD7]/85 opacity-80 translate-y-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                        {tea.shortDescription}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* MOBILE & TABLET: Swipeable Carousel + Visible Controls */}
          <div className="lg:hidden">
            <div
              ref={mobileTeaTrackRef}
              className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-none"
            >
              {TEA_CATEGORIES.map((tea) => (
                <button
                  key={tea.id}
                  type="button"
                  onClick={() => onOpenTeaDetail(tea)}
                  className="relative w-[84vw] sm:w-[46vw] shrink-0 snap-center overflow-hidden text-left aspect-[3/4] border border-[#AB9256]/55"
                >
                  <SafeImage
                    src={tea.image}
                    alt={tea.alt}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#192213]/95 via-[#303E26]/40 to-transparent" />
                  <div className="relative z-10 flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="font-serif italic text-2xl text-[#AB9256]">
                        {tea.number}.
                      </span>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F3EBD7]/50 text-[#FBF7E9]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="h-px w-10 bg-[#AB9256]" />
                      <h3 className="font-serif text-3xl text-[#FBF7E9]">{tea.name}</h3>
                      <p className="text-xs leading-relaxed text-[#F3EBD7]/85">
                        {tea.shortDescription}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex gap-2">
                {TEA_CATEGORIES.map((tea, idx) => (
                  <button
                    key={tea.id}
                    type="button"
                    aria-label={`View ${tea.name}`}
                    onClick={() => scrollMobileTea(idx - mobileTeaIdx)}
                    className={`h-2 rounded-full transition-all ${
                      mobileTeaIdx === idx ? 'w-7 bg-[#AB9256]' : 'w-2 bg-[#F3EBD7]/35'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scrollMobileTea(-1)}
                  aria-label="Previous tea category"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AB9256]/60 text-[#FBF7E9]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobileTea(1)}
                  aria-label="Next tea category"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AB9256]/60 text-[#FBF7E9]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          04. IMMERSIVE SCROLL-BASED TEA EXPERIENCE ("THE RITUAL OF TEA")
         ===================================================================== */}
      <section className="relative bg-[#FBF7E9] border-b border-[#AB9256]/25">
        {/* Desktop Sticky Natural-Scroll Narrative Stage */}
        <div
          ref={ritualWrapperRef}
          className="hidden lg:block relative h-[265vh]"
        >
          <div className="sticky top-20 h-[calc(100vh-5rem)] flex items-center">
            <div className="mx-auto w-full max-w-[1320px] px-12">
              <div className="grid grid-cols-12 gap-12 items-center">
                {/* Left: 4 Steps + Vertical Gold Progress Line */}
                <div className="col-span-6 space-y-8">
                  <div>
                    <p className="font-label text-[11px] font-semibold tracking-[0.26em] uppercase text-[#AB9256]">
                      The Craft Behind Every Cup
                    </p>
                    <h2 className="mt-2 font-serif text-5xl xl:text-6xl font-medium text-[#303E26]">
                      The Ritual of <em className="italic text-[#78232A]">Tea</em>
                    </h2>
                  </div>

                  <div className="relative pl-8">
                    {/* Vertical Gold Progress Track & Animated Fill */}
                    <div
                      className="absolute left-0 top-2 bottom-2 w-[2px] bg-[#AB9256]/25"
                      aria-hidden="true"
                    >
                      <div
                        className="w-full bg-[#AB9256] origin-top transition-transform duration-150"
                        style={{
                          height: '100%',
                          transform: `scaleY(${Math.max(0.08, ritualProgress)})`,
                        }}
                      />
                    </div>

                    <div className="space-y-5">
                      {RITUAL_STEPS.map((step, idx) => {
                        const isActive = idx === activeRitualIdx;
                        return (
                          <button
                            key={step.number}
                            type="button"
                            onClick={() => scrollToRitualStep(idx)}
                            className={`w-full text-left py-2 transition-all duration-300 ${
                              isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                            }`}
                          >
                            <div className="flex items-baseline gap-4">
                              <span className="font-serif italic text-xl text-[#AB9256] tabular-nums">
                                {step.number} —
                              </span>
                              <h3 className="font-serif text-3xl text-[#303E26]">
                                {step.title}
                              </h3>
                            </div>
                            <div
                              className={`overflow-hidden transition-all duration-500 ${
                                isActive ? 'max-h-36 opacity-100 mt-2' : 'max-h-0 opacity-0'
                              }`}
                            >
                              <p className="font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1">
                                {step.subtitle}
                              </p>
                              <p className="text-sm leading-relaxed text-[#292C22]/85 max-w-lg">
                                {step.description}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right: Crossfading Cinematic Photographs + Subtle Zoom */}
                <div className="col-span-6 relative">
                  <div className="relative arch-frame overflow-hidden aspect-[4/4.6] max-h-[72vh] w-full border border-[#AB9256]/60 bg-[#F3EBD7]">
                    {RITUAL_STEPS.map((step, idx) => {
                      const isActive = idx === activeRitualIdx;
                      return (
                        <div
                          key={step.number}
                          className={`absolute inset-0 transition-all duration-700 ease-out ${
                            isActive
                              ? 'opacity-100 scale-100 z-10'
                              : 'opacity-0 scale-105 z-0 pointer-events-none'
                          }`}
                        >
                          <SafeImage
                            src={step.image}
                            alt={step.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      );
                    })}
                    <div
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#1A2413]/75 to-transparent p-7 text-[#FBF7E9]"
                    >
                      <p className="font-label text-[10px] tracking-[0.22em] uppercase text-[#AB9256]">
                        Step {RITUAL_STEPS[activeRitualIdx].number}
                      </p>
                      <p className="font-serif italic text-2xl">
                        {RITUAL_STEPS[activeRitualIdx].subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Botanical Corner Flourish */}
                  <div className="pointer-events-none absolute -right-6 -bottom-6 z-20 text-[#303E26]">
                    <MagnoliaSprigEngraving className="h-28 w-28" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile & Tablet Stacked Sequential Tea Ritual */}
        <div className="lg:hidden py-16 px-5 sm:px-8 space-y-10">
          <div>
            <p className="font-label text-[10px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
              The Craft Behind Every Cup
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#303E26]">
              The Ritual of <em className="italic text-[#78232A]">Tea</em>
            </h2>
          </div>
          <div className="space-y-10">
            {RITUAL_STEPS.map((step) => (
              <article key={step.number} className="space-y-4">
                <div className="arch-frame overflow-hidden aspect-[4/3] border border-[#AB9256]/55 bg-[#F3EBD7]">
                  <SafeImage
                    src={step.image}
                    alt={step.alt}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <p className="font-serif italic text-lg text-[#AB9256]">
                    {step.number} — {step.subtitle}
                  </p>
                  <h3 className="font-serif text-3xl text-[#303E26]">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-[#292C22]/85">
                    {step.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          05. AFTERNOON TEA FEATURE SECTION ("AN AFTERNOON TO REMEMBER")
         ===================================================================== */}
      <section className="afternoon-feature-section relative overflow-hidden py-24 sm:py-32 lg:py-36">
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src={SALON_IMAGES.teaSalonTable}
            alt="Luxurious afternoon tea service with fine porcelain, three-tier stand, and garden roses"
            className="afternoon-parallax-bg h-[116%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1B2414]/45" aria-hidden="true" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 flex justify-center">
          <div className="afternoon-ivory-panel relative w-full max-w-2xl bg-[#FBF7E9]/96 p-2 sm:p-3 shadow-2xl">
            {/* Double Antique Gold Frame */}
            <div className="relative border border-[#AB9256]/65 p-7 sm:p-12 lg:p-14 text-center">
              <span
                className="afternoon-gold-border-line pointer-events-none absolute top-3 inset-x-8 h-px bg-[#AB9256]/60 origin-center"
                aria-hidden="true"
              />
              <span
                className="afternoon-gold-border-line pointer-events-none absolute bottom-3 inset-x-8 h-px bg-[#AB9256]/60 origin-center"
                aria-hidden="true"
              />

              <RoseSprayOrnament className="mx-auto mb-4 h-14 w-14 text-[#78232A]" />

              <p className="font-label text-[10px] font-semibold tracking-[0.26em] uppercase text-[#AB9256]">
                Tuesday–Friday • 1:00 PM–4:00 PM
              </p>

              <h2 className="mt-3 font-serif text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-[1.02] text-[#303E26]">
                An Afternoon <em className="italic text-[#78232A]">to Remember</em>
              </h2>

              <p className="mx-auto mt-5 max-w-lg text-sm sm:text-base leading-[1.85] text-[#292C22]/85">
                Settle beside sunlit windows as delicate savories, warm scones, sweet
                patisserie, and freshly steeped pots of tea arrive on heirloom china—crafted
                to pause time in the heart of Zachary.
              </p>

              <div className="mt-8 flex justify-center">
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="btn-luxury-primary group inline-flex items-center gap-3 px-8 py-4 font-label text-xs font-semibold tracking-[0.18em] uppercase"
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

      {/* =====================================================================
          06. PREMIUM EDITORIAL PHOTOGRAPHY GALLERY + LIGHTBOX
         ===================================================================== */}
      <section className="gallery-grid-section bg-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#AB9256]/35 mb-12">
            <div>
              <p className="font-label text-[11px] font-semibold tracking-[0.26em] uppercase text-[#AB9256]">
                Scenes from the Parlor
              </p>
              <h2 className="mt-2 font-serif text-[clamp(2.4rem,4.4vw,3.8rem)] font-medium text-[#303E26]">
                The Salon <em className="italic text-[#78232A]">Gallery</em>
              </h2>
            </div>
            <p className="max-w-sm text-sm text-[#292C22]/75">
              Select any photograph to view full-screen details of our tea room, floral
              china, and afternoon service.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className={`gallery-tile group relative overflow-hidden text-left bg-[#F3EBD7] ${photo.spanClass} ${photo.aspectClass} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#78232A]`}
              >
                <SafeImage
                  src={photo.src}
                  alt={photo.alt}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Soft Dark Botanical Overlay */}
                <div
                  className="absolute inset-0 bg-[#1F2918]/0 transition-colors duration-500 group-hover:bg-[#1F2918]/65"
                  aria-hidden="true"
                />

                {/* Animated Fine Gold Inner Frame */}
                <div
                  className="pointer-events-none absolute inset-4 border border-[#AB9256]/0 transition-all duration-500 group-hover:border-[#AB9256]/85"
                  aria-hidden="true"
                />

                {/* Animated Circular Plus Icon */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#FBF7E9]/80 bg-[#303E26]/70 text-[#FBF7E9] scale-75 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                    <Plus className="h-6 w-6" />
                  </span>
                </div>

                {/* Caption Slide Reveal */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0 text-[#FBF7E9]">
                  <p className="font-label text-[10px] tracking-[0.22em] uppercase text-[#AB9256]">
                    {photo.category}
                  </p>
                  <p className="mt-1 font-serif italic text-xl">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          07. PRIVATE TEA PARTIES ("BEAUTIFUL GATHERINGS. TIMELESS MEMORIES.")
         ===================================================================== */}
      <section className="private-gatherings-section relative overflow-hidden bg-[#F3EBD7] py-20 sm:py-28 border-t border-[#AB9256]/30">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Editorial Copy Left */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <RoseSprayOrnament className="h-12 w-12 text-[#78232A]" />
                <p className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#78232A]">
                  Private Gatherings &amp; Celebrations
                </p>
              </div>

              <h2 className="font-serif text-[clamp(2.6rem,4.4vw,4rem)] font-medium leading-[1.02] text-[#303E26]">
                Beautiful Gatherings.{' '}
                <em className="block italic text-[#78232A]">Timeless Memories.</em>
              </h2>

              <p className="text-base leading-[1.85] text-[#292C22]/85">
                From bridal showers and baby celebrations to garden club afternoons and
                weekend special arrangements, Ms. Ruby&apos;s creates intimate private tea
                parties wrapped in blush florals, fine porcelain, and gracious Southern care.
              </p>

              <p className="font-serif italic text-xl text-[#657044]">
                Saturday &amp; Sunday reserved exclusively by Special Arrangement.
              </p>

              <div className="pt-2">
                <MagneticWrapper>
                  <button
                    type="button"
                    onClick={() => onNavigate('events')}
                    className="btn-luxury-primary group inline-flex items-center gap-3 px-7 py-4 font-label text-xs font-semibold tracking-[0.18em] uppercase"
                  >
                    <span>Plan Your Private Tea Party</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </button>
                </MagneticWrapper>
              </div>
            </div>

            {/* Overlapping Romantic Photography Composition Right */}
            <div className="lg:col-span-7 relative pb-8 sm:pb-12">
              <div className="private-reveal-main overflow-hidden border border-[#AB9256]/60 p-2 bg-[#FBF7E9]">
                <div className="overflow-hidden aspect-[16/10] bg-[#E5D9BE]">
                  <SafeImage
                    src={SALON_IMAGES.heroSlide3}
                    alt="Private afternoon tea celebration table adorned with blush roses and fine porcelain"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="private-reveal-accent relative sm:absolute sm:-bottom-4 sm:right-6 mt-6 sm:mt-0 w-52 sm:w-64 border-4 border-[#FBF7E9] bg-[#FBF7E9] shadow-xl">
                <div className="overflow-hidden aspect-[4/3] border border-[#AB9256]/55">
                  <SafeImage
                    src={SALON_IMAGES.patisserieScones}
                    alt="Warm buttermilk scones, clotted cream, and rose macarons"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <TeapotFiligreeDivider className="mt-16" />
        </div>
      </section>
    </div>
  );
};
