import { Link, useNavigate } from "react-router-dom";
import { Fuel, Cog, ShieldCheck, Clock, CalendarDays } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { formatINR } from "../utils/priceCalculator";
import { todayPlusDays } from "../utils/dateHelpers";

const STATUS_STYLES = {
  available: "bg-success/15 text-success border-success/40",
  booked: "bg-error/15 text-error border-error/40",
  maintenance: "bg-accent/15 text-accent border-accent/40",
};

const statusLabel = (s) => (s === "available" ? "Available" : s === "booked" ? "Booked" : "Maintenance");

export default function BikeCard({ bike }) {
  const navigate = useNavigate();
  const { setDraft } = useBooking();

  const mileageLabel =
    bike.fuelType === "Electric" ? `${bike.range} km range` : `${bike.mileage} km/l`;

  const handleBookNow = (e) => {
    e.stopPropagation();
    setDraft({
      vehicleId: bike.id,
      pickupLocation: "Gandhipuram",
      pickupDate: todayPlusDays(1),
      pickupTime: "10:00",
      returnDate: todayPlusDays(3),
      returnTime: "18:00",
    });
    navigate("/login", { state: { vehicleId: bike.id } });
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-xl bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-slate-900/10">
      <Link
        to={`/bikes/${bike.id}`}
        className="relative block aspect-[4/3] overflow-hidden bg-secondary"
      >
        <img
          src={bike.image}
          alt={`${bike.brand} ${bike.model}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span
          className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide ${STATUS_STYLES[bike.availability] || STATUS_STYLES.available}`}
        >
          {statusLabel(bike.availability)}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div>
          <h3 className="font-display text-lg font-bold leading-tight">
            {bike.brand} <span className="text-accent">{bike.model}</span>
          </h3>
          <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted">{bike.category}</p>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-muted">
          <span className="flex items-center gap-1.5">
            <Fuel className="h-3.5 w-3.5 text-accent" />
            {bike.fuelType}
          </span>
          <span className="flex items-center gap-1.5">
            <Cog className="h-3.5 w-3.5 text-accent" />
            {bike.engineCC} cc · {bike.transmission}
          </span>
          <span className="flex items-center gap-1.5">
            <CalendarDays className="h-3.5 w-3.5 text-accent" />
            {mileageLabel}
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-accent" />
            Dep {formatINR(bike.securityDeposit)}
          </span>
        </div>

        <div className="rounded-lg bg-secondary p-3">
          <div className="flex items-baseline justify-between">
            <span className="font-display text-xl font-bold text-foreground">
              {formatINR(bike.hourlyPrice)}
              <span className="text-xs font-medium text-muted"> /hr</span>
            </span>
            <span className="text-xs font-semibold text-muted">{formatINR(bike.dailyPrice)} /day</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-accent" />
              Weekly {formatINR(bike.weeklyPrice)}
            </span>
            <span>Monthly {formatINR(bike.monthlyPrice)}</span>
          </div>
        </div>

        <button
          onClick={handleBookNow}
          className="mt-auto w-full rounded-lg bg-accent py-3 text-sm font-bold text-white transition-all hover:bg-[#D94A36]"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
