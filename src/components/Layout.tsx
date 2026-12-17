import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, ArrowUp, Menu, X } from 'lucide-react';
import {
  PageId,
  SALON_CONTACT,
  SALON_IMAGES,
  SALON_SCHEDULE,
} from '../data/salonData';
import {
  BotanicalBranchSVG,
  MagnoliaSprigEngraving,
  TeapotFiligreeDivider,
} from './BotanicalEngravings';
import { MagneticWrapper } from './MagneticButton';

interface LayoutProps {
  currentPage: PageId;
  onNavigate: (page: PageId, scrollTargetId?: string) => void;
  onOpenReserve: () => void;
  children: React.ReactNode;
}

const LEFT_NAV: { label: string; page: PageId; target?: string }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Tea Experience', page: 'home', target: 'tea-experience' },
];

const RIGHT_NAV: { label: string; page: PageId }[] = [
  { label: 'Private Events', page: 'events' },
  { label: 'Contact', page: 'contact' },
  { label: 'Location', page: 'location' },
];

export const Layout: React.FC<LayoutProps> = ({
  currentPage,
  onNavigate,
  onOpenReserve,
  children,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 44);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          mobileOverlayRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.35, ease: 'power2.out' }
        );
        gsap.fromTo(
          '.mobile-nav-stagger',
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.48,
            stagger: 0.06,
            ease: 'power3.out',
            delay: 0.12,
          }
        );
      }, mobileOverlayRef);
      return () => {
        document.body.style.overflow = '';
        ctx.revert();
      };
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (page: PageId, target?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, target);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderNavLink = (
    label: string,
    page: PageId,
    target?: string,
    activeKey?: boolean
  ) => {
    const isActive = activeKey ?? (currentPage === page && !target);
    return (
      <button
        key={label}
        type="button"
        onClick={() => handleLinkClick(page, target)}
        className={`group relative py-2 font-label text-[11px] font-medium tracking-[0.18em] uppercase whitespace-nowrap shrink-0 transition-colors duration-300 focus-visible:outline-none ${
          scrolled
            ? isActive
              ? 'text-[#78232A]'
              : 'text-[#292C22]/85 hover:text-[#78232A]'
            : isActive
              ? 'text-[#F3EBD7]'
              : 'text-[#FBF7E9]/90 hover:text-[#F3EBD7]'
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          {isActive && (
            <svg
              width="8"
              height="8"
              viewBox="0 0 10 10"
              fill="none"
              className="text-[#AB9256] shrink-0"
              aria-hidden="true"
            >
              <path d="M5 0L7.5 5L5 10L2.5 5L5 0Z" fill="currentColor" />
            </svg>
          )}
          <span>{label}</span>
        </span>
        {/* Animated center-expanding antique gold underline */}
        <span
          className={`pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[#AB9256] origin-center transition-transform duration-300 ease-out ${
            isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
          aria-hidden="true"
        />
      </button>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF7E9] text-[#292C22]">
      {/* Animated Top Scroll Progress Hairline */}
      <div
        className="fixed top-0 left-0 right-0 z-[70] h-[2.5px] bg-transparent pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-[#AB9256] via-[#D9B4A2] to-[#AB9256] transition-transform duration-100 origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Floating Luxury Navigation Header */}
      <header
        className={`fixed top-0 inset-x-0 z-[60] transition-all duration-500 ${
          scrolled
            ? 'bg-[#FBF7E9]/95 backdrop-blur-md border-b border-[#AB9256]/50 shadow-[0_8px_30px_-14px_rgba(41,44,34,0.18)] py-2'
            : 'bg-gradient-to-b from-[#1A2413]/85 via-[#1A2413]/45 to-transparent py-3 sm:py-4'
        }`}
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Desktop 3-Zone Balanced Layout */}
          <div className="hidden lg:grid lg:grid-cols-[1fr_auto_1fr] items-center gap-6">
            {/* Left Links */}
            <nav
              aria-label="Primary Left Navigation"
              className="flex items-center justify-end gap-7 xl:gap-9"
            >
              {LEFT_NAV.map((item) =>
                renderNavLink(
                  item.label,
                  item.page,
                  item.target,
                  currentPage === item.page && !item.target
                )
              )}
            </nav>

            {/* Center Original Circular Crest Logo */}
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              aria-label="Ms. Ruby's Cafe & Tea Salon Home"
              className="group relative mx-4 flex items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AB9256]"
            >
              <div
                className={`rounded-full overflow-hidden border transition-all duration-500 ease-out ${
                  scrolled
                    ? 'h-[62px] w-[62px] border-[#AB9256]/70 shadow-sm'
                    : 'h-[98px] w-[98px] xl:h-[108px] xl:w-[108px] border-[#F3EBD7]/70 shadow-lg'
                }`}
              >
                <img
                  src={SALON_IMAGES.logo}
                  alt="Ms. Ruby's Cafe & Tea Salon"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </button>

            {/* Right Links + Reserve CTA */}
            <div className="flex items-center justify-start gap-6 xl:gap-8">
              <nav
                aria-label="Primary Right Navigation"
                className="flex items-center gap-6 xl:gap-8"
              >
                {RIGHT_NAV.map((item) => renderNavLink(item.label, item.page))}
              </nav>

              <MagneticWrapper strength={0.18}>
                <button
                  type="button"
                  onClick={onOpenReserve}
                  className="btn-luxury-primary inline-flex items-center gap-2.5 px-5 py-2.5 font-label text-[11px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0"
                >
                  <span>Reserve a Table</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              </MagneticWrapper>
            </div>
          </div>

          {/* Mobile & Tablet Floating Header */}
          <div className="flex lg:hidden items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className="flex items-center gap-3 focus-visible:outline-none"
              aria-label="Ms. Ruby's Home"
            >
              <img
                src={SALON_IMAGES.logo}
                alt="Ms. Ruby's Cafe & Tea Salon"
                referrerPolicy="no-referrer"
                className={`rounded-full object-cover border transition-all duration-300 ${
                  scrolled
                    ? 'h-12 w-12 border-[#AB9256]/70'
                    : 'h-14 w-14 sm:h-16 sm:w-16 border-[#F3EBD7]/70 shadow-md'
                }`}
              />
              <span
                className={`font-serif text-xl sm:text-2xl font-medium transition-colors ${
                  scrolled ? 'text-[#303E26]' : 'text-[#FBF7E9]'
                }`}
              >
                Ms. Ruby&apos;s
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenReserve}
                className="btn-luxury-primary hidden sm:inline-flex items-center gap-2 px-4 py-2.5 font-label text-[10px] font-semibold tracking-[0.16em] uppercase whitespace-nowrap"
              >
                <span>Reserve a Table</span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open menu"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-sm border transition-colors ${
                  scrolled
                    ? 'border-[#AB9256]/60 text-[#303E26] bg-[#FBF7E9]'
                    : 'border-[#F3EBD7]/50 text-[#FBF7E9] bg-[#1A2413]/40'
                }`}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div
          ref={mobileOverlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Salon Menu"
          className="fixed inset-0 z-[85] flex flex-col justify-between bg-[#303E26] text-[#FBF7E9] p-6 sm:p-10 overflow-y-auto"
        >
          <div className="pointer-events-none absolute right-0 bottom-0 opacity-15 text-[#F3EBD7]">
            <BotanicalBranchSVG className="h-72 w-72" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={SALON_IMAGES.logo}
                alt="Ms. Ruby's Emblem"
                className="h-14 w-14 rounded-full border border-[#AB9256]/70 object-cover"
              />
              <div>
                <p className="font-serif text-2xl text-[#FBF7E9]">Ms. Ruby&apos;s</p>
                <p className="font-label text-[10px] tracking-[0.22em] uppercase text-[#AB9256]">
                  Zachary, Louisiana
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close mobile menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#AB9256]/60 text-[#FBF7E9] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="relative z-10 my-8 flex flex-col gap-3" aria-label="Mobile Navigation">
            {[
              { label: 'Home', page: 'home' as PageId },
              { label: 'About Us', page: 'about' as PageId },
              { label: 'Tea Experience', page: 'home' as PageId, target: 'tea-experience' },
              { label: 'Private Events & Tea Parties', page: 'events' as PageId },
              { label: 'Contact Us', page: 'contact' as PageId },
              { label: 'Location', page: 'location' as PageId },
            ].map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.target)}
                className="mobile-nav-stagger group flex items-baseline justify-between border-b border-[#AB9256]/25 py-3 text-left"
              >
                <span className="font-serif text-3xl sm:text-4xl text-[#FBF7E9] group-hover:text-[#D9B4A2] transition-colors">
                  {item.label}
                </span>
                <span className="font-label text-[11px] tracking-widest text-[#AB9256]">
                  0{idx + 1}
                </span>
              </button>
            ))}
          </nav>

          <div className="mobile-nav-stagger relative z-10 space-y-4 border-t border-[#AB9256]/30 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReserve();
              }}
              className="btn-luxury-primary w-full inline-flex items-center justify-center gap-3 py-4 font-label text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <span>Reserve a Table</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-center font-label text-[10px] tracking-[0.2em] uppercase text-[#F3EBD7]/70">
              Afternoon Tea · Tuesday–Friday · 1:00 PM–4:00 PM
            </p>
          </div>
        </div>
      )}

      {/* Page Body */}
      <main className="flex-1">{children}</main>

      {/* Premium Deep Forest Green Editorial Footer */}
      <footer className="relative overflow-hidden bg-[#303E26] text-[#FBF7E9] border-t border-[#AB9256]/45">
        {/* Subtle Large Botanical Engravings */}
        <div className="pointer-events-none absolute -left-10 top-6 opacity-10 text-[#F3EBD7]">
          <BotanicalBranchSVG className="h-96 w-80" />
        </div>
        <div className="pointer-events-none absolute right-6 bottom-10 opacity-10 text-[#D9B4A2]">
          <MagnoliaSprigEngraving className="h-64 w-64" />
        </div>

        {/* Oversized Low-Contrast Editorial Typography */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none overflow-hidden text-center pt-10 px-4"
        >
          <p className="font-serif italic text-[clamp(4.5rem,14vw,12.5rem)] leading-[0.82] tracking-tight text-[#FBF7E9]/[0.05]">
            Ms. Ruby&apos;s
          </p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px] px-5 pb-14 pt-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            {/* Brand Crest & Description */}
            <div className="lg:col-span-4 space-y-5">
              <div className="flex items-center gap-5">
                <img
                  src={SALON_IMAGES.logo}
                  alt="Ms. Ruby's Cafe & Tea Salon Seal"
                  referrerPolicy="no-referrer"
                  className="h-24 w-24 sm:h-28 sm:w-28 rounded-full border-2 border-[#AB9256]/65 object-cover shadow-xl shrink-0"
                />
                <div>
                  <p className="font-label text-[10px] tracking-[0.26em] uppercase text-[#AB9256]">
                    {SALON_CONTACT.established}
                  </p>
                  <h2 className="mt-1 font-serif text-3xl text-[#FBF7E9]">
                    Ms. Ruby&apos;s
                  </h2>
                  <p className="font-script text-2xl text-[#D9B4A2]">
                    Cafe &amp; Tea Salon
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-[#F3EBD7]/80 max-w-sm">
                A sanctuary of traditional afternoon tea, curated whole-leaf infusions, and
                genuine Louisiana hospitality in Zachary, Louisiana.
              </p>
              {/* Social Links */}
              <div className="flex items-center gap-3 pt-1">
                {['Instagram', 'Facebook', 'Pinterest'].map((social) => (
                  <a
                    key={social}
                    href={`#${social.toLowerCase()}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick('contact');
                    }}
                    className="border border-[#AB9256]/45 px-3.5 py-2 font-label text-[10px] tracking-[0.18em] uppercase text-[#F3EBD7]/85 hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
                  >
                    {social}
                  </a>
                ))}
              </div>
            </div>

            {/* Navigation Directory */}
            <div className="lg:col-span-3 space-y-4 lg:border-l lg:border-[#AB9256]/25 lg:pl-8">
              <h3 className="font-label text-[11px] tracking-[0.22em] uppercase text-[#AB9256]">
                Salon Directory
              </h3>
              <ul className="space-y-2.5">
                {[
                  { label: 'Home', page: 'home' as PageId },
                  { label: 'About Us', page: 'about' as PageId },
                  { label: 'Tea Experience', page: 'home' as PageId, target: 'tea-experience' },
                  { label: 'Private Events & Tea Parties', page: 'events' as PageId },
                  { label: 'Contact Us', page: 'contact' as PageId },
                  { label: 'Location', page: 'location' as PageId },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={() => handleLinkClick(link.page, link.target)}
                      className="luxury-text-link font-serif text-xl text-[#FBF7E9]/90 hover:text-[#D9B4A2] transition-colors"
                    >
                      <span>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Verified Service Schedule */}
            <div className="lg:col-span-3 space-y-4 lg:border-l lg:border-[#AB9256]/25 lg:pl-8">
              <h3 className="font-label text-[11px] tracking-[0.22em] uppercase text-[#AB9256]">
                Service Schedule
              </h3>
              <ul className="space-y-3 text-xs text-[#F3EBD7]/85">
                {SALON_SCHEDULE.map((row) => (
                  <li key={row.title} className="border-b border-[#AB9256]/20 pb-2">
                    <p className="font-serif text-base text-[#FBF7E9]">{row.title}</p>
                    <p className="mt-0.5 flex justify-between gap-2 text-[#F3EBD7]/75 tabular-nums">
                      <span>{row.days}</span>
                      <span className="text-[#D9B4A2]">{row.hours}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Placeholders & Back to Top */}
            <div className="lg:col-span-2 space-y-4 lg:border-l lg:border-[#AB9256]/25 lg:pl-8">
              <h3 className="font-label text-[11px] tracking-[0.22em] uppercase text-[#AB9256]">
                Visit &amp; Connect
              </h3>
              <div className="space-y-2 text-xs leading-relaxed text-[#F3EBD7]/80">
                <p>{SALON_CONTACT.location}</p>
                <p>{SALON_CONTACT.phonePlaceholder}</p>
                <p className="break-words">{SALON_CONTACT.emailPlaceholder}</p>
              </div>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-2 border border-[#AB9256]/55 px-4 py-2.5 font-label text-[10px] tracking-[0.2em] uppercase text-[#FBF7E9] hover:bg-[#AB9256] hover:text-[#292C22] transition-colors"
                >
                  <span>Back to Top</span>
                  <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
                </button>
              </div>
            </div>
          </div>

          <TeapotFiligreeDivider className="my-10" light />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F3EBD7]/65">
            <p>© 2026 {SALON_CONTACT.businessName}. {SALON_CONTACT.location}.</p>
            <p className="font-script text-2xl text-[#D9B4A2]">
              Warm hospitality &amp; timeless tea
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};
