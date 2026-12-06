import { calculateRental, formatINR } from "../utils/priceCalculator";

export default function PriceBreakdown({ bike, pickupDate, pickupTime, returnDate, returnTime }) {
  const rental = bike ? calculateRental(bike, pickupDate, pickupTime, returnDate, returnTime) : null;
  if (!rental) return null;

  const fmt = (n) => `₹${Number(n || 0).toLocaleString("en-IN")}`;

  return (
    <div className="rounded-xl bg-secondary p-5">
      <h3 className="font-display text-base font-bold">Price Breakdown</h3>

      <div className="mt-4 space-y-3">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Rental charge ({rental.durationHours} hrs)</span>
          <span className="font-semibold text-foreground">{fmt(rental.rentalCharge)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-muted">
          <span>Security deposit (refundable)</span>
          <span className="font-semibold text-foreground">{fmt(rental.securityDeposit)}</span>
        </div>
        <div className="my-2 border-t border-border pt-3" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-foreground">Estimated total</span>
          <span className="font-display text-xl font-bold text-accent">{fmt(rental.total)}</span>
        </div>
      </div>
    </div>
  );
}
