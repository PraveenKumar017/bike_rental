import { Link } from "react-router-dom";
import { CheckCircle2, Download, Home, Bike } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { getBikeById } from "../utils/availability";
import { calculateRental, formatINR } from "../utils/priceCalculator";
import { formatDate, formatTime } from "../utils/dateHelpers";
import { downloadReceipt } from "../utils/receipt";

export default function BookingConfirmation() {
  const { booking, clearBooking } = useBooking();

  if (!booking) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-muted" />
        <h1 className="mt-6 font-display text-3xl font-bold">No Demo Booking Found</h1>
        <p className="mt-3 text-muted">Your demo booking will appear here after you complete the booking flow.</p>
        <Link to="/" className="btn-primary mt-8">Back to Home</Link>
      </div>
    );
  }

  const bike = getBikeById(booking.vehicleId);
  const rental = bike
    ? calculateRental(bike, booking.pickupDate, booking.pickupTime, booking.returnDate, booking.returnTime)
    : null;

  const fmt = (n) => formatINR(n);

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl bg-card p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto h-14 w-14 text-success" />
        <h1 className="mt-6 font-display text-3xl font-bold">Demo Booking Confirmed</h1>
        <p className="mt-3 text-muted">
          Booking reference:{" "}
          <span className="font-display text-xl font-bold text-accent">{booking.reference}</span>
        </p>

        {bike && (
          <div className="mx-auto mt-8 flex max-w-sm items-center gap-4 rounded-xl bg-secondary p-4">
            <img src={bike.image} alt={`${bike.brand} ${bike.model}`} className="h-20 w-32 rounded-lg object-cover" />
            <div className="text-left">
              <p className="font-display font-bold">
                {bike.brand} {bike.model}
              </p>
              <p className="text-sm text-muted">{bike.category}</p>
            </div>
          </div>
        )}

        <div className="mt-10 grid gap-8 text-left md:grid-cols-2">
          <div className="rounded-xl bg-secondary p-6">
            <h2 className="font-display text-lg font-bold">Booking Details</h2>
            <div className="mt-5 space-y-3 text-sm">
              <p><span className="text-muted">Customer:</span> <span className="font-semibold">{booking.customer?.name}</span></p>
              <p><span className="text-muted">Email:</span> <span className="font-semibold">{booking.customer?.email}</span></p>
              <p><span className="text-muted">Phone:</span> <span className="font-semibold">{booking.customer?.phone}</span></p>
              <p><span className="text-muted">Pickup location:</span> <span className="font-semibold">{booking.pickupLocation}</span></p>
              <p><span className="text-muted">Pickup:</span> <span className="font-semibold">{formatDate(booking.pickupDate)} · {formatTime(booking.pickupTime)}</span></p>
              <p><span className="text-muted">Return:</span> <span className="font-semibold">{formatDate(booking.returnDate)} · {formatTime(booking.returnTime)}</span></p>
              <p><span className="text-muted">Duration:</span> <span className="font-semibold">{booking.durationHours} hours</span></p>
            </div>
          </div>

          <div className="rounded-xl bg-secondary p-6">
            <h2 className="font-display text-lg font-bold">Price Breakdown</h2>
            {rental ? (
              <div className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>Rental charge ({rental.durationHours} hrs)</span>
                  <span className="font-semibold text-foreground">{fmt(rental.rentalCharge)}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-muted">
                  <span>Security deposit (refundable)</span>
                  <span className="font-semibold text-foreground">{fmt(rental.securityDeposit)}</span>
                </div>
                <div className="my-2 border-t border-card pt-3" />
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-foreground">Estimated total</span>
                  <span className="font-display text-xl font-bold text-accent">{fmt(rental.total)}</span>
                </div>
              </div>
            ) : (
              <p className="mt-5 text-sm text-muted">Booking details unavailable.</p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button onClick={() => downloadReceipt(booking, bike)} className="btn-primary">
            <Download className="h-4 w-4" /> Download Demo Receipt
          </button>
          <Link to="/" className="btn-outline">
            <Home className="h-4 w-4" /> Back to Home
          </Link>
          {bike && (
            <Link to={`/bikes/${bike.id}`} className="btn-outline">
              <Bike className="h-4 w-4" /> View Booking Details
            </Link>
          )}
        </div>

        <p className="mt-6 text-xs text-muted">Status: {booking.status}</p>
      </div>
    </div>
  );
}
