import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, ShieldCheck, CalendarClock, MapPin, Fuel, Cog } from "lucide-react";
import { getBikeById } from "../utils/availability";
import { calculateRental, formatINR } from "../utils/priceCalculator";
import { useBooking } from "../context/BookingContext";
import { formatDate, formatTime, todayPlusDays } from "../utils/dateHelpers";
import PriceBreakdown from "../components/PriceBreakdown";

export default function BikeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { draft, setDraft } = useBooking();
  const bike = getBikeById(id);

  const [imgIndex, setImgIndex] = useState(0);

  const pickupDate = draft?.pickupDate || todayPlusDays(1);
  const pickupTime = draft?.pickupTime || "10:00";
  const returnDate = draft?.returnDate || todayPlusDays(3);
  const returnTime = draft?.returnTime || "18:00";
  const pickupLocation = draft?.pickupLocation || "Gandhipuram";

  if (!bike) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold">Bike not found</h1>
        <p className="mt-3 text-muted">The requested demo vehicle could not be found.</p>
        <Link to="/bikes" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-3 font-bold text-primary">
          <ArrowLeft className="h-4 w-4" /> Back to bikes
        </Link>
      </div>
    );
  }

  const rental = calculateRental(bike, pickupDate, pickupTime, returnDate, returnTime);
  const gallery = bike.gallery && bike.gallery.length > 0 ? bike.gallery : [bike.image];
  const currentImage = gallery[Math.min(imgIndex, gallery.length - 1)];

  const saveDraft = () =>
    setDraft({
      ...(draft || {}),
      vehicleId: bike.id,
      pickupLocation,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
    });

  const handleBookNow = () => {
    saveDraft();
    navigate("/login", { state: { vehicleId: bike.id } });
  };

  const updateDraftField = (patch) => {
    setDraft({
      ...(draft || {}),
      vehicleId: bike.id,
      pickupLocation,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      ...patch,
    });
  };

  const specs = [
    { label: "Engine", value: `${bike.engineCC} cc` },
    { label: "Fuel type", value: bike.fuelType },
    { label: "Transmission", value: bike.transmission },
    { label: "Mileage / Range", value: bike.fuelType === "Electric" ? `${bike.range} km range` : `${bike.mileage} km/l` },
    { label: "Category", value: bike.category },
    { label: "Security deposit", value: formatINR(bike.securityDeposit) },
  ];

  const features = [
    "Dual channel ABS",
    "Comfortable seating",
    "Demo approved safety check",
    ...(bike.fuelType === "Electric" ? ["Swappable battery / charging kit"] : ["Full tank of fuel at pickup"]),
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link to="/bikes" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-accent">
        <ArrowLeft className="h-4 w-4" /> Back to bikes
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-2xl border border-card bg-secondary">
            <img src={currentImage} alt={`${bike.brand} ${bike.model}`} className="h-auto w-full" />
          </div>
          {gallery.length > 1 && (
            <div className="mt-4 flex gap-3">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setImgIndex(i)}
                  className={`overflow-hidden rounded-lg border-2 ${i === imgIndex ? "border-accent" : "border-transparent"}`}
                >
                  <img src={src} alt="" className="h-20 w-32 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex items-center gap-3">
            <h1 className="font-display text-3xl font-bold sm:text-4xl">
              {bike.brand} <span className="text-accent">{bike.model}</span>
            </h1>
          </div>
          <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-muted">{bike.category} · {bike.fuelType}</p>

          <div className="mt-6 rounded-2xl bg-card p-6">
            <div className="flex items-baseline justify-between">
              <span className="font-display text-3xl font-bold text-accent">{formatINR(bike.hourlyPrice)}</span>
              <span className="text-sm text-muted">per hour</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm text-muted">
              <span>{formatINR(bike.dailyPrice)} /day</span>
              <span>{formatINR(bike.weeklyPrice)} /week</span>
              <span>{formatINR(bike.monthlyPrice)} /month</span>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-card pt-4 text-sm text-muted">
              <ShieldCheck className="h-4 w-4 text-accent" />
              Security deposit: <span className="font-bold text-foreground">{formatINR(bike.securityDeposit)}</span>
            </div>
          </div>

          <button
            onClick={handleBookNow}
            className="btn-primary mt-6 w-full py-4 text-base"
          >
            Book Now
          </button>

          <div className="mt-6 space-y-3 rounded-2xl bg-card p-5 text-sm">
            <p className="flex items-center gap-2 text-muted">
              <CalendarClock className="h-4 w-4 text-accent" />
              {formatDate(pickupDate)} at {formatTime(pickupTime)} → {formatDate(returnDate)} at {formatTime(returnTime)}
            </p>
            <p className="flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4 text-accent" />
              Pickup: {pickupLocation}
            </p>
            <p className="flex items-center gap-2 text-muted">
              <Fuel className="h-4 w-4 text-accent" />
              {bike.fuelType === "Electric" ? `Electric · ${bike.range} km range` : `Petrol · ${bike.mileage} km/l`}
            </p>
            <p className="flex items-center gap-2 text-muted">
              <Cog className="h-4 w-4 text-accent" />
              {bike.engineCC} cc · {bike.transmission}
            </p>
          </div>
        </div>
      </div>

      {/* DETAILS */}
      <div className="mt-16 grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">About this bike</h2>
          <p className="mt-4 text-muted">{bike.description}</p>
          <h3 className="mt-8 font-display text-xl font-bold">Included features</h3>
          <ul className="mt-4 space-y-2">
            {features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-muted">
                <Check className="h-4 w-4 text-success" /> {f}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold">Specifications</h2>
          <div className="mt-5 grid grid-cols-2 gap-4">
            {specs.map((s) => (
              <div key={s.label} className="rounded-xl bg-card p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-muted">{s.label}</p>
                <p className="mt-2 font-display font-bold">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="font-display text-2xl font-bold">Rental & Pricing</h2>
        <div className="mt-6 max-w-xl">
          <PriceBreakdown bike={bike} pickupDate={pickupDate} pickupTime={pickupTime} returnDate={returnDate} returnTime={returnTime} />
        </div>
      </div>
    </div>
  );
}
