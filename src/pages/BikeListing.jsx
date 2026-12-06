import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Package } from "lucide-react";
import { bikes, filterBikes, sortBikes, getBrands } from "../utils/availability";
import { isBikeAvailable } from "../utils/availability";
import { useBooking } from "../context/BookingContext";
import BikeCard from "../components/BikeCard";
import FilterPanel from "../components/FilterPanel";

const DEFAULT_FILTERS = {
  category: "All Bikes",
  minPrice: "",
  maxPrice: "",
  brand: "All Brands",
  fuelType: "All",
  availability: "available",
};

export default function BikeListing() {
  const location = useLocation();
  const { draft, setDraft } = useBooking();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState("popularity");

  useEffect(() => {
    const stateSearch = location.state?.search;
    const params = new URLSearchParams(location.search);
    const qPickupLocation = params.get("pickupLocation");
    const qPickupDate = params.get("pickupDate");
    const qPickupTime = params.get("pickupTime");
    const qReturnDate = params.get("returnDate");
    const qReturnTime = params.get("returnTime");

    const search = stateSearch || {
      pickupLocation: qPickupLocation || "Coimbatore",
      pickupDate: qPickupDate || "",
      pickupTime: qPickupTime || "10:00",
      returnDate: qReturnDate || "",
      returnTime: qReturnTime || "18:00",
    };

    setDraft({
      ...search,
      vehicleId: draft?.vehicleId || null,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    let list = bikes.filter((b) => isBikeAvailable(b));
    list = filterBikes(list, filters);
    return sortBikes(list, sort);
  }, [filters, sort]);

  const brands = useMemo(() => getBrands(bikes), []);

  const hasActiveFilters =
    filters.category !== "All Bikes" ||
    filters.brand !== "All Brands" ||
    filters.fuelType !== "All" ||
    filters.availability !== "available" ||
    filters.minPrice !== "" ||
    filters.maxPrice !== "";

  const clearFilters = () => setFilters(DEFAULT_FILTERS);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="lg:w-72">
          <FilterPanel filters={filters} onChange={setFilters} brands={brands} />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold">Available Bikes</h1>
              <p className="mt-2 text-sm text-muted">
                Demo availability for {draft?.pickupLocation || "Coimbatore"} ·{" "}
                {draft?.pickupDate && draft?.returnDate
                  ? `${draft.pickupDate} ${draft.pickupTime} → ${draft.returnDate} ${draft.returnTime}`
                  : "Select dates from the home page"}
              </p>
            </div>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-lg border border-card bg-card px-4 py-2.5 text-sm font-semibold text-foreground outline-none focus:border-accent"
            >
              <option value="popularity">Sort: Popularity</option>
              <option value="Price: Low to High">Sort: Price Low to High</option>
              <option value="Price: High to Low">Sort: Price High to Low</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-card bg-card p-12 text-center">
              <Package className="mx-auto h-12 w-12 text-muted" />
              <h2 className="mt-4 font-display text-xl font-bold">No bikes found</h2>
              <p className="mt-2 text-sm text-muted">Try adjusting your filters to see more bikes.</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-primary"
                >
                  Clear filters
                </button>
              )}
            </div>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((b) => (
                <BikeCard key={b.id} bike={b} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
