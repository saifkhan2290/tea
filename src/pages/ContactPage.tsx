import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Check, CheckCircle2, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { SALON_CONTACT, SALON_IMAGES, SALON_SCHEDULE } from '../data/salonData';
import { RoseSprayOrnament, SafeImage } from '../components/BotanicalEngravings';
import { MagneticWrapper } from '../components/MagneticButton';

interface ContactPageProps {
  onOpenReserve: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onOpenReserve }) => {
  const pageRef = useRef<HTMLDivElement>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Afternoon Tea Question');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.contact-hero-stagger',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  const handleCopy = (label: string, val: string) => {
    navigator.clipboard?.writeText(val).catch(() => {});
    setCopiedKey(label);
    window.setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email, and message for this demonstration.');
      return;
    }
    setSent(true);
  };

  return (
    <div ref={pageRef}>
      {/* 1. UNIQUE PHOTOGRAPHIC HERO */}
      <section className="relative min-h-[60vh] flex items-end overflow-hidden bg-[#1D2516] text-[#FBF7E9] pt-36 pb-16">
        <SafeImage
          src={SALON_IMAGES.teaBlack}
          alt="Moody editorial photograph of loose-leaf tea in brass scoop beside gold-rimmed porcelain cup"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#192213]/92 via-[#303E26]/70 to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <p className="contact-hero-stagger font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
            Parlor Concierge • {SALON_CONTACT.location}
          </p>
          <h1 className="contact-hero-stagger mt-3 font-serif text-[clamp(3rem,5.5vw,5rem)] font-medium leading-[0.98]">
            We Welcome Your <em className="italic text-[#D9B4A2]">Note</em>
          </h1>
          <p className="contact-hero-stagger mt-4 max-w-xl text-base text-[#F3EBD7]/85">
            Inquire about Tuesday–Friday Afternoon Tea, midday lunch, Friday Happy Hours,
            or special weekend arrangements.
          </p>
        </div>
      </section>

      {/* 2. PREMIUM TWO-COLUMN CONTACT LAYOUT */}
      <section className="bg-[#FBF7E9] py-20 sm:py-28">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* LEFT: Interactive Contact Placeholders + Service Schedule */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <p className="font-label text-[11px] font-semibold tracking-[0.24em] uppercase text-[#AB9256]">
                  Salon Correspondence
                </p>
                <h2 className="font-serif text-4xl text-[#303E26]">
                  Reach Ms. Ruby&apos;s
                </h2>
                <p className="text-sm leading-relaxed text-[#292C22]/80">
                  Private telephone and email details below are clearly marked editable
                  placeholders ready for your live salon credentials.
                </p>
              </div>

              <div className="space-y-4 border-t border-b border-[#AB9256]/35 py-6">
                <button
                  type="button"
                  onClick={() => handleCopy('phone', SALON_CONTACT.phonePlaceholder)}
                  className="group w-full flex items-center justify-between gap-4 border border-[#AB9256]/35 bg-[#F3EBD7]/55 px-4 py-3.5 text-left hover:border-[#78232A] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-[#78232A] shrink-0" />
                    <div>
                      <p className="font-label text-[9px] tracking-[0.2em] uppercase text-[#657044]">
                        Telephone
                      </p>
                      <p className="text-sm text-[#292C22]">{SALON_CONTACT.phonePlaceholder}</p>
                    </div>
                  </div>
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-[#303E26]" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#AB9256] opacity-70 group-hover:opacity-100" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('email', SALON_CONTACT.emailPlaceholder)}
                  className="group w-full flex items-center justify-between gap-4 border border-[#AB9256]/35 bg-[#F3EBD7]/55 px-4 py-3.5 text-left hover:border-[#78232A] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-[#78232A] shrink-0" />
                    <div className="min-w-0">
                      <p className="font-label text-[9px] tracking-[0.2em] uppercase text-[#657044]">
                        Electronic Mail
                      </p>
                      <p className="text-sm text-[#292C22] truncate">
                        {SALON_CONTACT.emailPlaceholder}
                      </p>
                    </div>
                  </div>
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-[#303E26] shrink-0" />
                  ) : (
                    <Copy className="h-4 w-4 text-[#AB9256] opacity-70 group-hover:opacity-100 shrink-0" />
                  )}
                </button>

                <div className="flex items-center gap-3 px-4 py-3 border border-[#AB9256]/35 bg-[#F3EBD7]/55">
                  <MapPin className="h-4 w-4 text-[#78232A] shrink-0" />
                  <div>
                    <p className="font-label text-[9px] tracking-[0.2em] uppercase text-[#657044]">
                      Parlor Community
                    </p>
                    <p className="text-sm text-[#292C22]">{SALON_CONTACT.location}</p>
                  </div>
                </div>
              </div>

              {/* Exact Service Schedule */}
              <div className="bg-[#303E26] text-[#FBF7E9] p-7 space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-2xl text-[#FBF7E9]">Service Schedule</h3>
                  <RoseSprayOrnament className="h-10 w-10 text-[#D9B4A2]" />
                </div>
                <ul className="divide-y divide-[#AB9256]/25 text-xs">
                  {SALON_SCHEDULE.map((row) => (
                    <li key={row.title} className="py-3 flex justify-between gap-4">
                      <div>
                        <p className="font-serif text-lg text-[#FBF7E9]">{row.title}</p>
                        <p className="text-[#F3EBD7]/70">{row.days}</p>
                      </div>
                      <span className="font-label text-[11px] tracking-wider text-[#AB9256] self-center text-right tabular-nums">
                        {row.hours}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={onOpenReserve}
                    className="btn-luxury-secondary w-full inline-flex items-center justify-center gap-2 border border-[#AB9256] py-3 font-label text-xs uppercase tracking-[0.18em] text-[#FBF7E9]"
                  >
                    <span>Open Reservation Concierge</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT: Animated Floating-Label Contact Form */}
            <div className="lg:col-span-7 border-2 border-[#AB9256]/55 p-1.5 bg-[#FBF7E9]">
              <div className="border border-[#AB9256]/40 p-7 sm:p-11">
                <p className="font-label text-[10px] tracking-[0.24em] uppercase text-[#AB9256]">
                  Frontend Demonstration Form
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#303E26]">
                  Send a Note to the Parlor
                </h2>
                <p className="mt-2 text-sm text-[#292C22]/75">
                  No visitor data is stored or transmitted when submitting this preview
                  form.
                </p>

                {sent ? (
                  <div className="mt-8 bg-[#F3EBD7] border border-[#AB9256]/55 p-8 text-center space-y-4">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-[#78232A]" />
                    <h3 className="font-serif text-3xl text-[#303E26]">
                      Note Prepared, {name}
                    </h3>
                    <p className="text-sm text-[#292C22]/80 max-w-md mx-auto">
                      Your message regarding <strong>{subject}</strong> has been demonstrated
                      client-side.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSent(false);
                        setMessage('');
                      }}
                      className="btn-luxury-primary px-6 py-3 font-label text-xs uppercase tracking-widest"
                    >
                      <span>Compose Another Note</span>
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-8 space-y-7" noValidate>
                    {error && (
                      <p
                        role="alert"
                        className="border border-[#78232A]/45 bg-[#78232A]/10 px-4 py-3 text-xs text-[#78232A]"
                      >
                        {error}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      <div className="relative pt-3">
                        <input
                          id="contact-name"
                          type="text"
                          placeholder=" "
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="peer w-full border-b-2 border-[#AB9256]/45 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#AB9256] focus:outline-none transition-colors"
                        />
                        <label
                          htmlFor="contact-name"
                          className="pointer-events-none absolute left-0 top-0 font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#78232A]"
                        >
                          Full Name
                        </label>
                      </div>

                      <div className="relative pt-3">
                        <input
                          id="contact-email"
                          type="email"
                          placeholder=" "
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="peer w-full border-b-2 border-[#AB9256]/45 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#AB9256] focus:outline-none transition-colors"
                        />
                        <label
                          htmlFor="contact-email"
                          className="pointer-events-none absolute left-0 top-0 font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] transition-all peer-placeholder-shown:top-5 peer-placeholder-shown:text-xs peer-focus:top-0 peer-focus:text-[10px] peer-focus:text-[#78232A]"
                        >
                          Email Address
                        </label>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-2"
                      >
                        Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full border-b-2 border-[#AB9256]/45 bg-transparent py-2.5 text-sm text-[#292C22] focus:border-[#AB9256] focus:outline-none"
                      >
                        <option>Afternoon Tea Question</option>
                        <option>Lunch Seating Inquiry</option>
                        <option>Friday Happy Hours</option>
                        <option>Saturday–Sunday Special Arrangement</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-2"
                      >
                        Your Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="How may our tea salon welcome you?"
                        className="w-full border border-[#AB9256]/45 bg-[#F3EBD7]/35 p-4 text-sm text-[#292C22] focus:border-[#AB9256] focus:outline-none transition-colors"
                      />
                    </div>

                    <MagneticWrapper>
                      <button
                        type="submit"
                        className="btn-luxury-primary group inline-flex items-center gap-3 px-8 py-4 font-label text-xs font-semibold tracking-[0.18em] uppercase"
                      >
                        <span>Send Salon Note</span>
                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </MagneticWrapper>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
