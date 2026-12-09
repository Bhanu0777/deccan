import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle, ArrowUpRight, BedDouble, Calendar, Check,
  CheckCircle2, Clock, MessageCircle, Minus, Plus, RotateCcw,
} from 'lucide-react';
import { PROPERTY_CONFIG } from '../config/propertyConfig';
import {
  ARRIVAL_WINDOWS, BookingFormErrors, BookingFormValues,
  buildWhatsAppEnquiryMessage, buildWhatsAppUrl, calculateNights,
  formatIndicativeEstimate, formatReadableDate, getDefaultDates,
  toLocalDateInputValue, validateBookingForm,
} from '../utils/bookingUtils';

interface BookingEnquiryFormProps {
  selectedRoomId: string;
  onRoomPreferenceChange: (roomId: string) => void;
  focusTrigger: number;
}

const ANY_ID = 'Any Available Room / Dormitory';

const field =
  'w-full h-11 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-sm text-[#111827] placeholder:text-[#CBD5E1] transition-colors focus:border-[#E8450A] focus:outline-none focus:ring-0';
const fieldErr =
  'w-full h-11 rounded-xl border border-red-300 bg-red-50/50 px-3.5 text-sm text-[#111827] focus:border-red-400 focus:outline-none';

export function BookingEnquiryForm({ selectedRoomId, onRoomPreferenceChange, focusTrigger }: BookingEnquiryFormProps) {
  const todayStr = useMemo(() => toLocalDateInputValue(new Date()), []);
  const defaults = useMemo(() => getDefaultDates(), []);

  const [values, setValues] = useState<BookingFormValues>({
    guestName: '', phone: '',
    checkIn: defaults.checkIn, checkOut: defaults.checkOut,
    guests: 1,
    roomPreference: selectedRoomId || PROPERTY_CONFIG.rooms[0]?.id || ANY_ID,
    arrivalWindow: ARRIVAL_WINDOWS[0], notes: '',
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [launched, setLaunched] = useState<string | null>(null);

  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const cinRef = useRef<HTMLInputElement>(null);
  const coutRef = useRef<HTMLInputElement>(null);
  const anchorRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (selectedRoomId) { setValues(p => ({ ...p, roomPreference: selectedRoomId })); setLaunched(null); }
  }, [selectedRoomId]);

  useEffect(() => { if (focusTrigger > 0) nameRef.current?.focus({ preventScroll: true }); }, [focusTrigger]);

  const nights = calculateNights(values.checkIn, values.checkOut);
  const selectedRoom = useMemo(() => PROPERTY_CONFIG.rooms.find(r => r.id === values.roomPreference), [values.roomPreference]);
  const indicativeTotal = useMemo(() => formatIndicativeEstimate(selectedRoom, nights, values.guests), [selectedRoom, nights, values.guests]);

  const unitsLabel = useMemo(() => {
    if (!selectedRoom) return null;
    if (selectedRoom.category === 'Shared Dormitory') return values.guests === 1 ? '1 bed' : `${values.guests} beds`;
    const n = Math.max(1, Math.ceil(values.guests / Math.max(1, selectedRoom.maxGuests)));
    return n === 1 ? '1 room' : `${n} rooms`;
  }, [selectedRoom, values.guests]);

  const waUrl = useMemo(() => buildWhatsAppUrl(buildWhatsAppEnquiryMessage(values)), [values]);

  const update = <K extends keyof BookingFormValues>(key: K, val: BookingFormValues[K]) => {
    setValues(prev => {
      const next = { ...prev, [key]: val };
      if (key === 'checkIn' && typeof val === 'string' && next.checkOut <= val) {
        const d = new Date(`${val}T00:00:00`);
        if (!isNaN(d.getTime())) { d.setDate(d.getDate() + 1); next.checkOut = toLocalDateInputValue(d); }
      }
      if (submitted) setErrors(validateBookingForm(next, todayStr));
      else if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
      return next;
    });
    setLaunched(null);
    if (key === 'roomPreference' && typeof val === 'string') onRoomPreferenceChange(val);
  };

  const minCout = useMemo(() => {
    const d = new Date(`${values.checkIn}T00:00:00`);
    if (isNaN(d.getTime())) return todayStr;
    d.setDate(d.getDate() + 1); return toLocalDateInputValue(d);
  }, [values.checkIn, todayStr]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault(); setSubmitted(true);
    const errs = validateBookingForm(values, todayStr); setErrors(errs);
    if (Object.keys(errs).length) {
      (errs.checkIn ? cinRef : errs.checkOut ? coutRef : errs.guestName ? nameRef : phoneRef).current?.focus();
      return;
    }
    const url = buildWhatsAppUrl(buildWhatsAppEnquiryMessage(values));
    setLaunched(url);
    if (anchorRef.current) { anchorRef.current.href = url; anchorRef.current.click(); }
  };

  const reset = () => {
    const d = getDefaultDates();
    setValues({ guestName: '', phone: '', checkIn: d.checkIn, checkOut: d.checkOut, guests: 1, roomPreference: selectedRoomId || PROPERTY_CONFIG.rooms[0]?.id || ANY_ID, arrivalWindow: ARRIVAL_WINDOWS[0], notes: '' });
    setErrors({}); setSubmitted(false); setLaunched(null); nameRef.current?.focus();
  };

  const errList = Object.values(errors).filter(Boolean) as string[];

  return (
    <div className="rounded-2xl bg-white border border-[#F1F5F9] overflow-hidden">

      {/* Error banner */}
      {submitted && errList.length > 0 && (
        <div role="alert" className="flex items-start gap-3 bg-red-50 border-b border-red-100 px-6 py-4 text-sm text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <ul className="list-disc pl-3 space-y-0.5 text-xs">
            {errList.map(m => <li key={m}>{m}</li>)}
          </ul>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="p-6 sm:p-8 space-y-7">

        {/* ── Room type ── */}
        <div>
          <label className="block text-xs font-700 text-[#94A3B8] uppercase tracking-widest mb-3">
            Room type
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Room type">
            {PROPERTY_CONFIG.rooms.map(room => {
              const sel = values.roomPreference === room.id;
              return (
                <button
                  key={room.id} type="button" role="radio" aria-checked={sel}
                  onClick={() => update('roomPreference', room.id)}
                  className={`relative flex flex-col text-left rounded-xl border-2 p-4 transition-all cursor-pointer ${
                    sel ? 'border-[#E8450A] ring-2 ring-[#E8450A]/20 bg-orange-50/50' : 'border-[#F1F5F9] hover:border-[#E2E8F0]'
                  }`}
                >
                  {sel && (
                    <span className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-[#E8450A]">
                      <Check className="h-3 w-3 text-white" />
                    </span>
                  )}
                  <span className="text-xs text-[#94A3B8]">{room.category}</span>
                  <span className="mt-1 font-display text-base font-700 text-[#111827]">{room.name}</span>
                  <div className="mt-2.5 pt-2.5 border-t border-[#F1F5F9] flex items-baseline gap-1.5">
                    <span className="font-display text-lg font-800 text-[#111827] tabular-nums">{room.pricing.indicativeAmount}</span>
                    <span className="text-xs text-[#94A3B8]">{room.pricing.unit}</span>
                  </div>
                </button>
              );
            })}
            <button
              type="button" role="radio" aria-checked={values.roomPreference === ANY_ID}
              onClick={() => update('roomPreference', ANY_ID)}
              className={`sm:col-span-2 flex items-center gap-3 rounded-xl border-2 px-4 py-3 text-left transition-all cursor-pointer ${
                values.roomPreference === ANY_ID ? 'border-[#E8450A] bg-orange-50/40' : 'border-[#F1F5F9] hover:border-[#E2E8F0]'
              }`}
            >
              <BedDouble className="h-4 w-4 text-[#94A3B8]" />
              <div>
                <p className="text-sm font-600 text-[#111827]">Any available</p>
                <p className="text-xs text-[#94A3B8]">Ask owner for best option</p>
              </div>
              {values.roomPreference === ANY_ID && <Check className="h-4 w-4 text-[#E8450A] ml-auto" />}
            </button>
          </div>
        </div>

        {/* ── Dates ── */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-700 text-[#94A3B8] uppercase tracking-widest">Dates</label>
            {nights > 0 && (
              <span className="text-xs font-700 text-[#E8450A] tabular-nums">
                {nights} {nights === 1 ? 'night' : 'nights'}
              </span>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <input
                ref={cinRef} id="checkIn" type="date" aria-label="Check-in date" min={todayStr}
                value={values.checkIn} onChange={e => update('checkIn', e.target.value)}
                className={errors.checkIn ? fieldErr : field}
              />
              <p className="mt-1 text-[11px] text-[#94A3B8] tabular-nums">
                {errors.checkIn ?? formatReadableDate(values.checkIn)}
              </p>
            </div>
            <div>
              <input
                ref={coutRef} id="checkOut" type="date" aria-label="Check-out date" min={minCout}
                value={values.checkOut} onChange={e => update('checkOut', e.target.value)}
                className={errors.checkOut ? fieldErr : field}
              />
              <p className="mt-1 text-[11px] text-[#94A3B8] tabular-nums">
                {errors.checkOut ?? formatReadableDate(values.checkOut)}
              </p>
            </div>
          </div>
        </div>

        {/* ── Guests + Arrival ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-700 text-[#94A3B8] uppercase tracking-widest mb-2 block">Guests</label>
            <div className="flex h-12 sm:h-11 items-center justify-between rounded-xl border border-[#E2E8F0] bg-white px-1">
              <button type="button" aria-label="Decrease guests" onClick={() => update('guests', Math.max(1, values.guests - 1))}
                disabled={values.guests <= 1}
                className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[#374151] hover:bg-[#F8FAFC] disabled:opacity-30 cursor-pointer"
              >
                <Minus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
              <span className="text-sm font-700 text-[#111827] tabular-nums">{values.guests}</span>
              <button type="button" aria-label="Increase guests" onClick={() => update('guests', Math.min(20, values.guests + 1))}
                disabled={values.guests >= 20}
                className="flex h-10 w-10 sm:h-8 sm:w-8 items-center justify-center rounded-lg text-[#374151] hover:bg-[#F8FAFC] disabled:opacity-30 cursor-pointer"
              >
                <Plus className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
              </button>
            </div>
            {unitsLabel && <p className="mt-1 text-[11px] text-[#94A3B8]">{unitsLabel}</p>}
          </div>

          <div>
            <label htmlFor="arrival" className="text-xs font-700 text-[#94A3B8] uppercase tracking-widest mb-2 block">
              Arrival
            </label>
            <select
              id="arrival" value={values.arrivalWindow}
              onChange={e => update('arrivalWindow', e.target.value)}
              className={field}
            >
              {ARRIVAL_WINDOWS.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>

        {/* ── Contact ── */}
        <div>
          <label className="text-xs font-700 text-[#94A3B8] uppercase tracking-widest mb-3 block">Your details</label>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <input
                ref={nameRef} id="name" type="text" autoComplete="name" aria-label="Full name"
                placeholder="Full name *"
                value={values.guestName} onChange={e => update('guestName', e.target.value)}
                className={errors.guestName ? fieldErr : field}
              />
              {errors.guestName && <p className="mt-1 text-[11px] text-red-500">{errors.guestName}</p>}
            </div>
            <div>
              <input
                ref={phoneRef} id="phone" type="tel" inputMode="tel" autoComplete="tel" aria-label="WhatsApp number"
                placeholder="WhatsApp number *"
                value={values.phone} onChange={e => update('phone', e.target.value)}
                className={errors.phone ? fieldErr : field}
              />
              {errors.phone && <p className="mt-1 text-[11px] text-red-500">{errors.phone}</p>}
            </div>
          </div>
          <textarea
            id="notes" rows={2} aria-label="Special requests" placeholder="Special requests (optional)"
            value={values.notes} onChange={e => update('notes', e.target.value)}
            className="mt-3 w-full rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#CBD5E1] resize-none focus:border-[#E8450A] focus:outline-none transition-colors"
          />
        </div>

        {/* ── Summary ── */}
        <div className="rounded-xl bg-[#F8FAFC] border border-[#F1F5F9] px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#94A3B8]">
              {selectedRoom ? selectedRoom.name : 'Any available'} · {nights > 0 ? `${nights}n` : '—'} · {values.guests} guest{values.guests !== 1 ? 's' : ''}
            </p>
            <p className="text-[11px] text-[#CBD5E1] tabular-nums mt-0.5">
              {formatReadableDate(values.checkIn)} → {formatReadableDate(values.checkOut)}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-display text-2xl font-800 text-[#111827] tabular-nums">
              {indicativeTotal ?? '—'}
            </p>
            <p className="text-[10px] text-[#CBD5E1]">indicative</p>
          </div>
        </div>

        {/* ── Submit ── */}
        <button
          type="submit"
          className="w-full h-13 inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#E8450A] text-sm font-700 text-white hover:bg-[#C93A08] transition-colors shadow-lg shadow-[#E8450A]/20 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8450A]"
        >
          <MessageCircle className="h-4 w-4" />
          Book Now on WhatsApp
          <ArrowUpRight className="h-4 w-4" />
        </button>

        <a ref={anchorRef} href={waUrl} target="_blank" rel="noopener noreferrer" className="sr-only" tabIndex={-1} aria-hidden="true">Open WhatsApp</a>
      </form>

      {/* ── Success ── */}
      {launched && (
        <div role="status" className="border-t border-[#F1F5F9] bg-green-50 px-6 py-5">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-700 text-green-800">WhatsApp opened with your details</p>
              <p className="mt-0.5 text-xs text-green-600">
                {formatReadableDate(values.checkIn)} → {formatReadableDate(values.checkOut)} · {values.guests} guest{values.guests !== 1 ? 's' : ''}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href={launched} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3.5 py-2 text-xs font-700 text-white hover:bg-green-700"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Open WhatsApp
                </a>
                <button type="button" onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-green-200 bg-white px-3.5 py-2 text-xs font-600 text-green-800 hover:bg-green-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" /> New enquiry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
