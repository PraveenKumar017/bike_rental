import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { Package, SlidersHorizontal, X } from "lucide-react";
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
  const [isFilterOpen, setIsFilterOpen] = useState(false);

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

  const activeFilterCount = [
    filters.category !== "All Bikes",
    filters.brand !== "All Brands",
    filters.fuelType !== "All",
    filters.availability !== "available",
    filters.minPrice !== "",
    filters.maxPrice !== "",
  ].filter(Boolean).length;

  useEffect(() => {
    if (!isFilterOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIsFilterOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isFilterOpen]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-8 lg:flex-row">
        <aside className="hidden lg:block lg:w-72">
          <FilterPanel filters={filters} onChange={setFilters} brands={brands} />
        </aside>

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold">Available Bikes</h1>
              <p className="mt-2 text-sm text-muted">
                Availability for {draft?.pickupLocation || "Coimbatore"} ·{" "}
                {draft?.pickupDate && draft?.returnDate
                  ? `${draft.pickupDate} ${draft.pickupTime} → ${draft.returnDate} ${draft.returnTime}`
                  : "Select dates from the home page"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsFilterOpen(true)}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1.5 text-xs font-bold text-white">
                    {activeFilterCount}
                  </span>
                )}
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground outline-none focus:border-accent"
              >
                <option value="popularity">Sort: Popularity</option>
                <option value="Price: Low to High">Sort: Price Low to High</option>
                <option value="Price: High to Low">Sort: Price High to Low</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <Package className="mx-auto h-12 w-12 text-muted" />
              <h2 className="mt-4 font-display text-xl font-bold">No bikes found</h2>
              <p className="mt-2 text-sm text-muted">Try adjusting your filters to see more bikes.</p>
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="mt-6 rounded-lg bg-accent px-6 py-2.5 text-sm font-bold text-white"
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

      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 animate-fade-in bg-slate-900/50"
            onClick={() => setIsFilterOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-80 max-w-[85%] animate-slide-in-left flex-col bg-card shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <span className="font-display text-base font-bold">Filters</span>
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                aria-label="Close filters"
                className="rounded-lg p-2 text-muted transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <FilterPanel filters={filters} onChange={setFilters} brands={brands} hideTitle />
            </div>
            <div className="border-t border-border p-4">
              <button
                type="button"
                onClick={() => setIsFilterOpen(false)}
                className="btn-primary w-full"
              >
                Show {filtered.length} {filtered.length === 1 ? "bike" : "bikes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
