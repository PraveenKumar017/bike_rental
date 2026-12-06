import { createContext, useContext, useEffect, useState } from "react";

const BookingContext = createContext(null);

const KEYS = {
  user: "cbr_user",
  draft: "cbr_draft",
  booking: "cbr_booking",
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore */
  }
}

export function BookingProvider({ children }) {
  const [user, setUser] = useState(() => load(KEYS.user, null));
  const [draft, setDraft] = useState(() => load(KEYS.draft, null));
  const [booking, setBooking] = useState(() => load(KEYS.booking, null));

  useEffect(() => save(KEYS.user, user), [user]);
  useEffect(() => save(KEYS.draft, draft), [draft]);
  useEffect(() => save(KEYS.booking, booking), [booking]);

  const value = {
    user,
    setUser,
    clearUser: () => setUser(null),
    draft,
    setDraft,
    clearDraft: () => setDraft(null),
    booking,
    setBooking,
    clearBooking: () => setBooking(null),
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}

export function generateBookingReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i += 1) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return `CBR-${code}`;
}
