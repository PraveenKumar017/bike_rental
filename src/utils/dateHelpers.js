export function formatDate(dateStr) {
  if (!dateStr) return "—";
  const d = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function formatTime(timeStr) {
  if (!timeStr) return "—";
  const [h, m] = timeStr.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m || 0).padStart(2, "0")} ${suffix}`;
}

export function formatDateTime(dateStr, timeStr) {
  if (!dateStr) return "—";
  return `${formatDate(dateStr)} · ${formatTime(timeStr)}`;
}

export function toDate(dateStr, timeStr) {
  const d = new Date(`${dateStr}T${timeStr || "10:00"}:00`);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export function getRentalDuration(pickupDate, pickupTime, returnDate, returnTime) {
  const start = toDate(pickupDate, pickupTime);
  const end = toDate(returnDate, returnTime);
  const diffMs = end.getTime() - start.getTime();
  const hours = Math.max(1, Math.ceil(diffMs / (1000 * 60 * 60)));
  return hours;
}

export function isValidReturn(pickupDate, pickupTime, returnDate, returnTime) {
  if (!pickupDate || !returnDate) return false;
  const start = toDate(pickupDate, pickupTime);
  const end = toDate(returnDate, returnTime);
  return end.getTime() > start.getTime();
}

export function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export function todayPlusDays(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
