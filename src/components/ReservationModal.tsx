import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { SALON_CONTACT, SALON_SCHEDULE } from '../data/salonData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const [service, setService] = useState<string>(SALON_SCHEDULE[0].title);
  const [guestCount, setGuestCount] = useState('2 Guests');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('1:30 PM');
  const [guestName, setGuestName] = useState('');
  const [guestContact, setGuestContact] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.25, ease: 'power2.out' }
      );
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 24, scale: 0.97 },
        { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: 'power3.out' }
      );
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!guestName.trim() || !guestContact.trim()) {
      setError('Please provide your name and preferred contact email or telephone.');
      return;
    }
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    setError('');
    onClose();
  };

  return (
    <div
      ref={backdropRef}
      role="dialog"
      aria-modal="true"
      aria-label="Reserve a Table at Ms. Ruby's"
      onClick={resetAndClose}
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#1A2214]/80 p-4 sm:p-6 backdrop-blur-sm overflow-y-auto"
    >
      <div
        ref={panelRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#FBF7E9] text-[#292C22] border-2 border-[#AB9256]/70 p-1.5 shadow-2xl my-auto"
      >
        <div className="border border-[#AB9256]/45 p-6 sm:p-10">
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close reservation modal"
            className="absolute right-6 top-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#AB9256]/45 text-[#292C22] hover:bg-[#303E26] hover:text-[#FBF7E9] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>

          {confirmed ? (
            <div className="py-6 text-center space-y-5">
              <CheckCircle2 className="mx-auto h-11 w-11 text-[#78232A]" />
              <p className="font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
                Frontend Demonstration Request
              </p>
              <h2 className="font-serif text-4xl text-[#303E26]">
                Thank You, {guestName}
              </h2>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[#292C22]/80">
                Your inquiry for <strong>{service}</strong> ({guestCount}
                {preferredDate ? ` on ${preferredDate}` : ''} at {preferredTime}) has been
                prepared in this demonstration preview. No visitor data has been stored or
                transmitted.
              </p>
              <div className="pt-3">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="btn-luxury-primary inline-flex items-center gap-3 px-7 py-3.5 text-xs font-label tracking-[0.18em] uppercase"
                >
                  <span>Return to the Salon</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="font-label text-[11px] tracking-[0.26em] uppercase text-[#AB9256]">
                {SALON_CONTACT.location}
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#303E26]">
                Reserve Your <em className="italic text-[#78232A]">Parlor Table</em>
              </h2>
              <p className="mt-2 text-sm text-[#292C22]/75">
                Afternoon Tea is served Tuesday–Friday, 1:00 PM–4:00 PM. Demonstration
                request form—no personal data is stored or sent.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                {error && (
                  <p
                    role="alert"
                    className="border border-[#78232A]/45 bg-[#78232A]/10 px-4 py-2.5 text-xs text-[#78232A]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-service"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Salon Experience
                    </label>
                    <select
                      id="modal-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    >
                      {SALON_SCHEDULE.map((item) => (
                        <option key={item.title} value={item.title}>
                          {item.title} ({item.days}, {item.hours})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-guests"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Party Size
                    </label>
                    <select
                      id="modal-guests"
                      value={guestCount}
                      onChange={(e) => setGuestCount(e.target.value)}
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    >
                      {['1 Guest', '2 Guests', '3 Guests', '4 Guests', '5 Guests', '6 Guests', 'Special Gathering'].map(
                        (opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        )
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-date"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="modal-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-time"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="modal-time"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    >
                      <option value="11:30 AM (Lunch)">11:30 AM (Lunch Wed–Fri)</option>
                      <option value="1:00 PM (Afternoon Tea)">1:00 PM (Afternoon Tea)</option>
                      <option value="2:00 PM (Afternoon Tea)">2:00 PM (Afternoon Tea)</option>
                      <option value="2:30 PM (Afternoon Tea)">2:30 PM (Afternoon Tea)</option>
                      <option value="5:30 PM (Friday Happy Hours)">
                        5:30 PM (Friday Happy Hours)
                      </option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Guest Name"
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-contact"
                      className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                    >
                      Email or Telephone
                    </label>
                    <input
                      id="modal-contact"
                      type="text"
                      value={guestContact}
                      onChange={(e) => setGuestContact(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-notes"
                    className="block font-label text-[10px] tracking-[0.2em] uppercase text-[#657044] mb-1.5"
                  >
                    Dietary Notes or Occasion
                  </label>
                  <textarea
                    id="modal-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tea preferences, celebration occasion, or dietary accommodations..."
                    className="w-full border border-[#AB9256]/60 bg-[#FBF7E9] px-3.5 py-2.5 text-sm text-[#292C22] focus:border-[#78232A] focus:outline-none"
                  />
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs italic font-serif text-[#657044]">
                    Saturday–Sunday by Special Arrangement Only
                  </span>
                  <button
                    type="submit"
                    className="btn-luxury-primary inline-flex items-center gap-3 px-7 py-3.5 text-xs font-label tracking-[0.18em] uppercase"
                  >
                    <span>Request Table</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
