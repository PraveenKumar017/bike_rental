import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import locationsData from "../data/locations.json";
import { isValidReturn, todayPlusDays } from "../utils/dateHelpers";

export default function SearchWidget() {
  const navigate = useNavigate();
  const { setDraft } = useBooking();

  const locationOptions = ["Coimbatore", ...(locationsData.locations || []).map((l) => l.name)];

  const [location, setLocation] = useState("Coimbatore");
  const [pickupDate, setPickupDate] = useState(todayPlusDays(1));
  const [pickupTime, setPickupTime] = useState("10:00");
  const [returnDate, setReturnDate] = useState(todayPlusDays(3));
  const [returnTime, setReturnTime] = useState("18:00");
  const [error, setError] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    if (!isValidReturn(pickupDate, pickupTime, returnDate, returnTime)) {
      setError("Return date & time must be later than pickup date & time.");
      return;
    }
    setError("");
    const search = { pickupLocation: location, pickupDate, pickupTime, returnDate, returnTime };
    setDraft({ ...search, vehicleId: null });
    navigate("/bikes", { state: { search } });
  };

  const inputCls =
    "w-full rounded-lg border border-card bg-secondary px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

  return (
    <form
      onSubmit={handleSearch}
      className="rounded-2xl bg-card p-5 shadow-2xl shadow-black/40 sm:p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Pickup location</label>
          <div className="relative">
            <MapPin className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-accent" />
            <select value={location} onChange={(e) => setLocation(e.target.value)} className={`${inputCls} appearance-none pl-9`}>
              {locationOptions.map((l) => (
                <option key={l} value={l} className="bg-secondary text-foreground">
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Pickup date</label>
          <input type="date" value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Pickup time</label>
          <input type="time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Return date</label>
          <input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className={inputCls} />
        </div>

        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-muted">Return time</label>
          <input type="time" value={returnTime} onChange={(e) => setReturnTime(e.target.value)} className={inputCls} />
        </div>
      </div>

      {error && (
        <p className="mt-4 text-sm font-semibold text-error">{error}</p>
      )}

      <button
        type="submit"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-accent py-3.5 font-bold text-primary transition-all hover:bg-amber-400 sm:w-auto sm:px-8"
      >
        <Search className="h-4 w-4" />
        Search Bikes
      </button>
    </form>
  );
}
