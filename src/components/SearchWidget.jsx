import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { useBooking } from "../context/BookingContext";
import { isValidReturn, todayPlusDays } from "../utils/dateHelpers";

export default function SearchWidget() {
  const navigate = useNavigate();
  const { setDraft } = useBooking();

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
    const search = { pickupLocation: "Coimbatore", pickupDate, pickupTime, returnDate, returnTime };
    setDraft({ ...search, vehicleId: null });
    navigate("/bikes", { state: { search } });
  };

  const inputCls =
    "w-full rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent";

  return (
    <form
      onSubmit={handleSearch}
      className="rounded-2xl bg-card p-5 shadow-2xl shadow-slate-900/10 sm:p-6"
    >
      <div className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-5">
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

        <div className="sm:col-span-2 lg:col-span-1">
          <button
            type="submit"
            className="flex h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 text-sm font-bold text-white transition-all hover:bg-[#D94A36]"
          >
            <Search className="h-4 w-4" />
            Search Bikes
          </button>
        </div>
      </div>

      {error && (
        <p className="mt-4 text-sm font-semibold text-error">{error}</p>
      )}
    </form>
  );
}
