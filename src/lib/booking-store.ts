import { PMSBookingConfirmation, BookingPayload } from "./types";

export interface StoredBooking extends PMSBookingConfirmation {
  payload?: BookingPayload;
  createdAt: string;
}

// Global in-memory storage across hot reloads
const globalForBookings = globalThis as unknown as {
  pmsBookingsStore?: Map<string, StoredBooking>;
};

export const bookingsStore =
  globalForBookings.pmsBookingsStore ?? new Map<string, StoredBooking>();

if (process.env.NODE_ENV !== "production") {
  globalForBookings.pmsBookingsStore = bookingsStore;
}

/**
 * Saves a confirmed booking to server store
 */
export function saveBookingToStore(booking: PMSBookingConfirmation, payload?: BookingPayload) {
  const stored: StoredBooking = {
    ...booking,
    payload,
    createdAt: new Date().toISOString(),
  };

  if (booking.websiteBookingId) {
    bookingsStore.set(booking.websiteBookingId.toUpperCase(), stored);
  }
  if (booking.regNo) {
    bookingsStore.set(booking.regNo.toUpperCase(), stored);
  }
  return stored;
}

/**
 * Finds a booking by Reference ID, PMS Reg No, or Guest Mobile Number
 */
export function findBookingInStore(query: string, mobile?: string): StoredBooking | null {
  const cleanQuery = (query || "").trim().toUpperCase();
  const cleanMobile = (mobile || "").replace(/[^0-9]/g, "");

  // Direct key lookup
  if (cleanQuery && bookingsStore.has(cleanQuery)) {
    return bookingsStore.get(cleanQuery)!;
  }

  // Iterate to find matches
  for (const booking of bookingsStore.values()) {
    if (
      (cleanQuery && booking.websiteBookingId?.toUpperCase() === cleanQuery) ||
      (cleanQuery && booking.regNo?.toUpperCase() === cleanQuery) ||
      (cleanMobile && booking.payload?.guest?.mobile?.replace(/[^0-9]/g, "") === cleanMobile) ||
      (cleanMobile && booking.guestName?.toLowerCase().includes(query.toLowerCase()))
    ) {
      return booking;
    }
  }

  return null;
}
