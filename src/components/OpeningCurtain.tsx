import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SALON_IMAGES } from '../data/salonData';

export const OpeningCurtain: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const curtainRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const leafLeftRef = useRef<SVGPathElement>(null);
  const leafRightRef = useRef<SVGPathElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    // Hard fail-safe so content is never blocked
    const fallbackTimer = window.setTimeout(() => setVisible(false), 2100);

    const ctx = gsap.context(() => {
      const ring = ringRef.current;
      if (ring) {
        const len = ring.getTotalLength();
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
      }
      [leafLeftRef.current, leafRightRef.current].forEach((p) => {
        if (p) {
          const len = p.getTotalLength();
          gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        }
      });

      const tl = gsap.timeline({
        onComplete: () => {
          window.clearTimeout(fallbackTimer);
          setVisible(false);
        },
      });

      tl.fromTo(
        logoWrapRef.current,
        { scale: 0.88, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.42, ease: 'power3.out' }
      )
        .to(
          ringRef.current,
          { strokeDashoffset: 0, duration: 0.52, ease: 'power2.inOut' },
          '-=0.3'
        )
        .to(
          [leafLeftRef.current, leafRightRef.current],
          { strokeDashoffset: 0, duration: 0.35, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          labelRef.current,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          '-=0.2'
        )
        .to(curtainRef.current, {
          yPercent: -100,
          duration: 0.55,
          ease: 'power4.inOut',
          delay: 0.08,
        });
    }, curtainRef);

    return () => {
      window.clearTimeout(fallbackTimer);
      ctx.revert();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FBF7E9] px-6"
    >
      <div className="relative flex items-center justify-center">
        {/* Fine Gold Circular & Botanical Line Drawing */}
        <svg
          className="h-56 w-56 sm:h-64 sm:w-64"
          viewBox="0 0 240 240"
          fill="none"
        >
          <circle
            ref={ringRef}
            cx="120"
            cy="120"
            r="104"
            stroke="#AB9256"
            strokeWidth="1.25"
          />
          <path
            ref={leafLeftRef}
            d="M18 120C28 104 40 104 46 116C38 124 26 126 18 120Z"
            stroke="#657044"
            strokeWidth="1.1"
          />
          <path
            ref={leafRightRef}
            d="M222 120C212 104 200 104 194 116C202 124 214 126 222 120Z"
            stroke="#657044"
            strokeWidth="1.1"
          />
        </svg>

        <div
          ref={logoWrapRef}
          className="absolute inset-0 flex items-center justify-center"
        >
          <img
            src={SALON_IMAGES.logo}
            alt=""
            className="h-36 w-36 sm:h-44 sm:w-44 rounded-full object-cover shadow-sm"
          />
        </div>
      </div>

      <p
        ref={labelRef}
        className="mt-5 font-label text-[11px] tracking-[0.32em] uppercase text-[#303E26]"
      >
        Zachary, Louisiana • Est. 2026
      </p>
    </div>
  );
};
