import { useState, type FormEvent } from 'react';
import { CalendarCheck, CheckCircle2, Clock, MapPin, Phone, ShieldCheck } from 'lucide-react';
import type { BrandConfig } from '../types/brand';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

interface AtelierAndStoreSectionProps {
  brand: BrandConfig;
  onOpenHouseStudio: () => void;
}

export function AtelierAndStoreSection({
  brand,
  onOpenHouseStudio,
}: AtelierAndStoreSectionProps) {
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [selectedSalon, setSelectedSalon] = useState(
    brand.stores.locations[0]?.city ?? ''
  );
  const [visitDate, setVisitDate] = useState('');
  const [occasion, setOccasion] = useState('Bridal Trousseau');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const handleBook = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim()) return;
    const code = `${brand.name.slice(0, 3).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setBookingRef(code);
  };

  return (
    <>
      {/* THE ATELIER */}
      <section
        id="atelier"
        className="py-16 sm:py-24 border-b border-stone-900/8"
        style={{ backgroundColor: brand.theme.surface }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6">
              <div
                className="relative overflow-hidden rounded-3xl p-2 bg-[#FCFBF8] shadow-[0_18px_40px_-24px_rgba(23,19,17,0.3)]"
                style={{ border: `1px solid ${brand.theme.accent}55` }}
              >
                <SmartImage
                  src={brand.atelier.image}
                  alt={`${brand.name} master handloom weaver`}
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
                <div
                  className="absolute bottom-5 left-5 right-5 rounded-2xl px-5 py-3.5 text-white backdrop-blur-md"
                  style={{ backgroundColor: 'rgba(20, 10, 10, 0.76)' }}
                >
                  <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#E5CFA2]">
                    SILK MARK & HANDLOOM HERITAGE
                  </p>
                  <p className="mt-0.5 text-xs text-white/90">
                    Woven exclusively on traditional wooden pit looms with tested zari.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <div>
                <p
                  className="text-[10px] font-semibold tracking-[0.32em] uppercase"
                  style={{ color: brand.theme.primary }}
                >
                  {brand.atelier.eyebrow}
                </p>
                <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-tight text-stone-900">
                  {brand.atelier.heading}
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-600">
                  {brand.atelier.body}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-stone-300/70 py-5">
                {brand.atelier.stats.map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="font-editorial text-3xl sm:text-4xl font-semibold"
                      style={{ color: brand.theme.primary }}
                    >
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-stone-600">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <ul className="space-y-2.5">
                {brand.atelier.craftNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2.5 text-sm text-stone-700">
                    <ShieldCheck
                      className="h-4 w-4 mt-0.5 shrink-0"
                      style={{ color: brand.theme.primary }}
                    />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* VISIT THE STORE */}
      <section id="visit-store" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-6 space-y-6">
              <div>
                <p
                  className="text-[10px] font-semibold tracking-[0.32em] uppercase"
                  style={{ color: brand.theme.primary }}
                >
                  {brand.stores.eyebrow}
                </p>
                <h2 className="mt-2 font-editorial text-4xl sm:text-5xl font-medium text-stone-900">
                  {brand.stores.heading}
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-stone-600">
                  {brand.stores.subheading}
                </p>
              </div>

              <div className="space-y-4">
                {brand.stores.locations.map((loc) => (
                  <div
                    key={loc.name}
                    className="rounded-2xl border border-stone-200 bg-[#FAF8F4] p-5 transition-colors hover:border-stone-300"
                  >
                    <span
                      className="inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white"
                      style={{ backgroundColor: brand.theme.primary }}
                    >
                      {loc.city}
                    </span>
                    <h3 className="mt-2.5 font-editorial text-2xl font-medium text-stone-900">
                      {loc.name}
                    </h3>
                    <div className="mt-3 space-y-1.5 text-xs text-stone-600">
                      <p className="flex items-start gap-2">
                        <MapPin className="h-3.5 w-3.5 mt-0.5 shrink-0 text-stone-400" />
                        <span>{loc.address}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Clock className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                        <span>{loc.hours}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 shrink-0 text-stone-400" />
                        <span>{loc.phone}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-6">
              <div
                className="rounded-3xl border p-6 sm:p-8"
                style={{
                  backgroundColor: brand.theme.surface,
                  borderColor: `${brand.theme.accent}55`,
                }}
              >
                <div className="flex items-center gap-2">
                  <CalendarCheck
                    className="h-5 w-5"
                    style={{ color: brand.theme.primary }}
                  />
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-stone-900">
                    Book a Private Styling Session
                  </h3>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-stone-600">
                  Reserve an exclusive salon hour or live video viewing with our senior saree stylists.
                </p>

                {bookingRef ? (
                  <div className="mt-6 rounded-2xl border border-emerald-200 bg-white p-6 text-center space-y-3 animate-fade-rise">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" />
                    <h4 className="font-editorial text-2xl font-medium text-stone-900">
                      Salon Appointment Requested
                    </h4>
                    <p className="text-xs text-stone-600">
                      Thank you, <span className="font-semibold">{guestName}</span>. Our concierge at{' '}
                      <span className="font-semibold">{selectedSalon}</span> will confirm your{' '}
                      <span className="font-semibold">{occasion}</span> viewing shortly.
                    </p>
                    <div className="inline-block rounded-full bg-stone-100 px-4 py-1 text-xs font-mono font-semibold text-stone-800">
                      Ref: {bookingRef}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          setBookingRef(null);
                          setGuestName('');
                          setGuestPhone('');
                          setVisitDate('');
                        }}
                        className="mt-2 text-xs font-semibold underline underline-offset-4 text-stone-700 cursor-pointer"
                      >
                        Book another appointment
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="mt-6 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600 mb-1.5">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Ananya Sharma"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600 mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600 mb-1.5">
                          Salon / Mode
                        </label>
                        <select
                          value={selectedSalon}
                          onChange={(e) => setSelectedSalon(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500"
                        >
                          {brand.stores.locations.map((loc) => (
                            <option key={loc.city} value={loc.city}>
                              {loc.city}
                            </option>
                          ))}
                          <option value="Live Video Consultation">
                            Live Video Consultation
                          </option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600 mb-1.5">
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          value={visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:outline-none focus:border-stone-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-600 mb-1.5">
                        Curating For
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Bridal Trousseau',
                          'Festive & Reception',
                          'Gifting & Heirlooms',
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setOccasion(opt)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                              occasion === opt
                                ? 'text-white border-transparent'
                                : 'bg-white text-stone-700 border-stone-300 hover:border-stone-500'
                            }`}
                            style={
                              occasion === opt
                                ? { backgroundColor: brand.theme.primary }
                                : undefined
                            }
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-full py-3 text-xs font-semibold tracking-[0.16em] uppercase text-white transition-opacity hover:opacity-92 cursor-pointer"
                      style={{ backgroundColor: brand.theme.primary }}
                    >
                      Request Private Appointment
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* AUTHENTIC COUTURE FOOTER */}
      <footer
        className="border-t py-12 text-white"
        style={{
          backgroundColor: brand.theme.primaryDark,
          borderColor: `${brand.theme.accent}35`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col sm:flex-row items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-wordmark text-2xl font-medium tracking-[0.22em]">
              {brand.name}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.26em] uppercase text-[#E5CFA2]/80">
              {brand.originSubtitle} · {brand.tagline}
            </p>
          </div>

          <div className="flex items-center gap-5 text-xs text-white/70">
            <span>© 2026 {brand.name} Silk House</span>
            <button
              type="button"
              onClick={onOpenHouseStudio}
              className="underline underline-offset-4 decoration-white/30 hover:text-white transition-colors cursor-pointer"
            >
              Atelier Switcher
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
