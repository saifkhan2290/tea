import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { GalleryLightbox } from './components/GalleryLightbox';
import { Layout } from './components/Layout';
import { OpeningCurtain } from './components/OpeningCurtain';
import { ReservationModal } from './components/ReservationModal';
import { TeaDetailModal } from './components/TeaDetailModal';
import { GALLERY_PHOTOS, PageId, TeaCategory } from './data/salonData';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';
import { PrivateEventsPage } from './pages/PrivateEventsPage';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [reserveOpen, setReserveOpen] = useState(false);
  const [activeTeaDetail, setActiveTeaDetail] = useState<TeaCategory | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const pageStageRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll synced with GSAP ScrollTrigger (desktop non-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches;

    if (prefersReduced || isTouch) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Page transition animation + ScrollTrigger refresh
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced && pageStageRef.current) {
      gsap.fromTo(
        pageStageRef.current,
        { opacity: 0.25, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    const t = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => window.clearTimeout(t);
  }, [currentPage]);

  const handleNavigate = (page: PageId, scrollTargetId?: string) => {
    if (page === currentPage && scrollTargetId) {
      const el = document.getElementById(scrollTargetId);
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { offset: -20 });
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    setCurrentPage(page);

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -20 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 160);
    } else if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <>
      <OpeningCurtain />

      <Layout
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenReserve={() => setReserveOpen(true)}
      >
        <div ref={pageStageRef}>
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onOpenReserve={() => setReserveOpen(true)}
              onOpenTeaDetail={(tea) => setActiveTeaDetail(tea)}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />
          )}
          {currentPage === 'about' && (
            <AboutPage
              onNavigate={handleNavigate}
              onOpenReserve={() => setReserveOpen(true)}
            />
          )}
          {currentPage === 'events' && (
            <PrivateEventsPage
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
              onOpenReserve={() => setReserveOpen(true)}
            />
          )}
          {currentPage === 'contact' && (
            <ContactPage onOpenReserve={() => setReserveOpen(true)} />
          )}
          {currentPage === 'location' && (
            <LocationPage onOpenReserve={() => setReserveOpen(true)} />
          )}
        </div>
      </Layout>

      <TeaDetailModal
        tea={activeTeaDetail}
        onClose={() => setActiveTeaDetail(null)}
        onReserve={() => setReserveOpen(true)}
      />

      <GalleryLightbox
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(nextIdx) => setLightboxIndex(nextIdx)}
      />

      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </>
  );
}
