import { PROPERTY_CONFIG, RoomOption } from '../config/propertyConfig';

export const ARRIVAL_WINDOWS = [
  'Standard Check-In (1:00 PM – 5:00 PM)',
  'Evening Arrival (5:00 PM – 9:00 PM)',
  'Late Night (After 9:00 PM)',
  'Early Check-In Enquiry (Before 1:00 PM)',
  'Flexible / Will Confirm on WhatsApp',
] as const;

export interface BookingFormValues {
  guestName: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomPreference: string;
  arrivalWindow: string;
  notes: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export function toLocalDateInputValue(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getDefaultDates(): { checkIn: string; checkOut: string } {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  return {
    checkIn: toLocalDateInputValue(today),
    checkOut: toLocalDateInputValue(tomorrow),
  };
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 0;
}

export function formatReadableDate(dateStr: string): string {
  if (!dateStr) return 'Not specified';
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function parseIndicativeAmount(amountLabel: string): number | null {
  const digits = amountLabel.replace(/[^\d]/g, '');
  if (!digits) return null;
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}

export function formatIndicativeEstimate(
  room: RoomOption | undefined,
  nights: number,
  guests: number
): string | null {
  if (!room || nights <= 0 || guests <= 0) return null;
  const unitAmount = parseIndicativeAmount(room.pricing.indicativeAmount);
  if (!unitAmount) return null;

  const isPerBed = room.category === 'Shared Dormitory';
  const units = isPerBed
    ? guests
    : Math.max(1, Math.ceil(guests / Math.max(1, room.maxGuests)));
  const total = unitAmount * nights * units;

  return `₹${total.toLocaleString('en-IN')}`;
}

export function validateBookingForm(
  values: BookingFormValues,
  todayStr: string
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const trimmedName = values.guestName.trim();
  if (!trimmedName) {
    errors.guestName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.guestName = 'Name must be at least 2 characters.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a contact phone or WhatsApp number.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid 10 to 15 digit phone number.';
  }

  if (!values.checkIn) {
    errors.checkIn = 'Select a check-in date.';
  } else if (values.checkIn < todayStr) {
    errors.checkIn = 'Check-in date cannot be in the past.';
  }

  if (!values.checkOut) {
    errors.checkOut = 'Select a check-out date.';
  } else if (values.checkIn && values.checkOut <= values.checkIn) {
    errors.checkOut = 'Check-out date must be after check-in date.';
  }

  if (!Number.isFinite(values.guests) || values.guests < 1 || values.guests > 20) {
    errors.guests = 'Enter between 1 and 20 guests.';
  }

  if (!values.roomPreference.trim()) {
    errors.roomPreference = 'Select a room or dormitory preference.';
  }

  return errors;
}

export function buildWhatsAppEnquiryMessage(values: BookingFormValues): string {
  const nights = calculateNights(values.checkIn, values.checkOut);
  const selectedRoom = PROPERTY_CONFIG.rooms.find(
    (r) => r.id === values.roomPreference
  );
  const roomLabel = selectedRoom
    ? `${selectedRoom.name} (${selectedRoom.pricing.indicativeAmount} ${selectedRoom.pricing.unit})`
    : values.roomPreference;

  const lines = [
    `Hello ${PROPERTY_CONFIG.brand.name}, I would like to enquire about a stay:`,
    '',
    `Guest Name: ${values.guestName.trim()}`,
    `Phone Number: ${values.phone.trim()}`,
    `Check-in Date: ${formatReadableDate(values.checkIn)}`,
    `Check-out Date: ${formatReadableDate(values.checkOut)}`,
    `Duration: ${nights} ${nights === 1 ? 'Night' : 'Nights'}`,
    `Number of Guests: ${values.guests}`,
    `Room Preference: ${roomLabel}`,
  ];

  if (values.arrivalWindow.trim()) {
    lines.push(`Expected Arrival: ${values.arrivalWindow.trim()}`);
  }

  if (values.notes.trim()) {
    lines.push(`Additional Notes: ${values.notes.trim()}`);
  }

  lines.push('', 'Please confirm bed/room availability and current tariff. Thank you!');
  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = PROPERTY_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

